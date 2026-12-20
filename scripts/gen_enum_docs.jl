# 自动生成枚举文档与 docstring
#
# 用法：在仓库根目录执行
#     julia scripts/gen_enum_docs.jl
#
# 作用：
#   1. 解析 deps/include/*.h 中的 enum 定义及其注释，生成：
#      - docs/src/枚举值说明.md        （完整枚举成员取值/含义表 + 结构体字段-枚举对应表）
#      - src/enum_docs.jl              （手写 @enum 挂 docstring；CBinding C 枚举补类型/成员别名并挂 docstring）
#   2. 解析 ThostFtdcUserApiDataType.h 中按 TThostFtdc*Type 分组的 #define THOST_FTDC_* 字典常量，
#      结合 ThostFtdcUserApiStruct.h 的字段类型，生成 docs/src/CTP字典常量.md（仅文档，不生成 Julia 常量）。
#   3. 给 docs/src/FinancialStruct说明文件.md 的结构体字段表里涉及枚举的字段，在“类型”列追加
#      “（枚举：Xxx）”（幂等，已标注过的行不重复追加）。
#
# 更新 deps/include/*.h 后重新运行本脚本即可。

using Printf

const REPO = normpath(joinpath(@__DIR__, ".."))
const INCLUDE_DIR = joinpath(REPO, "deps", "include")
const HEADERS = ["md_def.h", "trade_def.h", "om_data_types.h", "tb_lib_def.h", "hdb_types.h",
                 "ThostFtdcUserApiDataType.h"]
const DOCS_MD = joinpath(REPO, "docs", "src", "FinancialStruct说明文件.md")
const ENUM_MD = joinpath(REPO, "docs", "src", "枚举值说明.md")
const CTP_MD  = joinpath(REPO, "docs", "src", "CTP字典常量.md")
const ENUM_JL = joinpath(REPO, "src", "enum_docs.jl")
const MODULE_JL = joinpath(REPO, "src", "FinancialStruct.jl")
const CTP_TYPE_H   = joinpath(INCLUDE_DIR, "ThostFtdcUserApiDataType.h")
const CTP_STRUCT_H = joinpath(INCLUDE_DIR, "ThostFtdcUserApiStruct.h")

# 定义在 hdb_client.h（未 vendored 到 deps/include）的枚举，手工补充
const EXTRA_ENUMS = [
    (
        name = "HClientReadItemsFlag",
        desc = "读取任务单次读取选项（定义在 hdb_client.h）",
        file = "hdb_client.h",
        members = [
            (name = "HClientReadItems_Default", value = 0,
             desc = "默认行为。普通 memory 文件 normal 模式无新数据时，服务端可短暂挂起请求，以减少客户端高频空轮询"),
            (name = "HClientReadItems_NoWait", value = 1,
             desc = "无新数据时立即返回 HRetCode_Continue，不进入服务端挂起等待；适合由客户端或 gateway 自行调度轮询间隔的场景"),
        ],
    ),
]

# ------------------------------ 文本工具 ------------------------------

function clean_comment_line(s::AbstractString)
    t = strip(s)
    t = replace(t, r"^/\*+!?" => "")
    t = replace(t, r"^////?" => "")
    t = replace(t, r"^//" => "")
    t = replace(t, r"^\*+/" => "")
    t = replace(t, r"^\*+" => "")
    t = replace(t, r"\*+/$" => "")
    t = strip(t)
    return String(t)
end

iscjk(c::Char) = ('一' <= c <= '鿿') || ('　' <= c <= '〿') || ('＀' <= c <= '￯')

function join_comments(parts::Vector{String})
    isempty(parts) && return ""
    out = parts[1]
    for p in parts[2:end]
        isempty(p) && continue
        if !isempty(out) && iscjk(last(out)) && iscjk(first(p))
            out = out * p
        else
            out = out * " " * p
        end
    end
    return out
end

# 从一段文本中移除行内注释并提取注释
function split_line_comment(line::AbstractString)
    # 处理 /**< ... */、/* ... */ 形式的行内注释
    m = match(r"(.*?)(/\*\*<?.*?\*/)\s*$", line)
    if m !== nothing
        code = m.captures[1]
        com = clean_comment_line(m.captures[2])
        return String(code), String(com)
    end
    idx = findfirst("//", line)
    if idx !== nothing
        code = line[1:prevind(line, first(idx))]
        com = clean_comment_line(line[first(idx):end])
        return String(code), String(com)
    end
    return String(line), ""
end

# ------------------------------ 解析 enum ------------------------------

struct EnumMember
    name::String
    value::Any      # Int 或表达式字符串
    desc::String
end

struct EnumDef
    name::String
    desc::String
    file::String
    members::Vector{EnumMember}
end

# 收集 enum 定义上方的注释块（/** ... */ 或连续 // 行）
function preceding_comment(lines::Vector{String}, idx::Int)
    parts = String[]
    i = idx
    while i >= 1
        t = strip(lines[i])
        isempty(t) && break
        if startswith(t, "*/") || startswith(t, "*") || startswith(t, "//") || startswith(t, "/*")
            push!(parts, clean_comment_line(t))
            i -= 1
        else
            break
        end
    end
    reverse!(parts)
    filter!(!isempty, parts)
    return join_comments(parts)
end

function eval_enum_expr(expr::AbstractString)
    e = strip(replace(expr, "," => ""))
    try
        v = Core.eval(Main, Meta.parse(e))
        v isa Integer && return Int(v)
    catch
    end
    return String(e)
end

function parse_enum_members(body::Vector{String})
    members = EnumMember[]
    pending = String[]
    prev = -1
    in_block_comment = false
    for raw in body
        t = strip(raw)
        isempty(t) && continue
        # 单独的块注释行
        if in_block_comment
            if occursin("*/", t)
                in_block_comment = false
                c = clean_comment_line(t)
                !isempty(c) && push!(pending, c)
            else
                c = clean_comment_line(t)
                !isempty(c) && push!(pending, c)
            end
            continue
        end
        if startswith(t, "/*")
            if occursin("*/", t)
                c = clean_comment_line(t)
                !isempty(c) && push!(pending, c)
            else
                in_block_comment = true
                c = clean_comment_line(t)
                !isempty(c) && push!(pending, c)
            end
            continue
        end
        if startswith(t, "//")
            c = clean_comment_line(t)
            !isempty(c) && push!(pending, c)
            continue
        end
        code, com = split_line_comment(raw)
        code = strip(code)
        isempty(code) && continue
        code = replace(code, "," => "")
        code = strip(code)
        m = match(r"^([A-Za-z_]\w*)\s*(?:=\s*(.+))?$", code)
        m === nothing && continue
        nm = String(m.captures[1])
        expr = m.captures[2]
        if expr === nothing
            val = prev + 1
            prev = val
        else
            val = eval_enum_expr(expr)
            val isa Int && (prev = val)
        end
        desc = join_comments(pending)
        if !isempty(com)
            desc = isempty(desc) ? com : join_comments([desc, com])
        end
        empty!(pending)
        push!(members, EnumMember(nm, val, desc))
    end
    return members
end

function read_header_lines(path::String)
    lines = readlines(path)
    isempty(lines) && return lines
    lines[1] = replace(lines[1], '﻿' => "")   # 去掉 UTF-8 BOM
    return [replace(l, r"\r$" => "") for l in lines]
end

function parse_enums(path::String)
    lines = read_header_lines(path)
    enums = EnumDef[]
    i = 1
    while i <= length(lines)
        m = match(r"^\s*enum\s+(\w+)\s*(\{)?\s*$", lines[i])
        m === nothing && (m = match(r"^\s*enum\s+(\w+)\s*(\{)", lines[i]))
        if m !== nothing
            nm = String(m.captures[1])
            desc = preceding_comment(lines, i - 1)
            j = i + 1
            if m.captures[2] === nothing
                # 左花括号在下一行（如 CTP 的 THOST_TE_RESUME_TYPE）
                while j <= length(lines) && isempty(strip(lines[j]))
                    j += 1
                end
                if j > length(lines) || !startswith(strip(lines[j]), "{")
                    i += 1
                    continue
                end
                j += 1
            end
            body = String[]
            while j <= length(lines) && !occursin(r"^\s*\}\s*;", lines[j])
                push!(body, lines[j])
                j += 1
            end
            push!(enums, EnumDef(nm, desc, basename(path), parse_enum_members(body)))
            i = j + 1
        else
            i += 1
        end
    end
    return enums
end

# ------------------------- 解析结构体字段注释中的枚举引用 -------------------------

struct FieldEnumRef
    struct_name::String
    field::String
    enum_name::String
end

function parse_struct_field_enum_refs(path::String)
    lines = readlines(path)
    refs = FieldEnumRef[]
    i = 1
    while i <= length(lines)
        m = match(r"^\s*typedef\s+struct(?:\s+\w+)?\s*\{", lines[i])
        if m === nothing
            i += 1
            continue
        end
        j = i + 1
        body = String[]
        typedef_name = ""
        while j <= length(lines)
            m2 = match(r"^\s*\}\s*(\w+)\s*;", lines[j])
            if m2 !== nothing
                typedef_name = String(m2.captures[1])
                break
            end
            push!(body, lines[j])
            j += 1
        end
        if !isempty(typedef_name)
            pending = String[]
            for raw in body
                t = strip(raw)
                isempty(t) && continue
                if startswith(t, "//") || startswith(t, "/*") && !occursin(";", t)
                    c = clean_comment_line(t)
                    !isempty(c) && push!(pending, c)
                    continue
                end
                code, com = split_line_comment(raw)
                occursin(";", code) || continue
                mf = match(r"([A-Za-z_]\w*)\s*(?:\[[^\]]*\])?\s*;", code)
                mf === nothing && continue
                field = String(mf.captures[1])
                fullcom = join_comments(vcat(pending, isempty(com) ? String[] : [com]))
                empty!(pending)
                me = match(r"(?:参考|参见)\s*(?:枚举\s*)?([A-Za-z_][A-Za-z0-9_]*)", fullcom)
                if me !== nothing
                    push!(refs, FieldEnumRef(typedef_name, field, String(me.captures[1])))
                end
            end
        end
        i = j + 1
    end
    return refs
end

# ------------------------------ 输出 ------------------------------

md_escape(s::AbstractString) = replace(s, "|" => "\\|", "\n" => " ")

function gen_enum_markdown(enums::Vector{EnumDef}, refs::Vector{FieldEnumRef})
    io = IOBuffer()
    println(io, "# 枚举值说明")
    println(io)
    println(io, "> 本页由 `scripts/gen_enum_docs.jl` 根据 `deps/include/*.h` 中的枚举定义与注释自动生成，请勿手工编辑；")
    println(io, "> 更新头文件后执行 `julia scripts/gen_enum_docs.jl` 重新生成。")
    println(io)

    # 枚举索引
    println(io, "## 枚举索引")
    println(io)
    for e in enums
        anchor = lowercase(replace(e.name, "_" => "-"))
        d = isempty(e.desc) ? "" : " — $(e.desc)"
        println(io, "- [`$(e.name)`](#$(anchor))$(d)（$(e.file)，$(length(e.members)) 项）")
    end
    println(io)

    for e in enums
        println(io, "## $(e.name)"
                   , isempty(e.desc) ? "" : " — $(e.desc)")
        println(io)
        println(io, "> 来源：`deps/include/$(e.file)`")
        println(io)
        println(io, "| 成员 | 值 | 含义 |")
        println(io, "|---|---|---|")
        for m in e.members
            val = m.value isa Int ? string(m.value) : "`$(m.value)`"
            println(io, "| `$(m.name)` | $(val) | $(md_escape(m.desc)) |")
        end
        println(io)
    end

    if !isempty(refs)
        println(io, "## 结构体字段与枚举对应关系")
        println(io)
        println(io, "> 根据头文件字段注释中的“参考 Xxx / 参见枚举 Xxx”自动提取。")
        println(io)
        println(io, "| 结构体 | 字段 | 枚举 |")
        println(io, "|---|---|---|")
        seen = Set{Tuple{String,String,String}}()
        for r in refs
            k = (r.struct_name, r.field, r.enum_name)
            k in seen && continue
            push!(seen, k)
            println(io, "| `$(r.struct_name)` | `$(r.field)` | `$(r.enum_name)` |")
        end
        println(io)
    end
    return String(take!(io))
end

escape_docstring(s::AbstractString) = replace(replace(s, "\\" => "\\\\"), "\"\"\"" => "\\\"\\\"\\\"")

# 找出 src/FinancialStruct.jl 中手写的 @enum 名字
function manual_enum_names()
    src = read(MODULE_JL, String)
    return String[String(m.captures[1]) for m in eachmatch(r"@enum\s+(\w+)", src)]
end

function gen_enum_docstrings(enums::Vector{EnumDef}, manual_names::Vector{String})
    io = IOBuffer()
    println(io, "# 由 scripts/gen_enum_docs.jl 自动生成，请勿手工编辑。")
    println(io, "# 枚举 docstring：手写 @enum 直接挂 docstring；CBinding 生成的 C 枚举补类型/成员别名并挂 docstring。")
    println(io, "# 成员含义来自 deps/include/*.h 注释。")
    println(io)
    for e in enums
        manual = e.name in manual_names
        lines = String[]
        push!(lines, "    $(e.name)")
        push!(lines, "")
        if !manual
            push!(lines, "`const $(e.name) = c\"enum $(e.name)\"`（CBinding 生成的 C 枚举）")
            push!(lines, "")
        end
        if !isempty(e.desc)
            push!(lines, e.desc)
            push!(lines, "")
        end
        for m in e.members
            val = string(m.value)
            d = isempty(m.desc) ? "" : "：$(m.desc)"
            push!(lines, "- `$(m.name) = $(val)`$(d)")
        end
        body = join(lines, "\n")
        !manual && println(io, "const $(e.name) = c\"enum $(e.name)\"")
        println(io, "@doc \"\"\"")
        println(io, escape_docstring(body))
        println(io, "\"\"\" $(e.name)")
        println(io)
        if !manual
            for m in e.members
                val = string(m.value)
                d = isempty(m.desc) ? "" : "：$(m.desc)"
                println(io, "const $(m.name) = c\"$(m.name)\"")
                println(io, "@doc \"\"\"")
                println(io, escape_docstring("`$(m.name) = $(val)`$(d)"))
                println(io, "\"\"\" $(m.name)")
            end
            println(io)
        end
    end
    return String(take!(io))
end

# 给主文档结构体字段表标出枚举名（幂等）
function annotate_main_doc!(mdpath::String, refs::Vector{FieldEnumRef})
    lines = readlines(mdpath)
    mapping = Dict{Tuple{String,String},String}()
    for r in refs
        get!(mapping, (r.struct_name, r.field), r.enum_name)
    end
    cur_struct = ""
    changed = 0
    for (i, line) in enumerate(lines)
        mh = match(r"^###\s+([A-Za-z_]\w*)\s+—", line)
        if mh !== nothing
            cur_struct = String(mh.captures[1])
            continue
        end
        startswith(line, "## ") && (cur_struct = "")
        isempty(cur_struct) && continue
        occursin(r"^\|", line) || continue
        cells = split(line, "|")
        length(cells) >= 4 || continue
        field = strip(String(cells[2]))
        f = match(r"^([A-Za-z_]\w*)$", field)
        f === nothing && continue
        fname = String(f.captures[1])
        en = get(mapping, (cur_struct, fname), nothing)
        en === nothing && continue
        typecell = cells[3]
        occursin("枚举：", typecell) && continue
        cells[3] = replace(typecell, r"\s*$" => "（枚举：$(en)） ")
        lines[i] = join(cells, "|")
        changed += 1
    end
    if changed > 0
        open(mdpath, "w") do io
            for (i, l) in enumerate(lines)
                write(io, l)
                i < length(lines) && write(io, "\n")
            end
            write(io, "\n")
        end
    end
    return changed
end

# ------------------------- CTP 字典常量（仅文档） -------------------------
#
# ThostFtdcUserApiDataType.h 中的取值以宏常量形式按类型分组：
#   ///TFtdcIdCardTypeType是一个证件类型类型
#   ///中国公民身份证
#   #define THOST_FTDC_ICT_IDCard '1'
#   ...
#   typedef char TThostFtdcIdCardTypeType;

struct CtpMacro
    name::String
    value::String
    desc::String
end

struct CtpDictType
    typename::String      # TThostFtdcIdCardTypeType
    ctype::String         # char
    desc::String          # 证件类型类型
    macros::Vector{CtpMacro}
end

function parse_ctp_dict_types(path::String)
    lines = read_header_lines(path)
    types = CtpDictType[]
    group_desc = ""
    pending = String[]
    macros = CtpMacro[]
    for raw in lines
        t = strip(raw)
        if isempty(t)
            empty!(pending)
            continue
        end
        if occursin(r"^/{4,}\s*$", t)          # 分隔线
            continue
        end
        mg = match(r"^///\s*TFtdc\w+是一个(.*)$", t)
        if mg !== nothing
            group_desc = strip(String(mg.captures[1]))
            empty!(pending); empty!(macros)
            continue
        end
        if startswith(t, "///")
            c = clean_comment_line(t)
            !isempty(c) && push!(pending, c)
            continue
        end
        md = match(r"^#define\s+(THOST_FTDC_\w+)\s+(.+?)\s*$", t)
        if md !== nothing
            push!(macros, CtpMacro(String(md.captures[1]), String(md.captures[2]), join_comments(pending)))
            empty!(pending)
            continue
        end
        mt = match(r"^typedef\s+(\w+)\s+(TThostFtdc\w+)\s*(\[\s*\d+\s*\])?\s*;", t)
        if mt !== nothing
            if !isempty(macros)
                push!(types, CtpDictType(String(mt.captures[2]), String(mt.captures[1]), group_desc, copy(macros)))
            end
            empty!(macros); empty!(pending); group_desc = ""
            continue
        end
        empty!(pending)
    end
    return types
end

# CTP 结构体字段 -> 字典类型：(cCtp 别名, 字段名, 字段注释)
function parse_ctp_struct_fields(path::String, dict_names::Set{String})
    lines = read_header_lines(path)
    uses = Dict{String,Vector{Tuple{String,String,String}}}()
    cur = ""
    pending = String[]
    for raw in lines
        t = strip(raw)
        ms = match(r"^struct\s+CThostFtdc(\w+)Field\b", t)
        if ms !== nothing
            cur = "cCtp" * String(ms.captures[1])
            empty!(pending)
            continue
        end
        if startswith(t, "};")
            cur = ""
            continue
        end
        isempty(cur) && continue
        if startswith(t, "///")
            c = clean_comment_line(t)
            !isempty(c) && push!(pending, c)
            continue
        end
        mf = match(r"^(TThostFtdc\w+)\s+(\w+)\s*;", t)
        if mf !== nothing
            ty = String(mf.captures[1])
            if ty in dict_names
                push!(get!(uses, ty, Tuple{String,String,String}[]), (cur, String(mf.captures[2]), join_comments(pending)))
            end
            empty!(pending)
        end
    end
    return uses
end

function gen_ctp_markdown(types::Vector{CtpDictType}, uses)
    io = IOBuffer()
    nmac = sum(length(t.macros) for t in types; init = 0)
    println(io, "# CTP 字典常量")
    println(io)
    println(io, "> 本页由 `scripts/gen_enum_docs.jl` 根据 `deps/include/ThostFtdcUserApiDataType.h` 中按 `TThostFtdc*Type` 分组的")
    println(io, "> `#define THOST_FTDC_*` 宏常量及其注释自动生成（共 $(length(types)) 个字典类型、$(nmac) 个常量），请勿手工编辑。")
    println(io, ">")
    println(io, "> 这些常量**未**在 `FinancialStruct` 中生成 Julia 名字；在代码中可通过 `c\"THOST_FTDC_D_Buy\"`")
    println(io, "> （需 `using CBinding`，值为 `Char`）或直接使用字符字面量（如 `'0'`）。各类型下方列出了使用该类型的")
    println(io, "> CTP 结构体字段（结构体以 `cCtp*` 别名表示，见主文档“CTP 接口结构体”一节）。")
    println(io)
    println(io, "另：`ThostFtdcUserApiDataType.h` 中唯一的 C 枚举 `THOST_TE_RESUME_TYPE` 见 [枚举值说明](枚举值说明.md)。")
    println(io)
    println(io, "## 类型索引")
    println(io)
    println(io, "| 字典类型 | 说明 | C 类型 | 常量数 | 使用字段数 |")
    println(io, "|---|---|---|---|---|")
    for t in types
        nuse = length(get(uses, t.typename, ()))
        println(io, "| `$(t.typename)` | $(md_escape(t.desc)) | `$(t.ctype)` | $(length(t.macros)) | $(nuse) |")
    end
    println(io)
    for t in types
        println(io, "## $(t.typename)", isempty(t.desc) ? "" : " — $(t.desc)")
        println(io)
        println(io, "| 常量 | 值 | 含义 |")
        println(io, "|---|---|---|")
        for m in t.macros
            println(io, "| `$(m.name)` | `$(md_escape(m.value))` | $(md_escape(m.desc)) |")
        end
        println(io)
        us = get(uses, t.typename, nothing)
        if us !== nothing && !isempty(us)
            fs = unique(["`$(s).$(f)`" for (s, f, _) in us])
            println(io, "**使用字段**（$(length(fs))）：", join(fs, "、"))
            println(io)
        end
    end
    return String(take!(io))
end

# ------------------------------ main ------------------------------

function main()
    enums = EnumDef[]
    refs = FieldEnumRef[]
    for h in HEADERS
        p = joinpath(INCLUDE_DIR, h)
        isfile(p) || continue
        append!(enums, parse_enums(p))
        append!(refs, parse_struct_field_enum_refs(p))
    end
    for e in EXTRA_ENUMS
        push!(enums, EnumDef(e.name, e.desc, e.file,
            [EnumMember(m.name, m.value, m.desc) for m in e.members]))
    end

    write(ENUM_MD, gen_enum_markdown(enums, refs))
    println("generated ", relpath(ENUM_MD, REPO), " (", length(enums), " enums, ", length(refs), " field refs)")

    manual = manual_enum_names()
    write(ENUM_JL, gen_enum_docstrings(enums, manual))
    ndoc = count(e -> e.name in manual, enums)
    println("generated ", relpath(ENUM_JL, REPO), " (", ndoc, " manual @enum docstrings, ",
            length(enums) - ndoc, " CBinding enum aliases)")

    if isfile(CTP_TYPE_H)
        ctypes = parse_ctp_dict_types(CTP_TYPE_H)
        uses = isfile(CTP_STRUCT_H) ?
            parse_ctp_struct_fields(CTP_STRUCT_H, Set(t.typename for t in ctypes)) :
            Dict{String,Vector{Tuple{String,String,String}}}()
        write(CTP_MD, gen_ctp_markdown(ctypes, uses))
        nmac = sum(length(t.macros) for t in ctypes; init = 0)
        nuse = sum(length(v) for v in values(uses); init = 0)
        println("generated ", relpath(CTP_MD, REPO), " (", length(ctypes), " dict types, ", nmac,
                " macros, ", nuse, " struct field uses)")
    end

    changed = annotate_main_doc!(DOCS_MD, refs)
    println("annotated ", changed, " rows in ", relpath(DOCS_MD, REPO))
end

main()
