# 由 scripts/gen_enum_docs.jl 自动生成，请勿手工编辑。
# 枚举 docstring：手写 @enum 直接挂 docstring；CBinding 生成的 C 枚举补类型/成员别名并挂 docstring。
# 成员含义来自 deps/include/*.h 注释。

const MDTickType = c"enum MDTickType"
@doc """
    MDTickType

`const MDTickType = c"enum MDTickType"`（CBinding 生成的 C 枚举）

Tick数据类型定义

- `MDTickType_SecurityTick = 0`：证券tick
- `MDTickType_IndexTick = 1`：指数Tick
- `MDTickType_FuturesTick = 2`：期货tick
- `MDTickType_OptionsTick = 3`：期权tick
- `MDTickType_TickByTick = 4`：逐笔数据
- `MDTickType_OrderQueue = 5`：委托队列
- `MDTickType_SecurityKdata = 6`：证券k线数据
""" MDTickType

const MDTickType_SecurityTick = c"MDTickType_SecurityTick"
@doc """
`MDTickType_SecurityTick = 0`：证券tick
""" MDTickType_SecurityTick
const MDTickType_IndexTick = c"MDTickType_IndexTick"
@doc """
`MDTickType_IndexTick = 1`：指数Tick
""" MDTickType_IndexTick
const MDTickType_FuturesTick = c"MDTickType_FuturesTick"
@doc """
`MDTickType_FuturesTick = 2`：期货tick
""" MDTickType_FuturesTick
const MDTickType_OptionsTick = c"MDTickType_OptionsTick"
@doc """
`MDTickType_OptionsTick = 3`：期权tick
""" MDTickType_OptionsTick
const MDTickType_TickByTick = c"MDTickType_TickByTick"
@doc """
`MDTickType_TickByTick = 4`：逐笔数据
""" MDTickType_TickByTick
const MDTickType_OrderQueue = c"MDTickType_OrderQueue"
@doc """
`MDTickType_OrderQueue = 5`：委托队列
""" MDTickType_OrderQueue
const MDTickType_SecurityKdata = c"MDTickType_SecurityKdata"
@doc """
`MDTickType_SecurityKdata = 6`：证券k线数据
""" MDTickType_SecurityKdata

const MarketId = c"enum MarketId"
@doc """
    MarketId

`const MarketId = c"enum MarketId"`（CBinding 生成的 C 枚举）

交易市场枚举

- `MarketID_Null = 0`
- `MarketID_SH = 1`
- `MarketID_SZ = 2`
- `MarketID_CFFEX = 3`
- `MarketID_CZCE = 4`
- `MarketID_DCE = 5`
- `MarketID_SHFE = 6`
- `MarketID_HK = 7`
- `MarketID_SGE = 8`
- `MarketID_CFETS = 9`
- `MarketID_SHOP = 10`
- `MarketID_SZOP = 11`
""" MarketId

const MarketID_Null = c"MarketID_Null"
@doc """
`MarketID_Null = 0`
""" MarketID_Null
const MarketID_SH = c"MarketID_SH"
@doc """
`MarketID_SH = 1`
""" MarketID_SH
const MarketID_SZ = c"MarketID_SZ"
@doc """
`MarketID_SZ = 2`
""" MarketID_SZ
const MarketID_CFFEX = c"MarketID_CFFEX"
@doc """
`MarketID_CFFEX = 3`
""" MarketID_CFFEX
const MarketID_CZCE = c"MarketID_CZCE"
@doc """
`MarketID_CZCE = 4`
""" MarketID_CZCE
const MarketID_DCE = c"MarketID_DCE"
@doc """
`MarketID_DCE = 5`
""" MarketID_DCE
const MarketID_SHFE = c"MarketID_SHFE"
@doc """
`MarketID_SHFE = 6`
""" MarketID_SHFE
const MarketID_HK = c"MarketID_HK"
@doc """
`MarketID_HK = 7`
""" MarketID_HK
const MarketID_SGE = c"MarketID_SGE"
@doc """
`MarketID_SGE = 8`
""" MarketID_SGE
const MarketID_CFETS = c"MarketID_CFETS"
@doc """
`MarketID_CFETS = 9`
""" MarketID_CFETS
const MarketID_SHOP = c"MarketID_SHOP"
@doc """
`MarketID_SHOP = 10`
""" MarketID_SHOP
const MarketID_SZOP = c"MarketID_SZOP"
@doc """
`MarketID_SZOP = 11`
""" MarketID_SZOP

const OrderStatus = c"enum OrderStatus"
@doc """
    OrderStatus

`const OrderStatus = c"enum OrderStatus"`（CBinding 生成的 C 枚举）

订单状态定义

- `OrderStatus_PendingNew = 1`：订单待报
- `OrderStatus_New = 2`：订单已报
- `OrderStatus_PartiallyFilled = 3`：订单部分成交
- `OrderStatus_Filled = 4`：订单全部成交
- `OrderStatus_PendingCancel = 5`：撤单待报
- `OrderStatus_Canceling = 6`：已报待撤
- `OrderStatus_CancelFilled = 7`：订单已撤销
- `OrderStatus_PartiallyCanceled = 8`：部成部撤
- `OrderStatus_Rejected = 9`：订单已拒绝
""" OrderStatus

const OrderStatus_PendingNew = c"OrderStatus_PendingNew"
@doc """
`OrderStatus_PendingNew = 1`：订单待报
""" OrderStatus_PendingNew
const OrderStatus_New = c"OrderStatus_New"
@doc """
`OrderStatus_New = 2`：订单已报
""" OrderStatus_New
const OrderStatus_PartiallyFilled = c"OrderStatus_PartiallyFilled"
@doc """
`OrderStatus_PartiallyFilled = 3`：订单部分成交
""" OrderStatus_PartiallyFilled
const OrderStatus_Filled = c"OrderStatus_Filled"
@doc """
`OrderStatus_Filled = 4`：订单全部成交
""" OrderStatus_Filled
const OrderStatus_PendingCancel = c"OrderStatus_PendingCancel"
@doc """
`OrderStatus_PendingCancel = 5`：撤单待报
""" OrderStatus_PendingCancel
const OrderStatus_Canceling = c"OrderStatus_Canceling"
@doc """
`OrderStatus_Canceling = 6`：已报待撤
""" OrderStatus_Canceling
const OrderStatus_CancelFilled = c"OrderStatus_CancelFilled"
@doc """
`OrderStatus_CancelFilled = 7`：订单已撤销
""" OrderStatus_CancelFilled
const OrderStatus_PartiallyCanceled = c"OrderStatus_PartiallyCanceled"
@doc """
`OrderStatus_PartiallyCanceled = 8`：部成部撤
""" OrderStatus_PartiallyCanceled
const OrderStatus_Rejected = c"OrderStatus_Rejected"
@doc """
`OrderStatus_Rejected = 9`：订单已拒绝
""" OrderStatus_Rejected

const OrderType = c"enum OrderType"
@doc """
    OrderType

`const OrderType = c"enum OrderType"`（CBinding 生成的 C 枚举）

订单类型定义

- `OrderType_LMT = 1`：限价委托
- `OrderType_BOC = 2`：对手方最优价格，深圳证券交易所
- `OrderType_BOP = 3`：本方最优价格，深圳证券交易所
- `OrderType_B5TC = 4`：最优五档剩余转撤销，上海/深圳证券交易所
- `OrderType_B5TL = 5`：最优五档剩余转限价，上海证券交易所
- `OrderType_IOC = 6`：即时成交剩余转撤销，深圳证券交易所
- `OrderType_AON = 7`：全额成交或撤销，深圳证券交易所
- `OrderType_ALMT = 9`：竞价限价，香港证券交易所
- `OrderType_ELMT = 10`：增强限价，香港证券交易所
- `OrderType_OLMT = 11`：零股限价，香港证券交易所
""" OrderType

const OrderType_LMT = c"OrderType_LMT"
@doc """
`OrderType_LMT = 1`：限价委托
""" OrderType_LMT
const OrderType_BOC = c"OrderType_BOC"
@doc """
`OrderType_BOC = 2`：对手方最优价格，深圳证券交易所
""" OrderType_BOC
const OrderType_BOP = c"OrderType_BOP"
@doc """
`OrderType_BOP = 3`：本方最优价格，深圳证券交易所
""" OrderType_BOP
const OrderType_B5TC = c"OrderType_B5TC"
@doc """
`OrderType_B5TC = 4`：最优五档剩余转撤销，上海/深圳证券交易所
""" OrderType_B5TC
const OrderType_B5TL = c"OrderType_B5TL"
@doc """
`OrderType_B5TL = 5`：最优五档剩余转限价，上海证券交易所
""" OrderType_B5TL
const OrderType_IOC = c"OrderType_IOC"
@doc """
`OrderType_IOC = 6`：即时成交剩余转撤销，深圳证券交易所
""" OrderType_IOC
const OrderType_AON = c"OrderType_AON"
@doc """
`OrderType_AON = 7`：全额成交或撤销，深圳证券交易所
""" OrderType_AON
const OrderType_ALMT = c"OrderType_ALMT"
@doc """
`OrderType_ALMT = 9`：竞价限价，香港证券交易所
""" OrderType_ALMT
const OrderType_ELMT = c"OrderType_ELMT"
@doc """
`OrderType_ELMT = 10`：增强限价，香港证券交易所
""" OrderType_ELMT
const OrderType_OLMT = c"OrderType_OLMT"
@doc """
`OrderType_OLMT = 11`：零股限价，香港证券交易所
""" OrderType_OLMT

const OrderSide = c"enum OrderSide"
@doc """
    OrderSide

`const OrderSide = c"enum OrderSide"`（CBinding 生成的 C 枚举）

买卖方向定义

- `OrderSide_Bid = 1`：证券、基金、债券普通买入
- `OrderSide_Ask = 2`：证券、基金、债券普通卖出
- `OrderSide_Long_Open = 3`：期货、期权多头开仓
- `OrderSide_Long_Close = 4`：期货、期权多头平仓
- `OrderSide_Short_Open = 5`：期货、期权空头开仓
- `OrderSide_Short_Close = 6`：期货、期权空头平仓
- `OrderSide_Today_Long_Close = 8`：上期所期货今仓多头平仓
- `OrderSide_Today_Short_Close = 10`：上期所期货今仓空头平仓
- `OrderSide_PreDay_Long_Close = 11`：上期所期货昨仓多头平仓
- `OrderSide_PreDay_Short_Close = 12`：上期所期货昨仓空头平仓
- `OrderSide_Margin_Bid = 13`：证券、基金、债券融资买入
- `OrderSide_Margin_Ask = 14`：证券、基金、债券融券卖出
- `OrderSide_Short_CoveredOpen = 15`：期权备兑开仓
- `OrderSide_Short_CoveredClose = 16`：期权备兑平仓
- `OrderSide_ETF_Create = 17`：ETF申购
- `OrderSide_ETF_Redeem = 18`：ETF赎回
- `OrderSide_Reverse_Repurchase = 19`：逆回购
- `OrderSide_Margin_PayBack_Sell = 20`：买券还券
- `OrderSide_Margin_PayBack_Buy = 21`：卖券还款
- `OrderSide_Margin_PayBack_Stock = 22`：现券还券
- `OrderSide_Margin_PayBack_Cash = 23`：直接还款
- `OrderSide_Margin_MortgageIn = 24`：担保品转入
- `OrderSide_Margin_MortgageOut = 25`：担保品转出
- `OrderSide_Repurchase = 26`：正回购
- `OrderSide_IPO_Bid = 27`：新股申购
- `OrderSide_AHFPT_Bid = 28`：科创板盘后定价买入
- `OrderSide_AHFPT_Ask = 29`：科创板盘后定价卖出
- `OrderSide_Margin_MoreStockTrans = 30`：余券划转
- `OrderSide_Allotment_Shares = 31`：配股认购
- `OrderSide_ETF_Create_OTC = 33`：场外ETF申购
- `OrderSide_ETF_Redeem_OTC = 34`：场外ETF赎回
- `OrderSide_Bond_Swap = 35`：债券转股
- `OrderSide_Bond_Sell_Back = 36`：债券回售
- `OrderSide_Pledge_In = 37`：质押式回购入库
- `OrderSide_Pledge_Out = 38`：质押式回购出库
""" OrderSide

const OrderSide_Bid = c"OrderSide_Bid"
@doc """
`OrderSide_Bid = 1`：证券、基金、债券普通买入
""" OrderSide_Bid
const OrderSide_Ask = c"OrderSide_Ask"
@doc """
`OrderSide_Ask = 2`：证券、基金、债券普通卖出
""" OrderSide_Ask
const OrderSide_Long_Open = c"OrderSide_Long_Open"
@doc """
`OrderSide_Long_Open = 3`：期货、期权多头开仓
""" OrderSide_Long_Open
const OrderSide_Long_Close = c"OrderSide_Long_Close"
@doc """
`OrderSide_Long_Close = 4`：期货、期权多头平仓
""" OrderSide_Long_Close
const OrderSide_Short_Open = c"OrderSide_Short_Open"
@doc """
`OrderSide_Short_Open = 5`：期货、期权空头开仓
""" OrderSide_Short_Open
const OrderSide_Short_Close = c"OrderSide_Short_Close"
@doc """
`OrderSide_Short_Close = 6`：期货、期权空头平仓
""" OrderSide_Short_Close
const OrderSide_Today_Long_Close = c"OrderSide_Today_Long_Close"
@doc """
`OrderSide_Today_Long_Close = 8`：上期所期货今仓多头平仓
""" OrderSide_Today_Long_Close
const OrderSide_Today_Short_Close = c"OrderSide_Today_Short_Close"
@doc """
`OrderSide_Today_Short_Close = 10`：上期所期货今仓空头平仓
""" OrderSide_Today_Short_Close
const OrderSide_PreDay_Long_Close = c"OrderSide_PreDay_Long_Close"
@doc """
`OrderSide_PreDay_Long_Close = 11`：上期所期货昨仓多头平仓
""" OrderSide_PreDay_Long_Close
const OrderSide_PreDay_Short_Close = c"OrderSide_PreDay_Short_Close"
@doc """
`OrderSide_PreDay_Short_Close = 12`：上期所期货昨仓空头平仓
""" OrderSide_PreDay_Short_Close
const OrderSide_Margin_Bid = c"OrderSide_Margin_Bid"
@doc """
`OrderSide_Margin_Bid = 13`：证券、基金、债券融资买入
""" OrderSide_Margin_Bid
const OrderSide_Margin_Ask = c"OrderSide_Margin_Ask"
@doc """
`OrderSide_Margin_Ask = 14`：证券、基金、债券融券卖出
""" OrderSide_Margin_Ask
const OrderSide_Short_CoveredOpen = c"OrderSide_Short_CoveredOpen"
@doc """
`OrderSide_Short_CoveredOpen = 15`：期权备兑开仓
""" OrderSide_Short_CoveredOpen
const OrderSide_Short_CoveredClose = c"OrderSide_Short_CoveredClose"
@doc """
`OrderSide_Short_CoveredClose = 16`：期权备兑平仓
""" OrderSide_Short_CoveredClose
const OrderSide_ETF_Create = c"OrderSide_ETF_Create"
@doc """
`OrderSide_ETF_Create = 17`：ETF申购
""" OrderSide_ETF_Create
const OrderSide_ETF_Redeem = c"OrderSide_ETF_Redeem"
@doc """
`OrderSide_ETF_Redeem = 18`：ETF赎回
""" OrderSide_ETF_Redeem
const OrderSide_Reverse_Repurchase = c"OrderSide_Reverse_Repurchase"
@doc """
`OrderSide_Reverse_Repurchase = 19`：逆回购
""" OrderSide_Reverse_Repurchase
const OrderSide_Margin_PayBack_Sell = c"OrderSide_Margin_PayBack_Sell"
@doc """
`OrderSide_Margin_PayBack_Sell = 20`：买券还券
""" OrderSide_Margin_PayBack_Sell
const OrderSide_Margin_PayBack_Buy = c"OrderSide_Margin_PayBack_Buy"
@doc """
`OrderSide_Margin_PayBack_Buy = 21`：卖券还款
""" OrderSide_Margin_PayBack_Buy
const OrderSide_Margin_PayBack_Stock = c"OrderSide_Margin_PayBack_Stock"
@doc """
`OrderSide_Margin_PayBack_Stock = 22`：现券还券
""" OrderSide_Margin_PayBack_Stock
const OrderSide_Margin_PayBack_Cash = c"OrderSide_Margin_PayBack_Cash"
@doc """
`OrderSide_Margin_PayBack_Cash = 23`：直接还款
""" OrderSide_Margin_PayBack_Cash
const OrderSide_Margin_MortgageIn = c"OrderSide_Margin_MortgageIn"
@doc """
`OrderSide_Margin_MortgageIn = 24`：担保品转入
""" OrderSide_Margin_MortgageIn
const OrderSide_Margin_MortgageOut = c"OrderSide_Margin_MortgageOut"
@doc """
`OrderSide_Margin_MortgageOut = 25`：担保品转出
""" OrderSide_Margin_MortgageOut
const OrderSide_Repurchase = c"OrderSide_Repurchase"
@doc """
`OrderSide_Repurchase = 26`：正回购
""" OrderSide_Repurchase
const OrderSide_IPO_Bid = c"OrderSide_IPO_Bid"
@doc """
`OrderSide_IPO_Bid = 27`：新股申购
""" OrderSide_IPO_Bid
const OrderSide_AHFPT_Bid = c"OrderSide_AHFPT_Bid"
@doc """
`OrderSide_AHFPT_Bid = 28`：科创板盘后定价买入
""" OrderSide_AHFPT_Bid
const OrderSide_AHFPT_Ask = c"OrderSide_AHFPT_Ask"
@doc """
`OrderSide_AHFPT_Ask = 29`：科创板盘后定价卖出
""" OrderSide_AHFPT_Ask
const OrderSide_Margin_MoreStockTrans = c"OrderSide_Margin_MoreStockTrans"
@doc """
`OrderSide_Margin_MoreStockTrans = 30`：余券划转
""" OrderSide_Margin_MoreStockTrans
const OrderSide_Allotment_Shares = c"OrderSide_Allotment_Shares"
@doc """
`OrderSide_Allotment_Shares = 31`：配股认购
""" OrderSide_Allotment_Shares
const OrderSide_ETF_Create_OTC = c"OrderSide_ETF_Create_OTC"
@doc """
`OrderSide_ETF_Create_OTC = 33`：场外ETF申购
""" OrderSide_ETF_Create_OTC
const OrderSide_ETF_Redeem_OTC = c"OrderSide_ETF_Redeem_OTC"
@doc """
`OrderSide_ETF_Redeem_OTC = 34`：场外ETF赎回
""" OrderSide_ETF_Redeem_OTC
const OrderSide_Bond_Swap = c"OrderSide_Bond_Swap"
@doc """
`OrderSide_Bond_Swap = 35`：债券转股
""" OrderSide_Bond_Swap
const OrderSide_Bond_Sell_Back = c"OrderSide_Bond_Sell_Back"
@doc """
`OrderSide_Bond_Sell_Back = 36`：债券回售
""" OrderSide_Bond_Sell_Back
const OrderSide_Pledge_In = c"OrderSide_Pledge_In"
@doc """
`OrderSide_Pledge_In = 37`：质押式回购入库
""" OrderSide_Pledge_In
const OrderSide_Pledge_Out = c"OrderSide_Pledge_Out"
@doc """
`OrderSide_Pledge_Out = 38`：质押式回购出库
""" OrderSide_Pledge_Out

const PositionSide = c"enum PositionSide"
@doc """
    PositionSide

`const PositionSide = c"enum PositionSide"`（CBinding 生成的 C 枚举）

持仓类型

- `PositionSide_Long = 1`：多仓
- `PositionSide_Short = 2`：空仓
- `PositionSide_Short_Covered = 3`：备兑空仓
""" PositionSide

const PositionSide_Long = c"PositionSide_Long"
@doc """
`PositionSide_Long = 1`：多仓
""" PositionSide_Long
const PositionSide_Short = c"PositionSide_Short"
@doc """
`PositionSide_Short = 2`：空仓
""" PositionSide_Short
const PositionSide_Short_Covered = c"PositionSide_Short_Covered"
@doc """
`PositionSide_Short_Covered = 3`：备兑空仓
""" PositionSide_Short_Covered

const TradeReportType = c"enum TradeReportType"
@doc """
    TradeReportType

`const TradeReportType = c"enum TradeReportType"`（CBinding 生成的 C 枚举）

成交回报类型定义

- `TradeReportType_Normal = 1`：普通回报
- `TradeReportType_Cancel = 2`：撤单回报
- `TradeReportType_Abolish = 3`：普通废单回报
- `TradeReportType_InsideCancel = 4`：内部撤单回报，还未到交易所便被撤下来
- `TradeReportType_CancelAbolish = 5`：撤单废单回报
""" TradeReportType

const TradeReportType_Normal = c"TradeReportType_Normal"
@doc """
`TradeReportType_Normal = 1`：普通回报
""" TradeReportType_Normal
const TradeReportType_Cancel = c"TradeReportType_Cancel"
@doc """
`TradeReportType_Cancel = 2`：撤单回报
""" TradeReportType_Cancel
const TradeReportType_Abolish = c"TradeReportType_Abolish"
@doc """
`TradeReportType_Abolish = 3`：普通废单回报
""" TradeReportType_Abolish
const TradeReportType_InsideCancel = c"TradeReportType_InsideCancel"
@doc """
`TradeReportType_InsideCancel = 4`：内部撤单回报，还未到交易所便被撤下来
""" TradeReportType_InsideCancel
const TradeReportType_CancelAbolish = c"TradeReportType_CancelAbolish"
@doc """
`TradeReportType_CancelAbolish = 5`：撤单废单回报
""" TradeReportType_CancelAbolish

const AccountType = c"enum AccountType"
@doc """
    AccountType

`const AccountType = c"enum AccountType"`（CBinding 生成的 C 枚举）

资金账户类型定义

- `AccountType_Placeholder = 0`
- `AccountType_Stock = 1`：股票
- `AccountType_Futures = 2`：期货
- `AccountType_Options = 3`：期权
- `AccountType_Margin = 4`：融资融券
- `AccountType_SHHK_Stock = 5`：沪港通
- `AccountType_SZHK_Stock = 6`：深港通
- `AccountType_ExtFund = 7`：场外基金
- `AccountType_Gold = 8`：黄金
- `AccountType_Forex = 9`：外汇
""" AccountType

const AccountType_Placeholder = c"AccountType_Placeholder"
@doc """
`AccountType_Placeholder = 0`
""" AccountType_Placeholder
const AccountType_Stock = c"AccountType_Stock"
@doc """
`AccountType_Stock = 1`：股票
""" AccountType_Stock
const AccountType_Futures = c"AccountType_Futures"
@doc """
`AccountType_Futures = 2`：期货
""" AccountType_Futures
const AccountType_Options = c"AccountType_Options"
@doc """
`AccountType_Options = 3`：期权
""" AccountType_Options
const AccountType_Margin = c"AccountType_Margin"
@doc """
`AccountType_Margin = 4`：融资融券
""" AccountType_Margin
const AccountType_SHHK_Stock = c"AccountType_SHHK_Stock"
@doc """
`AccountType_SHHK_Stock = 5`：沪港通
""" AccountType_SHHK_Stock
const AccountType_SZHK_Stock = c"AccountType_SZHK_Stock"
@doc """
`AccountType_SZHK_Stock = 6`：深港通
""" AccountType_SZHK_Stock
const AccountType_ExtFund = c"AccountType_ExtFund"
@doc """
`AccountType_ExtFund = 7`：场外基金
""" AccountType_ExtFund
const AccountType_Gold = c"AccountType_Gold"
@doc """
`AccountType_Gold = 8`：黄金
""" AccountType_Gold
const AccountType_Forex = c"AccountType_Forex"
@doc """
`AccountType_Forex = 9`：外汇
""" AccountType_Forex

const CancelFlag = c"enum CancelFlag"
@doc """
    CancelFlag

`const CancelFlag = c"enum CancelFlag"`（CBinding 生成的 C 枚举）

撤单标识

- `CancelFlag_False = 1`：假，不是撤单
- `CancelFlag_True = 2`：真，是撤单
""" CancelFlag

const CancelFlag_False = c"CancelFlag_False"
@doc """
`CancelFlag_False = 1`：假，不是撤单
""" CancelFlag_False
const CancelFlag_True = c"CancelFlag_True"
@doc """
`CancelFlag_True = 2`：真，是撤单
""" CancelFlag_True

const CreditType = c"enum CreditType"
@doc """
    CreditType

`const CreditType = c"enum CreditType"`（CBinding 生成的 C 枚举）

交易类型定义

- `CreditType_Normal = 1`：普通交易
- `CreditType_CashLoan = 2`：融资交易
- `CreditType_SecurityLoan = 3`：融券交易
""" CreditType

const CreditType_Normal = c"CreditType_Normal"
@doc """
`CreditType_Normal = 1`：普通交易
""" CreditType_Normal
const CreditType_CashLoan = c"CreditType_CashLoan"
@doc """
`CreditType_CashLoan = 2`：融资交易
""" CreditType_CashLoan
const CreditType_SecurityLoan = c"CreditType_SecurityLoan"
@doc """
`CreditType_SecurityLoan = 3`：融券交易
""" CreditType_SecurityLoan

const HedgeFlag = c"enum HedgeFlag"
@doc """
    HedgeFlag

`const HedgeFlag = c"enum HedgeFlag"`（CBinding 生成的 C 枚举）

投机套保标识

- `HedgeFlag_Placeholder = 0`
- `HedgeFlag_Speculation = 1`：投机
- `HedgeFlag_Hedge = 2`：套保
- `HedgeFlag_Arbitrage = 3`：套利
""" HedgeFlag

const HedgeFlag_Placeholder = c"HedgeFlag_Placeholder"
@doc """
`HedgeFlag_Placeholder = 0`
""" HedgeFlag_Placeholder
const HedgeFlag_Speculation = c"HedgeFlag_Speculation"
@doc """
`HedgeFlag_Speculation = 1`：投机
""" HedgeFlag_Speculation
const HedgeFlag_Hedge = c"HedgeFlag_Hedge"
@doc """
`HedgeFlag_Hedge = 2`：套保
""" HedgeFlag_Hedge
const HedgeFlag_Arbitrage = c"HedgeFlag_Arbitrage"
@doc """
`HedgeFlag_Arbitrage = 3`：套利
""" HedgeFlag_Arbitrage

@doc """
    HRetCode

API返回值定义。

- `HRetCode_OK = 0`：操作成功
- `HRetCode_NotFound = -1`：指定的资源不存在
- `HRetCode_Corruption = -2`：数据/文件已被破坏
- `HRetCode_NotSupported = -3`：该操作不支持
- `HRetCode_InvalidArgument = -4`：参数非法
- `HRetCode_IOError = -5`：文件I/O操作出错
- `HRetCode_Incomplete = -6`：数据/资源不完整
- `HRetCode_Full = -8`：资源已满
- `HRetCode_NotEnoughMemory = -9`：可用内存不足，在用户调用接口时提供的内存比返回数据需要内存小时返回该值
- `HRetCode_EOF = -10`：执行读取操作时，已无剩余可读取数据时返回该值
- `HRetCode_InvalidTime = -11`：执行写入操作时，对应一只代码的一种数据类型，当出现local_time字段回退的现象时返回该值
- `HRetCode_NetTimeout = -12`：以下为客户端接口特有返回值网络操作超时
- `HRetCode_ConnError = -13`：连接建立失败
- `HRetCode_AuthError = -14`：权限验证失败
- `HRetCode_NetIOError = -15`：网络操作出错
- `HRetCode_ExceedLimit = -16`：客户端发起的操作请求超过该用户最大访问权限设置时返回该值
- `HRetCode_Continue = -17`：读取内存文件时暂时没有更多的数据可以读取，可以继续调用read接口读取新的数据
- `HRetCode_ConfigError = -20`：配置解析出错
- `HRetCode_ItemNotExist = -21`：指定条目不存在
- `HRetCode_Busy = -22`：资源正在使用，当前操作无法完成
""" HRetCode

@doc """
    HFileAccFlag

文件打开读写权限定义。

- `HFileAcc_ReadOnly = 0`：只读方式打开
- `HFileAcc_ReadWrite = 1`：读写方式打开
""" HFileAccFlag

@doc """
    HFieldType

数据字段类型定义。

- `HFieldType_Char = 0`：字符类型，长度1字节
- `HFieldType_Short = 1`：短整型，长度2字节
- `HFieldType_UShort = 2`：无符号短整型，长度2字节
- `HFieldType_Int = 3`：整型，长度4字节
- `HFieldType_UInt = 4`：无符号整型，长度4字节
- `HFieldType_Long = 5`：长整型，长度8字节
- `HFieldType_ULong = 6`：无符号长整型，长度8字节
- `HFieldType_Float = 7`：单精度浮点数，长度4字节
- `HFieldType_Double = 8`：双精度浮点数，长度8字节
- `HFieldType_CharArray = 9`：字符数组
- `HFieldType_ZeroTermCharArray = 10`：以0结尾的字符数组
- `HFieldType_SpaceTermCharArray = 11`：以空格结尾的字符数组
- `HFieldType_IntArray = 12`：整数数组
- `HFieldType_ZeroTermIntArray = 13`：以0结尾的整数数组
- `HFieldType_UIntArray = 14`：无符号整数数组
- `HFieldType_ZeroTermUIntArray = 15`：以0结尾的无符号整数数组
- `HFieldType_LongArray = 16`：长整数数组
- `HFieldType_ZeroTermLongArray = 17`：以0结尾的长整数数组
- `HFieldType_ULongArray = 18`：无符号长整数数组
- `HFieldType_ZeroTermULongArray = 19`：以0结尾的无符号长整数数组
- `HFieldType_ShortArray = 20`：短整型数组
- `HFieldType_ZeroTermShortArray = 21`：以0结尾的短整型数组
- `HFieldType_UShortArray = 22`：无符号短整型数组
- `HFieldType_ZeroTermUShortArray = 23`：以0结尾的无符号短整型数组
- `HFieldType_DoubleArray = 24`：双精度浮点数数组
- `HFieldType_Binary = 25`：二进制数据
""" HFieldType

@doc """
    HFieldEncodeOp

数据字段压缩操作定义。

- `HFieldEncodeOp_Raw = 0`：不压缩，即直接拷贝该字段原始数据
- `HFieldEncodeOp_ValueCompress = 1`：值压缩，即对数值进行压缩(Varint编码) 注意，以下字段类型不支持该压缩编码方式 HFieldType_Char， HFieldType_CharArray
- `HFieldEncodeOp_ValueIncCompress = 2`：增量值压缩，即对该字段相对于上一条记录的增量数值进行压缩(Varint编码) 注意，以下字段类型不支持该压缩编码方式 HFieldType_Char， HFieldType_CharArray, HFieldType_ZeroTermCharArray, HFieldType_SpaceTermCharArray HFieldType_DoubleArray
""" HFieldEncodeOp

@doc """
    HFieldFlag

数据字段额外压缩相关选项。

- `HFieldFlag_Optional = 1`：该字段为可选字段，即当新的一条记录中该字段的值相对于当前记录中该字段值保持不变时，新的记录中可在压缩编码时跳过该字段一般除了我们确定基本上每条记录中都会更新的字段，比如时间字段，其它字段我们都可以设置该选项
""" HFieldFlag

@doc """
    HClientCreateFileOption

客户端文件创建相关选项。

- `HClientCF_FailOnExist = 0`：当指定路径内存文件已存在时，创建操作失败
- `HClientCF_ClearCurrData = 1`：当指定路径内存文件已存在时，清空当前文件内容
- `HClientCF_AppendData = 2`：当指定路径内存文件已存在时，从当前文件尾部开始向后追加
""" HClientCreateFileOption

@doc """
    HClientReadTaskOption

客户端打开内存文件任务的相关选项

- `HClientRT_Normal = 0`：默认模式
- `HClientRT_Latest = 1`：读任务每个标的最新一条数据
""" HClientReadTaskOption

@doc """
    HRingFlushMode

Ring内存文件覆盖前刷盘模式。

- `HRingFlush_None = 0`：不刷盘，覆盖直接发生
- `HRingFlush_BeforeOverwrite = 1`：覆盖未落盘slot前同步批量刷盘
""" HRingFlushMode

@doc """
    HRingReadStartMode

Ring读任务起始位置。

- `HRingRead_FromOldest = 0`：从当前窗口最早可读记录开始
- `HRingRead_FromNext = 1`：从下一条新记录开始
- `HRingRead_FromSeq = 2`：从指定seq开始
""" HRingReadStartMode

@doc """
    HRingReadLossPolicy

Ring读任务落后覆盖后的处理策略。

- `HRingLoss_Skip = 0`：自动跳过已覆盖记录
- `HRingLoss_Error = 1`：返回错误，不静默跳过
""" HRingReadLossPolicy

@doc """
    HCalcStage

计算执行阶段定义。

- `HCalcStage_Init = 0`：初始化阶段
- `HCalcStage_Open = 1`：每个连续竞价交易时间段开始前调用一次
- `HCalcStage_Close = 2`：每个交易日结束后调用一次
- `HCalcStage_ExecUpdate = 3`：执行阶段(输入更新触发)
- `HCalcStage_ExecTimer = 4`：执行阶段(定时器更新触发，每个定时器时间周期结束时触发)
- `HCalcStage_Deinit = 5`：资源释放阶段
""" HCalcStage

@doc """
    HCalcRetCode

计算函数返回代码定义。

- `HCalcRet_OK = 0`：正常(默认值)
- `HCalcRet_Output = 1`：输出数据
""" HCalcRetCode

const THOST_TE_RESUME_TYPE = c"enum THOST_TE_RESUME_TYPE"
@doc """
    THOST_TE_RESUME_TYPE

`const THOST_TE_RESUME_TYPE = c"enum THOST_TE_RESUME_TYPE"`（CBinding 生成的 C 枚举）

- `THOST_TERT_RESTART = 0`
- `THOST_TERT_RESUME = 1`
- `THOST_TERT_QUICK = 2`
- `THOST_TERT_NONE = 3`
""" THOST_TE_RESUME_TYPE

const THOST_TERT_RESTART = c"THOST_TERT_RESTART"
@doc """
`THOST_TERT_RESTART = 0`
""" THOST_TERT_RESTART
const THOST_TERT_RESUME = c"THOST_TERT_RESUME"
@doc """
`THOST_TERT_RESUME = 1`
""" THOST_TERT_RESUME
const THOST_TERT_QUICK = c"THOST_TERT_QUICK"
@doc """
`THOST_TERT_QUICK = 2`
""" THOST_TERT_QUICK
const THOST_TERT_NONE = c"THOST_TERT_NONE"
@doc """
`THOST_TERT_NONE = 3`
""" THOST_TERT_NONE

@doc """
    HClientReadItemsFlag

读取任务单次读取选项（定义在 hdb_client.h）

- `HClientReadItems_Default = 0`：默认行为。普通 memory 文件 normal 模式无新数据时，服务端可短暂挂起请求，以减少客户端高频空轮询
- `HClientReadItems_NoWait = 1`：无新数据时立即返回 HRetCode_Continue，不进入服务端挂起等待；适合由客户端或 gateway 自行调度轮询间隔的场景
""" HClientReadItemsFlag

