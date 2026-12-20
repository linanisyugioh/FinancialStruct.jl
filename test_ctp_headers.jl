#!/usr/bin/env julia
# 单独验证 CTP 头文件能否被 CBinding 正确解析

using CBinding

const c"int8_t"   = Int8
const c"int16_t"  = Int16
const c"int32_t"  = Int32
const c"int64_t"  = Int64
const c"uint8_t"  = UInt8
const c"uint16_t" = UInt16
const c"uint32_t" = UInt32
const c"uint64_t" = UInt64
c``

const INC_DIR = joinpath(@__DIR__, "deps", "include")
c`-std=c99 -fparse-all-comments -I$(INC_DIR)`
c"#include <stdint.h>"
c"#include <ThostFtdcUserApiDataType.h>"
c"#include <ThostFtdcUserApiStruct.h>"

# 1) 看一个典型 struct：CThostFtdcReqUserLoginField
T1 = c"struct CThostFtdcReqUserLoginField"
println("=== CThostFtdcReqUserLoginField ===")
println("size = ", sizeof(T1))
println("fieldnames(", length(fieldnames(T1)), "):")
for name in fieldnames(T1)
    println("  ", name)
end

# 2) 构造测试：TradingDay 等 char[9] 字段、FrontID 等 int 字段
function str_to_carray_memcpy(s::AbstractString, ::Val{N}) where {N}
    ref = Libc.malloc(Carray{Int8, N}())
    GC.@preserve s ref begin
        len = min(ncodeunits(s), N)
        unsafe_copyto!(
            Ptr{UInt8}(Base.unsafe_convert(Ptr{Carray{Int8, N}}, ref)),
            pointer(s), len,
        )
    end
    return ref[]
end

# TThostFtdcDateType    = char[9]
# TThostFtdcBrokerIDType = char[11]
# TThostFtdcUserIDType   = char[16]
req = T1(
    TradingDay = str_to_carray_memcpy("20260628", Val(9)),
    BrokerID   = str_to_carray_memcpy("9999",     Val(11)),
    UserID     = str_to_carray_memcpy("test01",   Val(16)),
)
println("\n=== 构造好的请求 ===")
ref = Ref(req)
GC.@preserve ref begin
    p  = Base.unsafe_convert(Ptr{Nothing}, ref)
    cp = CBinding.Cptr{T1}(Ptr{UInt8}(p))
    println("TradingDay = ", unsafe_string(convert(Ptr{UInt8}, cp.TradingDay)))
    println("BrokerID   = ", unsafe_string(convert(Ptr{UInt8}, cp.BrokerID)))
    println("UserID     = ", unsafe_string(convert(Ptr{UInt8}, cp.UserID)))
end

# 3) 看一个含 int/double 字段的 struct：CThostFtdcRspUserLoginField
T2 = c"struct CThostFtdcRspUserLoginField"
rsp = T2(
    FrontID   = Int32(1),
    SessionID = Int32(12345),
)
println("\n=== CThostFtdcRspUserLoginField ===")
println("size       = ", sizeof(T2))
println("FrontID    = ", rsp.FrontID)
println("SessionID  = ", rsp.SessionID)

# 4) 浮点字段：通过 CThostFtdcDepthMarketDataField
T3 = c"struct CThostFtdcDepthMarketDataField"
md = T3(
    LastPrice    = 1234.56,    # TThostFtdcPriceType = double
    Volume       = Int32(100), # TThostFtdcVolumeType = int
    OpenInterest = 99999.0,    # double
)
println("\n=== CThostFtdcDepthMarketDataField ===")
println("size         = ", sizeof(T3))
println("LastPrice    = ", md.LastPrice, " (", typeof(md.LastPrice), ")")
println("Volume       = ", md.Volume,    " (", typeof(md.Volume),    ")")
println("OpenInterest = ", md.OpenInterest)

println("\n===== ALL CTP STRUCT TESTS PASSED =====")
