# HDB_SDK 20260812.1.0 布局 / 枚举 / 常量校验
# 可独立运行（不依赖 CBinding / libclang）：
#   julia test/test_hdb_types.jl
# HDB 段落从 src/FinancialStruct.jl 中 `const HDB_SDK_VERSION` 到模块末尾 `end` 截取后单独求值。
using Test

const SRC = joinpath(@__DIR__, "..", "src", "FinancialStruct.jl")

function load_hdb_section()
    src = read(SRC, String)
    a = findfirst("const HDB_SDK_VERSION", src).start
    b = findlast("\nend", src).start
    s = src[a:b]
    # 去掉末尾的 src/struct/*.jl include 循环（该循环依赖 CBinding 的 @c_str 与 MODULE_ROOT）
    i = findfirst("for file in [\"bar.jl\"", s)
    if i !== nothing
        j = findnext("\nend\n", s, i.start)
        s = s[1:i.start-1] * s[j.stop:end]
    end
    m = Module(:HDBCheck)
    Base.include_string(m, s, SRC)
    return m
end

const F = load_hdb_section()

@testset "HDB_SDK $(F.HDB_SDK_VERSION)" begin
    @test F.HDB_SDK_VERSION == "20260812.1.0"

    @testset "struct sizes / offsets" begin
        @test sizeof(F.HDataField) == 48
        @test sizeof(F.HDataType) == 24616
        @test sizeof(F.HCodeInfo) == 296
        @test sizeof(F.HFunctionInfo) == 12
        @test sizeof(F.HDataItem) == 56
        # symbol index trading_day local_time time_point_seq_no type_id microsecond data
        @test [fieldoffset(F.HDataItem, i) for i in 1:fieldcount(F.HDataItem)] == [0, 24, 28, 32, 40, 44, 46, 48]
        @test fieldtype(F.HDataItem, :type_id) == Int16
        @test fieldtype(F.HDataItem, :microsecond) == Int16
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
        # Julia 类型尺寸与 C 类型名一致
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

    @testset "pack(1) helpers" begin
        @test F.HDATAFRAME_SIZE == 56
        @test [v[1] for v in F.HDATAFRAME_LAYOUT] == [0, 4, 12, 20, 28, 36, 44, 52]
        @test F.HCALCPARAMS_SIZE == 52
        @test [v[1] for v in F.HCALCPARAMS_LAYOUT] == [0, 4, 8, 12, 16, 20, 24, 28, 36, 44]

        buf = zeros(UInt8, F.HDATAFRAME_SIZE); xs = Int64[1, 2]
        GC.@preserve buf xs begin
            p = pointer(buf)
            F.hdataframe_store!(p, (rows_num = 7, local_times = pointer(xs), fields_num = 3))
            nt = F.hdataframe_load(p)
            @test nt.rows_num == 7 && nt.fields_num == 3 && nt.local_times == pointer(xs)
            @test nt.symbol_idxes == C_NULL
            @test reinterpret(Int32, buf[53:56])[1] == 3
            @test reinterpret(UInt64, buf[21:28])[1] == UInt64(pointer(xs))
        end

        cb = zeros(UInt8, F.HCALCPARAMS_SIZE)
        GC.@preserve cb begin
            p = pointer(cb)
            F.hcalcparams_store!(p, (date = 20260812, out_item_id = 5, inner_data = Ptr{UInt8}(UInt64(0x1234))))
            @test reinterpret(Int32, cb[1:4])[1] == 20260812
            @test reinterpret(Int32, cb[25:28])[1] == 5
            @test reinterpret(UInt64, cb[45:52])[1] == 0x1234
            @test F.hcalcparams_load(p).out_item_id == 5
            @test F.hdb_packed_get(F.HCALCPARAMS_LAYOUT, p, :inner_data) == Ptr{UInt8}(UInt64(0x1234))
        end
    end
end
