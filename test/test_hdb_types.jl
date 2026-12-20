# HDB_SDK 20260812.1.0（deps/include/hdb_types.h，经 CBinding 解析）校验
# 在独立临时环境里加载本地源码后运行：julia test/test_hdb_types.jl
using Pkg
using Test

let
    envdir = mktempdir()
    Pkg.activate(envdir; io = devnull)
    Pkg.develop(path = normpath(joinpath(@__DIR__, "..")); io = devnull)
    Pkg.instantiate(; io = devnull)
end

using FinancialStruct
const F = FinancialStruct
const C = F.CBinding

# 从 CBinding 的字段元数据取各字段的字节偏移
function hdb_offsets(T)
    fs = C.fields(C.bitstype(T))
    return [Int(f.parameters[2].parameters[4]) for f in fs.parameters]
end

# CBinding 类型不支持 Base.fieldtype(T, ::Symbol)，按 fieldnames/fieldtypes 元组查
hdb_fieldtype(T, name::Symbol) = fieldtypes(T)[findfirst(==(name), fieldnames(T))]

@testset "HDB_SDK $(F.HDB_SDK_VERSION)" begin
    @testset "structs (CBinding bitstype(c\"struct t_*\"))" begin
        for nm in (:HDataField, :HDataType, :HDataItem, :HCodeInfo,
                   :HFunctionInfo, :HDataFrame, :HCalcParams)
            @test isbitstype(getfield(F, nm))
            @test C.bitstype(getfield(F, nm)) === getfield(F, nm)
        end
        @test sizeof(F.HDataField) == 48
        @test sizeof(F.HDataType) == 24616
        @test sizeof(F.HDataItem) == 56
        @test sizeof(F.HCodeInfo) == 296
        @test sizeof(F.HFunctionInfo) == 12
        @test sizeof(F.HDataFrame) == 56
        @test sizeof(F.HCalcParams) == 52

        @test hdb_offsets(F.HDataField) == [0, 32, 36, 40, 44]
        @test hdb_offsets(F.HDataType) == [0, 32, 36, 24612]
        @test hdb_offsets(F.HDataItem) == [0, 24, 28, 32, 40, 44, 46, 48]
        @test hdb_offsets(F.HCodeInfo) == [0, 24, 28, 32, 288]
        @test hdb_offsets(F.HFunctionInfo) == [0, 4, 8]
        @test hdb_offsets(F.HDataFrame) == [0, 4, 12, 20, 28, 36, 44, 52]
        @test hdb_offsets(F.HCalcParams) == [0, 4, 8, 12, 16, 20, 24, 28, 36, 44]

        @test fieldnames(F.HDataItem) == (:symbol, :index, :trading_day, :local_time,
            :time_point_seq_no, :type_id, :microsecond, :data)
        @test hdb_fieldtype(F.HDataItem, :type_id) == Int16
        @test hdb_fieldtype(F.HDataItem, :microsecond) == Int16
        @test hdb_fieldtype(F.HDataItem, :symbol) == C.Carray{Cchar, 24}
        @test hdb_fieldtype(F.HDataItem, :data) == C.Cptr{C.Cconst{UInt8}}
        @test hdb_fieldtype(F.HDataField, :field_name) == C.Carray{Cchar, 32}
        @test hdb_fieldtype(F.HDataType, :fields) == C.Carray{supertype(F.HDataField), 512}
        @test hdb_fieldtype(F.HCodeInfo, :type_items_nums) == C.Carray{Int32, 64}
        @test hdb_fieldtype(F.HDataFrame, :data) == C.Cptr{C.Cptr{C.Cconst{UInt8}}}
        @test hdb_fieldtype(F.HCalcParams, :in_item_data) == C.Cptr{C.Cconst{UInt8}}
        @test hdb_fieldtype(F.HCalcParams, :out_item_data) == C.Cptr{UInt8}
        @test fieldnames(F.HDataFrame) == (:rows_num, :symbol_idxes, :trading_days, :local_times,
            :time_point_seqs, :data, :field_types, :fields_num)
        @test fieldnames(F.HCalcParams) == (:date, :time, :trading_day, :timestamp, :unit_id,
            :in_item_id, :out_item_id, :in_item_data, :out_item_data, :inner_data)
    end

    @testset "constructors & Cptr interop" begin
        x = F.HDataItem()
        @test x.index == 0 && x.type_id == 0 && x.microsecond == 0

        y = F.HDataItem(symbol = "SH.600000", index = 7, trading_day = 20260812,
                        local_time = Int64(1700000000000), time_point_seq_no = 2,
                        type_id = Int16(3), microsecond = Int16(456))
        @test y.index == 7 && y.trading_day == 20260812 && y.type_id == 3 && y.microsecond == 456
        @test startswith(String(y.symbol), "SH.600000")

        fr = F.HDataFrame(rows_num = 3, fields_num = 1)
        @test fr.rows_num == 3 && fr.fields_num == 1
        cp = F.HCalcParams(date = 20260812, out_item_id = 5)
        @test cp.date == 20260812 && cp.out_item_id == 5 && cp.in_item_id == 0
        @test sizeof(F.HCodeInfo()) == 296
        @test sizeof(F.HDataField()) == 48
        @test sizeof(F.HDataType()) == 24616
        @test sizeof(F.HFunctionInfo()) == 12

        buf = zeros(UInt8, sizeof(F.HDataItem))
        GC.@preserve buf begin
            p = C.Cptr{F.HDataItem}(pointer(buf))
            unsafe_store!(p, y)
            z = unsafe_load(p)
            @test z.index == 7 && z.type_id == 3 && z.microsecond == 456
        end
    end

    @testset "enums" begin
        @test Int(F.HRetCode_ExceedLimit) == -16
        @test Int(F.HRetCode_Continue) == -17
        @test Int(F.HRetCode_ConfigError) == -20
        @test Int(F.HRetCode_ItemNotExist) == -21
        @test Int(F.HRetCode_Busy) == -22
        @test Int.(instances(F.HFileAccFlag)) == (0, 1)
        @test !isdefined(F, :HFileAcc_GenerateIndexFile)
        @test Int(F.HFieldType_ZeroTermULongArray) == 19
        @test Int(F.HFieldType_ShortArray) == 20
        @test Int(F.HFieldType_ZeroTermShortArray) == 21
        @test Int(F.HFieldType_UShortArray) == 22
        @test Int(F.HFieldType_ZeroTermUShortArray) == 23
        @test Int(F.HFieldType_DoubleArray) == 24
        @test Int(F.HFieldType_Binary) == 25
        @test Int.(instances(F.HFieldEncodeOp)) == (0, 1, 2)
        @test Int.(instances(F.HFieldFlag)) == (1,)
        @test Int.(instances(F.HClientCreateFileOption)) == (0, 1, 2)
        @test Int.(instances(F.HClientReadTaskOption)) == (0, 1)
        @test Int.(instances(F.HRingFlushMode)) == (0, 1)
        @test Int.(instances(F.HRingReadStartMode)) == (0, 1, 2)
        @test Int.(instances(F.HRingReadLossPolicy)) == (0, 1)
        @test Int.(instances(F.HClientReadItemsFlag)) == (0, 1)
        @test Int.(instances(F.HCalcStage)) == (0, 1, 2, 3, 4, 5)
        @test Int.(instances(F.HCalcRetCode)) == (0, 1)
    end

    @testset "type_tuple / ctype_tuple" begin
        @test length(F.type_tuple) == length(F.ctype_tuple) == length(instances(F.HFieldType)) == 26
        @test F.type_tuple[Int(F.HFieldType_ShortArray)+1] == Int16
        @test F.type_tuple[Int(F.HFieldType_UShortArray)+1] == UInt16
        @test F.type_tuple[Int(F.HFieldType_DoubleArray)+1] == Float64
        @test F.type_tuple[Int(F.HFieldType_Binary)+1] == UInt8
        @test F.ctype_tuple[Int(F.HFieldType_Binary)+1] == "uint8_t"
        csize = Dict("char"=>1, "int16_t"=>2, "uint16_t"=>2, "int32_t"=>4, "uint32_t"=>4,
                     "int64_t"=>8, "uint64_t"=>8, "float"=>4, "double"=>8, "uint8_t"=>1)
        @test all(sizeof(T) == csize[c] for (T, c) in zip(F.type_tuple, F.ctype_tuple))
    end

    @testset "constants" begin
        @test F.HDB_SDK_VERSION == "20260812.1.0"
        @test (F.HDB_VERSION_MAJOR, F.HDB_VERSION_MINOR, F.HDB_VERSION_PATCH) == (3, 0, 1)
        @test F.HDB_VERSION_STR == "3.0.1"
        @test F.hdb_id_t === UInt64
        @test F.HDB_MAX_FILE_TYPE_NUM == 64
        @test F.HDB_MAX_DATA_FIELD_NUM == 512
        @test F.HDB_MAX_SYMBOL_SIZE == 24
        @test F.HDB_MAX_ITEMDATA_SIZE == 64 * 1024
        @test F.HDB_MAX_DATA_OPT_FIELD_NUM == 62
        @test F.HDB_MAX_CLIENT_FILE_READ_SIZE == 250 * 1024
        @test F.HDB_MAX_CLIENT_FILE_WRITE_SIZE == 250 * 1024
        @test F.HDB_MAX_TYPENAME_SIZE == F.HDB_MAX_TYPENANE_SIZE == 32
        @test F.HDB_MAX_FIELDNAME_SIZE == F.HDB_MAX_FIELDNANE_SIZE == 32
    end

    @testset "Cptr / Ptr round-trip (HDataItem / HDataFrame / HCalcParams)" begin
        item = F.HDataItem(index = 7, type_id = Int16(3), microsecond = Int16(456))
        buf = zeros(UInt8, sizeof(F.HDataItem))
        GC.@preserve buf begin
            # 裸 Ptr 也可用（isbits 类型）
            unsafe_store!(Ptr{F.HDataItem}(pointer(buf)), item)
            pz = unsafe_load(Ptr{F.HDataItem}(pointer(buf)))
            @test pz.index == 7 && pz.type_id == 3 && pz.microsecond == 456
            p = C.Cptr{F.HDataItem}(pointer(buf))
            unsafe_store!(p, item)
            z = unsafe_load(p)
            @test z.index == 7 && z.type_id == 3 && z.microsecond == 456
        end

        fr = F.HDataFrame(rows_num = 3, fields_num = 1)
        buf = zeros(UInt8, sizeof(F.HDataFrame))
        GC.@preserve buf begin
            p = C.Cptr{F.HDataFrame}(pointer(buf))
            unsafe_store!(p, fr)
            z = unsafe_load(p)
            @test z.rows_num == 3 && z.fields_num == 1
            @test reinterpret(Int32, buf[1:4])[1] == 3
            @test reinterpret(Int32, buf[53:56])[1] == 1
        end

        cp = F.HCalcParams(date = 20260812, out_item_id = 5)
        buf = zeros(UInt8, sizeof(F.HCalcParams))
        GC.@preserve buf begin
            p = C.Cptr{F.HCalcParams}(pointer(buf))
            unsafe_store!(p, cp)
            z = unsafe_load(p)
            @test z.date == 20260812 && z.out_item_id == 5
            @test reinterpret(Int32, buf[1:4])[1] == 20260812
            @test reinterpret(Int32, buf[25:28])[1] == 5
        end
    end

    @testset "enum docstrings" begin
        meta = Base.Docs.meta(F)
        enums = (:HRetCode, :HFileAccFlag, :HFieldType, :HFieldEncodeOp, :HFieldFlag,
                 :HClientCreateFileOption, :HClientReadTaskOption, :HRingFlushMode,
                 :HRingReadStartMode, :HRingReadLossPolicy, :HClientReadItemsFlag,
                 :HCalcStage, :HCalcRetCode)
        for nm in enums
            @test haskey(meta, Base.Docs.Binding(F, nm))
        end
        docstr = string(meta[Base.Docs.Binding(F, :HRetCode)])
        @test occursin("HRetCode_Continue = -17", docstr)
        @test occursin("读取内存文件时暂时没有更多的数据可以读取", docstr)

        # 非 HDB（md_def.h / trade_def.h）的 CBinding C 枚举：类型别名 + 成员常量 + docstring
        @test Int(F.OrderStatus_New) == 2
        @test Int(F.OrderStatus_Rejected) == 9
        @test Int(F.OrderSide_Short_Open) == 5
        @test Int(F.MarketID_CFFEX) == 3
        @test Int(F.MDTickType_FuturesTick) == 2
        @test F.OrderStatus_New isa F.OrderStatus
        for nm in (:OrderStatus, :OrderStatus_New, :OrderSide, :OrderSide_Long_Open, :MarketId, :MDTickType)
            @test haskey(meta, Base.Docs.Binding(F, nm))
        end
        @test occursin("订单已报", string(meta[Base.Docs.Binding(F, :OrderStatus_New)]))
        @test occursin("期货、期权多头开仓", string(meta[Base.Docs.Binding(F, :OrderSide_Long_Open)]))
    end

    @testset "constants.jl (const X = c\"X\" from all deps headers)" begin
        # 宏常量
        @test F.LEN_ID == 32
        @test F.OM_LEN_ID == 64
        @test F.MARKET_SH == "SH"
        @test F.HDB_VERSION_MAJOR == 3
        @test F.HDB_VERSION_STR == "3.0.1"
        @test F.THOST_FTDC_D_Buy == '0'
        @test F.THOST_FTDC_ICT_IDCard == '1'
        # typedef
        @test F.hdb_id_t === UInt64
        @test F.TThostFtdcDirectionType === Int8
        @test F.TThostFtdcPriceType === Float64
        # enum 类型与成员
        @test F.HRetCode <: C.Cenum
        @test Int(F.HRetCode_OK) == 0
        @test F.HFieldType_Binary == F.HFieldType(25)
        @test F.THOST_TE_RESUME_TYPE isa Type
        @test Int(F.THOST_TERT_NONE) == 3
        # 手工补充的常量
        @test F.TB_EXT_LEVELS == 10
        @test Int(F.HClientReadItems_NoWait) == 1
        # 生成的常量都不与手写名字冲突、无重复定义
        src = read(joinpath(@__DIR__, "..", "src", "constants.jl"), String)
        names_c = [String(m.captures[1]) for m in eachmatch(r"(?m)^const\s+([A-Za-z_]\w*)\s*=", src)]
        @test length(names_c) == length(unique(names_c))
        @test all(n -> isdefined(F, Symbol(n)), names_c)
    end
end
