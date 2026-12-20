# 由 deps/include/*.h 生成 Julia 常量绑定（const X = c"X"）
#
# 用法：在仓库根目录执行
#     julia scripts/gen_constants.jl
#
# 生成 src/constants.jl，由 src/FinancialStruct.jl 在全部 c"#include ..." 之后 include。
#
# 覆盖范围（按头文件分组）：
#   - #define 对象宏常量         -> const NAME = c"NAME"
#   - enum 类型                  -> const EnumName = c"enum EnumName"
#   - enum 成员                  -> const Member = c"Member"
#   - 标量/数组 typedef          -> const TypeName = c"TypeName"
# 不生成：
#   - 头文件保护宏（*_H / *_H__）、空宏（如 HDB_API）
#   - CBinding 无法解析为常量的宏（如 CTP 多字符字面量 '102001'）——在生成文件中以注释列出
#   - 结构体/联合体 typedef（已在 FinancialStruct.jl 中以 cXxx / HXxx = bitstype(...) 别名提供）
#   - 与 FinancialStruct.jl 中已有手写名字冲突的名字（在生成文件中以注释列出）
# 另外手工补充（CBinding 无法从 deps/include 取得）的常量见 MANUAL 段：
#   - static const int TB_EXT_LEVELS（tb_lib_def.h）
#   - HClientReadItemsFlag 枚举（定义在 hdb_client.h，含 C++ 默认实参无法直接 include）

using Pkg
using CBinding

const REPO = normpath(joinpath(@__DIR__, ".."))
const INCLUDE_DIR = joinpath(REPO, "deps", "include")
const OUT_JL = joinpath(REPO, "src", "constants.jl")
const MODULE_JL = joinpath(REPO, "src", "FinancialStruct.jl")

# 与 src/FinancialStruct.jl 中 c"#include <...>" 的顺序保持一致
const HEADERS = ["md_def.h", "tb_lib_def.h", "trade_def.h", "om_data_types.h", "hdb_types.h",
                 "ThostFtdcUserApiDataType.h", "ThostFtdcUserApiStruct.h"]

# 生成文件中需要人工维护（CBinding 取不到）的常量
const MANUAL = """
# ---------------------------------------------------------------------------
# 手工补充：CBinding 无法从 deps/include 取得的常量
# ---------------------------------------------------------------------------

# tb_lib_def.h: `static const int TB_EXT_LEVELS = 10;`
# CBinding 不为 static const 变量生成绑定，只能保留字面值（更新头文件时请同步检查）。
const TB_EXT_LEVELS = Cint(10)

# hdb_client.h: enum HClientReadItemsFlag
# hdb_client.h 含 C++ 默认实参，无法用 -std=c99 直接 include，故在此手写（更新 SDK 时请同步检查）。
@enum HClientReadItemsFlag HClientReadItems_Default = 0 HClientReadItems_NoWait = 1
"""

# ------------------------------ 解析头文件 ------------------------------

function read_header_lines(path::String)
    lines = readlines(path)
    isempty(lines) && return lines
    lines[1] = replace(lines[1], '﻿' => "")
    return [replace(l, r"\r$" => "") for l in lines]
end

is_guard(name::AbstractString) = occursin(r"_H_*$", name)

struct HeaderItems
    file::String
    macros::Vector{String}             # 对象宏（去重，保持出现顺序）
    enums::Vector{Tuple{String,Vector{String}}}   # (枚举名, 成员)
    typedefs::Vector{String}           # 非 struct/union/enum 的 typedef 名
end

function parse_header(path::String)
    lines = read_header_lines(path)
    macros = String[]
    seen = Set{String}()
    enums = Tuple{String,Vector{String}}[]
    typedefs = String[]
    i = 1
    while i <= length(lines)
        line = lines[i]
        # 对象宏（不含函数宏）
        m = match(r"^\s*#\s*define\s+([A-Za-z_]\w*)(\(|\s|$)(.*)$", line)
        if m !== nothing && m.captures[2] != "("
            nm = String(m.captures[1])
            body = strip(replace(String(m.captures[3]), r"//.*$" => "", r"/\*.*?\*/" => ""))
            if !is_guard(nm) && !isempty(body) && !(nm in seen)
                push!(macros, nm); push!(seen, nm)
            end
            i += 1; continue
        end
        # enum（左花括号同行或下一行）
        me = match(r"^\s*(?:typedef\s+)?enum\s+(\w+)\s*(\{)?", line)
        if me !== nothing
            nm = String(me.captures[1])
            j = i
            if me.captures[2] === nothing
                j = i + 1
                while j <= length(lines) && isempty(strip(lines[j])); j += 1; end
                if j > length(lines) || !startswith(strip(lines[j]), "{")
                    i += 1; continue
                end
            end
            members = String[]
            k = j + 1
            in_block = false
            while k <= length(lines) && !occursin(r"^\s*\}", lines[k])
                t = lines[k]
                if in_block
                    occursin("*/", t) && (in_block = false)
                    k += 1; continue
                end
                t = replace(t, r"//.*$" => "", r"/\*.*?\*/" => "")
                if occursin("/*", t)
                    in_block = true
                    t = replace(t, r"/\*.*$" => "")
                end
                for part in split(t, ',')
                    mm = match(r"^\s*([A-Za-z_]\w*)", part)
                    mm === nothing || push!(members, String(mm.captures[1]))
                end
                k += 1
            end
            push!(enums, (nm, members))
            i = k + 1; continue
        end
        # 标量/数组 typedef（排除 struct/union/enum/函数指针）
        mt = match(r"^\s*typedef\s+(?!struct\b|union\b|enum\b)([A-Za-z_][\w\s\*]*?)\s+\**([A-Za-z_]\w*)\s*(\[[^\]]*\])?\s*;", line)
        if mt !== nothing && !occursin("(", line)
            push!(typedefs, String(mt.captures[2]))
        end
        i += 1
    end
    return HeaderItems(basename(path), macros, enums, typedefs)
end

# ------------------------------ CBinding 求值上下文 ------------------------------

# 与 src/FinancialStruct.jl 相同的编译参数与 include 顺序，用于判断每个名字经 CBinding 能取到什么值。
# （不加载 FinancialStruct 模块本身，避免 constants.jl 尚未生成时的循环依赖）
module ConstCtx
    using CBinding
    const c"int8_t"  = Int8
    const c"int16_t" = Int16
    const c"int32_t" = Int32
    const c"int64_t" = Int64
    const c"uint8_t"  = UInt8
    const c"uint16_t" = UInt16
    const c"uint32_t" = UInt32
    const c"uint64_t" = UInt64
    const INC_DIR = joinpath(@__DIR__, "..", "deps", "include")
    c``
    c`-std=c99 -fparse-all-comments -I$(joinpath(@__DIR__, "..", "deps", "include"))`
    c"#include <stdint.h>"
    c"#include <md_def.h>"
    c"#include <stdbool.h>"
    c"#include <tb_lib_def.h>"
    c"#include <trade_def.h>"
    c"#include <om_data_types.h>"
    c"#include <hdb_types.h>"
    c"#include <ThostFtdcUserApiDataType.h>"
    c"#include <ThostFtdcUserApiStruct.h>"
end

# 已在 FinancialStruct.jl（非生成文件）中手写的名字
function handwritten_names()
    src = read(MODULE_JL, String)
    names = Set{String}()
    for m in eachmatch(r"(?m)^\s*const\s+([A-Za-z_]\w*)\s*=", src)
        push!(names, String(m.captures[1]))
    end
    for m in eachmatch(r"(?m)^\s*struct\s+([A-Za-z_]\w*)", src)
        push!(names, String(m.captures[1]))
    end
    return names
end

function try_cvalue(expr::String)
    try
        v = Core.eval(ConstCtx, Meta.parse(expr))
        return (true, v)
    catch e
        return (false, e)
    end
end

# 判断 CBinding 是否在 ConstCtx 中生成了该名字的绑定/宏，并试取值
# 统一通过 `c"..."` 表达式求值（与模块内 `const X = c"X"` 完全相同的写法）
function lookup(expr::String)
    return try_cvalue(expr)
end

function describe(v)
    if v isa CBinding.Cenum
        return string(Int(v))
    elseif v isa DataType && v <: CBinding.Caggregate
        return "struct " * string(v)
    elseif v isa DataType && v <: CBinding.Cenum
        return "enum " * string(v)
    elseif v isa Type
        return string(v)
    end
    return repr(v)
end

# 每个 const 的注释：简单值直接给出值，类型给出类型名
function comment_for(expr::String, v)
    if expr == "c\"enum " * replace(expr, r"^c\"enum |\"$" => "") * "\""
        return "enum type"
    end
    return describe(v)
end

# ------------------------------ 生成 ------------------------------

function main()
    items = [parse_header(joinpath(INCLUDE_DIR, h)) for h in HEADERS if isfile(joinpath(INCLUDE_DIR, h))]
    handwritten = handwritten_names()

    io = IOBuffer()
    println(io, "# 由 scripts/gen_constants.jl 根据 deps/include/*.h 自动生成，请勿手工编辑。")
    println(io, "# 常量值直接引用 CBinding 从头文件解析出的绑定（const X = c\"X\"），头文件更新后重新运行脚本即可。")
    println(io)

    emitted = Set{String}()
    stats = Dict{String,Int}()
    skipped = Tuple{String,String,String}[]   # (file, name, reason)

    function emit!(io, file, name, expr, kind)
        if name in emitted
            return
        end
        if name in handwritten
            push!(skipped, (file, name, "与 FinancialStruct.jl 中手写定义同名"))
            return
        end
        ok, v = lookup(expr)
        if !ok
            push!(skipped, (file, name, "CBinding 未生成可用绑定（$(nameof(typeof(v)))）"))
            return
        end
        if v === nothing
            push!(skipped, (file, name, "宏值为空"))
            return
        end
        if v isa DataType && v <: CBinding.Caggregate
            push!(skipped, (file, name, "结构体/联合体类型（已由 FinancialStruct.jl 的 cXxx 别名提供）"))
            return
        end
        println(io, "const ", name, " = ", expr, "  # ", comment_for(expr, v))
        push!(emitted, name)
        stats[kind] = get(stats, kind, 0) + 1
    end

    for it in items
        has = !isempty(it.macros) || !isempty(it.enums) || !isempty(it.typedefs)
        has || continue
        println(io, "# ", "="^75)
        println(io, "# ", it.file)
        println(io, "# ", "="^75)
        if !isempty(it.enums)
            println(io)
            println(io, "# ---- enum ----")
            for (en, members) in it.enums
                emit!(io, it.file, en, "c\"enum $(en)\"", "enum_type")
                for m in members
                    emit!(io, it.file, m, "c\"$(m)\"", "enum_member")
                end
            end
        end
        if !isempty(it.macros)
            println(io)
            println(io, "# ---- #define ----")
            for m in it.macros
                emit!(io, it.file, m, "c\"$(m)\"", "macro")
            end
        end
        if !isempty(it.typedefs)
            println(io)
            println(io, "# ---- typedef ----")
            for t in it.typedefs
                emit!(io, it.file, t, "c\"$(t)\"", "typedef")
            end
        end
        println(io)
    end

    print(io, MANUAL)
    println(io)

    if !isempty(skipped)
        println(io, "# ---------------------------------------------------------------------------")
        println(io, "# 未生成的名字（$(length(skipped)) 个）")
        println(io, "# ---------------------------------------------------------------------------")
        for (f, n, r) in skipped
            println(io, "#   ", f, ": ", n, " —— ", r)
        end
    end

    write(OUT_JL, String(take!(io)))
    total = sum(values(stats); init = 0)
    println("generated ", relpath(OUT_JL, REPO), ": ", total, " consts ", stats,
            ", skipped ", length(skipped))
    for (f, n, r) in skipped
        println("  skip ", f, ": ", n, " — ", r)
    end
end

main()
