/**
 * HDB - 高性能时序数据库系统.
 * Copyright (c) 2026 ninghainan (ninghainan@gmail.com).
 *
 * @file    hdb_types.h
 * @brief   HDB基本类型定义
 */

#ifndef HDB_SDK_TYPES_H__
#define HDB_SDK_TYPES_H__

#include <stdint.h>

/* Version macros for compile-time API version detection */
#define HDB_VERSION_MAJOR 3
#define HDB_VERSION_MINOR 0
#define HDB_VERSION_PATCH 1
#define HDB_VERSION_STR "3.0.1"

#ifdef _WIN32
#ifdef HDB_USE_STATIC_LIBRARIE
#define HDB_API
#else
#ifdef HDBSDK_EXPORTS
#define HDB_API __declspec(dllexport)
#else
#define HDB_API extern "C" __declspec(dllimport)
#endif
#endif
#else
#if defined(__SUNPRO_C) || defined(__SUNPRO_CC)
#define HDB_API __global
#elif (defined(__GNUC__) && __GNUC__ >= 4) || defined(__INTEL_COMPILER)
#define HDB_API __attribute__((visibility("default")))
#else
#define HDB_API
#endif
#endif

#define HDB_MAX_FILE_TYPE_NUM (64)
#define HDB_MAX_DATA_FIELD_NUM (512)
#define HDB_MAX_DATA_OPT_FIELD_NUM (62)
#define HDB_MAX_SYMBOL_SIZE (24)
#define HDB_MAX_TYPENAME_SIZE (32)
#define HDB_MAX_FIELDNAME_SIZE (32)
#define HDB_MAX_ITEMDATA_SIZE (64 * 1024)
#define HDB_MAX_CLIENT_FILE_READ_SIZE (250 * 1024)
#define HDB_MAX_CLIENT_FILE_WRITE_SIZE (250 * 1024)

#pragma pack(push, 1)

/**
 * API返回值定义。
 */
enum HRetCode {
  HRetCode_OK = 0,                /// 操作成功
  HRetCode_NotFound = -1,         /// 指定的资源不存在
  HRetCode_Corruption = -2,       /// 数据/文件已被破坏
  HRetCode_NotSupported = -3,     /// 该操作不支持
  HRetCode_InvalidArgument = -4,  /// 参数非法
  HRetCode_IOError = -5,          /// 文件I/O操作出错
  HRetCode_Incomplete = -6,       /// 数据/资源不完整
  HRetCode_Full = -8,             /// 资源已满
  /// 可用内存不足，在用户调用接口时提供的内存比返回
  /// 数据需要内存小时返回该值
  HRetCode_NotEnoughMemory = -9,
  /// 执行读取操作时，已无剩余可读取数据时返回该值
  HRetCode_EOF = -10,
  /// 执行写入操作时，对应一只代码的一种数据类型，当
  /// 出现local_time字段回退的现象时返回该值
  HRetCode_InvalidTime = -11,
  /// 以下为客户端接口特有返回值
  HRetCode_NetTimeout = -12,  /// 网络操作超时
  HRetCode_ConnError = -13,   /// 连接建立失败
  HRetCode_AuthError = -14,   /// 权限验证失败
  HRetCode_NetIOError = -15,  /// 网络操作出错
  /// 客户端发起的操作请求超过该用户
  /// 最大访问权限设置时返回该值
  HRetCode_ExceedLimit = -16,
  /// 读取内存文件时暂时没有更多的数据可以读取，
  /// 可以继续调用read接口读取新的数据
  HRetCode_Continue = -17,
  HRetCode_ConfigError = -20,   /// 配置解析出错
  HRetCode_ItemNotExist = -21,  /// 指定条目不存在
  HRetCode_Busy = -22,          /// 资源正在使用，当前操作无法完成
};

/**
 * 文件打开读写权限定义。
 */
enum HFileAccFlag {
  HFileAcc_ReadOnly = 0,  /// 只读方式打开
  HFileAcc_ReadWrite,     /// 读写方式打开
};

/**
 * 数据字段类型定义。
 */
enum HFieldType {
  HFieldType_Char = 0,             /// 字符类型，长度1字节
  HFieldType_Short,                /// 短整型，长度2字节
  HFieldType_UShort,               /// 无符号短整型，长度2字节
  HFieldType_Int,                  /// 整型，长度4字节
  HFieldType_UInt,                 /// 无符号整型，长度4字节
  HFieldType_Long,                 /// 长整型，长度8字节
  HFieldType_ULong,                /// 无符号长整型，长度8字节
  HFieldType_Float,                /// 单精度浮点数，长度4字节
  HFieldType_Double,               /// 双精度浮点数，长度8字节
  HFieldType_CharArray,            /// 字符数组
  HFieldType_ZeroTermCharArray,    /// 以0结尾的字符数组
  HFieldType_SpaceTermCharArray,   /// 以空格结尾的字符数组
  HFieldType_IntArray,             /// 整数数组
  HFieldType_ZeroTermIntArray,     /// 以0结尾的整数数组
  HFieldType_UIntArray,            /// 无符号整数数组
  HFieldType_ZeroTermUIntArray,    /// 以0结尾的无符号整数数组
  HFieldType_LongArray,            /// 长整数数组
  HFieldType_ZeroTermLongArray,    /// 以0结尾的长整数数组
  HFieldType_ULongArray,           /// 无符号长整数数组
  HFieldType_ZeroTermULongArray,   /// 以0结尾的无符号长整数数组
  HFieldType_ShortArray,           /// 短整型数组
  HFieldType_ZeroTermShortArray,   /// 以0结尾的短整型数组
  HFieldType_UShortArray,          /// 无符号短整型数组
  HFieldType_ZeroTermUShortArray,  /// 以0结尾的无符号短整型数组
  HFieldType_DoubleArray,          /// 双精度浮点数数组
  HFieldType_Binary,               /// 二进制数据
};

/**
 * 数据字段压缩操作定义。
 */
enum HFieldEncodeOp {
  /// 不压缩，即直接拷贝该字段原始数据
  HFieldEncodeOp_Raw = 0,
  /// 值压缩，即对数值进行压缩(Varint编码)
  /// 注意，以下字段类型不支持该压缩编码方式
  /// HFieldType_Char，
  /// HFieldType_CharArray
  HFieldEncodeOp_ValueCompress,
  /// 增量值压缩，即对该字段相对于上一条记录的增量数值
  /// 进行压缩(Varint编码)
  /// 注意，以下字段类型不支持该压缩编码方式
  /// HFieldType_Char，
  /// HFieldType_CharArray,
  /// HFieldType_ZeroTermCharArray,
  /// HFieldType_SpaceTermCharArray
  /// HFieldType_DoubleArray
  HFieldEncodeOp_ValueIncCompress
};

/**
 * 数据字段额外压缩相关选项。
 */
enum HFieldFlag {
  /// 该字段为可选字段，即当新的一条记录中该字段的值
  /// 相对于当前记录中该字段值保持不变时，新的记录中
  /// 可在压缩编码时跳过该字段
  /// 一般除了我们确定基本上每条记录中都会更新的字段，
  /// 比如时间字段，其它字段我们都可以设置该选项
  HFieldFlag_Optional = 1 << 0,
};

/**
 * 客户端文件创建相关选项。
 */
enum HClientCreateFileOption {
  /// 当指定路径内存文件已存在时，创建操作失败
  HClientCF_FailOnExist = 0,
  /// 当指定路径内存文件已存在时，清空当前文件内容
  HClientCF_ClearCurrData,
  /// 当指定路径内存文件已存在时，从当前文件尾部开始向后追加
  HClientCF_AppendData,
};

/**
 * 客户端打开内存文件任务的相关选项
 */
enum HClientReadTaskOption {
  /// 默认模式
  HClientRT_Normal = 0,
  /// 读任务每个标的最新一条数据
  HClientRT_Latest,
};

/**
 * Ring内存文件覆盖前刷盘模式。
 */
enum HRingFlushMode {
  /// 不刷盘，覆盖直接发生
  HRingFlush_None = 0,
  /// 覆盖未落盘slot前同步批量刷盘
  HRingFlush_BeforeOverwrite = 1,
};

/**
 * Ring读任务起始位置。
 */
enum HRingReadStartMode {
  /// 从当前窗口最早可读记录开始
  HRingRead_FromOldest = 0,
  /// 从下一条新记录开始
  HRingRead_FromNext = 1,
  /// 从指定seq开始
  HRingRead_FromSeq = 2,
};

/**
 * Ring读任务落后覆盖后的处理策略。
 */
enum HRingReadLossPolicy {
  /// 自动跳过已覆盖记录
  HRingLoss_Skip = 0,
  /// 返回错误，不静默跳过
  HRingLoss_Error = 1,
};

/**
 * 计算执行阶段定义。
 */
enum HCalcStage {
  HCalcStage_Init = 0,  /// 初始化阶段
  HCalcStage_Open,   /// 每个连续竞价交易时间段开始前调用一次
  HCalcStage_Close,  /// 每个交易日结束后调用一次
  HCalcStage_ExecUpdate,  /// 执行阶段(输入更新触发)
  HCalcStage_ExecTimer,  /// 执行阶段(定时器更新触发，每个定时器时间周期结束时触发)
  HCalcStage_Deinit      /// 资源释放阶段
};

/**
 * 计算函数返回代码定义。
 */
enum HCalcRetCode {
  HCalcRet_OK = 0,  /// 正常(默认值)
  HCalcRet_Output   /// 输出数据
};

/**
 * 接口内部类型句柄定义。
 */
typedef uint64_t hdb_id_t;

/**
 * 数据字段定义。
 */
typedef struct t_HDataField {
  char field_name[HDB_MAX_FIELDNAME_SIZE];  /// 字段名
  int field_type;   /// 字段类型，参见枚举 HFieldType
  int field_op;     /// 字段压缩操作，参见枚举 HFieldEncodeOp
  int field_size;   /// 字段长度。该字段内存中实际占用长度
  int field_flags;  /// 字段额外压缩相关选项，参见枚举 HFieldFlag
} HDataField;

/**
 * 数据类型定义。
 */
typedef struct t_HDataType {
  char type[HDB_MAX_TYPENAME_SIZE];           /// 类型名
  int field_count;                            /// 字段数量
  HDataField fields[HDB_MAX_DATA_FIELD_NUM];  /// 字段定义数组
  int data_size;  /// 数据类型长度，即所有字段长度的和
} HDataType;

/**
 * 数据记录定义。
 */
typedef struct t_HDataItem {
  char symbol[HDB_MAX_SYMBOL_SIZE];  /// 标的代码
  int index;        /// 该代码在该数据文件全量代码表中的索引
  int trading_day;  /// 记录交易日
  int64_t local_time;  /// Unix时间,1970-1-1到当前时间经过的毫秒数
  /// 该数据条目在该时间点的所有数据条目中的序号。
  /// 在一个数据文件中，同一个时间点可能会有多条数据记录，
  /// 我们通过该字段来标志这些记录的先后次序
  int time_point_seq_no;
  /// 数据类型id。即该数据类型在当前数据文件的数据
  /// 类型数组中的位置
  int16_t type_id;
  int16_t microsecond;  /// 微秒
  const uint8_t* data;  /// 指向数据内容的指针
} HDataItem;

/**
 * 代码基本信息。
 * 我们可以在每个数据文件中，针对每个标的代码写入该代码的
 * 静态基本信息，包括标的的代码及每个文件自定义的代码基本
 * 信息。自定义代码信息数据类型同样在创建文件时提供，格式
 * 和数据记录类型定义一致。
 */
typedef struct t_HCodeInfo {
  char symbol[HDB_MAX_SYMBOL_SIZE];  /// 标的代码
  int index;  /// 该代码在该数据文件全量代码表中的索引
  int total_items_num;  /// 该代码在数据文件中总记录数
  int type_items_nums[HDB_MAX_FILE_TYPE_NUM];  /// 该代码在数据文件中每种数据类型的记录数
  const uint8_t* data;  /// 指向代码信息内容的指针(可能为空指针)
} HCodeInfo;

/**
 * 数据表格定义。
 * 包含同一类型的，给定字段的数据表格以及每一行的元数据信息(代码索引，时间戳等)。
 */
typedef struct t_HDataFrame {
  int rows_num;  /// 表格行数

  int* symbol_idxes;     /// 数据行对应代码索引数组
  int* trading_days;     /// 数据行日期数组
  int64_t* local_times;  /// 数据行Unix时间数组
  int* time_point_seqs;  /// 数据行对应的时间序号数组

  /// 数据表格，每个字段对应一个数据数组。
  /// 注意：这里的一个字段对于数组类型来说是指数组中的一个元素。
  const uint8_t** data;
  int* field_types;  /// 字段类型数组
  int fields_num;    /// 字段数量
} HDataFrame;

/**
 * 计算函数相关信息定义。
 */
typedef struct t_HFunctionInfo {
  int in_type_id;       /// 输入类型id
  int out_type_id;      /// 输出类型id
  int inner_data_size;  /// 内部辅助数据长度
} HFunctionInfo;

/**
 * 计算输入参数定义结构体。
 */
typedef struct t_HCalcParams {
  int date;         /// 数据日期
  int time;         /// 数据时间(hhmmssSSS)
  int trading_day;  /// 交易日
  int timestamp;    /// 在该交易日有效时间区间内经过的毫秒数
  int unit_id;      /// 该计算单元id
  int in_item_id;   /// 输入数据条目id
  int out_item_id;  /// 输出数据条目id

  const uint8_t* in_item_data;  /// 输入数据
  uint8_t* out_item_data;       /// 输出数据
  uint8_t* inner_data;          /// 内部辅助计算数据
} HCalcParams;

/**
 * 用户自定义计算函数。
 *
 * @param engine    计算引擎句柄
 * @param params    计算输入参数
 * @param stage     计算阶段 (enum HCalcStage)
 * @param user_data 用户自定义数据
 */
typedef int (*HCalcFunction)(hdb_id_t engine, const HCalcParams* params,
                             int stage, void* user_data);

/**
 * 设置计算结果输出回调函数。
 * 须在创建计算分组之前设置才起作用。
 *
 * @param engine        计算引擎句柄
 * @param group_id      计算分组id
 * @param trading_day   交易日
 * @param timestamp     在该交易日有效时间区间内经过的毫秒数
 * @param item_id       输出数据条目ID
 * @param user_data     用户自定义数据
 */
typedef void (*HCalcOutputCallback)(hdb_id_t engine, int group_id,
                                    int trading_day, int timestamp, int item_id,
                                    void* user_data);

#pragma pack(pop)

#endif  // HDB_SDK_TYPES_H__
