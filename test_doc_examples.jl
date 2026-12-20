#!/usr/bin/env julia
# 验证 docs/src/FinancialStruct说明文件.md 中所有可独立运行的示例。
# 直接使用全局环境中已安装的 FinancialStruct。

println("===== [0] 加载模块 =====")
using FinancialStruct
using CBinding
println("FinancialStruct & CBinding loaded")

# ------------------------------------------------------------------
println("\n===== [1] 通过 kwargs 构造 cOrder（不含 char 字段） =====")
# 注意：OrderStatus_New 等枚举常量未导出为裸名，项目里直接用整数字面量
# (OrderStatus_New = 2，定义见 deps/include/trade_def.h)
order = FinancialStruct.cOrder(
    order_status = Int16(2),              # OrderStatus_New
    volume       = Int32(1000),
    price        = UInt64(1_2345_0000),
)
@info "订单" status=order.order_status volume=order.volume price=order.price
@assert order.order_status == Int16(2)
@assert order.volume == Int32(1000)
@assert order.price == UInt64(1_2345_0000)
println("✓ kwargs 构造 OK")

# ------------------------------------------------------------------
println("\n===== [2] str_to_carray_memcpy + 构造带 char 字段的 cOrder =====")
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

order2 = FinancialStruct.cOrder(
    symbol       = str_to_carray_memcpy("SH.600000", Val(32)),
    cl_order_id  = str_to_carray_memcpy("cli-001",   Val(32)),
    volume       = Int32(100),
    price        = UInt64(10_5000),
)
@info "订单2" volume=order2.volume price=order2.price
@assert order2.volume == Int32(100)
@assert order2.price == UInt64(10_5000)
println("✓ str_to_carray_memcpy + char 字段构造 OK")

# 验证 char 字段读取
ref2 = Ref(order2)
GC.@preserve ref2 begin
    p = Base.unsafe_convert(Ptr{FinancialStruct.cOrder}, ref2)
    cp = CBinding.Cptr{FinancialStruct.cOrder}(p)
    s = unsafe_string(convert(Ptr{UInt8}, cp.symbol))
    println("  cp.symbol => \"$s\"")
    @assert s == "SH.600000"
    s2 = unsafe_string(convert(Ptr{UInt8}, cp.cl_order_id))
    println("  cp.cl_order_id => \"$s2\"")
    @assert s2 == "cli-001"
end
println("✓ char 字段读取（通过 Cptr）OK")

# ------------------------------------------------------------------
println("\n===== [3] 基于已有值 复制+更新 =====")
order3 = FinancialStruct.cOrder(order2;
    volume = order2.volume + Int32(100),
)
@info "复制+更新" old=order2.volume new=order3.volume
@assert order3.volume == Int32(200)
@assert order3.price == order2.price
# char 字段也保留
ref3 = Ref(order3)
GC.@preserve ref3 begin
    p = Base.unsafe_convert(Ptr{FinancialStruct.cOrder}, ref3)
    cp = CBinding.Cptr{FinancialStruct.cOrder}(p)
    s = unsafe_string(convert(Ptr{UInt8}, cp.symbol))
    @assert s == "SH.600000"
end
println("✓ 函数式更新 OK（字段独立、char 字段保留）")

# ------------------------------------------------------------------
println("\n===== [4] cOmOrder kwargs 构造（ema.jl 真实场景）=====")
omorder = FinancialStruct.cOmOrder(
    order_id    = str_to_carray_memcpy("pos_order",          Val(64)),
    strategy_id = str_to_carray_memcpy("EMA_CFFEX.IC_1_3_12", Val(32)),
    run_id      = str_to_carray_memcpy("S-CTP-TEST1",        Val(64)),
    account_id  = str_to_carray_memcpy("1086001286",         Val(64)),
    cl_order_id = str_to_carray_memcpy("pos_order_id",       Val(32)),
    code        = str_to_carray_memcpy("CFFEX.IC2606",       Val(32)),
    product     = str_to_carray_memcpy("IC",                 Val(32)),
    security    = str_to_carray_memcpy("中金所IC",             Val(64)),
    oper_date    = 20260521,
    account_type = 2,
    status       = 4,
    side         = 5,
    volume       = 4,
    price        = 85122000,
    contract_multiply = 200,
    filled_volume     = 4,
    filled_turnover   = 68100796800,
)
@info "cOmOrder" volume=omorder.volume price=omorder.price status=omorder.status
@assert omorder.volume == 4
@assert omorder.price == 85122000
@assert omorder.status == 4
println("✓ cOmOrder 构造 OK")

# ------------------------------------------------------------------
println("\n===== [5] 价格倍数转换 =====")
const PRICE_SCALE = 10_000
order_p = FinancialStruct.cOrder(
    price = UInt64(round(12.345 * PRICE_SCALE)),
)
price_yuan = order_p.price / PRICE_SCALE
@info "价格" raw=order_p.price yuan=price_yuan
@assert order_p.price == UInt64(123450)
@assert price_yuan ≈ 12.345
println("✓ 价格倍数转换 OK")

# ------------------------------------------------------------------
println("\n===== [6] on_trade 回调函数声明（语法 + @cfunction）=====")
import FinancialStruct.cFuOrder as cOrderAlias
import FinancialStruct.cFuTrade as cTradeAlias
using FinancialStruct: cFuturesTickData

function on_trade_demo(Ptrade::Cptr{cTradeAlias}, user_data::Ptr{Cvoid})::Cvoid
    trade    = unsafe_load(Ptrade)
    symbol   = unsafe_string(convert(Ptr{UInt8}, Ptrade.symbol))
    order_id = unsafe_string(convert(Ptr{UInt8}, Ptrade.order_id))
    println("  trade: symbol=$symbol order_id=$order_id price=$(trade.price) volume=$(trade.volume)")
    nothing
end

on_trade_c = @cfunction(on_trade_demo, Cvoid, (Cptr{cTradeAlias}, Ptr{Cvoid}))
println("  on_trade_demo @cfunction ptr = $on_trade_c")

function on_futures_tick_demo(tickdata::Cptr{cFuturesTickData}, user_data::Ptr{Cvoid})::Cvoid
    symbol = unsafe_string(convert(Ptr{UInt8}, tickdata.symbol))
    ftick  = unsafe_load(tickdata)
    last_price = ftick.match
    ask_price  = ftick.ask_price[1]
    bid_price  = ftick.bid_price[1]
    println("  tick: symbol=$symbol last=$last_price ask1=$ask_price bid1=$bid_price")
    nothing
end
on_tick_c = @cfunction(on_futures_tick_demo, Cvoid, (Cptr{cFuturesTickData}, Ptr{Cvoid}))
println("  on_futures_tick_demo @cfunction ptr = $on_tick_c")

# 通过构造再装回 Ref，确实能把刚定义的回调跑一次
trade_val = cTradeAlias(
    symbol   = str_to_carray_memcpy("CFFEX.IC2606", Val(32)),
    order_id = str_to_carray_memcpy("oid-42",       Val(32)),
    price    = Int64(85122000),
    volume   = Int32(4),
)
ref_t = Ref(trade_val)
GC.@preserve ref_t begin
    p   = Base.unsafe_convert(Ptr{cTradeAlias}, ref_t)
    cp  = CBinding.Cptr{cTradeAlias}(p)
    on_trade_demo(cp, C_NULL)
end
println("✓ 回调函数 + @cfunction OK")

# ------------------------------------------------------------------
println("\n===== [7] cAccountFundtable 构造（ema.jl 真实场景）=====")
account = FinancialStruct.cAccountFundtable(
    run_id               = str_to_carray_memcpy("S-CTP-TEST1", Val(64)),
    account_id           = str_to_carray_memcpy("1086001286",  Val(64)),
    account_type         = 2,
    currency             = 0,
    account_start_cash   = Int64(100_000_000) * 10_000,
    account_cash         = Int64(100_000_000) * 10_000,
    account_start_equity = Int64(100_000_000) * 10_000,
    account_equity       = Int64(100_000_000) * 10_000,
)
@info "cAccountFundtable" cash=account.account_cash equity=account.account_equity
@assert account.account_type == 2
@assert account.account_cash == Int64(100_000_000) * 10_000
println("✓ cAccountFundtable OK")

# ------------------------------------------------------------------
println("\n===== [8] read(io, T) 读 HDB 记录 =====")
T_BAR = FinancialStruct.SecurityKdata
println("  sizeof(T_BAR) = $(sizeof(T_BAR))")

mktemp() do path, io
    rec = T_BAR(
        date  = UInt32(20260628),
        time  = Int32(93000),
        close = Int64(12345),
    )
    # CBinding 的实例本身就是 isbits，把它包成 Ref 然后用 Base.unsafe_convert(Ptr{UInt8}, …)
    # 取裸字节后写文件
    ref_rec = Ref(rec)
    bytes = Vector{UInt8}(undef, sizeof(T_BAR))
    GC.@preserve ref_rec bytes begin
        src = Base.unsafe_convert(Ptr{Nothing}, ref_rec)
        unsafe_copyto!(pointer(bytes), Ptr{UInt8}(src), sizeof(T_BAR))
    end
    write(io, bytes)
    flush(io)
    close(io)

    open(path, "r") do rio
        while !eof(rio)
            bar = read(rio, T_BAR)
            println("  bar: date=$(bar.date) time=$(bar.time) close=$(bar.close)")
            @assert bar.date == 20260628
            @assert bar.time == 93000
            @assert bar.close == 12345
        end
    end
end
println("✓ read(io, T) 读取 HDB 记录 OK")

# ------------------------------------------------------------------
println("\n===== [9] 集合常量遍历 =====")
for T in FinancialStruct.marketdata
    println("  $(string(T))  size=$(sizeof(T))")
end
@assert length(FinancialStruct.marketdata) == 12
println("✓ marketdata 集合 OK")

println("\n===== ALL EXAMPLES PASSED =====")
