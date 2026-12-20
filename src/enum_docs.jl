# 由 scripts/gen_enum_docs.jl 自动生成，请勿手工编辑。
# 仅为枚举类型及成员挂 docstring；对应的 Julia 名字（const X = c"X"）由 scripts/gen_constants.jl
# 生成在 src/constants.jl 中。成员含义来自 deps/include/*.h 注释。

@doc """
    MDTickType

Tick数据类型定义

来源：`md_def.h`

- `MDTickType_SecurityTick = 0`：证券tick
- `MDTickType_IndexTick = 1`：指数Tick
- `MDTickType_FuturesTick = 2`：期货tick
- `MDTickType_OptionsTick = 3`：期权tick
- `MDTickType_TickByTick = 4`：逐笔数据
- `MDTickType_OrderQueue = 5`：委托队列
- `MDTickType_SecurityKdata = 6`：证券k线数据
""" MDTickType

@doc """
`MDTickType_SecurityTick = 0`：证券tick（MDTickType）
""" MDTickType_SecurityTick
@doc """
`MDTickType_IndexTick = 1`：指数Tick（MDTickType）
""" MDTickType_IndexTick
@doc """
`MDTickType_FuturesTick = 2`：期货tick（MDTickType）
""" MDTickType_FuturesTick
@doc """
`MDTickType_OptionsTick = 3`：期权tick（MDTickType）
""" MDTickType_OptionsTick
@doc """
`MDTickType_TickByTick = 4`：逐笔数据（MDTickType）
""" MDTickType_TickByTick
@doc """
`MDTickType_OrderQueue = 5`：委托队列（MDTickType）
""" MDTickType_OrderQueue
@doc """
`MDTickType_SecurityKdata = 6`：证券k线数据（MDTickType）
""" MDTickType_SecurityKdata

@doc """
    MarketId

交易市场枚举

来源：`md_def.h`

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

@doc """
`MarketID_Null = 0`（MarketId）
""" MarketID_Null
@doc """
`MarketID_SH = 1`（MarketId）
""" MarketID_SH
@doc """
`MarketID_SZ = 2`（MarketId）
""" MarketID_SZ
@doc """
`MarketID_CFFEX = 3`（MarketId）
""" MarketID_CFFEX
@doc """
`MarketID_CZCE = 4`（MarketId）
""" MarketID_CZCE
@doc """
`MarketID_DCE = 5`（MarketId）
""" MarketID_DCE
@doc """
`MarketID_SHFE = 6`（MarketId）
""" MarketID_SHFE
@doc """
`MarketID_HK = 7`（MarketId）
""" MarketID_HK
@doc """
`MarketID_SGE = 8`（MarketId）
""" MarketID_SGE
@doc """
`MarketID_CFETS = 9`（MarketId）
""" MarketID_CFETS
@doc """
`MarketID_SHOP = 10`（MarketId）
""" MarketID_SHOP
@doc """
`MarketID_SZOP = 11`（MarketId）
""" MarketID_SZOP

@doc """
    OrderStatus

订单状态定义

来源：`trade_def.h`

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

@doc """
`OrderStatus_PendingNew = 1`：订单待报（OrderStatus）
""" OrderStatus_PendingNew
@doc """
`OrderStatus_New = 2`：订单已报（OrderStatus）
""" OrderStatus_New
@doc """
`OrderStatus_PartiallyFilled = 3`：订单部分成交（OrderStatus）
""" OrderStatus_PartiallyFilled
@doc """
`OrderStatus_Filled = 4`：订单全部成交（OrderStatus）
""" OrderStatus_Filled
@doc """
`OrderStatus_PendingCancel = 5`：撤单待报（OrderStatus）
""" OrderStatus_PendingCancel
@doc """
`OrderStatus_Canceling = 6`：已报待撤（OrderStatus）
""" OrderStatus_Canceling
@doc """
`OrderStatus_CancelFilled = 7`：订单已撤销（OrderStatus）
""" OrderStatus_CancelFilled
@doc """
`OrderStatus_PartiallyCanceled = 8`：部成部撤（OrderStatus）
""" OrderStatus_PartiallyCanceled
@doc """
`OrderStatus_Rejected = 9`：订单已拒绝（OrderStatus）
""" OrderStatus_Rejected

@doc """
    OrderType

订单类型定义

来源：`trade_def.h`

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

@doc """
`OrderType_LMT = 1`：限价委托（OrderType）
""" OrderType_LMT
@doc """
`OrderType_BOC = 2`：对手方最优价格，深圳证券交易所（OrderType）
""" OrderType_BOC
@doc """
`OrderType_BOP = 3`：本方最优价格，深圳证券交易所（OrderType）
""" OrderType_BOP
@doc """
`OrderType_B5TC = 4`：最优五档剩余转撤销，上海/深圳证券交易所（OrderType）
""" OrderType_B5TC
@doc """
`OrderType_B5TL = 5`：最优五档剩余转限价，上海证券交易所（OrderType）
""" OrderType_B5TL
@doc """
`OrderType_IOC = 6`：即时成交剩余转撤销，深圳证券交易所（OrderType）
""" OrderType_IOC
@doc """
`OrderType_AON = 7`：全额成交或撤销，深圳证券交易所（OrderType）
""" OrderType_AON
@doc """
`OrderType_ALMT = 9`：竞价限价，香港证券交易所（OrderType）
""" OrderType_ALMT
@doc """
`OrderType_ELMT = 10`：增强限价，香港证券交易所（OrderType）
""" OrderType_ELMT
@doc """
`OrderType_OLMT = 11`：零股限价，香港证券交易所（OrderType）
""" OrderType_OLMT

@doc """
    OrderSide

买卖方向定义

来源：`trade_def.h`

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

@doc """
`OrderSide_Bid = 1`：证券、基金、债券普通买入（OrderSide）
""" OrderSide_Bid
@doc """
`OrderSide_Ask = 2`：证券、基金、债券普通卖出（OrderSide）
""" OrderSide_Ask
@doc """
`OrderSide_Long_Open = 3`：期货、期权多头开仓（OrderSide）
""" OrderSide_Long_Open
@doc """
`OrderSide_Long_Close = 4`：期货、期权多头平仓（OrderSide）
""" OrderSide_Long_Close
@doc """
`OrderSide_Short_Open = 5`：期货、期权空头开仓（OrderSide）
""" OrderSide_Short_Open
@doc """
`OrderSide_Short_Close = 6`：期货、期权空头平仓（OrderSide）
""" OrderSide_Short_Close
@doc """
`OrderSide_Today_Long_Close = 8`：上期所期货今仓多头平仓（OrderSide）
""" OrderSide_Today_Long_Close
@doc """
`OrderSide_Today_Short_Close = 10`：上期所期货今仓空头平仓（OrderSide）
""" OrderSide_Today_Short_Close
@doc """
`OrderSide_PreDay_Long_Close = 11`：上期所期货昨仓多头平仓（OrderSide）
""" OrderSide_PreDay_Long_Close
@doc """
`OrderSide_PreDay_Short_Close = 12`：上期所期货昨仓空头平仓（OrderSide）
""" OrderSide_PreDay_Short_Close
@doc """
`OrderSide_Margin_Bid = 13`：证券、基金、债券融资买入（OrderSide）
""" OrderSide_Margin_Bid
@doc """
`OrderSide_Margin_Ask = 14`：证券、基金、债券融券卖出（OrderSide）
""" OrderSide_Margin_Ask
@doc """
`OrderSide_Short_CoveredOpen = 15`：期权备兑开仓（OrderSide）
""" OrderSide_Short_CoveredOpen
@doc """
`OrderSide_Short_CoveredClose = 16`：期权备兑平仓（OrderSide）
""" OrderSide_Short_CoveredClose
@doc """
`OrderSide_ETF_Create = 17`：ETF申购（OrderSide）
""" OrderSide_ETF_Create
@doc """
`OrderSide_ETF_Redeem = 18`：ETF赎回（OrderSide）
""" OrderSide_ETF_Redeem
@doc """
`OrderSide_Reverse_Repurchase = 19`：逆回购（OrderSide）
""" OrderSide_Reverse_Repurchase
@doc """
`OrderSide_Margin_PayBack_Sell = 20`：买券还券（OrderSide）
""" OrderSide_Margin_PayBack_Sell
@doc """
`OrderSide_Margin_PayBack_Buy = 21`：卖券还款（OrderSide）
""" OrderSide_Margin_PayBack_Buy
@doc """
`OrderSide_Margin_PayBack_Stock = 22`：现券还券（OrderSide）
""" OrderSide_Margin_PayBack_Stock
@doc """
`OrderSide_Margin_PayBack_Cash = 23`：直接还款（OrderSide）
""" OrderSide_Margin_PayBack_Cash
@doc """
`OrderSide_Margin_MortgageIn = 24`：担保品转入（OrderSide）
""" OrderSide_Margin_MortgageIn
@doc """
`OrderSide_Margin_MortgageOut = 25`：担保品转出（OrderSide）
""" OrderSide_Margin_MortgageOut
@doc """
`OrderSide_Repurchase = 26`：正回购（OrderSide）
""" OrderSide_Repurchase
@doc """
`OrderSide_IPO_Bid = 27`：新股申购（OrderSide）
""" OrderSide_IPO_Bid
@doc """
`OrderSide_AHFPT_Bid = 28`：科创板盘后定价买入（OrderSide）
""" OrderSide_AHFPT_Bid
@doc """
`OrderSide_AHFPT_Ask = 29`：科创板盘后定价卖出（OrderSide）
""" OrderSide_AHFPT_Ask
@doc """
`OrderSide_Margin_MoreStockTrans = 30`：余券划转（OrderSide）
""" OrderSide_Margin_MoreStockTrans
@doc """
`OrderSide_Allotment_Shares = 31`：配股认购（OrderSide）
""" OrderSide_Allotment_Shares
@doc """
`OrderSide_ETF_Create_OTC = 33`：场外ETF申购（OrderSide）
""" OrderSide_ETF_Create_OTC
@doc """
`OrderSide_ETF_Redeem_OTC = 34`：场外ETF赎回（OrderSide）
""" OrderSide_ETF_Redeem_OTC
@doc """
`OrderSide_Bond_Swap = 35`：债券转股（OrderSide）
""" OrderSide_Bond_Swap
@doc """
`OrderSide_Bond_Sell_Back = 36`：债券回售（OrderSide）
""" OrderSide_Bond_Sell_Back
@doc """
`OrderSide_Pledge_In = 37`：质押式回购入库（OrderSide）
""" OrderSide_Pledge_In
@doc """
`OrderSide_Pledge_Out = 38`：质押式回购出库（OrderSide）
""" OrderSide_Pledge_Out

@doc """
    PositionSide

持仓类型

来源：`trade_def.h`

- `PositionSide_Long = 1`：多仓
- `PositionSide_Short = 2`：空仓
- `PositionSide_Short_Covered = 3`：备兑空仓
""" PositionSide

@doc """
`PositionSide_Long = 1`：多仓（PositionSide）
""" PositionSide_Long
@doc """
`PositionSide_Short = 2`：空仓（PositionSide）
""" PositionSide_Short
@doc """
`PositionSide_Short_Covered = 3`：备兑空仓（PositionSide）
""" PositionSide_Short_Covered

@doc """
    TradeReportType

成交回报类型定义

来源：`trade_def.h`

- `TradeReportType_Normal = 1`：普通回报
- `TradeReportType_Cancel = 2`：撤单回报
- `TradeReportType_Abolish = 3`：普通废单回报
- `TradeReportType_InsideCancel = 4`：内部撤单回报，还未到交易所便被撤下来
- `TradeReportType_CancelAbolish = 5`：撤单废单回报
""" TradeReportType

@doc """
`TradeReportType_Normal = 1`：普通回报（TradeReportType）
""" TradeReportType_Normal
@doc """
`TradeReportType_Cancel = 2`：撤单回报（TradeReportType）
""" TradeReportType_Cancel
@doc """
`TradeReportType_Abolish = 3`：普通废单回报（TradeReportType）
""" TradeReportType_Abolish
@doc """
`TradeReportType_InsideCancel = 4`：内部撤单回报，还未到交易所便被撤下来（TradeReportType）
""" TradeReportType_InsideCancel
@doc """
`TradeReportType_CancelAbolish = 5`：撤单废单回报（TradeReportType）
""" TradeReportType_CancelAbolish

@doc """
    AccountType

资金账户类型定义

来源：`trade_def.h`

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

@doc """
`AccountType_Placeholder = 0`（AccountType）
""" AccountType_Placeholder
@doc """
`AccountType_Stock = 1`：股票（AccountType）
""" AccountType_Stock
@doc """
`AccountType_Futures = 2`：期货（AccountType）
""" AccountType_Futures
@doc """
`AccountType_Options = 3`：期权（AccountType）
""" AccountType_Options
@doc """
`AccountType_Margin = 4`：融资融券（AccountType）
""" AccountType_Margin
@doc """
`AccountType_SHHK_Stock = 5`：沪港通（AccountType）
""" AccountType_SHHK_Stock
@doc """
`AccountType_SZHK_Stock = 6`：深港通（AccountType）
""" AccountType_SZHK_Stock
@doc """
`AccountType_ExtFund = 7`：场外基金（AccountType）
""" AccountType_ExtFund
@doc """
`AccountType_Gold = 8`：黄金（AccountType）
""" AccountType_Gold
@doc """
`AccountType_Forex = 9`：外汇（AccountType）
""" AccountType_Forex

@doc """
    CancelFlag

撤单标识

来源：`trade_def.h`

- `CancelFlag_False = 1`：假，不是撤单
- `CancelFlag_True = 2`：真，是撤单
""" CancelFlag

@doc """
`CancelFlag_False = 1`：假，不是撤单（CancelFlag）
""" CancelFlag_False
@doc """
`CancelFlag_True = 2`：真，是撤单（CancelFlag）
""" CancelFlag_True

@doc """
    CreditType

交易类型定义

来源：`trade_def.h`

- `CreditType_Normal = 1`：普通交易
- `CreditType_CashLoan = 2`：融资交易
- `CreditType_SecurityLoan = 3`：融券交易
""" CreditType

@doc """
`CreditType_Normal = 1`：普通交易（CreditType）
""" CreditType_Normal
@doc """
`CreditType_CashLoan = 2`：融资交易（CreditType）
""" CreditType_CashLoan
@doc """
`CreditType_SecurityLoan = 3`：融券交易（CreditType）
""" CreditType_SecurityLoan

@doc """
    HedgeFlag

投机套保标识

来源：`trade_def.h`

- `HedgeFlag_Placeholder = 0`
- `HedgeFlag_Speculation = 1`：投机
- `HedgeFlag_Hedge = 2`：套保
- `HedgeFlag_Arbitrage = 3`：套利
""" HedgeFlag

@doc """
`HedgeFlag_Placeholder = 0`（HedgeFlag）
""" HedgeFlag_Placeholder
@doc """
`HedgeFlag_Speculation = 1`：投机（HedgeFlag）
""" HedgeFlag_Speculation
@doc """
`HedgeFlag_Hedge = 2`：套保（HedgeFlag）
""" HedgeFlag_Hedge
@doc """
`HedgeFlag_Arbitrage = 3`：套利（HedgeFlag）
""" HedgeFlag_Arbitrage

@doc """
    HRetCode

API返回值定义。

来源：`hdb_types.h`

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
`HRetCode_OK = 0`：操作成功（HRetCode）
""" HRetCode_OK
@doc """
`HRetCode_NotFound = -1`：指定的资源不存在（HRetCode）
""" HRetCode_NotFound
@doc """
`HRetCode_Corruption = -2`：数据/文件已被破坏（HRetCode）
""" HRetCode_Corruption
@doc """
`HRetCode_NotSupported = -3`：该操作不支持（HRetCode）
""" HRetCode_NotSupported
@doc """
`HRetCode_InvalidArgument = -4`：参数非法（HRetCode）
""" HRetCode_InvalidArgument
@doc """
`HRetCode_IOError = -5`：文件I/O操作出错（HRetCode）
""" HRetCode_IOError
@doc """
`HRetCode_Incomplete = -6`：数据/资源不完整（HRetCode）
""" HRetCode_Incomplete
@doc """
`HRetCode_Full = -8`：资源已满（HRetCode）
""" HRetCode_Full
@doc """
`HRetCode_NotEnoughMemory = -9`：可用内存不足，在用户调用接口时提供的内存比返回数据需要内存小时返回该值（HRetCode）
""" HRetCode_NotEnoughMemory
@doc """
`HRetCode_EOF = -10`：执行读取操作时，已无剩余可读取数据时返回该值（HRetCode）
""" HRetCode_EOF
@doc """
`HRetCode_InvalidTime = -11`：执行写入操作时，对应一只代码的一种数据类型，当出现local_time字段回退的现象时返回该值（HRetCode）
""" HRetCode_InvalidTime
@doc """
`HRetCode_NetTimeout = -12`：以下为客户端接口特有返回值网络操作超时（HRetCode）
""" HRetCode_NetTimeout
@doc """
`HRetCode_ConnError = -13`：连接建立失败（HRetCode）
""" HRetCode_ConnError
@doc """
`HRetCode_AuthError = -14`：权限验证失败（HRetCode）
""" HRetCode_AuthError
@doc """
`HRetCode_NetIOError = -15`：网络操作出错（HRetCode）
""" HRetCode_NetIOError
@doc """
`HRetCode_ExceedLimit = -16`：客户端发起的操作请求超过该用户最大访问权限设置时返回该值（HRetCode）
""" HRetCode_ExceedLimit
@doc """
`HRetCode_Continue = -17`：读取内存文件时暂时没有更多的数据可以读取，可以继续调用read接口读取新的数据（HRetCode）
""" HRetCode_Continue
@doc """
`HRetCode_ConfigError = -20`：配置解析出错（HRetCode）
""" HRetCode_ConfigError
@doc """
`HRetCode_ItemNotExist = -21`：指定条目不存在（HRetCode）
""" HRetCode_ItemNotExist
@doc """
`HRetCode_Busy = -22`：资源正在使用，当前操作无法完成（HRetCode）
""" HRetCode_Busy

@doc """
    HFileAccFlag

文件打开读写权限定义。

来源：`hdb_types.h`

- `HFileAcc_ReadOnly = 0`：只读方式打开
- `HFileAcc_ReadWrite = 1`：读写方式打开
""" HFileAccFlag

@doc """
`HFileAcc_ReadOnly = 0`：只读方式打开（HFileAccFlag）
""" HFileAcc_ReadOnly
@doc """
`HFileAcc_ReadWrite = 1`：读写方式打开（HFileAccFlag）
""" HFileAcc_ReadWrite

@doc """
    HFieldType

数据字段类型定义。

来源：`hdb_types.h`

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
`HFieldType_Char = 0`：字符类型，长度1字节（HFieldType）
""" HFieldType_Char
@doc """
`HFieldType_Short = 1`：短整型，长度2字节（HFieldType）
""" HFieldType_Short
@doc """
`HFieldType_UShort = 2`：无符号短整型，长度2字节（HFieldType）
""" HFieldType_UShort
@doc """
`HFieldType_Int = 3`：整型，长度4字节（HFieldType）
""" HFieldType_Int
@doc """
`HFieldType_UInt = 4`：无符号整型，长度4字节（HFieldType）
""" HFieldType_UInt
@doc """
`HFieldType_Long = 5`：长整型，长度8字节（HFieldType）
""" HFieldType_Long
@doc """
`HFieldType_ULong = 6`：无符号长整型，长度8字节（HFieldType）
""" HFieldType_ULong
@doc """
`HFieldType_Float = 7`：单精度浮点数，长度4字节（HFieldType）
""" HFieldType_Float
@doc """
`HFieldType_Double = 8`：双精度浮点数，长度8字节（HFieldType）
""" HFieldType_Double
@doc """
`HFieldType_CharArray = 9`：字符数组（HFieldType）
""" HFieldType_CharArray
@doc """
`HFieldType_ZeroTermCharArray = 10`：以0结尾的字符数组（HFieldType）
""" HFieldType_ZeroTermCharArray
@doc """
`HFieldType_SpaceTermCharArray = 11`：以空格结尾的字符数组（HFieldType）
""" HFieldType_SpaceTermCharArray
@doc """
`HFieldType_IntArray = 12`：整数数组（HFieldType）
""" HFieldType_IntArray
@doc """
`HFieldType_ZeroTermIntArray = 13`：以0结尾的整数数组（HFieldType）
""" HFieldType_ZeroTermIntArray
@doc """
`HFieldType_UIntArray = 14`：无符号整数数组（HFieldType）
""" HFieldType_UIntArray
@doc """
`HFieldType_ZeroTermUIntArray = 15`：以0结尾的无符号整数数组（HFieldType）
""" HFieldType_ZeroTermUIntArray
@doc """
`HFieldType_LongArray = 16`：长整数数组（HFieldType）
""" HFieldType_LongArray
@doc """
`HFieldType_ZeroTermLongArray = 17`：以0结尾的长整数数组（HFieldType）
""" HFieldType_ZeroTermLongArray
@doc """
`HFieldType_ULongArray = 18`：无符号长整数数组（HFieldType）
""" HFieldType_ULongArray
@doc """
`HFieldType_ZeroTermULongArray = 19`：以0结尾的无符号长整数数组（HFieldType）
""" HFieldType_ZeroTermULongArray
@doc """
`HFieldType_ShortArray = 20`：短整型数组（HFieldType）
""" HFieldType_ShortArray
@doc """
`HFieldType_ZeroTermShortArray = 21`：以0结尾的短整型数组（HFieldType）
""" HFieldType_ZeroTermShortArray
@doc """
`HFieldType_UShortArray = 22`：无符号短整型数组（HFieldType）
""" HFieldType_UShortArray
@doc """
`HFieldType_ZeroTermUShortArray = 23`：以0结尾的无符号短整型数组（HFieldType）
""" HFieldType_ZeroTermUShortArray
@doc """
`HFieldType_DoubleArray = 24`：双精度浮点数数组（HFieldType）
""" HFieldType_DoubleArray
@doc """
`HFieldType_Binary = 25`：二进制数据（HFieldType）
""" HFieldType_Binary

@doc """
    HFieldEncodeOp

数据字段压缩操作定义。

来源：`hdb_types.h`

- `HFieldEncodeOp_Raw = 0`：不压缩，即直接拷贝该字段原始数据
- `HFieldEncodeOp_ValueCompress = 1`：值压缩，即对数值进行压缩(Varint编码) 注意，以下字段类型不支持该压缩编码方式 HFieldType_Char， HFieldType_CharArray
- `HFieldEncodeOp_ValueIncCompress = 2`：增量值压缩，即对该字段相对于上一条记录的增量数值进行压缩(Varint编码) 注意，以下字段类型不支持该压缩编码方式 HFieldType_Char， HFieldType_CharArray, HFieldType_ZeroTermCharArray, HFieldType_SpaceTermCharArray HFieldType_DoubleArray
""" HFieldEncodeOp

@doc """
`HFieldEncodeOp_Raw = 0`：不压缩，即直接拷贝该字段原始数据（HFieldEncodeOp）
""" HFieldEncodeOp_Raw
@doc """
`HFieldEncodeOp_ValueCompress = 1`：值压缩，即对数值进行压缩(Varint编码) 注意，以下字段类型不支持该压缩编码方式 HFieldType_Char， HFieldType_CharArray（HFieldEncodeOp）
""" HFieldEncodeOp_ValueCompress
@doc """
`HFieldEncodeOp_ValueIncCompress = 2`：增量值压缩，即对该字段相对于上一条记录的增量数值进行压缩(Varint编码) 注意，以下字段类型不支持该压缩编码方式 HFieldType_Char， HFieldType_CharArray, HFieldType_ZeroTermCharArray, HFieldType_SpaceTermCharArray HFieldType_DoubleArray（HFieldEncodeOp）
""" HFieldEncodeOp_ValueIncCompress

@doc """
    HFieldFlag

数据字段额外压缩相关选项。

来源：`hdb_types.h`

- `HFieldFlag_Optional = 1`：该字段为可选字段，即当新的一条记录中该字段的值相对于当前记录中该字段值保持不变时，新的记录中可在压缩编码时跳过该字段一般除了我们确定基本上每条记录中都会更新的字段，比如时间字段，其它字段我们都可以设置该选项
""" HFieldFlag

@doc """
`HFieldFlag_Optional = 1`：该字段为可选字段，即当新的一条记录中该字段的值相对于当前记录中该字段值保持不变时，新的记录中可在压缩编码时跳过该字段一般除了我们确定基本上每条记录中都会更新的字段，比如时间字段，其它字段我们都可以设置该选项（HFieldFlag）
""" HFieldFlag_Optional

@doc """
    HClientCreateFileOption

客户端文件创建相关选项。

来源：`hdb_types.h`

- `HClientCF_FailOnExist = 0`：当指定路径内存文件已存在时，创建操作失败
- `HClientCF_ClearCurrData = 1`：当指定路径内存文件已存在时，清空当前文件内容
- `HClientCF_AppendData = 2`：当指定路径内存文件已存在时，从当前文件尾部开始向后追加
""" HClientCreateFileOption

@doc """
`HClientCF_FailOnExist = 0`：当指定路径内存文件已存在时，创建操作失败（HClientCreateFileOption）
""" HClientCF_FailOnExist
@doc """
`HClientCF_ClearCurrData = 1`：当指定路径内存文件已存在时，清空当前文件内容（HClientCreateFileOption）
""" HClientCF_ClearCurrData
@doc """
`HClientCF_AppendData = 2`：当指定路径内存文件已存在时，从当前文件尾部开始向后追加（HClientCreateFileOption）
""" HClientCF_AppendData

@doc """
    HClientReadTaskOption

客户端打开内存文件任务的相关选项

来源：`hdb_types.h`

- `HClientRT_Normal = 0`：默认模式
- `HClientRT_Latest = 1`：读任务每个标的最新一条数据
""" HClientReadTaskOption

@doc """
`HClientRT_Normal = 0`：默认模式（HClientReadTaskOption）
""" HClientRT_Normal
@doc """
`HClientRT_Latest = 1`：读任务每个标的最新一条数据（HClientReadTaskOption）
""" HClientRT_Latest

@doc """
    HRingFlushMode

Ring内存文件覆盖前刷盘模式。

来源：`hdb_types.h`

- `HRingFlush_None = 0`：不刷盘，覆盖直接发生
- `HRingFlush_BeforeOverwrite = 1`：覆盖未落盘slot前同步批量刷盘
""" HRingFlushMode

@doc """
`HRingFlush_None = 0`：不刷盘，覆盖直接发生（HRingFlushMode）
""" HRingFlush_None
@doc """
`HRingFlush_BeforeOverwrite = 1`：覆盖未落盘slot前同步批量刷盘（HRingFlushMode）
""" HRingFlush_BeforeOverwrite

@doc """
    HRingReadStartMode

Ring读任务起始位置。

来源：`hdb_types.h`

- `HRingRead_FromOldest = 0`：从当前窗口最早可读记录开始
- `HRingRead_FromNext = 1`：从下一条新记录开始
- `HRingRead_FromSeq = 2`：从指定seq开始
""" HRingReadStartMode

@doc """
`HRingRead_FromOldest = 0`：从当前窗口最早可读记录开始（HRingReadStartMode）
""" HRingRead_FromOldest
@doc """
`HRingRead_FromNext = 1`：从下一条新记录开始（HRingReadStartMode）
""" HRingRead_FromNext
@doc """
`HRingRead_FromSeq = 2`：从指定seq开始（HRingReadStartMode）
""" HRingRead_FromSeq

@doc """
    HRingReadLossPolicy

Ring读任务落后覆盖后的处理策略。

来源：`hdb_types.h`

- `HRingLoss_Skip = 0`：自动跳过已覆盖记录
- `HRingLoss_Error = 1`：返回错误，不静默跳过
""" HRingReadLossPolicy

@doc """
`HRingLoss_Skip = 0`：自动跳过已覆盖记录（HRingReadLossPolicy）
""" HRingLoss_Skip
@doc """
`HRingLoss_Error = 1`：返回错误，不静默跳过（HRingReadLossPolicy）
""" HRingLoss_Error

@doc """
    HCalcStage

计算执行阶段定义。

来源：`hdb_types.h`

- `HCalcStage_Init = 0`：初始化阶段
- `HCalcStage_Open = 1`：每个连续竞价交易时间段开始前调用一次
- `HCalcStage_Close = 2`：每个交易日结束后调用一次
- `HCalcStage_ExecUpdate = 3`：执行阶段(输入更新触发)
- `HCalcStage_ExecTimer = 4`：执行阶段(定时器更新触发，每个定时器时间周期结束时触发)
- `HCalcStage_Deinit = 5`：资源释放阶段
""" HCalcStage

@doc """
`HCalcStage_Init = 0`：初始化阶段（HCalcStage）
""" HCalcStage_Init
@doc """
`HCalcStage_Open = 1`：每个连续竞价交易时间段开始前调用一次（HCalcStage）
""" HCalcStage_Open
@doc """
`HCalcStage_Close = 2`：每个交易日结束后调用一次（HCalcStage）
""" HCalcStage_Close
@doc """
`HCalcStage_ExecUpdate = 3`：执行阶段(输入更新触发)（HCalcStage）
""" HCalcStage_ExecUpdate
@doc """
`HCalcStage_ExecTimer = 4`：执行阶段(定时器更新触发，每个定时器时间周期结束时触发)（HCalcStage）
""" HCalcStage_ExecTimer
@doc """
`HCalcStage_Deinit = 5`：资源释放阶段（HCalcStage）
""" HCalcStage_Deinit

@doc """
    HCalcRetCode

计算函数返回代码定义。

来源：`hdb_types.h`

- `HCalcRet_OK = 0`：正常(默认值)
- `HCalcRet_Output = 1`：输出数据
""" HCalcRetCode

@doc """
`HCalcRet_OK = 0`：正常(默认值)（HCalcRetCode）
""" HCalcRet_OK
@doc """
`HCalcRet_Output = 1`：输出数据（HCalcRetCode）
""" HCalcRet_Output

@doc """
    THOST_TE_RESUME_TYPE

来源：`ThostFtdcUserApiDataType.h`

- `THOST_TERT_RESTART = 0`
- `THOST_TERT_RESUME = 1`
- `THOST_TERT_QUICK = 2`
- `THOST_TERT_NONE = 3`
""" THOST_TE_RESUME_TYPE

@doc """
`THOST_TERT_RESTART = 0`（THOST_TE_RESUME_TYPE）
""" THOST_TERT_RESTART
@doc """
`THOST_TERT_RESUME = 1`（THOST_TE_RESUME_TYPE）
""" THOST_TERT_RESUME
@doc """
`THOST_TERT_QUICK = 2`（THOST_TE_RESUME_TYPE）
""" THOST_TERT_QUICK
@doc """
`THOST_TERT_NONE = 3`（THOST_TE_RESUME_TYPE）
""" THOST_TERT_NONE

@doc """
    HClientReadItemsFlag

读取任务单次读取选项（定义在 hdb_client.h）

来源：`hdb_client.h`

- `HClientReadItems_Default = 0`：默认行为。普通 memory 文件 normal 模式无新数据时，服务端可短暂挂起请求，以减少客户端高频空轮询
- `HClientReadItems_NoWait = 1`：无新数据时立即返回 HRetCode_Continue，不进入服务端挂起等待；适合由客户端或 gateway 自行调度轮询间隔的场景
""" HClientReadItemsFlag

@doc """
`HClientReadItems_Default = 0`：默认行为。普通 memory 文件 normal 模式无新数据时，服务端可短暂挂起请求，以减少客户端高频空轮询（HClientReadItemsFlag）
""" HClientReadItems_Default
@doc """
`HClientReadItems_NoWait = 1`：无新数据时立即返回 HRetCode_Continue，不进入服务端挂起等待；适合由客户端或 gateway 自行调度轮询间隔的场景（HClientReadItemsFlag）
""" HClientReadItems_NoWait

