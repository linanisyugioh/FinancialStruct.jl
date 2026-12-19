# 由 scripts/gen_enum_docs.jl 自动生成，请勿手工编辑。
# 为 src/FinancialStruct.jl 中手写的 @enum 挂 docstring，成员含义来自 deps/include/*.h 注释。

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

@doc """
    HClientReadItemsFlag

读取任务单次读取选项（定义在 hdb_client.h）

- `HClientReadItems_Default = 0`：默认行为。普通 memory 文件 normal 模式无新数据时，服务端可短暂挂起请求，以减少客户端高频空轮询
- `HClientReadItems_NoWait = 1`：无新数据时立即返回 HRetCode_Continue，不进入服务端挂起等待；适合由客户端或 gateway 自行调度轮询间隔的场景
""" HClientReadItemsFlag

