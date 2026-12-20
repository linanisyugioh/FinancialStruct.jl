# CTP 字典常量

> 本页由 `scripts/gen_enum_docs.jl` 根据 `deps/include/ThostFtdcUserApiDataType.h` 中按 `TThostFtdc*Type` 分组的
> `#define THOST_FTDC_*` 宏常量及其注释自动生成（共 305 个字典类型、1262 个常量），请勿手工编辑。
>
> 这些常量**未**在 `FinancialStruct` 中生成 Julia 名字；在代码中可通过 `c"THOST_FTDC_D_Buy"`
> （需 `using CBinding`，值为 `Char`）或直接使用字符字面量（如 `'0'`）。各类型下方列出了使用该类型的
> CTP 结构体字段（结构体以 `cCtp*` 别名表示，见主文档“CTP 接口结构体”一节）。

另：`ThostFtdcUserApiDataType.h` 中唯一的 C 枚举 `THOST_TE_RESUME_TYPE` 见 [枚举值说明](枚举值说明.md)。

## 类型索引

| 字典类型 | 说明 | C 类型 | 常量数 | 使用字段数 |
|---|---|---|---|---|
| `TThostFtdcExchangePropertyType` | 交易所属性类型 | `char` | 2 | 1 |
| `TThostFtdcIdCardTypeType` | 证件类型类型 | `char` | 24 | 23 |
| `TThostFtdcInvestorRangeType` | 投资者范围类型 | `char` | 3 | 26 |
| `TThostFtdcDepartmentRangeType` | 投资者范围类型 | `char` | 3 | 1 |
| `TThostFtdcDataSyncStatusType` | 数据同步状态类型 | `char` | 3 | 1 |
| `TThostFtdcBrokerDataSyncStatusType` | 经纪公司数据同步状态类型 | `char` | 2 | 0 |
| `TThostFtdcExchangeConnectStatusType` | 交易所连接状态类型 | `char` | 3 | 0 |
| `TThostFtdcTraderConnectStatusType` | 交易所交易员连接状态类型 | `char` | 4 | 2 |
| `TThostFtdcFunctionCodeType` | 功能代码类型 | `char` | 15 | 1 |
| `TThostFtdcBrokerFunctionCodeType` | 经纪公司功能代码类型 | `char` | 55 | 1 |
| `TThostFtdcOrderActionStatusType` | 报单操作状态类型 | `char` | 3 | 13 |
| `TThostFtdcOrderStatusType` | 报单状态类型 | `char` | 9 | 5 |
| `TThostFtdcOrderSubmitStatusType` | 报单提交状态类型 | `char` | 7 | 9 |
| `TThostFtdcPositionDateType` | 持仓日期类型 | `char` | 2 | 3 |
| `TThostFtdcPositionDateTypeType` | 持仓日期类型类型 | `char` | 2 | 2 |
| `TThostFtdcTradingRoleType` | 交易角色类型 | `char` | 3 | 2 |
| `TThostFtdcProductClassType` | 产品类型类型 | `char` | 8 | 3 |
| `TThostFtdcAPIProductClassType` | 产品类型类型 | `char` | 8 | 0 |
| `TThostFtdcInstLifePhaseType` | 合约生命周期状态类型 | `char` | 4 | 1 |
| `TThostFtdcDirectionType` | 买卖方向类型 | `char` | 2 | 23 |
| `TThostFtdcPositionTypeType` | 持仓类型类型 | `char` | 2 | 2 |
| `TThostFtdcPosiDirectionType` | 持仓多空方向类型 | `char` | 3 | 7 |
| `TThostFtdcSysSettlementStatusType` | 系统结算状态类型 | `char` | 5 | 0 |
| `TThostFtdcRatioAttrType` | 费率属性类型 | `char` | 2 | 0 |
| `TThostFtdcHedgeFlagType` | 投机套保标志类型 | `char` | 6 | 47 |
| `TThostFtdcBillHedgeFlagType` | 投机套保标志类型 | `char` | 3 | 0 |
| `TThostFtdcClientIDTypeType` | 交易编码类型类型 | `char` | 4 | 3 |
| `TThostFtdcOrderPriceTypeType` | 报单价格条件类型 | `char` | 16 | 6 |
| `TThostFtdcOffsetFlagType` | 开平标志类型 | `char` | 7 | 14 |
| `TThostFtdcForceCloseReasonType` | 强平原因类型 | `char` | 8 | 6 |
| `TThostFtdcOrderTypeType` | 报单类型类型 | `char` | 8 | 3 |
| `TThostFtdcTimeConditionType` | 有效期类型类型 | `char` | 6 | 6 |
| `TThostFtdcVolumeConditionType` | 成交量类型类型 | `char` | 3 | 6 |
| `TThostFtdcContingentConditionType` | 触发条件类型 | `char` | 16 | 6 |
| `TThostFtdcActionFlagType` | 操作标志类型 | `char` | 2 | 15 |
| `TThostFtdcTradingRightType` | 交易权限类型 | `char` | 3 | 3 |
| `TThostFtdcOrderSourceType` | 报单来源类型 | `char` | 2 | 3 |
| `TThostFtdcTradeTypeType` | 成交类型类型 | `char` | 7 | 4 |
| `TThostFtdcSpecPosiTypeType` | 特殊持仓明细标识类型 | `char` | 2 | 2 |
| `TThostFtdcPriceSourceType` | 成交价来源类型 | `char` | 4 | 2 |
| `TThostFtdcInstrumentStatusType` | 合约交易状态类型 | `char` | 7 | 2 |
| `TThostFtdcInstStatusEnterReasonType` | 品种进入交易状态原因类型 | `char` | 3 | 1 |
| `TThostFtdcBatchStatusType` | 处理状态类型 | `char` | 3 | 0 |
| `TThostFtdcReturnStyleType` | 按品种返还方式类型 | `char` | 2 | 0 |
| `TThostFtdcReturnPatternType` | 返还模式类型 | `char` | 2 | 0 |
| `TThostFtdcReturnLevelType` | 返还级别类型 | `char` | 9 | 0 |
| `TThostFtdcReturnStandardType` | 返还标准类型 | `char` | 2 | 0 |
| `TThostFtdcMortgageTypeType` | 质押类型类型 | `char` | 2 | 0 |
| `TThostFtdcInvestorSettlementParamIDType` | 投资者结算参数代码类型 | `char` | 3 | 0 |
| `TThostFtdcExchangeSettlementParamIDType` | 交易所结算参数代码类型 | `char` | 11 | 0 |
| `TThostFtdcSystemParamIDType` | 系统参数代码类型 | `char` | 23 | 0 |
| `TThostFtdcTradeParamIDType` | 交易系统参数代码类型 | `char` | 21 | 1 |
| `TThostFtdcFileIDType` | 文件标识类型 | `char` | 12 | 0 |
| `TThostFtdcFileTypeType` | 文件上传类型类型 | `char` | 2 | 0 |
| `TThostFtdcFileFormatType` | 文件格式类型 | `char` | 3 | 0 |
| `TThostFtdcFileUploadStatusType` | 文件状态类型 | `char` | 5 | 0 |
| `TThostFtdcTransferDirectionType` | 移仓方向类型 | `char` | 2 | 0 |
| `TThostFtdcSpecialCreateRuleType` | 特殊的创建规则类型 | `char` | 2 | 0 |
| `TThostFtdcBasisPriceTypeType` | 挂牌基准价类型类型 | `char` | 2 | 0 |
| `TThostFtdcProductLifePhaseType` | 产品生命周期状态类型 | `char` | 3 | 0 |
| `TThostFtdcDeliveryModeType` | 交割方式类型 | `char` | 2 | 0 |
| `TThostFtdcFundIOTypeType` | 出入金类型类型 | `char` | 3 | 0 |
| `TThostFtdcFundTypeType` | 资金类型类型 | `char` | 4 | 0 |
| `TThostFtdcFundDirectionType` | 出入金方向类型 | `char` | 2 | 0 |
| `TThostFtdcFundStatusType` | 资金状态类型 | `char` | 3 | 0 |
| `TThostFtdcPublishStatusType` | 发布状态类型 | `char` | 3 | 0 |
| `TThostFtdcSystemStatusType` | 系统状态类型 | `char` | 7 | 0 |
| `TThostFtdcSettlementStatusType` | 结算状态类型 | `char` | 4 | 0 |
| `TThostFtdcInvestorTypeType` | 投资者类型类型 | `char` | 5 | 0 |
| `TThostFtdcBrokerTypeType` | 经纪公司类型类型 | `char` | 2 | 0 |
| `TThostFtdcRiskLevelType` | 风险等级类型 | `char` | 4 | 0 |
| `TThostFtdcFeeAcceptStyleType` | 手续费收取方式类型 | `char` | 4 | 0 |
| `TThostFtdcPasswordTypeType` | 密码类型类型 | `char` | 2 | 0 |
| `TThostFtdcAlgorithmType` | 盈亏算法类型 | `char` | 4 | 3 |
| `TThostFtdcIncludeCloseProfitType` | 是否包含平仓盈利类型 | `char` | 2 | 3 |
| `TThostFtdcAllWithoutTradeType` | 是否受可提比例限制类型 | `char` | 3 | 1 |
| `TThostFtdcFuturePwdFlagType` | 资金密码核对标志类型 | `char` | 2 | 3 |
| `TThostFtdcTransferTypeType` | 银期转账类型类型 | `char` | 2 | 0 |
| `TThostFtdcTransferValidFlagType` | 转账有效标志类型 | `char` | 3 | 1 |
| `TThostFtdcReasonType` | 事由类型 | `char` | 3 | 0 |
| `TThostFtdcSexType` | 性别类型 | `char` | 3 | 0 |
| `TThostFtdcUserTypeType` | 用户类型类型 | `char` | 3 | 3 |
| `TThostFtdcRateTypeType` | 费率类型类型 | `char` | 1 | 0 |
| `TThostFtdcNoteTypeType` | 通知类型类型 | `char` | 6 | 0 |
| `TThostFtdcSettlementStyleType` | 结算单方式类型 | `char` | 2 | 0 |
| `TThostFtdcSettlementBillTypeType` | 结算单类型类型 | `char` | 2 | 0 |
| `TThostFtdcUserRightTypeType` | 客户权限类型类型 | `char` | 5 | 1 |
| `TThostFtdcMarginPriceTypeType` | 保证金价格类型类型 | `char` | 4 | 1 |
| `TThostFtdcBillGenStatusType` | 结算单生成状态类型 | `char` | 3 | 0 |
| `TThostFtdcAlgoTypeType` | 算法类型类型 | `char` | 2 | 0 |
| `TThostFtdcHandlePositionAlgoIDType` | 持仓处理算法编号类型 | `char` | 3 | 1 |
| `TThostFtdcFindMarginRateAlgoIDType` | 寻找保证金率算法编号类型 | `char` | 3 | 1 |
| `TThostFtdcHandleTradingAccountAlgoIDType` | 资金处理算法编号类型 | `char` | 3 | 1 |
| `TThostFtdcPersonTypeType` | 联系人类型类型 | `char` | 14 | 1 |
| `TThostFtdcQueryInvestorRangeType` | 查询范围类型 | `char` | 3 | 0 |
| `TThostFtdcInvestorRiskStatusType` | 投资者风险状态类型 | `char` | 5 | 0 |
| `TThostFtdcUserEventTypeType` | 用户事件类型类型 | `char` | 9 | 2 |
| `TThostFtdcCloseStyleType` | 平仓方式类型 | `char` | 2 | 0 |
| `TThostFtdcStatModeType` | 统计方式类型 | `char` | 4 | 0 |
| `TThostFtdcParkedOrderStatusType` | 预埋单状态类型 | `char` | 3 | 2 |
| `TThostFtdcVirDealStatusType` | 处理状态类型 | `char` | 2 | 0 |
| `TThostFtdcOrgSystemIDType` | 原有系统代码类型 | `char` | 3 | 0 |
| `TThostFtdcVirTradeStatusType` | 交易状态类型 | `char` | 7 | 0 |
| `TThostFtdcVirBankAccTypeType` | 银行帐户类型类型 | `char` | 3 | 0 |
| `TThostFtdcVirementStatusType` | 银行帐户类型类型 | `char` | 2 | 0 |
| `TThostFtdcVirementAvailAbilityType` | 有效标志类型 | `char` | 3 | 0 |
| `TThostFtdcVirementTradeCodeType` | 交易代码类型 | `char` | 4 | 0 |
| `TThostFtdcAMLGenStatusType` | Aml生成方式类型 | `char` | 2 | 0 |
| `TThostFtdcCFMMCKeyKindType` | 动态密钥类别(保证金监管)类型 | `char` | 3 | 1 |
| `TThostFtdcCertificationTypeType` | 证件类型类型 | `char` | 12 | 0 |
| `TThostFtdcFileBusinessCodeType` | 文件业务功能类型 | `char` | 16 | 1 |
| `TThostFtdcCashExchangeCodeType` | 汇钞标志类型 | `char` | 2 | 4 |
| `TThostFtdcYesNoIndicatorType` | 是或否标识类型 | `char` | 2 | 15 |
| `TThostFtdcBanlanceTypeType` | 余额类型类型 | `char` | 4 | 0 |
| `TThostFtdcGenderType` | 性别类型 | `char` | 3 | 8 |
| `TThostFtdcFeePayFlagType` | 费用支付标志类型 | `char` | 3 | 4 |
| `TThostFtdcPassWordKeyTypeType` | 密钥类型类型 | `char` | 4 | 0 |
| `TThostFtdcFBTPassWordTypeType` | 密码类型类型 | `char` | 4 | 0 |
| `TThostFtdcFBTEncryModeType` | 加密方式类型 | `char` | 3 | 0 |
| `TThostFtdcBankRepealFlagType` | 银行冲正标志类型 | `char` | 3 | 2 |
| `TThostFtdcBrokerRepealFlagType` | 期商冲正标志类型 | `char` | 3 | 2 |
| `TThostFtdcInstitutionTypeType` | 机构类别类型 | `char` | 3 | 2 |
| `TThostFtdcLastFragmentType` | 最后分片标志类型 | `char` | 2 | 28 |
| `TThostFtdcBankAccStatusType` | 银行账户状态类型 | `char` | 3 | 0 |
| `TThostFtdcMoneyAccountStatusType` | 资金账户状态类型 | `char` | 2 | 8 |
| `TThostFtdcManageStatusType` | 存管状态类型 | `char` | 3 | 0 |
| `TThostFtdcSystemTypeType` | 应用系统类型类型 | `char` | 3 | 0 |
| `TThostFtdcTxnEndFlagType` | 银期转帐划转结果标志类型 | `char` | 7 | 0 |
| `TThostFtdcProcessStatusType` | 银期转帐服务处理状态类型 | `char` | 3 | 0 |
| `TThostFtdcCustTypeType` | 客户类型类型 | `char` | 2 | 19 |
| `TThostFtdcFBTTransferDirectionType` | 银期转帐方向类型 | `char` | 2 | 0 |
| `TThostFtdcOpenOrDestroyType` | 开销户类别类型 | `char` | 2 | 1 |
| `TThostFtdcAvailabilityFlagType` | 有效标志类型 | `char` | 3 | 1 |
| `TThostFtdcOrganTypeType` | 机构类型类型 | `char` | 3 | 0 |
| `TThostFtdcOrganLevelType` | 机构级别类型 | `char` | 2 | 0 |
| `TThostFtdcProtocalIDType` | 协议类型类型 | `char` | 7 | 0 |
| `TThostFtdcConnectModeType` | 套接字连接方式类型 | `char` | 2 | 0 |
| `TThostFtdcSyncModeType` | 套接字通信方式类型 | `char` | 2 | 0 |
| `TThostFtdcBankAccTypeType` | 银行帐号类型类型 | `char` | 3 | 28 |
| `TThostFtdcFutureAccTypeType` | 期货公司帐号类型类型 | `char` | 3 | 1 |
| `TThostFtdcOrganStatusType` | 接入机构状态类型 | `char` | 7 | 0 |
| `TThostFtdcCCBFeeModeType` | 建行收费模式类型 | `char` | 2 | 0 |
| `TThostFtdcCommApiTypeType` | 通讯API类型类型 | `char` | 3 | 0 |
| `TThostFtdcLinkStatusType` | 连接状态类型 | `char` | 2 | 0 |
| `TThostFtdcPwdFlagType` | 密码核对标志类型 | `char` | 3 | 26 |
| `TThostFtdcSecuAccTypeType` | 期货帐号类型类型 | `char` | 4 | 0 |
| `TThostFtdcTransferStatusType` | 转账交易状态类型 | `char` | 2 | 4 |
| `TThostFtdcSponsorTypeType` | 发起方类型 | `char` | 2 | 0 |
| `TThostFtdcReqRspTypeType` | 请求响应类别类型 | `char` | 2 | 0 |
| `TThostFtdcFBTUserEventTypeType` | 银期转帐用户事件类型类型 | `char` | 16 | 0 |
| `TThostFtdcDBOperationType` | 记录操作类型类型 | `char` | 3 | 0 |
| `TThostFtdcSyncFlagType` | 同步标记类型 | `char` | 2 | 0 |
| `TThostFtdcSyncTypeType` | 同步类型类型 | `char` | 3 | 0 |
| `TThostFtdcExDirectionType` | 换汇方向类型 | `char` | 2 | 0 |
| `TThostFtdcFBEResultFlagType` | 换汇成功标志类型 | `char` | 4 | 0 |
| `TThostFtdcFBEExchStatusType` | 换汇交易状态类型 | `char` | 2 | 0 |
| `TThostFtdcFBEFileFlagType` | 换汇文件标志类型 | `char` | 2 | 0 |
| `TThostFtdcFBEAlreadyTradeType` | 换汇已交易标志类型 | `char` | 2 | 0 |
| `TThostFtdcFBEUserEventTypeType` | 银期换汇用户事件类型类型 | `char` | 10 | 0 |
| `TThostFtdcFBEReqFlagType` | 换汇发送标志类型 | `char` | 5 | 0 |
| `TThostFtdcNotifyClassType` | 风险通知类型类型 | `char` | 6 | 0 |
| `TThostFtdcForceCloseTypeType` | 强平单类型类型 | `char` | 3 | 0 |
| `TThostFtdcRiskNotifyMethodType` | 风险通知途径类型 | `char` | 4 | 0 |
| `TThostFtdcRiskNotifyStatusType` | 风险通知状态类型 | `char` | 6 | 0 |
| `TThostFtdcRiskUserEventType` | 风控用户操作事件类型 | `char` | 1 | 0 |
| `TThostFtdcConditionalOrderSortTypeType` | 条件单索引条件类型 | `char` | 6 | 0 |
| `TThostFtdcSendTypeType` | 报送状态类型 | `char` | 7 | 0 |
| `TThostFtdcClientIDStatusType` | 交易编码状态类型 | `char` | 6 | 0 |
| `TThostFtdcQuestionTypeType` | 特有信息类型类型 | `char` | 3 | 0 |
| `TThostFtdcBusinessTypeType` | 业务类型类型 | `char` | 3 | 0 |
| `TThostFtdcCfmmcReturnCodeType` | 监控中心返回码类型 | `char` | 5 | 0 |
| `TThostFtdcClientTypeType` | 客户类型类型 | `char` | 6 | 0 |
| `TThostFtdcExchangeIDTypeType` | 交易所编号类型 | `char` | 5 | 0 |
| `TThostFtdcExClientIDTypeType` | 交易编码类型类型 | `char` | 3 | 0 |
| `TThostFtdcUpdateFlagType` | 更新状态类型 | `char` | 6 | 0 |
| `TThostFtdcApplyOperateIDType` | 申请动作类型 | `char` | 8 | 0 |
| `TThostFtdcApplyStatusIDType` | 申请状态类型 | `char` | 5 | 0 |
| `TThostFtdcSendMethodType` | 发送方式类型 | `char` | 2 | 0 |
| `TThostFtdcEventModeType` | 操作方法类型 | `char` | 7 | 0 |
| `TThostFtdcUOAAutoSendType` | 统一开户申请自动发送类型 | `char` | 4 | 0 |
| `TThostFtdcFlowIDType` | 流程ID类型 | `char` | 3 | 0 |
| `TThostFtdcCheckLevelType` | 复核级别类型 | `char` | 3 | 0 |
| `TThostFtdcCheckStatusType` | 复核级别类型 | `char` | 5 | 0 |
| `TThostFtdcUsedStatusType` | 生效状态类型 | `char` | 3 | 0 |
| `TThostFtdcBankAcountOriginType` | 账户来源类型 | `char` | 2 | 0 |
| `TThostFtdcMonthBillTradeSumType` | 结算单月报成交汇总方式类型 | `char` | 3 | 0 |
| `TThostFtdcFBTTradeCodeEnumType` | 银期交易代码枚举类型 | `char` | 4 | 0 |
| `TThostFtdcOTPTypeType` | 动态令牌类型类型 | `char` | 2 | 2 |
| `TThostFtdcOTPStatusType` | 动态令牌状态类型 | `char` | 3 | 0 |
| `TThostFtdcBrokerUserTypeType` | 经济公司用户类型类型 | `char` | 2 | 0 |
| `TThostFtdcFutureTypeType` | 期货类型类型 | `char` | 2 | 0 |
| `TThostFtdcFundEventTypeType` | 资金管理操作类型类型 | `char` | 9 | 0 |
| `TThostFtdcAccountSourceTypeType` | 资金账户来源类型 | `char` | 2 | 1 |
| `TThostFtdcCodeSourceTypeType` | 交易编码来源类型 | `char` | 2 | 0 |
| `TThostFtdcUserRangeType` | 操作员范围类型 | `char` | 2 | 0 |
| `TThostFtdcByGroupType` | 交易统计表按客户统计方式类型 | `char` | 2 | 0 |
| `TThostFtdcTradeSumStatModeType` | 交易统计表按范围统计方式类型 | `char` | 3 | 0 |
| `TThostFtdcExprSetModeType` | 日期表达式设置类型类型 | `char` | 2 | 0 |
| `TThostFtdcRateInvestorRangeType` | 投资者范围类型 | `char` | 3 | 0 |
| `TThostFtdcSyncDataStatusType` | 主次用系统数据同步状态类型 | `char` | 3 | 0 |
| `TThostFtdcTradeSourceType` | 成交来源类型 | `char` | 2 | 2 |
| `TThostFtdcFlexStatModeType` | 产品合约统计方式类型 | `char` | 3 | 0 |
| `TThostFtdcByInvestorRangeType` | 投资者范围统计方式类型 | `char` | 2 | 0 |
| `TThostFtdcPropertyInvestorRangeType` | 投资者范围类型 | `char` | 3 | 0 |
| `TThostFtdcFileStatusType` | 文件状态类型 | `char` | 3 | 0 |
| `TThostFtdcFileGenStyleType` | 文件生成方式类型 | `char` | 2 | 0 |
| `TThostFtdcSysOperModeType` | 系统日志操作方法类型 | `char` | 7 | 0 |
| `TThostFtdcSysOperTypeType` | 系统日志操作类型类型 | `char` | 16 | 0 |
| `TThostFtdcCSRCDataQueyTypeType` | 上报数据查询类型类型 | `char` | 2 | 0 |
| `TThostFtdcFreezeStatusType` | 休眠状态类型 | `char` | 2 | 0 |
| `TThostFtdcStandardStatusType` | 规范状态类型 | `char` | 2 | 0 |
| `TThostFtdcRightParamTypeType` | 配置类型类型 | `char` | 4 | 0 |
| `TThostFtdcDataStatusType` | 反洗钱审核表数据状态类型 | `char` | 2 | 0 |
| `TThostFtdcAMLCheckStatusType` | 审核状态类型 | `char` | 4 | 0 |
| `TThostFtdcAmlDateTypeType` | 日期类型类型 | `char` | 2 | 0 |
| `TThostFtdcAmlCheckLevelType` | 审核级别类型 | `char` | 4 | 0 |
| `TThostFtdcExportFileTypeType` | 导出文件类型类型 | `char` | 3 | 0 |
| `TThostFtdcSettleManagerTypeType` | 结算配置类型类型 | `char` | 4 | 0 |
| `TThostFtdcSettleManagerLevelType` | 结算配置等级类型 | `char` | 4 | 0 |
| `TThostFtdcSettleManagerGroupType` | 模块分组类型 | `char` | 3 | 0 |
| `TThostFtdcLimitUseTypeType` | 保值额度使用类型类型 | `char` | 2 | 0 |
| `TThostFtdcDataResourceType` | 数据来源类型 | `char` | 3 | 0 |
| `TThostFtdcMarginTypeType` | 保证金类型类型 | `char` | 3 | 0 |
| `TThostFtdcActiveTypeType` | 生效类型类型 | `char` | 2 | 0 |
| `TThostFtdcMarginRateTypeType` | 冲突保证金率类型类型 | `char` | 3 | 0 |
| `TThostFtdcBackUpStatusType` | 备份数据状态类型 | `char` | 4 | 0 |
| `TThostFtdcInitSettlementType` | 结算初始化状态类型 | `char` | 3 | 0 |
| `TThostFtdcReportStatusType` | 报表数据生成状态类型 | `char` | 4 | 0 |
| `TThostFtdcSaveStatusType` | 数据归档状态类型 | `char` | 2 | 0 |
| `TThostFtdcSettArchiveStatusType` | 结算确认数据归档状态类型 | `char` | 4 | 0 |
| `TThostFtdcCTPTypeType` | CTP交易系统类型类型 | `char` | 3 | 0 |
| `TThostFtdcCloseDealTypeType` | 平仓处理类型类型 | `char` | 2 | 1 |
| `TThostFtdcMortgageFundUseRangeType` | 货币质押资金可用范围类型 | `char` | 4 | 1 |
| `TThostFtdcSpecProductTypeType` | 特殊产品类型类型 | `char` | 3 | 0 |
| `TThostFtdcFundMortgageTypeType` | 货币质押类型类型 | `char` | 2 | 0 |
| `TThostFtdcAccountSettlementParamIDType` | 投资者账户结算参数代码类型 | `char` | 2 | 0 |
| `TThostFtdcFundMortDirectionType` | 货币质押方向类型 | `char` | 2 | 0 |
| `TThostFtdcBusinessClassType` | 换汇类别类型 | `char` | 3 | 0 |
| `TThostFtdcSwapSourceTypeType` | 换汇数据来源类型 | `char` | 2 | 0 |
| `TThostFtdcCurrExDirectionType` | 换汇类型类型 | `char` | 2 | 0 |
| `TThostFtdcCurrencySwapStatusType` | 申请状态类型 | `char` | 7 | 0 |
| `TThostFtdcReqFlagType` | 换汇发送标志类型 | `char` | 4 | 0 |
| `TThostFtdcResFlagType` | 换汇返回成功标志类型 | `char` | 3 | 0 |
| `TThostFtdcExStatusType` | 修改状态类型 | `char` | 2 | 0 |
| `TThostFtdcClientRegionType` | 开户客户地域类型 | `char` | 3 | 0 |
| `TThostFtdcHasBoardType` | 是否有董事会类型 | `char` | 2 | 0 |
| `TThostFtdcStartModeType` | 启动模式类型 | `char` | 3 | 0 |
| `TThostFtdcTemplateTypeType` | 模型类型类型 | `char` | 3 | 0 |
| `TThostFtdcLoginModeType` | 登录模式类型 | `char` | 2 | 1 |
| `TThostFtdcPromptTypeType` | 日历提示类型类型 | `char` | 2 | 0 |
| `TThostFtdcHasTrusteeType` | 是否有托管人类型 | `char` | 2 | 0 |
| `TThostFtdcAmTypeType` | 机构类型类型 | `char` | 6 | 0 |
| `TThostFtdcCSRCFundIOTypeType` | 出入金类型类型 | `char` | 2 | 0 |
| `TThostFtdcCusAccountTypeType` | 结算账户类型类型 | `char` | 4 | 0 |
| `TThostFtdcLanguageTypeType` | 通知语言类型类型 | `char` | 2 | 0 |
| `TThostFtdcAssetmgrClientTypeType` | 资产管理客户类型类型 | `char` | 3 | 0 |
| `TThostFtdcAssetmgrTypeType` | 投资类型类型 | `char` | 2 | 0 |
| `TThostFtdcCheckInstrTypeType` | 合约比较类型类型 | `char` | 3 | 0 |
| `TThostFtdcDeliveryTypeType` | 交割类型类型 | `char` | 2 | 0 |
| `TThostFtdcMaxMarginSideAlgorithmType` | 大额单边保证金算法类型 | `char` | 2 | 1 |
| `TThostFtdcDAClientTypeType` | 资产管理客户类型类型 | `char` | 3 | 0 |
| `TThostFtdcUOAAssetmgrTypeType` | 投资类型类型 | `char` | 2 | 0 |
| `TThostFtdcDirectionEnType` | 买卖方向类型 | `char` | 2 | 0 |
| `TThostFtdcOffsetFlagEnType` | 开平标志类型 | `char` | 7 | 0 |
| `TThostFtdcHedgeFlagEnType` | 投机套保标志类型 | `char` | 3 | 0 |
| `TThostFtdcFundIOTypeEnType` | 出入金类型类型 | `char` | 3 | 0 |
| `TThostFtdcFundTypeEnType` | 资金类型类型 | `char` | 4 | 0 |
| `TThostFtdcFundDirectionEnType` | 出入金方向类型 | `char` | 2 | 0 |
| `TThostFtdcFundMortDirectionEnType` | 货币质押方向类型 | `char` | 2 | 0 |
| `TThostFtdcOptionsTypeType` | 期权类型类型 | `char` | 2 | 1 |
| `TThostFtdcStrikeModeType` | 执行方式类型 | `char` | 3 | 0 |
| `TThostFtdcStrikeTypeType` | 执行类型类型 | `char` | 2 | 0 |
| `TThostFtdcApplyTypeType` | 中金所期权放弃执行申请类型类型 | `char` | 1 | 0 |
| `TThostFtdcGiveUpDataSourceType` | 放弃执行申请数据来源类型 | `char` | 2 | 0 |
| `TThostFtdcExecResultType` | 执行结果类型 | `char` | 12 | 4 |
| `TThostFtdcCombinationTypeType` | 组合类型类型 | `char` | 11 | 1 |
| `TThostFtdcDceCombinationTypeType` | 组合类型类型 | `char` | 11 | 1 |
| `TThostFtdcOptionRoyaltyPriceTypeType` | 期权权利金价格类型类型 | `char` | 3 | 1 |
| `TThostFtdcBalanceAlgorithmType` | 权益算法类型 | `char` | 2 | 1 |
| `TThostFtdcActionTypeType` | 执行类型类型 | `char` | 2 | 6 |
| `TThostFtdcForQuoteStatusType` | 询价状态类型 | `char` | 3 | 2 |
| `TThostFtdcValueMethodType` | 取值方式类型 | `char` | 2 | 1 |
| `TThostFtdcExecOrderPositionFlagType` | 期权行权后是否保留期货头寸的标记类型 | `char` | 2 | 4 |
| `TThostFtdcExecOrderCloseFlagType` | 期权行权后生成的头寸是否自动平仓类型 | `char` | 2 | 4 |
| `TThostFtdcProductTypeType` | 产品类型类型 | `char` | 2 | 0 |
| `TThostFtdcCZCEUploadFileNameType` | 郑商所结算文件名类型 | `char` | 8 | 0 |
| `TThostFtdcDCEUploadFileNameType` | 大商所结算文件名类型 | `char` | 8 | 0 |
| `TThostFtdcSHFEUploadFileNameType` | 上期所结算文件名类型 | `char` | 4 | 0 |
| `TThostFtdcCFFEXUploadFileNameType` | 中金所结算文件名类型 | `char` | 4 | 0 |
| `TThostFtdcCombDirectionType` | 组合指令方向类型 | `char` | 3 | 3 |
| `TThostFtdcStrikeOffsetTypeType` | 行权偏移类型类型 | `char` | 4 | 1 |
| `TThostFtdcReserveOpenAccStasType` | 预约开户状态类型 | `char` | 4 | 1 |
| `TThostFtdcWeakPasswordSourceType` | 弱密码来源类型 | `char` | 2 | 0 |
| `TThostFtdcOptSelfCloseFlagType` | 期权行权的头寸是否自对冲类型 | `char` | 4 | 4 |
| `TThostFtdcBizTypeType` | 业务类型类型 | `char` | 2 | 4 |
| `TThostFtdcAppTypeType` | 用户App类型类型 | `char` | 4 | 2 |
| `TThostFtdcResponseValueType` | 应答类型类型 | `char` | 2 | 0 |
| `TThostFtdcOTCTradeTypeType` | OTC成交类型类型 | `char` | 2 | 0 |
| `TThostFtdcMatchTypeType` | 期现风险匹配方式类型 | `char` | 2 | 0 |
| `TThostFtdcAuthTypeType` | 用户终端认证方式类型 | `char` | 2 | 1 |
| `TThostFtdcClassTypeType` | 合约分类方式类型 | `char` | 4 | 1 |
| `TThostFtdcTradingTypeType` | 合约交易状态分类方式类型 | `char` | 3 | 1 |
| `TThostFtdcProductStatusType` | 产品状态类型 | `char` | 2 | 2 |
| `TThostFtdcSyncDeltaStatusType` | 追平状态类型 | `char` | 4 | 1 |
| `TThostFtdcActionDirectionType` | 操作标志类型 | `char` | 3 | 14 |

## TThostFtdcExchangePropertyType — 交易所属性类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_EXP_Normal` | `'0'` | 正常 |
| `THOST_FTDC_EXP_GenOrderByTrade` | `'1'` | 根据成交生成报单 |

**使用字段**（1）：`cCtpExchange.ExchangeProperty`

## TThostFtdcIdCardTypeType — 证件类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ICT_EID` | `'0'` | 组织机构代码 |
| `THOST_FTDC_ICT_IDCard` | `'1'` | 中国公民身份证 |
| `THOST_FTDC_ICT_OfficerIDCard` | `'2'` | 军官证 |
| `THOST_FTDC_ICT_PoliceIDCard` | `'3'` | 警官证 |
| `THOST_FTDC_ICT_SoldierIDCard` | `'4'` | 士兵证 |
| `THOST_FTDC_ICT_HouseholdRegister` | `'5'` | 户口簿 |
| `THOST_FTDC_ICT_Passport` | `'6'` | 护照 |
| `THOST_FTDC_ICT_TaiwanCompatriotIDCard` | `'7'` | 台胞证 |
| `THOST_FTDC_ICT_HomeComingCard` | `'8'` | 回乡证 |
| `THOST_FTDC_ICT_LicenseNo` | `'9'` | 营业执照号 |
| `THOST_FTDC_ICT_TaxNo` | `'A'` | 税务登记号/当地纳税ID |
| `THOST_FTDC_ICT_HMMainlandTravelPermit` | `'B'` | 港澳居民来往内地通行证 |
| `THOST_FTDC_ICT_TwMainlandTravelPermit` | `'C'` | 台湾居民来往大陆通行证 |
| `THOST_FTDC_ICT_DrivingLicense` | `'D'` | 驾照 |
| `THOST_FTDC_ICT_SocialID` | `'F'` | 当地社保ID |
| `THOST_FTDC_ICT_LocalID` | `'G'` | 当地身份证 |
| `THOST_FTDC_ICT_BusinessRegistration` | `'H'` | 商业登记证 |
| `THOST_FTDC_ICT_HKMCIDCard` | `'I'` | 港澳永久性居民身份证 |
| `THOST_FTDC_ICT_AccountsPermits` | `'J'` | 人行开户许可证 |
| `THOST_FTDC_ICT_FrgPrmtRdCard` | `'K'` | 外国人永久居留证 |
| `THOST_FTDC_ICT_CptMngPrdLetter` | `'L'` | 资管产品备案函 |
| `THOST_FTDC_ICT_UniformSocialCreditCode` | `'N'` | 统一社会信用代码 |
| `THOST_FTDC_ICT_CorporationCertNo` | `'O'` | 机构成立证明文件 |
| `THOST_FTDC_ICT_OtherCard` | `'x'` | 其他证件 |

**使用字段**（23）：`cCtpInvestor.IdentifiedCardType`、`cCtpSyncingInvestor.IdentifiedCardType`、`cCtpLinkMan.IdentifiedCardType`、`cCtpReqOpenAccount.IdCardType`、`cCtpReqCancelAccount.IdCardType`、`cCtpReqChangeAccount.IdCardType`、`cCtpReqTransfer.IdCardType`、`cCtpRspTransfer.IdCardType`、`cCtpReqRepeal.IdCardType`、`cCtpRspRepeal.IdCardType`、`cCtpReqQueryAccount.IdCardType`、`cCtpRspQueryAccount.IdCardType`、`cCtpReqQueryTradeResultBySerial.IdCardType`、`cCtpVerifyCustInfo.IdCardType`、`cCtpVerifyFuturePasswordAndCustInfo.IdCardType`、`cCtpNotifyQueryAccount.IdCardType`、`cCtpTransferSerial.IdCardType`、`cCtpAccountregister.IdCardType`、`cCtpOpenAccount.IdCardType`、`cCtpCancelAccount.IdCardType`、`cCtpChangeAccount.IdCardType`、`cCtpReserveOpenAccountConfirm.IdCardType`、`cCtpReserveOpenAccount.IdCardType`

## TThostFtdcInvestorRangeType — 投资者范围类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_IR_All` | `'1'` | 所有 |
| `THOST_FTDC_IR_Group` | `'2'` | 投资者组 |
| `THOST_FTDC_IR_Single` | `'3'` | 单一投资者 |

**使用字段**（26）：`cCtpInstrumentMarginRate.InvestorRange`、`cCtpInstrumentCommissionRate.InvestorRange`、`cCtpInstrumentTradingRight.InvestorRange`、`cCtpInstrumentMarginRateAdjust.InvestorRange`、`cCtpSyncingInstrumentMarginRate.InvestorRange`、`cCtpSyncingInstrumentCommissionRate.InvestorRange`、`cCtpSyncingInstrumentTradingRight.InvestorRange`、`cCtpOptionInstrMiniMargin.InvestorRange`、`cCtpOptionInstrMarginAdjust.InvestorRange`、`cCtpOptionInstrCommRate.InvestorRange`、`cCtpOptionInstrTradingRight.InvestorRange`、`cCtpOptionInstrDelta.InvestorRange`、`cCtpStrikeOffset.InvestorRange`、`cCtpMMOptionInstrCommRate.InvestorRange`、`cCtpMMInstrumentCommissionRate.InvestorRange`、`cCtpInstrumentOrderCommRate.InvestorRange`、`cCtpInstrumentMarginRateUL.InvestorRange`、`cCtpFutureLimitPosiParam.InvestorRange`、`cCtpDiscount.InvestorRange`、`cCtpInvestorWithdrawAlgorithm.InvestorRange`、`cCtpTradingNotice.InvestorRange`、`cCtpSyncDeltaInvstMarginRate.InvestorRange`、`cCtpSyncDeltaOptInvstMargin.InvestorRange`、`cCtpSyncDeltaInvstMarginRateUL.InvestorRange`、`cCtpSyncDeltaOptInvstCommRate.InvestorRange`、`cCtpSyncDeltaInvstCommRate.InvestorRange`

## TThostFtdcDepartmentRangeType — 投资者范围类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_DR_All` | `'1'` | 所有 |
| `THOST_FTDC_DR_Group` | `'2'` | 组织架构 |
| `THOST_FTDC_DR_Single` | `'3'` | 单一投资者 |

**使用字段**（1）：`cCtpDepartmentUser.InvestorRange`

## TThostFtdcDataSyncStatusType — 数据同步状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_DS_Asynchronous` | `'1'` | 未同步 |
| `THOST_FTDC_DS_Synchronizing` | `'2'` | 同步中 |
| `THOST_FTDC_DS_Synchronized` | `'3'` | 已同步 |

**使用字段**（1）：`cCtpSyncStatus.DataSyncStatus`

## TThostFtdcBrokerDataSyncStatusType — 经纪公司数据同步状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BDS_Synchronized` | `'1'` | 已同步 |
| `THOST_FTDC_BDS_Synchronizing` | `'2'` | 同步中 |

## TThostFtdcExchangeConnectStatusType — 交易所连接状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ECS_NoConnection` | `'1'` | 没有任何连接 |
| `THOST_FTDC_ECS_QryInstrumentSent` | `'2'` | 已经发出合约查询请求 |
| `THOST_FTDC_ECS_GotInformation` | `'9'` | 已经获取信息 |

## TThostFtdcTraderConnectStatusType — 交易所交易员连接状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TCS_NotConnected` | `'1'` | 没有任何连接 |
| `THOST_FTDC_TCS_Connected` | `'2'` | 已经连接 |
| `THOST_FTDC_TCS_QryInstrumentSent` | `'3'` | 已经发出合约查询请求 |
| `THOST_FTDC_TCS_SubPrivateFlow` | `'4'` | 订阅私有流 |

**使用字段**（2）：`cCtpTraderOffer.TraderConnectStatus`、`cCtpMDTraderOffer.TraderConnectStatus`

## TThostFtdcFunctionCodeType — 功能代码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FC_DataAsync` | `'1'` | 数据异步化 |
| `THOST_FTDC_FC_ForceUserLogout` | `'2'` | 强制用户登出 |
| `THOST_FTDC_FC_UserPasswordUpdate` | `'3'` | 变更管理用户口令 |
| `THOST_FTDC_FC_BrokerPasswordUpdate` | `'4'` | 变更经纪公司口令 |
| `THOST_FTDC_FC_InvestorPasswordUpdate` | `'5'` | 变更投资者口令 |
| `THOST_FTDC_FC_OrderInsert` | `'6'` | 报单插入 |
| `THOST_FTDC_FC_OrderAction` | `'7'` | 报单操作 |
| `THOST_FTDC_FC_SyncSystemData` | `'8'` | 同步系统数据 |
| `THOST_FTDC_FC_SyncBrokerData` | `'9'` | 同步经纪公司数据 |
| `THOST_FTDC_FC_BachSyncBrokerData` | `'A'` | 批量同步经纪公司数据 |
| `THOST_FTDC_FC_SuperQuery` | `'B'` | 超级查询 |
| `THOST_FTDC_FC_ParkedOrderInsert` | `'C'` | 预埋报单插入 |
| `THOST_FTDC_FC_ParkedOrderAction` | `'D'` | 预埋报单操作 |
| `THOST_FTDC_FC_SyncOTP` | `'E'` | 同步动态令牌 |
| `THOST_FTDC_FC_DeleteOrder` | `'F'` | 删除未知单 |

**使用字段**（1）：`cCtpSuperUserFunction.FunctionCode`

## TThostFtdcBrokerFunctionCodeType — 经纪公司功能代码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BFC_ForceUserLogout` | `'1'` | 强制用户登出 |
| `THOST_FTDC_BFC_UserPasswordUpdate` | `'2'` | 变更用户口令 |
| `THOST_FTDC_BFC_SyncBrokerData` | `'3'` | 同步经纪公司数据 |
| `THOST_FTDC_BFC_BachSyncBrokerData` | `'4'` | 批量同步经纪公司数据 |
| `THOST_FTDC_BFC_OrderInsert` | `'5'` | 报单插入 |
| `THOST_FTDC_BFC_OrderAction` | `'6'` | 报单操作 |
| `THOST_FTDC_BFC_AllQuery` | `'7'` | 全部查询 |
| `THOST_FTDC_BFC_log` | `'a'` | 系统功能：登入/登出/修改密码等 |
| `THOST_FTDC_BFC_BaseQry` | `'b'` | 基本查询：查询基础数据，如合约，交易所等常量 |
| `THOST_FTDC_BFC_TradeQry` | `'c'` | 交易查询：如查成交，委托 |
| `THOST_FTDC_BFC_Trade` | `'d'` | 交易功能：报单，撤单 |
| `THOST_FTDC_BFC_Virement` | `'e'` | 银期转账 |
| `THOST_FTDC_BFC_Risk` | `'f'` | 风险监控 |
| `THOST_FTDC_BFC_Session` | `'g'` | 查询/管理：查询会话，踢人等 |
| `THOST_FTDC_BFC_RiskNoticeCtl` | `'h'` | 风控通知控制 |
| `THOST_FTDC_BFC_RiskNotice` | `'i'` | 风控通知发送 |
| `THOST_FTDC_BFC_BrokerDeposit` | `'j'` | 察看经纪公司资金权限 |
| `THOST_FTDC_BFC_QueryFund` | `'k'` | 资金查询 |
| `THOST_FTDC_BFC_QueryOrder` | `'l'` | 报单查询 |
| `THOST_FTDC_BFC_QueryTrade` | `'m'` | 成交查询 |
| `THOST_FTDC_BFC_QueryPosition` | `'n'` | 持仓查询 |
| `THOST_FTDC_BFC_QueryMarketData` | `'o'` | 行情查询 |
| `THOST_FTDC_BFC_QueryUserEvent` | `'p'` | 用户事件查询 |
| `THOST_FTDC_BFC_QueryRiskNotify` | `'q'` | 风险通知查询 |
| `THOST_FTDC_BFC_QueryFundChange` | `'r'` | 出入金查询 |
| `THOST_FTDC_BFC_QueryInvestor` | `'s'` | 投资者信息查询 |
| `THOST_FTDC_BFC_QueryTradingCode` | `'t'` | 交易编码查询 |
| `THOST_FTDC_BFC_ForceClose` | `'u'` | 强平 |
| `THOST_FTDC_BFC_PressTest` | `'v'` | 压力测试 |
| `THOST_FTDC_BFC_RemainCalc` | `'w'` | 权益反算 |
| `THOST_FTDC_BFC_NetPositionInd` | `'x'` | 净持仓保证金指标 |
| `THOST_FTDC_BFC_RiskPredict` | `'y'` | 风险预算 |
| `THOST_FTDC_BFC_DataExport` | `'z'` | 数据导出 |
| `THOST_FTDC_BFC_RiskTargetSetup` | `'A'` | 风控指标设置 |
| `THOST_FTDC_BFC_MarketDataWarn` | `'B'` | 行情预警 |
| `THOST_FTDC_BFC_QryBizNotice` | `'C'` | 业务通知查询 |
| `THOST_FTDC_BFC_CfgBizNotice` | `'D'` | 业务通知模板设置 |
| `THOST_FTDC_BFC_SyncOTP` | `'E'` | 同步动态令牌 |
| `THOST_FTDC_BFC_SendBizNotice` | `'F'` | 发送业务通知 |
| `THOST_FTDC_BFC_CfgRiskLevelStd` | `'G'` | 风险级别标准设置 |
| `THOST_FTDC_BFC_TbCommand` | `'H'` | 交易终端应急功能 |
| `THOST_FTDC_BFC_DeleteOrder` | `'J'` | 删除未知单 |
| `THOST_FTDC_BFC_ParkedOrderInsert` | `'K'` | 预埋报单插入 |
| `THOST_FTDC_BFC_ParkedOrderAction` | `'L'` | 预埋报单操作 |
| `THOST_FTDC_BFC_ExecOrderNoCheck` | `'M'` | 资金不够仍允许行权 |
| `THOST_FTDC_BFC_Designate` | `'N'` | 指定 |
| `THOST_FTDC_BFC_StockDisposal` | `'O'` | 证券处置 |
| `THOST_FTDC_BFC_BrokerDepositWarn` | `'Q'` | 席位资金预警 |
| `THOST_FTDC_BFC_CoverWarn` | `'S'` | 备兑不足预警 |
| `THOST_FTDC_BFC_PreExecOrder` | `'T'` | 行权试算 |
| `THOST_FTDC_BFC_ExecOrderRisk` | `'P'` | 行权交收风险 |
| `THOST_FTDC_BFC_PosiLimitWarn` | `'U'` | 持仓限额预警 |
| `THOST_FTDC_BFC_QryPosiLimit` | `'V'` | 持仓限额查询 |
| `THOST_FTDC_BFC_FBSign` | `'W'` | 银期签到签退 |
| `THOST_FTDC_BFC_FBAccount` | `'X'` | 银期签约解约 |

**使用字段**（1）：`cCtpBrokerUserFunction.BrokerFunctionCode`

## TThostFtdcOrderActionStatusType — 报单操作状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OAS_Submitted` | `'a'` | 已经提交 |
| `THOST_FTDC_OAS_Accepted` | `'b'` | 已经接受 |
| `THOST_FTDC_OAS_Rejected` | `'c'` | 已经被拒绝 |

**使用字段**（13）：`cCtpOrderAction.OrderActionStatus`、`cCtpExchangeOrderAction.OrderActionStatus`、`cCtpExecOrderAction.OrderActionStatus`、`cCtpExchangeExecOrderAction.OrderActionStatus`、`cCtpQuoteAction.OrderActionStatus`、`cCtpExchangeQuoteAction.OrderActionStatus`、`cCtpBatchOrderAction.OrderActionStatus`、`cCtpExchangeBatchOrderAction.OrderActionStatus`、`cCtpCombAction.ActionStatus`、`cCtpExchangeCombAction.ActionStatus`、`cCtpOptionSelfCloseAction.OrderActionStatus`、`cCtpExchangeOptionSelfCloseAction.OrderActionStatus`、`cCtpErrOrderAction.OrderActionStatus`

## TThostFtdcOrderStatusType — 报单状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OST_AllTraded` | `'0'` | 全部成交 |
| `THOST_FTDC_OST_PartTradedQueueing` | `'1'` | 部分成交还在队列中 |
| `THOST_FTDC_OST_PartTradedNotQueueing` | `'2'` | 部分成交不在队列中 |
| `THOST_FTDC_OST_NoTradeQueueing` | `'3'` | 未成交还在队列中 |
| `THOST_FTDC_OST_NoTradeNotQueueing` | `'4'` | 未成交不在队列中 |
| `THOST_FTDC_OST_Canceled` | `'5'` | 撤单 |
| `THOST_FTDC_OST_Unknown` | `'a'` | 未知 |
| `THOST_FTDC_OST_NotTouched` | `'b'` | 尚未触发 |
| `THOST_FTDC_OST_Touched` | `'c'` | 已触发 |

**使用字段**（5）：`cCtpOrder.OrderStatus`、`cCtpExchangeOrder.OrderStatus`、`cCtpQuote.QuoteStatus`、`cCtpExchangeQuote.QuoteStatus`、`cCtpErrorConditionalOrder.OrderStatus`

## TThostFtdcOrderSubmitStatusType — 报单提交状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OSS_InsertSubmitted` | `'0'` | 已经提交 |
| `THOST_FTDC_OSS_CancelSubmitted` | `'1'` | 撤单已经提交 |
| `THOST_FTDC_OSS_ModifySubmitted` | `'2'` | 修改已经提交 |
| `THOST_FTDC_OSS_Accepted` | `'3'` | 已经接受 |
| `THOST_FTDC_OSS_InsertRejected` | `'4'` | 报单已经被拒绝 |
| `THOST_FTDC_OSS_CancelRejected` | `'5'` | 撤单已经被拒绝 |
| `THOST_FTDC_OSS_ModifyRejected` | `'6'` | 改单已经被拒绝 |

**使用字段**（9）：`cCtpOrder.OrderSubmitStatus`、`cCtpExchangeOrder.OrderSubmitStatus`、`cCtpExecOrder.OrderSubmitStatus`、`cCtpExchangeExecOrder.OrderSubmitStatus`、`cCtpQuote.OrderSubmitStatus`、`cCtpExchangeQuote.OrderSubmitStatus`、`cCtpOptionSelfClose.OrderSubmitStatus`、`cCtpExchangeOptionSelfClose.OrderSubmitStatus`、`cCtpErrorConditionalOrder.OrderSubmitStatus`

## TThostFtdcPositionDateType — 持仓日期类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PSD_Today` | `'1'` | 今日持仓 |
| `THOST_FTDC_PSD_History` | `'2'` | 历史持仓 |

**使用字段**（3）：`cCtpInvestorPosition.PositionDate`、`cCtpSyncingInvestorPosition.PositionDate`、`cCtpRiskSettleInvstPosition.PositionDate`

## TThostFtdcPositionDateTypeType — 持仓日期类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PDT_UseHistory` | `'1'` | 使用历史持仓 |
| `THOST_FTDC_PDT_NoUseHistory` | `'2'` | 不使用历史持仓 |

**使用字段**（2）：`cCtpProduct.PositionDateType`、`cCtpInstrument.PositionDateType`

## TThostFtdcTradingRoleType — 交易角色类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ER_Broker` | `'1'` | 代理 |
| `THOST_FTDC_ER_Host` | `'2'` | 自营 |
| `THOST_FTDC_ER_Maker` | `'3'` | 做市商 |

**使用字段**（2）：`cCtpExchangeTrade.TradingRole`、`cCtpTrade.TradingRole`

## TThostFtdcProductClassType — 产品类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PC_Futures` | `'1'` | 期货 |
| `THOST_FTDC_PC_Options` | `'2'` | 期货期权 |
| `THOST_FTDC_PC_Combination` | `'3'` | 组合 |
| `THOST_FTDC_PC_Spot` | `'4'` | 即期 |
| `THOST_FTDC_PC_EFP` | `'5'` | 期转现 |
| `THOST_FTDC_PC_SpotOption` | `'6'` | 现货期权 |
| `THOST_FTDC_PC_TAS` | `'7'` | TAS合约 |
| `THOST_FTDC_PC_MI` | `'I'` | 金属指数 |

**使用字段**（3）：`cCtpProduct.ProductClass`、`cCtpInstrument.ProductClass`、`cCtpQryProduct.ProductClass`

## TThostFtdcAPIProductClassType — 产品类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_APC_FutureSingle` | `'1'` | 期货单一合约 |
| `THOST_FTDC_APC_OptionSingle` | `'2'` | 期权单一合约 |
| `THOST_FTDC_APC_Futures` | `'3'` | 可交易期货(含期货组合和期货单一合约) |
| `THOST_FTDC_APC_Options` | `'4'` | 可交易期权(含期权组合和期权单一合约) |
| `THOST_FTDC_APC_TradingComb` | `'5'` | 可下单组合（目前包含DCE和ZCE的期货组合） |
| `THOST_FTDC_APC_UnTradingComb` | `'6'` | 可申请的组合（dce可以申请的组合合约 包含dce可以交易的合约） |
| `THOST_FTDC_APC_AllTrading` | `'7'` | 所有可以交易合约 |
| `THOST_FTDC_APC_All` | `'8'` | 所有合约（包含不能交易合约 慎用） |

## TThostFtdcInstLifePhaseType — 合约生命周期状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_IP_NotStart` | `'0'` | 未上市 |
| `THOST_FTDC_IP_Started` | `'1'` | 上市 |
| `THOST_FTDC_IP_Pause` | `'2'` | 停牌 |
| `THOST_FTDC_IP_Expired` | `'3'` | 到期 |

**使用字段**（1）：`cCtpInstrument.InstLifePhase`

## TThostFtdcDirectionType — 买卖方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_D_Buy` | `'0'` | 买 |
| `THOST_FTDC_D_Sell` | `'1'` | 卖 |

**使用字段**（23）：`cCtpInputOrder.Direction`、`cCtpOrder.Direction`、`cCtpExchangeOrder.Direction`、`cCtpExchangeTrade.Direction`、`cCtpTrade.Direction`、`cCtpQryMaxOrderVolume.Direction`、`cCtpOptionInstrTradingRight.Direction`、`cCtpQryOptionInstrTradingRight.Direction`、`cCtpInputCombAction.Direction`、`cCtpCombAction.Direction`、`cCtpExchangeCombAction.Direction`、`cCtpInvestorPositionDetail.Direction`、`cCtpCombinationLeg.Direction`、`cCtpInvestorPositionCombineDetail.Direction`、`cCtpParkedOrder.Direction`、`cCtpErrOrder.Direction`、`cCtpErrorConditionalOrder.Direction`、`cCtpQryMaxOrderVolumeWithPrice.Direction`、`cCtpEWarrantOffset.Direction`、`cCtpSyncDeltaInvstPosDtl.Direction`、`cCtpSyncDeltaInvstPosCombDtl.Direction`、`cCtpSyncDeltaDceCombInstrument.Direction`、`cCtpSyncDeltaEWarrantOffset.Direction`

## TThostFtdcPositionTypeType — 持仓类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PT_Net` | `'1'` | 净持仓 |
| `THOST_FTDC_PT_Gross` | `'2'` | 综合持仓 |

**使用字段**（2）：`cCtpProduct.PositionType`、`cCtpInstrument.PositionType`

## TThostFtdcPosiDirectionType — 持仓多空方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PD_Net` | `'1'` | 净 |
| `THOST_FTDC_PD_Long` | `'2'` | 多头 |
| `THOST_FTDC_PD_Short` | `'3'` | 空头 |

**使用字段**（7）：`cCtpInvestorPosition.PosiDirection`、`cCtpSyncingInvestorPosition.PosiDirection`、`cCtpInputExecOrder.PosiDirection`、`cCtpExecOrder.PosiDirection`、`cCtpExchangeExecOrder.PosiDirection`、`cCtpErrExecOrder.PosiDirection`、`cCtpRiskSettleInvstPosition.PosiDirection`

## TThostFtdcSysSettlementStatusType — 系统结算状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SS_NonActive` | `'1'` | 不活跃 |
| `THOST_FTDC_SS_Startup` | `'2'` | 启动 |
| `THOST_FTDC_SS_Operating` | `'3'` | 操作 |
| `THOST_FTDC_SS_Settlement` | `'4'` | 结算 |
| `THOST_FTDC_SS_SettlementFinished` | `'5'` | 结算完成 |

## TThostFtdcRatioAttrType — 费率属性类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RA_Trade` | `'0'` | 交易费率 |
| `THOST_FTDC_RA_Settlement` | `'1'` | 结算费率 |

## TThostFtdcHedgeFlagType — 投机套保标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_HF_Speculation` | `'1'` | 投机 |
| `THOST_FTDC_HF_Arbitrage` | `'2'` | 套利 |
| `THOST_FTDC_HF_Hedge` | `'3'` | 套保 |
| `THOST_FTDC_HF_MarketMaker` | `'5'` | 做市商 |
| `THOST_FTDC_HF_SpecHedge` | `'6'` | 第一腿投机第二腿套保 大商所专用 |
| `THOST_FTDC_HF_HedgeSpec` | `'7'` | 第一腿套保第二腿投机  大商所专用 |

**使用字段**（47）：`cCtpInvestorPosition.HedgeFlag`、`cCtpInstrumentMarginRate.HedgeFlag`、`cCtpInstrumentMarginRateAdjust.HedgeFlag`、`cCtpExchangeMarginRate.HedgeFlag`、`cCtpExchangeMarginRateAdjust.HedgeFlag`、`cCtpExchangeTrade.HedgeFlag`、`cCtpTrade.HedgeFlag`、`cCtpQryMaxOrderVolume.HedgeFlag`、`cCtpSyncingInvestorPosition.HedgeFlag`、`cCtpSyncingInstrumentMarginRate.HedgeFlag`、`cCtpQryInstrumentMarginRate.HedgeFlag`、`cCtpQryExchangeMarginRate.HedgeFlag`、`cCtpQryExchangeMarginRateAdjust.HedgeFlag`、`cCtpOptionInstrTradeCost.HedgeFlag`、`cCtpQryOptionInstrTradeCost.HedgeFlag`、`cCtpInputExecOrder.HedgeFlag`、`cCtpExecOrder.HedgeFlag`、`cCtpExchangeExecOrder.HedgeFlag`、`cCtpErrExecOrder.HedgeFlag`、`cCtpInputQuote.AskHedgeFlag`、`cCtpInputQuote.BidHedgeFlag`、`cCtpQuote.AskHedgeFlag`、`cCtpQuote.BidHedgeFlag`、`cCtpExchangeQuote.AskHedgeFlag`、`cCtpExchangeQuote.BidHedgeFlag`、`cCtpInputCombAction.HedgeFlag`、`cCtpCombAction.HedgeFlag`、`cCtpExchangeCombAction.HedgeFlag`、`cCtpInstrumentOrderCommRate.HedgeFlag`、`cCtpInstrumentMarginRateUL.HedgeFlag`、`cCtpInputOptionSelfClose.HedgeFlag`、`cCtpOptionSelfClose.HedgeFlag`、`cCtpExchangeOptionSelfClose.HedgeFlag`、`cCtpInvestorPositionDetail.HedgeFlag`、`cCtpInvestorPositionCombineDetail.HedgeFlag`、`cCtpQryMaxOrderVolumeWithPrice.HedgeFlag`、`cCtpEWarrantOffset.HedgeFlag`、`cCtpQryInvestorProductGroupMargin.HedgeFlag`、`cCtpInvestorProductGroupMargin.HedgeFlag`、`cCtpRiskSettleInvstPosition.HedgeFlag`、`cCtpSyncDeltaInvstPosDtl.HedgeFlag`、`cCtpSyncDeltaInvstPosCombDtl.HedgeFlag`、`cCtpSyncDeltaDceCombInstrument.CombHedgeFlag`、`cCtpSyncDeltaInvstMarginRate.HedgeFlag`、`cCtpSyncDeltaExchMarginRate.HedgeFlag`、`cCtpSyncDeltaInvstMarginRateUL.HedgeFlag`、`cCtpSyncDeltaEWarrantOffset.HedgeFlag`

## TThostFtdcBillHedgeFlagType — 投机套保标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BHF_Speculation` | `'1'` | 投机 |
| `THOST_FTDC_BHF_Arbitrage` | `'2'` | 套利 |
| `THOST_FTDC_BHF_Hedge` | `'3'` | 套保 |

## TThostFtdcClientIDTypeType — 交易编码类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CIDT_Speculation` | `'1'` | 投机 |
| `THOST_FTDC_CIDT_Arbitrage` | `'2'` | 套利 |
| `THOST_FTDC_CIDT_Hedge` | `'3'` | 套保 |
| `THOST_FTDC_CIDT_MarketMaker` | `'5'` | 做市商 |

**使用字段**（3）：`cCtpTradingCode.ClientIDType`、`cCtpSyncingTradingCode.ClientIDType`、`cCtpQryTradingCode.ClientIDType`

## TThostFtdcOrderPriceTypeType — 报单价格条件类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OPT_AnyPrice` | `'1'` | 任意价 |
| `THOST_FTDC_OPT_LimitPrice` | `'2'` | 限价 |
| `THOST_FTDC_OPT_BestPrice` | `'3'` | 最优价 |
| `THOST_FTDC_OPT_LastPrice` | `'4'` | 最新价 |
| `THOST_FTDC_OPT_LastPricePlusOneTicks` | `'5'` | 最新价浮动上浮1个ticks |
| `THOST_FTDC_OPT_LastPricePlusTwoTicks` | `'6'` | 最新价浮动上浮2个ticks |
| `THOST_FTDC_OPT_LastPricePlusThreeTicks` | `'7'` | 最新价浮动上浮3个ticks |
| `THOST_FTDC_OPT_AskPrice1` | `'8'` | 卖一价 |
| `THOST_FTDC_OPT_AskPrice1PlusOneTicks` | `'9'` | 卖一价浮动上浮1个ticks |
| `THOST_FTDC_OPT_AskPrice1PlusTwoTicks` | `'A'` | 卖一价浮动上浮2个ticks |
| `THOST_FTDC_OPT_AskPrice1PlusThreeTicks` | `'B'` | 卖一价浮动上浮3个ticks |
| `THOST_FTDC_OPT_BidPrice1` | `'C'` | 买一价 |
| `THOST_FTDC_OPT_BidPrice1PlusOneTicks` | `'D'` | 买一价浮动上浮1个ticks |
| `THOST_FTDC_OPT_BidPrice1PlusTwoTicks` | `'E'` | 买一价浮动上浮2个ticks |
| `THOST_FTDC_OPT_BidPrice1PlusThreeTicks` | `'F'` | 买一价浮动上浮3个ticks |
| `THOST_FTDC_OPT_FiveLevelPrice` | `'G'` | 五档价 |

**使用字段**（6）：`cCtpInputOrder.OrderPriceType`、`cCtpOrder.OrderPriceType`、`cCtpExchangeOrder.OrderPriceType`、`cCtpParkedOrder.OrderPriceType`、`cCtpErrOrder.OrderPriceType`、`cCtpErrorConditionalOrder.OrderPriceType`

## TThostFtdcOffsetFlagType — 开平标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OF_Open` | `'0'` | 开仓 |
| `THOST_FTDC_OF_Close` | `'1'` | 平仓 |
| `THOST_FTDC_OF_ForceClose` | `'2'` | 强平 |
| `THOST_FTDC_OF_CloseToday` | `'3'` | 平今 |
| `THOST_FTDC_OF_CloseYesterday` | `'4'` | 平昨 |
| `THOST_FTDC_OF_ForceOff` | `'5'` | 强减 |
| `THOST_FTDC_OF_LocalForceClose` | `'6'` | 本地强平 |

**使用字段**（14）：`cCtpExchangeTrade.OffsetFlag`、`cCtpTrade.OffsetFlag`、`cCtpQryMaxOrderVolume.OffsetFlag`、`cCtpInputExecOrder.OffsetFlag`、`cCtpExecOrder.OffsetFlag`、`cCtpExchangeExecOrder.OffsetFlag`、`cCtpErrExecOrder.OffsetFlag`、`cCtpInputQuote.AskOffsetFlag`、`cCtpInputQuote.BidOffsetFlag`、`cCtpQuote.AskOffsetFlag`、`cCtpQuote.BidOffsetFlag`、`cCtpExchangeQuote.AskOffsetFlag`、`cCtpExchangeQuote.BidOffsetFlag`、`cCtpQryMaxOrderVolumeWithPrice.OffsetFlag`

## TThostFtdcForceCloseReasonType — 强平原因类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FCC_NotForceClose` | `'0'` | 非强平 |
| `THOST_FTDC_FCC_LackDeposit` | `'1'` | 资金不足 |
| `THOST_FTDC_FCC_ClientOverPositionLimit` | `'2'` | 客户超仓 |
| `THOST_FTDC_FCC_MemberOverPositionLimit` | `'3'` | 会员超仓 |
| `THOST_FTDC_FCC_NotMultiple` | `'4'` | 持仓非整数倍 |
| `THOST_FTDC_FCC_Violation` | `'5'` | 违规 |
| `THOST_FTDC_FCC_Other` | `'6'` | 其它 |
| `THOST_FTDC_FCC_PersonDeliv` | `'7'` | 自然人临近交割 |

**使用字段**（6）：`cCtpInputOrder.ForceCloseReason`、`cCtpOrder.ForceCloseReason`、`cCtpExchangeOrder.ForceCloseReason`、`cCtpParkedOrder.ForceCloseReason`、`cCtpErrOrder.ForceCloseReason`、`cCtpErrorConditionalOrder.ForceCloseReason`

## TThostFtdcOrderTypeType — 报单类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ORDT_Normal` | `'0'` | 正常 |
| `THOST_FTDC_ORDT_DeriveFromQuote` | `'1'` | 报价衍生 |
| `THOST_FTDC_ORDT_DeriveFromCombination` | `'2'` | 组合衍生 |
| `THOST_FTDC_ORDT_Combination` | `'3'` | 组合报单 |
| `THOST_FTDC_ORDT_ConditionalOrder` | `'4'` | 条件单 |
| `THOST_FTDC_ORDT_Swap` | `'5'` | 互换单 |
| `THOST_FTDC_ORDT_DeriveFromBlockTrade` | `'6'` | 大宗交易成交衍生 |
| `THOST_FTDC_ORDT_DeriveFromEFPTrade` | `'7'` | 期转现成交衍生 |

**使用字段**（3）：`cCtpOrder.OrderType`、`cCtpExchangeOrder.OrderType`、`cCtpErrorConditionalOrder.OrderType`

## TThostFtdcTimeConditionType — 有效期类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TC_IOC` | `'1'` | 立即完成，否则撤销 |
| `THOST_FTDC_TC_GFS` | `'2'` | 本节有效 |
| `THOST_FTDC_TC_GFD` | `'3'` | 当日有效 |
| `THOST_FTDC_TC_GTD` | `'4'` | 指定日期前有效 |
| `THOST_FTDC_TC_GTC` | `'5'` | 撤销前有效 |
| `THOST_FTDC_TC_GFA` | `'6'` | 集合竞价有效 |

**使用字段**（6）：`cCtpInputOrder.TimeCondition`、`cCtpOrder.TimeCondition`、`cCtpExchangeOrder.TimeCondition`、`cCtpParkedOrder.TimeCondition`、`cCtpErrOrder.TimeCondition`、`cCtpErrorConditionalOrder.TimeCondition`

## TThostFtdcVolumeConditionType — 成交量类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_VC_AV` | `'1'` | 任何数量 |
| `THOST_FTDC_VC_MV` | `'2'` | 最小数量 |
| `THOST_FTDC_VC_CV` | `'3'` | 全部数量 |

**使用字段**（6）：`cCtpInputOrder.VolumeCondition`、`cCtpOrder.VolumeCondition`、`cCtpExchangeOrder.VolumeCondition`、`cCtpParkedOrder.VolumeCondition`、`cCtpErrOrder.VolumeCondition`、`cCtpErrorConditionalOrder.VolumeCondition`

## TThostFtdcContingentConditionType — 触发条件类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CC_Immediately` | `'1'` | 立即 |
| `THOST_FTDC_CC_Touch` | `'2'` | 止损 |
| `THOST_FTDC_CC_TouchProfit` | `'3'` | 止赢 |
| `THOST_FTDC_CC_ParkedOrder` | `'4'` | 预埋单 |
| `THOST_FTDC_CC_LastPriceGreaterThanStopPrice` | `'5'` | 最新价大于条件价 |
| `THOST_FTDC_CC_LastPriceGreaterEqualStopPrice` | `'6'` | 最新价大于等于条件价 |
| `THOST_FTDC_CC_LastPriceLesserThanStopPrice` | `'7'` | 最新价小于条件价 |
| `THOST_FTDC_CC_LastPriceLesserEqualStopPrice` | `'8'` | 最新价小于等于条件价 |
| `THOST_FTDC_CC_AskPriceGreaterThanStopPrice` | `'9'` | 卖一价大于条件价 |
| `THOST_FTDC_CC_AskPriceGreaterEqualStopPrice` | `'A'` | 卖一价大于等于条件价 |
| `THOST_FTDC_CC_AskPriceLesserThanStopPrice` | `'B'` | 卖一价小于条件价 |
| `THOST_FTDC_CC_AskPriceLesserEqualStopPrice` | `'C'` | 卖一价小于等于条件价 |
| `THOST_FTDC_CC_BidPriceGreaterThanStopPrice` | `'D'` | 买一价大于条件价 |
| `THOST_FTDC_CC_BidPriceGreaterEqualStopPrice` | `'E'` | 买一价大于等于条件价 |
| `THOST_FTDC_CC_BidPriceLesserThanStopPrice` | `'F'` | 买一价小于条件价 |
| `THOST_FTDC_CC_BidPriceLesserEqualStopPrice` | `'H'` | 买一价小于等于条件价 |

**使用字段**（6）：`cCtpInputOrder.ContingentCondition`、`cCtpOrder.ContingentCondition`、`cCtpExchangeOrder.ContingentCondition`、`cCtpParkedOrder.ContingentCondition`、`cCtpErrOrder.ContingentCondition`、`cCtpErrorConditionalOrder.ContingentCondition`

## TThostFtdcActionFlagType — 操作标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AF_Delete` | `'0'` | 删除 |
| `THOST_FTDC_AF_Modify` | `'3'` | 修改 |

**使用字段**（15）：`cCtpInputOrderAction.ActionFlag`、`cCtpOrderAction.ActionFlag`、`cCtpExchangeOrderAction.ActionFlag`、`cCtpInputExecOrderAction.ActionFlag`、`cCtpExecOrderAction.ActionFlag`、`cCtpExchangeExecOrderAction.ActionFlag`、`cCtpErrExecOrderAction.ActionFlag`、`cCtpInputQuoteAction.ActionFlag`、`cCtpQuoteAction.ActionFlag`、`cCtpExchangeQuoteAction.ActionFlag`、`cCtpInputOptionSelfCloseAction.ActionFlag`、`cCtpOptionSelfCloseAction.ActionFlag`、`cCtpExchangeOptionSelfCloseAction.ActionFlag`、`cCtpParkedOrderAction.ActionFlag`、`cCtpErrOrderAction.ActionFlag`

## TThostFtdcTradingRightType — 交易权限类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TR_Allow` | `'0'` | 可以交易 |
| `THOST_FTDC_TR_CloseOnly` | `'1'` | 只能平仓 |
| `THOST_FTDC_TR_Forbidden` | `'2'` | 不能交易 |

**使用字段**（3）：`cCtpInstrumentTradingRight.TradingRight`、`cCtpSyncingInstrumentTradingRight.TradingRight`、`cCtpOptionInstrTradingRight.TradingRight`

## TThostFtdcOrderSourceType — 报单来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OSRC_Participant` | `'0'` | 来自参与者 |
| `THOST_FTDC_OSRC_Administrator` | `'1'` | 来自管理员 |

**使用字段**（3）：`cCtpOrder.OrderSource`、`cCtpExchangeOrder.OrderSource`、`cCtpErrorConditionalOrder.OrderSource`

## TThostFtdcTradeTypeType — 成交类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TRDT_SplitCombination` | `'#'` | 组合持仓拆分为单一持仓,初始化不应包含该类型的持仓 |
| `THOST_FTDC_TRDT_Common` | `'0'` | 普通成交 |
| `THOST_FTDC_TRDT_OptionsExecution` | `'1'` | 期权执行 |
| `THOST_FTDC_TRDT_OTC` | `'2'` | OTC成交 |
| `THOST_FTDC_TRDT_EFPDerived` | `'3'` | 期转现衍生成交 |
| `THOST_FTDC_TRDT_CombinationDerived` | `'4'` | 组合衍生成交 |
| `THOST_FTDC_TRDT_BlockTrade` | `'5'` | 大宗交易成交 |

**使用字段**（4）：`cCtpExchangeTrade.TradeType`、`cCtpTrade.TradeType`、`cCtpInvestorPositionDetail.TradeType`、`cCtpSyncDeltaInvstPosDtl.TradeType`

## TThostFtdcSpecPosiTypeType — 特殊持仓明细标识类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SPOST_Common` | `'#'` | 普通持仓明细 |
| `THOST_FTDC_SPOST_Tas` | `'0'` | TAS合约成交产生的标的合约持仓明细 |

**使用字段**（2）：`cCtpInvestorPositionDetail.SpecPosiType`、`cCtpSyncDeltaInvstPosDtl.SpecPosiType`

## TThostFtdcPriceSourceType — 成交价来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PSRC_LastPrice` | `'0'` | 前成交价 |
| `THOST_FTDC_PSRC_Buy` | `'1'` | 买委托价 |
| `THOST_FTDC_PSRC_Sell` | `'2'` | 卖委托价 |
| `THOST_FTDC_PSRC_OTC` | `'3'` | 场外成交价 |

**使用字段**（2）：`cCtpExchangeTrade.PriceSource`、`cCtpTrade.PriceSource`

## TThostFtdcInstrumentStatusType — 合约交易状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_IS_BeforeTrading` | `'0'` | 开盘前 |
| `THOST_FTDC_IS_NoTrading` | `'1'` | 非交易 |
| `THOST_FTDC_IS_Continous` | `'2'` | 连续交易 |
| `THOST_FTDC_IS_AuctionOrdering` | `'3'` | 集合竞价报单 |
| `THOST_FTDC_IS_AuctionBalance` | `'4'` | 集合竞价价格平衡 |
| `THOST_FTDC_IS_AuctionMatch` | `'5'` | 集合竞价撮合 |
| `THOST_FTDC_IS_Closed` | `'6'` | 收盘 |

**使用字段**（2）：`cCtpInstrumentStatus.InstrumentStatus`、`cCtpExchangeSequence.MarketStatus`

## TThostFtdcInstStatusEnterReasonType — 品种进入交易状态原因类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_IER_Automatic` | `'1'` | 自动切换 |
| `THOST_FTDC_IER_Manual` | `'2'` | 手动切换 |
| `THOST_FTDC_IER_Fuse` | `'3'` | 熔断 |

**使用字段**（1）：`cCtpInstrumentStatus.EnterReason`

## TThostFtdcBatchStatusType — 处理状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BS_NoUpload` | `'1'` | 未上传 |
| `THOST_FTDC_BS_Uploaded` | `'2'` | 已上传 |
| `THOST_FTDC_BS_Failed` | `'3'` | 审核失败 |

## TThostFtdcReturnStyleType — 按品种返还方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RS_All` | `'1'` | 按所有品种 |
| `THOST_FTDC_RS_ByProduct` | `'2'` | 按品种 |

## TThostFtdcReturnPatternType — 返还模式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RP_ByVolume` | `'1'` | 按成交手数 |
| `THOST_FTDC_RP_ByFeeOnHand` | `'2'` | 按留存手续费 |

## TThostFtdcReturnLevelType — 返还级别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RL_Level1` | `'1'` | 级别1 |
| `THOST_FTDC_RL_Level2` | `'2'` | 级别2 |
| `THOST_FTDC_RL_Level3` | `'3'` | 级别3 |
| `THOST_FTDC_RL_Level4` | `'4'` | 级别4 |
| `THOST_FTDC_RL_Level5` | `'5'` | 级别5 |
| `THOST_FTDC_RL_Level6` | `'6'` | 级别6 |
| `THOST_FTDC_RL_Level7` | `'7'` | 级别7 |
| `THOST_FTDC_RL_Level8` | `'8'` | 级别8 |
| `THOST_FTDC_RL_Level9` | `'9'` | 级别9 |

## TThostFtdcReturnStandardType — 返还标准类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RSD_ByPeriod` | `'1'` | 分阶段返还 |
| `THOST_FTDC_RSD_ByStandard` | `'2'` | 按某一标准 |

## TThostFtdcMortgageTypeType — 质押类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_MT_Out` | `'0'` | 质出 |
| `THOST_FTDC_MT_In` | `'1'` | 质入 |

## TThostFtdcInvestorSettlementParamIDType — 投资者结算参数代码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ISPI_MortgageRatio` | `'4'` | 质押比例 |
| `THOST_FTDC_ISPI_MarginWay` | `'5'` | 保证金算法 |
| `THOST_FTDC_ISPI_BillDeposit` | `'9'` | 结算单结存是否包含质押 |

## TThostFtdcExchangeSettlementParamIDType — 交易所结算参数代码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ESPI_MortgageRatio` | `'1'` | 质押比例 |
| `THOST_FTDC_ESPI_OtherFundItem` | `'2'` | 分项资金导入项 |
| `THOST_FTDC_ESPI_OtherFundImport` | `'3'` | 分项资金入交易所出入金 |
| `THOST_FTDC_ESPI_CFFEXMinPrepa` | `'6'` | 中金所开户最低可用金额 |
| `THOST_FTDC_ESPI_CZCESettlementType` | `'7'` | 郑商所结算方式 |
| `THOST_FTDC_ESPI_ExchDelivFeeMode` | `'9'` | 交易所交割手续费收取方式 |
| `THOST_FTDC_ESPI_DelivFeeMode` | `'0'` | 投资者交割手续费收取方式 |
| `THOST_FTDC_ESPI_CZCEComMarginType` | `'A'` | 郑商所组合持仓保证金收取方式 |
| `THOST_FTDC_ESPI_DceComMarginType` | `'B'` | 大商所套利保证金是否优惠 |
| `THOST_FTDC_ESPI_OptOutDisCountRate` | `'a'` | 虚值期权保证金优惠比率 |
| `THOST_FTDC_ESPI_OptMiniGuarantee` | `'b'` | 最低保障系数 |

## TThostFtdcSystemParamIDType — 系统参数代码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SPI_InvestorIDMinLength` | `'1'` | 投资者代码最小长度 |
| `THOST_FTDC_SPI_AccountIDMinLength` | `'2'` | 投资者帐号代码最小长度 |
| `THOST_FTDC_SPI_UserRightLogon` | `'3'` | 投资者开户默认登录权限 |
| `THOST_FTDC_SPI_SettlementBillTrade` | `'4'` | 投资者交易结算单成交汇总方式 |
| `THOST_FTDC_SPI_TradingCode` | `'5'` | 统一开户更新交易编码方式 |
| `THOST_FTDC_SPI_CheckFund` | `'6'` | 结算是否判断存在未复核的出入金和分项资金 |
| `THOST_FTDC_SPI_CommModelRight` | `'7'` | 是否启用手续费模板数据权限 |
| `THOST_FTDC_SPI_MarginModelRight` | `'9'` | 是否启用保证金率模板数据权限 |
| `THOST_FTDC_SPI_IsStandardActive` | `'8'` | 是否规范用户才能激活 |
| `THOST_FTDC_SPI_UploadSettlementFile` | `'U'` | 上传的交易所结算文件路径 |
| `THOST_FTDC_SPI_DownloadCSRCFile` | `'D'` | 上报保证金监控中心文件路径 |
| `THOST_FTDC_SPI_SettlementBillFile` | `'S'` | 生成的结算单文件路径 |
| `THOST_FTDC_SPI_CSRCOthersFile` | `'C'` | 证监会文件标识 |
| `THOST_FTDC_SPI_InvestorPhoto` | `'P'` | 投资者照片路径 |
| `THOST_FTDC_SPI_CSRCData` | `'R'` | 全结经纪公司上传文件路径 |
| `THOST_FTDC_SPI_InvestorPwdModel` | `'I'` | 开户密码录入方式 |
| `THOST_FTDC_SPI_CFFEXInvestorSettleFile` | `'F'` | 投资者中金所结算文件下载路径 |
| `THOST_FTDC_SPI_InvestorIDType` | `'a'` | 投资者代码编码方式 |
| `THOST_FTDC_SPI_FreezeMaxReMain` | `'r'` | 休眠户最高权益 |
| `THOST_FTDC_SPI_IsSync` | `'A'` | 手续费相关操作实时上场开关 |
| `THOST_FTDC_SPI_RelieveOpenLimit` | `'O'` | 解除开仓权限限制 |
| `THOST_FTDC_SPI_IsStandardFreeze` | `'X'` | 是否规范用户才能休眠 |
| `THOST_FTDC_SPI_CZCENormalProductHedge` | `'B'` | 郑商所是否开放所有品种套保交易 |

## TThostFtdcTradeParamIDType — 交易系统参数代码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TPID_EncryptionStandard` | `'E'` | 系统加密算法 |
| `THOST_FTDC_TPID_RiskMode` | `'R'` | 系统风险算法 |
| `THOST_FTDC_TPID_RiskModeGlobal` | `'G'` | 系统风险算法是否全局 0-否 1-是 |
| `THOST_FTDC_TPID_modeEncode` | `'P'` | 密码加密算法 |
| `THOST_FTDC_TPID_tickMode` | `'T'` | 价格小数位数参数 |
| `THOST_FTDC_TPID_SingleUserSessionMaxNum` | `'S'` | 用户最大会话数 |
| `THOST_FTDC_TPID_LoginFailMaxNum` | `'L'` | 最大连续登录失败数 |
| `THOST_FTDC_TPID_IsAuthForce` | `'A'` | 是否强制认证 |
| `THOST_FTDC_TPID_IsPosiFreeze` | `'F'` | 是否冻结证券持仓 |
| `THOST_FTDC_TPID_IsPosiLimit` | `'M'` | 是否限仓 |
| `THOST_FTDC_TPID_ForQuoteTimeInterval` | `'Q'` | 郑商所询价时间间隔 |
| `THOST_FTDC_TPID_IsFuturePosiLimit` | `'B'` | 是否期货限仓 |
| `THOST_FTDC_TPID_IsFutureOrderFreq` | `'C'` | 是否期货下单频率限制 |
| `THOST_FTDC_TPID_IsExecOrderProfit` | `'H'` | 行权冻结是否计算盈利 |
| `THOST_FTDC_TPID_IsCheckBankAcc` | `'I'` | 银期开户是否验证开户银行卡号是否是预留银行账户 |
| `THOST_FTDC_TPID_PasswordDeadLine` | `'J'` | 弱密码最后修改日期 |
| `THOST_FTDC_TPID_IsStrongPassword` | `'K'` | 强密码校验 |
| `THOST_FTDC_TPID_BalanceMorgage` | `'a'` | 自有资金质押比 |
| `THOST_FTDC_TPID_MinPwdLen` | `'O'` | 最小密码长度 |
| `THOST_FTDC_TPID_LoginFailMaxNumForIP` | `'U'` | IP当日最大登陆失败次数 |
| `THOST_FTDC_TPID_PasswordPeriod` | `'V'` | 密码有效期 |

**使用字段**（1）：`cCtpTradeParam.TradeParamID`

## TThostFtdcFileIDType — 文件标识类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FI_SettlementFund` | `'F'` | 资金数据 |
| `THOST_FTDC_FI_Trade` | `'T'` | 成交数据 |
| `THOST_FTDC_FI_InvestorPosition` | `'P'` | 投资者持仓数据 |
| `THOST_FTDC_FI_SubEntryFund` | `'O'` | 投资者分项资金数据 |
| `THOST_FTDC_FI_CZCECombinationPos` | `'C'` | 组合持仓数据 |
| `THOST_FTDC_FI_CSRCData` | `'R'` | 上报保证金监控中心数据 |
| `THOST_FTDC_FI_CZCEClose` | `'L'` | 郑商所平仓了结数据 |
| `THOST_FTDC_FI_CZCENoClose` | `'N'` | 郑商所非平仓了结数据 |
| `THOST_FTDC_FI_PositionDtl` | `'D'` | 持仓明细数据 |
| `THOST_FTDC_FI_OptionStrike` | `'S'` | 期权执行文件 |
| `THOST_FTDC_FI_SettlementPriceComparison` | `'M'` | 结算价比对文件 |
| `THOST_FTDC_FI_NonTradePosChange` | `'B'` | 上期所非持仓变动明细 |

## TThostFtdcFileTypeType — 文件上传类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FUT_Settlement` | `'0'` | 结算 |
| `THOST_FTDC_FUT_Check` | `'1'` | 核对 |

## TThostFtdcFileFormatType — 文件格式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FFT_Txt` | `'0'` | 文本文件(.txt) |
| `THOST_FTDC_FFT_Zip` | `'1'` | 压缩文件(.zip) |
| `THOST_FTDC_FFT_DBF` | `'2'` | DBF文件(.dbf) |

## TThostFtdcFileUploadStatusType — 文件状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FUS_SucceedUpload` | `'1'` | 上传成功 |
| `THOST_FTDC_FUS_FailedUpload` | `'2'` | 上传失败 |
| `THOST_FTDC_FUS_SucceedLoad` | `'3'` | 导入成功 |
| `THOST_FTDC_FUS_PartSucceedLoad` | `'4'` | 导入部分成功 |
| `THOST_FTDC_FUS_FailedLoad` | `'5'` | 导入失败 |

## TThostFtdcTransferDirectionType — 移仓方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TD_Out` | `'0'` | 移出 |
| `THOST_FTDC_TD_In` | `'1'` | 移入 |

## TThostFtdcSpecialCreateRuleType — 特殊的创建规则类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SC_NoSpecialRule` | `'0'` | 没有特殊创建规则 |
| `THOST_FTDC_SC_NoSpringFestival` | `'1'` | 不包含春节 |

## TThostFtdcBasisPriceTypeType — 挂牌基准价类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_IPT_LastSettlement` | `'1'` | 上一合约结算价 |
| `THOST_FTDC_IPT_LaseClose` | `'2'` | 上一合约收盘价 |

## TThostFtdcProductLifePhaseType — 产品生命周期状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PLP_Active` | `'1'` | 活跃 |
| `THOST_FTDC_PLP_NonActive` | `'2'` | 不活跃 |
| `THOST_FTDC_PLP_Canceled` | `'3'` | 注销 |

## TThostFtdcDeliveryModeType — 交割方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_DM_CashDeliv` | `'1'` | 现金交割 |
| `THOST_FTDC_DM_CommodityDeliv` | `'2'` | 实物交割 |

## TThostFtdcFundIOTypeType — 出入金类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FIOT_FundIO` | `'1'` | 出入金 |
| `THOST_FTDC_FIOT_Transfer` | `'2'` | 银期转帐 |
| `THOST_FTDC_FIOT_SwapCurrency` | `'3'` | 银期换汇 |

## TThostFtdcFundTypeType — 资金类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FT_Deposite` | `'1'` | 银行存款 |
| `THOST_FTDC_FT_ItemFund` | `'2'` | 分项资金 |
| `THOST_FTDC_FT_Company` | `'3'` | 公司调整 |
| `THOST_FTDC_FT_InnerTransfer` | `'4'` | 资金内转 |

## TThostFtdcFundDirectionType — 出入金方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FD_In` | `'1'` | 入金 |
| `THOST_FTDC_FD_Out` | `'2'` | 出金 |

## TThostFtdcFundStatusType — 资金状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FS_Record` | `'1'` | 已录入 |
| `THOST_FTDC_FS_Check` | `'2'` | 已复核 |
| `THOST_FTDC_FS_Charge` | `'3'` | 已冲销 |

## TThostFtdcPublishStatusType — 发布状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PS_None` | `'1'` | 未发布 |
| `THOST_FTDC_PS_Publishing` | `'2'` | 正在发布 |
| `THOST_FTDC_PS_Published` | `'3'` | 已发布 |

## TThostFtdcSystemStatusType — 系统状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ES_NonActive` | `'1'` | 不活跃 |
| `THOST_FTDC_ES_Startup` | `'2'` | 启动 |
| `THOST_FTDC_ES_Initialize` | `'3'` | 交易开始初始化 |
| `THOST_FTDC_ES_Initialized` | `'4'` | 交易完成初始化 |
| `THOST_FTDC_ES_Close` | `'5'` | 收市开始 |
| `THOST_FTDC_ES_Closed` | `'6'` | 收市完成 |
| `THOST_FTDC_ES_Settlement` | `'7'` | 结算 |

## TThostFtdcSettlementStatusType — 结算状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_STS_Initialize` | `'0'` | 初始 |
| `THOST_FTDC_STS_Settlementing` | `'1'` | 结算中 |
| `THOST_FTDC_STS_Settlemented` | `'2'` | 已结算 |
| `THOST_FTDC_STS_Finished` | `'3'` | 结算完成 |

## TThostFtdcInvestorTypeType — 投资者类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CT_Person` | `'0'` | 自然人 |
| `THOST_FTDC_CT_Company` | `'1'` | 法人 |
| `THOST_FTDC_CT_Fund` | `'2'` | 投资基金 |
| `THOST_FTDC_CT_SpecialOrgan` | `'3'` | 特殊法人 |
| `THOST_FTDC_CT_Asset` | `'4'` | 资管户 |

## TThostFtdcBrokerTypeType — 经纪公司类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BT_Trade` | `'0'` | 交易会员 |
| `THOST_FTDC_BT_TradeSettle` | `'1'` | 交易结算会员 |

## TThostFtdcRiskLevelType — 风险等级类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FAS_Low` | `'1'` | 低风险客户 |
| `THOST_FTDC_FAS_Normal` | `'2'` | 普通客户 |
| `THOST_FTDC_FAS_Focus` | `'3'` | 关注客户 |
| `THOST_FTDC_FAS_Risk` | `'4'` | 风险客户 |

## TThostFtdcFeeAcceptStyleType — 手续费收取方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FAS_ByTrade` | `'1'` | 按交易收取 |
| `THOST_FTDC_FAS_ByDeliv` | `'2'` | 按交割收取 |
| `THOST_FTDC_FAS_None` | `'3'` | 不收 |
| `THOST_FTDC_FAS_FixFee` | `'4'` | 按指定手续费收取 |

## TThostFtdcPasswordTypeType — 密码类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PWDT_Trade` | `'1'` | 交易密码 |
| `THOST_FTDC_PWDT_Account` | `'2'` | 资金密码 |

## TThostFtdcAlgorithmType — 盈亏算法类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AG_All` | `'1'` | 浮盈浮亏都计算 |
| `THOST_FTDC_AG_OnlyLost` | `'2'` | 浮盈不计，浮亏计 |
| `THOST_FTDC_AG_OnlyGain` | `'3'` | 浮盈计，浮亏不计 |
| `THOST_FTDC_AG_None` | `'4'` | 浮盈浮亏都不计算 |

**使用字段**（3）：`cCtpPositionProfitAlgorithm.Algorithm`、`cCtpBrokerWithdrawAlgorithm.WithdrawAlgorithm`、`cCtpBrokerTradingParams.Algorithm`

## TThostFtdcIncludeCloseProfitType — 是否包含平仓盈利类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ICP_Include` | `'0'` | 包含平仓盈利 |
| `THOST_FTDC_ICP_NotInclude` | `'2'` | 不包含平仓盈利 |

**使用字段**（3）：`cCtpBrokerWithdrawAlgorithm.IncludeCloseProfit`、`cCtpBrokerWithdrawAlgorithm.AvailIncludeCloseProfit`、`cCtpBrokerTradingParams.AvailIncludeCloseProfit`

## TThostFtdcAllWithoutTradeType — 是否受可提比例限制类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AWT_Enable` | `'0'` | 无仓无成交不受可提比例限制 |
| `THOST_FTDC_AWT_Disable` | `'2'` | 受可提比例限制 |
| `THOST_FTDC_AWT_NoHoldEnable` | `'3'` | 无仓不受可提比例限制 |

**使用字段**（1）：`cCtpBrokerWithdrawAlgorithm.AllWithoutTrade`

## TThostFtdcFuturePwdFlagType — 资金密码核对标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FPWD_UnCheck` | `'0'` | 不核对 |
| `THOST_FTDC_FPWD_Check` | `'1'` | 核对 |

**使用字段**（3）：`cCtpTransferBankToFutureReq.FuturePwdFlag`、`cCtpTransferFutureToBankReq.FuturePwdFlag`、`cCtpTransferQryBankReq.FuturePwdFlag`

## TThostFtdcTransferTypeType — 银期转账类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TT_BankToFuture` | `'0'` | 银行转期货 |
| `THOST_FTDC_TT_FutureToBank` | `'1'` | 期货转银行 |

## TThostFtdcTransferValidFlagType — 转账有效标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TVF_Invalid` | `'0'` | 无效或失败 |
| `THOST_FTDC_TVF_Valid` | `'1'` | 有效 |
| `THOST_FTDC_TVF_Reverse` | `'2'` | 冲正 |

**使用字段**（1）：`cCtpTransferQryDetailRsp.Flag`

## TThostFtdcReasonType — 事由类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RN_CD` | `'0'` | 错单 |
| `THOST_FTDC_RN_ZT` | `'1'` | 资金在途 |
| `THOST_FTDC_RN_QT` | `'2'` | 其它 |

## TThostFtdcSexType — 性别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SEX_None` | `'0'` | 未知 |
| `THOST_FTDC_SEX_Man` | `'1'` | 男 |
| `THOST_FTDC_SEX_Woman` | `'2'` | 女 |

## TThostFtdcUserTypeType — 用户类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_UT_Investor` | `'0'` | 投资者 |
| `THOST_FTDC_UT_Operator` | `'1'` | 操作员 |
| `THOST_FTDC_UT_SuperUser` | `'2'` | 管理员 |

**使用字段**（3）：`cCtpBrokerUser.UserType`、`cCtpParkedOrder.UserType`、`cCtpParkedOrderAction.UserType`

## TThostFtdcRateTypeType — 费率类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RATETYPE_MarginRate` | `'2'` | 保证金率 |

## TThostFtdcNoteTypeType — 通知类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_NOTETYPE_TradeSettleBill` | `'1'` | 交易结算单 |
| `THOST_FTDC_NOTETYPE_TradeSettleMonth` | `'2'` | 交易结算月报 |
| `THOST_FTDC_NOTETYPE_CallMarginNotes` | `'3'` | 追加保证金通知书 |
| `THOST_FTDC_NOTETYPE_ForceCloseNotes` | `'4'` | 强行平仓通知书 |
| `THOST_FTDC_NOTETYPE_TradeNotes` | `'5'` | 成交通知书 |
| `THOST_FTDC_NOTETYPE_DelivNotes` | `'6'` | 交割通知书 |

## TThostFtdcSettlementStyleType — 结算单方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SBS_Day` | `'1'` | 逐日盯市 |
| `THOST_FTDC_SBS_Volume` | `'2'` | 逐笔对冲 |

## TThostFtdcSettlementBillTypeType — 结算单类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ST_Day` | `'0'` | 日报 |
| `THOST_FTDC_ST_Month` | `'1'` | 月报 |

## TThostFtdcUserRightTypeType — 客户权限类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_URT_Logon` | `'1'` | 登录 |
| `THOST_FTDC_URT_Transfer` | `'2'` | 银期转帐 |
| `THOST_FTDC_URT_EMail` | `'3'` | 邮寄结算单 |
| `THOST_FTDC_URT_Fax` | `'4'` | 传真结算单 |
| `THOST_FTDC_URT_ConditionOrder` | `'5'` | 条件单 |

**使用字段**（1）：`cCtpUserRight.UserRightType`

## TThostFtdcMarginPriceTypeType — 保证金价格类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_MPT_PreSettlementPrice` | `'1'` | 昨结算价 |
| `THOST_FTDC_MPT_SettlementPrice` | `'2'` | 最新价 |
| `THOST_FTDC_MPT_AveragePrice` | `'3'` | 成交均价 |
| `THOST_FTDC_MPT_OpenPrice` | `'4'` | 开仓价 |

**使用字段**（1）：`cCtpBrokerTradingParams.MarginPriceType`

## TThostFtdcBillGenStatusType — 结算单生成状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BGS_None` | `'0'` | 未生成 |
| `THOST_FTDC_BGS_NoGenerated` | `'1'` | 生成中 |
| `THOST_FTDC_BGS_Generated` | `'2'` | 已生成 |

## TThostFtdcAlgoTypeType — 算法类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AT_HandlePositionAlgo` | `'1'` | 持仓处理算法 |
| `THOST_FTDC_AT_FindMarginRateAlgo` | `'2'` | 寻找保证金率算法 |

## TThostFtdcHandlePositionAlgoIDType — 持仓处理算法编号类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_HPA_Base` | `'1'` | 基本 |
| `THOST_FTDC_HPA_DCE` | `'2'` | 大连商品交易所 |
| `THOST_FTDC_HPA_CZCE` | `'3'` | 郑州商品交易所 |

**使用字段**（1）：`cCtpBrokerTradingAlgos.HandlePositionAlgoID`

## TThostFtdcFindMarginRateAlgoIDType — 寻找保证金率算法编号类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FMRA_Base` | `'1'` | 基本 |
| `THOST_FTDC_FMRA_DCE` | `'2'` | 大连商品交易所 |
| `THOST_FTDC_FMRA_CZCE` | `'3'` | 郑州商品交易所 |

**使用字段**（1）：`cCtpBrokerTradingAlgos.FindMarginRateAlgoID`

## TThostFtdcHandleTradingAccountAlgoIDType — 资金处理算法编号类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_HTAA_Base` | `'1'` | 基本 |
| `THOST_FTDC_HTAA_DCE` | `'2'` | 大连商品交易所 |
| `THOST_FTDC_HTAA_CZCE` | `'3'` | 郑州商品交易所 |

**使用字段**（1）：`cCtpBrokerTradingAlgos.HandleTradingAccountAlgoID`

## TThostFtdcPersonTypeType — 联系人类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PST_Order` | `'1'` | 指定下单人 |
| `THOST_FTDC_PST_Open` | `'2'` | 开户授权人 |
| `THOST_FTDC_PST_Fund` | `'3'` | 资金调拨人 |
| `THOST_FTDC_PST_Settlement` | `'4'` | 结算单确认人 |
| `THOST_FTDC_PST_Company` | `'5'` | 法人 |
| `THOST_FTDC_PST_Corporation` | `'6'` | 法人代表 |
| `THOST_FTDC_PST_LinkMan` | `'7'` | 投资者联系人 |
| `THOST_FTDC_PST_Ledger` | `'8'` | 分户管理资产负责人 |
| `THOST_FTDC_PST_Trustee` | `'9'` | 托（保）管人 |
| `THOST_FTDC_PST_TrusteeCorporation` | `'A'` | 托（保）管机构法人代表 |
| `THOST_FTDC_PST_TrusteeOpen` | `'B'` | 托（保）管机构开户授权人 |
| `THOST_FTDC_PST_TrusteeContact` | `'C'` | 托（保）管机构联系人 |
| `THOST_FTDC_PST_ForeignerRefer` | `'D'` | 境外自然人参考证件 |
| `THOST_FTDC_PST_CorporationRefer` | `'E'` | 法人代表参考证件 |

**使用字段**（1）：`cCtpLinkMan.PersonType`

## TThostFtdcQueryInvestorRangeType — 查询范围类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_QIR_All` | `'1'` | 所有 |
| `THOST_FTDC_QIR_Group` | `'2'` | 查询分类 |
| `THOST_FTDC_QIR_Single` | `'3'` | 单一投资者 |

## TThostFtdcInvestorRiskStatusType — 投资者风险状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_IRS_Normal` | `'1'` | 正常 |
| `THOST_FTDC_IRS_Warn` | `'2'` | 警告 |
| `THOST_FTDC_IRS_Call` | `'3'` | 追保 |
| `THOST_FTDC_IRS_Force` | `'4'` | 强平 |
| `THOST_FTDC_IRS_Exception` | `'5'` | 异常 |

## TThostFtdcUserEventTypeType — 用户事件类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_UET_Login` | `'1'` | 登录 |
| `THOST_FTDC_UET_Logout` | `'2'` | 登出 |
| `THOST_FTDC_UET_Trading` | `'3'` | 交易成功 |
| `THOST_FTDC_UET_TradingError` | `'4'` | 交易失败 |
| `THOST_FTDC_UET_UpdatePassword` | `'5'` | 修改密码 |
| `THOST_FTDC_UET_Authenticate` | `'6'` | 客户端认证 |
| `THOST_FTDC_UET_SubmitSysInfo` | `'7'` | 终端信息上报 |
| `THOST_FTDC_UET_Transfer` | `'8'` | 转账 |
| `THOST_FTDC_UET_Other` | `'9'` | 其他 |

**使用字段**（2）：`cCtpQryBrokerUserEvent.UserEventType`、`cCtpBrokerUserEvent.UserEventType`

## TThostFtdcCloseStyleType — 平仓方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ICS_Close` | `'0'` | 先开先平 |
| `THOST_FTDC_ICS_CloseToday` | `'1'` | 先平今再平昨 |

## TThostFtdcStatModeType — 统计方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SM_Non` | `'0'` | ---- |
| `THOST_FTDC_SM_Instrument` | `'1'` | 按合约统计 |
| `THOST_FTDC_SM_Product` | `'2'` | 按产品统计 |
| `THOST_FTDC_SM_Investor` | `'3'` | 按投资者统计 |

## TThostFtdcParkedOrderStatusType — 预埋单状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PAOS_NotSend` | `'1'` | 未发送 |
| `THOST_FTDC_PAOS_Send` | `'2'` | 已发送 |
| `THOST_FTDC_PAOS_Deleted` | `'3'` | 已删除 |

**使用字段**（2）：`cCtpParkedOrder.Status`、`cCtpParkedOrderAction.Status`

## TThostFtdcVirDealStatusType — 处理状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_VDS_Dealing` | `'1'` | 正在处理 |
| `THOST_FTDC_VDS_DeaclSucceed` | `'2'` | 处理成功 |

## TThostFtdcOrgSystemIDType — 原有系统代码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ORGS_Standard` | `'0'` | 综合交易平台 |
| `THOST_FTDC_ORGS_ESunny` | `'1'` | 易盛系统 |
| `THOST_FTDC_ORGS_KingStarV6` | `'2'` | 金仕达V6系统 |

## TThostFtdcVirTradeStatusType — 交易状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_VTS_NaturalDeal` | `'0'` | 正常处理中 |
| `THOST_FTDC_VTS_SucceedEnd` | `'1'` | 成功结束 |
| `THOST_FTDC_VTS_FailedEND` | `'2'` | 失败结束 |
| `THOST_FTDC_VTS_Exception` | `'3'` | 异常中 |
| `THOST_FTDC_VTS_ManualDeal` | `'4'` | 已人工异常处理 |
| `THOST_FTDC_VTS_MesException` | `'5'` | 通讯异常 ，请人工处理 |
| `THOST_FTDC_VTS_SysException` | `'6'` | 系统出错，请人工处理 |

## TThostFtdcVirBankAccTypeType — 银行帐户类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_VBAT_BankBook` | `'1'` | 存折 |
| `THOST_FTDC_VBAT_BankCard` | `'2'` | 储蓄卡 |
| `THOST_FTDC_VBAT_CreditCard` | `'3'` | 信用卡 |

## TThostFtdcVirementStatusType — 银行帐户类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_VMS_Natural` | `'0'` | 正常 |
| `THOST_FTDC_VMS_Canceled` | `'9'` | 销户 |

## TThostFtdcVirementAvailAbilityType — 有效标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_VAA_NoAvailAbility` | `'0'` | 未确认 |
| `THOST_FTDC_VAA_AvailAbility` | `'1'` | 有效 |
| `THOST_FTDC_VAA_Repeal` | `'2'` | 冲正 |

## TThostFtdcVirementTradeCodeType — 交易代码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_VTC_BankBankToFuture` | `'102001'` | 银行发起银行资金转期货 |
| `THOST_FTDC_VTC_BankFutureToBank` | `'102002'` | 银行发起期货资金转银行 |
| `THOST_FTDC_VTC_FutureBankToFuture` | `'202001'` | 期货发起银行资金转期货 |
| `THOST_FTDC_VTC_FutureFutureToBank` | `'202002'` | 期货发起期货资金转银行 |

## TThostFtdcAMLGenStatusType — Aml生成方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_GEN_Program` | `'0'` | 程序生成 |
| `THOST_FTDC_GEN_HandWork` | `'1'` | 人工生成 |

## TThostFtdcCFMMCKeyKindType — 动态密钥类别(保证金监管)类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CFMMCKK_REQUEST` | `'R'` | 主动请求更新 |
| `THOST_FTDC_CFMMCKK_AUTO` | `'A'` | CFMMC自动更新 |
| `THOST_FTDC_CFMMCKK_MANUAL` | `'M'` | CFMMC手动更新 |

**使用字段**（1）：`cCtpCFMMCBrokerKey.KeyKind`

## TThostFtdcCertificationTypeType — 证件类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CFT_IDCard` | `'0'` | 身份证 |
| `THOST_FTDC_CFT_Passport` | `'1'` | 护照 |
| `THOST_FTDC_CFT_OfficerIDCard` | `'2'` | 军官证 |
| `THOST_FTDC_CFT_SoldierIDCard` | `'3'` | 士兵证 |
| `THOST_FTDC_CFT_HomeComingCard` | `'4'` | 回乡证 |
| `THOST_FTDC_CFT_HouseholdRegister` | `'5'` | 户口簿 |
| `THOST_FTDC_CFT_LicenseNo` | `'6'` | 营业执照号 |
| `THOST_FTDC_CFT_InstitutionCodeCard` | `'7'` | 组织机构代码证 |
| `THOST_FTDC_CFT_TempLicenseNo` | `'8'` | 临时营业执照号 |
| `THOST_FTDC_CFT_NoEnterpriseLicenseNo` | `'9'` | 民办非企业登记证书 |
| `THOST_FTDC_CFT_OtherCard` | `'x'` | 其他证件 |
| `THOST_FTDC_CFT_SuperDepAgree` | `'a'` | 主管部门批文 |

## TThostFtdcFileBusinessCodeType — 文件业务功能类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBC_Others` | `'0'` | 其他 |
| `THOST_FTDC_FBC_TransferDetails` | `'1'` | 转账交易明细对账 |
| `THOST_FTDC_FBC_CustAccStatus` | `'2'` | 客户账户状态对账 |
| `THOST_FTDC_FBC_AccountTradeDetails` | `'3'` | 账户类交易明细对账 |
| `THOST_FTDC_FBC_FutureAccountChangeInfoDetails` | `'4'` | 期货账户信息变更明细对账 |
| `THOST_FTDC_FBC_CustMoneyDetail` | `'5'` | 客户资金台账余额明细对账 |
| `THOST_FTDC_FBC_CustCancelAccountInfo` | `'6'` | 客户销户结息明细对账 |
| `THOST_FTDC_FBC_CustMoneyResult` | `'7'` | 客户资金余额对账结果 |
| `THOST_FTDC_FBC_OthersExceptionResult` | `'8'` | 其它对账异常结果文件 |
| `THOST_FTDC_FBC_CustInterestNetMoneyDetails` | `'9'` | 客户结息净额明细 |
| `THOST_FTDC_FBC_CustMoneySendAndReceiveDetails` | `'a'` | 客户资金交收明细 |
| `THOST_FTDC_FBC_CorporationMoneyTotal` | `'b'` | 法人存管银行资金交收汇总 |
| `THOST_FTDC_FBC_MainbodyMoneyTotal` | `'c'` | 主体间资金交收汇总 |
| `THOST_FTDC_FBC_MainPartMonitorData` | `'d'` | 总分平衡监管数据 |
| `THOST_FTDC_FBC_PreparationMoney` | `'e'` | 存管银行备付金余额 |
| `THOST_FTDC_FBC_BankMoneyMonitorData` | `'f'` | 协办存管银行资金监管数据 |

**使用字段**（1）：`cCtpReqDayEndFileReady.FileBusinessCode`

## TThostFtdcCashExchangeCodeType — 汇钞标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CEC_Exchange` | `'1'` | 汇 |
| `THOST_FTDC_CEC_Cash` | `'2'` | 钞 |

**使用字段**（4）：`cCtpReqOpenAccount.CashExchangeCode`、`cCtpReqCancelAccount.CashExchangeCode`、`cCtpOpenAccount.CashExchangeCode`、`cCtpCancelAccount.CashExchangeCode`

## TThostFtdcYesNoIndicatorType — 是或否标识类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_YNI_Yes` | `'0'` | 是 |
| `THOST_FTDC_YNI_No` | `'1'` | 否 |

**使用字段**（15）：`cCtpReqOpenAccount.VerifyCertNoFlag`、`cCtpReqCancelAccount.VerifyCertNoFlag`、`cCtpReqChangeAccount.VerifyCertNoFlag`、`cCtpReqTransfer.VerifyCertNoFlag`、`cCtpRspTransfer.VerifyCertNoFlag`、`cCtpReqRepeal.VerifyCertNoFlag`、`cCtpRspRepeal.VerifyCertNoFlag`、`cCtpReqQueryAccount.VerifyCertNoFlag`、`cCtpRspQueryAccount.VerifyCertNoFlag`、`cCtpNotifyQueryAccount.VerifyCertNoFlag`、`cCtpOpenAccount.VerifyCertNoFlag`、`cCtpCancelAccount.VerifyCertNoFlag`、`cCtpChangeAccount.VerifyCertNoFlag`、`cCtpReserveOpenAccountConfirm.VerifyCertNoFlag`、`cCtpReserveOpenAccount.VerifyCertNoFlag`

## TThostFtdcBanlanceTypeType — 余额类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BLT_CurrentMoney` | `'0'` | 当前余额 |
| `THOST_FTDC_BLT_UsableMoney` | `'1'` | 可用余额 |
| `THOST_FTDC_BLT_FetchableMoney` | `'2'` | 可取余额 |
| `THOST_FTDC_BLT_FreezeMoney` | `'3'` | 冻结余额 |

## TThostFtdcGenderType — 性别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_GD_Unknown` | `'0'` | 未知状态 |
| `THOST_FTDC_GD_Male` | `'1'` | 男 |
| `THOST_FTDC_GD_Female` | `'2'` | 女 |

**使用字段**（8）：`cCtpReqOpenAccount.Gender`、`cCtpReqCancelAccount.Gender`、`cCtpReqChangeAccount.Gender`、`cCtpOpenAccount.Gender`、`cCtpCancelAccount.Gender`、`cCtpChangeAccount.Gender`、`cCtpReserveOpenAccountConfirm.Gender`、`cCtpReserveOpenAccount.Gender`

## TThostFtdcFeePayFlagType — 费用支付标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FPF_BEN` | `'0'` | 由受益方支付费用 |
| `THOST_FTDC_FPF_OUR` | `'1'` | 由发送方支付费用 |
| `THOST_FTDC_FPF_SHA` | `'2'` | 由发送方支付发起的费用，受益方支付接受的费用 |

**使用字段**（4）：`cCtpReqTransfer.FeePayFlag`、`cCtpRspTransfer.FeePayFlag`、`cCtpReqRepeal.FeePayFlag`、`cCtpRspRepeal.FeePayFlag`

## TThostFtdcPassWordKeyTypeType — 密钥类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PWKT_ExchangeKey` | `'0'` | 交换密钥 |
| `THOST_FTDC_PWKT_PassWordKey` | `'1'` | 密码密钥 |
| `THOST_FTDC_PWKT_MACKey` | `'2'` | MAC密钥 |
| `THOST_FTDC_PWKT_MessageKey` | `'3'` | 报文密钥 |

## TThostFtdcFBTPassWordTypeType — 密码类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PWT_Query` | `'0'` | 查询 |
| `THOST_FTDC_PWT_Fetch` | `'1'` | 取款 |
| `THOST_FTDC_PWT_Transfer` | `'2'` | 转帐 |
| `THOST_FTDC_PWT_Trade` | `'3'` | 交易 |

## TThostFtdcFBTEncryModeType — 加密方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_EM_NoEncry` | `'0'` | 不加密 |
| `THOST_FTDC_EM_DES` | `'1'` | DES |
| `THOST_FTDC_EM_3DES` | `'2'` | 3DES |

## TThostFtdcBankRepealFlagType — 银行冲正标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BRF_BankNotNeedRepeal` | `'0'` | 银行无需自动冲正 |
| `THOST_FTDC_BRF_BankWaitingRepeal` | `'1'` | 银行待自动冲正 |
| `THOST_FTDC_BRF_BankBeenRepealed` | `'2'` | 银行已自动冲正 |

**使用字段**（2）：`cCtpReqRepeal.BankRepealFlag`、`cCtpRspRepeal.BankRepealFlag`

## TThostFtdcBrokerRepealFlagType — 期商冲正标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BRORF_BrokerNotNeedRepeal` | `'0'` | 期商无需自动冲正 |
| `THOST_FTDC_BRORF_BrokerWaitingRepeal` | `'1'` | 期商待自动冲正 |
| `THOST_FTDC_BRORF_BrokerBeenRepealed` | `'2'` | 期商已自动冲正 |

**使用字段**（2）：`cCtpReqRepeal.BrokerRepealFlag`、`cCtpRspRepeal.BrokerRepealFlag`

## TThostFtdcInstitutionTypeType — 机构类别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TS_Bank` | `'0'` | 银行 |
| `THOST_FTDC_TS_Future` | `'1'` | 期商 |
| `THOST_FTDC_TS_Store` | `'2'` | 券商 |

**使用字段**（2）：`cCtpReqQueryTradeResultBySerial.RefrenceIssureType`、`cCtpRspQueryTradeResultBySerial.RefrenceIssureType`

## TThostFtdcLastFragmentType — 最后分片标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_LF_Yes` | `'0'` | 是最后分片 |
| `THOST_FTDC_LF_No` | `'1'` | 不是最后分片 |

**使用字段**（28）：`cCtpReqOpenAccount.LastFragment`、`cCtpReqCancelAccount.LastFragment`、`cCtpReqChangeAccount.LastFragment`、`cCtpReqTransfer.LastFragment`、`cCtpRspTransfer.LastFragment`、`cCtpReqRepeal.LastFragment`、`cCtpRspRepeal.LastFragment`、`cCtpReqQueryAccount.LastFragment`、`cCtpRspQueryAccount.LastFragment`、`cCtpFutureSignIO.LastFragment`、`cCtpRspFutureSignIn.LastFragment`、`cCtpReqFutureSignOut.LastFragment`、`cCtpRspFutureSignOut.LastFragment`、`cCtpReqQueryTradeResultBySerial.LastFragment`、`cCtpRspQueryTradeResultBySerial.LastFragment`、`cCtpReqDayEndFileReady.LastFragment`、`cCtpVerifyFuturePassword.LastFragment`、`cCtpReqSyncKey.LastFragment`、`cCtpRspSyncKey.LastFragment`、`cCtpNotifyQueryAccount.LastFragment`、`cCtpNotifyFutureSignIn.LastFragment`、`cCtpNotifyFutureSignOut.LastFragment`、`cCtpNotifySyncKey.LastFragment`、`cCtpOpenAccount.LastFragment`、`cCtpCancelAccount.LastFragment`、`cCtpChangeAccount.LastFragment`、`cCtpReserveOpenAccountConfirm.LastFragment`、`cCtpReserveOpenAccount.LastFragment`

## TThostFtdcBankAccStatusType — 银行账户状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BAS_Normal` | `'0'` | 正常 |
| `THOST_FTDC_BAS_Freeze` | `'1'` | 冻结 |
| `THOST_FTDC_BAS_ReportLoss` | `'2'` | 挂失 |

## TThostFtdcMoneyAccountStatusType — 资金账户状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_MAS_Normal` | `'0'` | 正常 |
| `THOST_FTDC_MAS_Cancel` | `'1'` | 销户 |

**使用字段**（8）：`cCtpReqOpenAccount.MoneyAccountStatus`、`cCtpReqCancelAccount.MoneyAccountStatus`、`cCtpReqChangeAccount.MoneyAccountStatus`、`cCtpOpenAccount.MoneyAccountStatus`、`cCtpCancelAccount.MoneyAccountStatus`、`cCtpChangeAccount.MoneyAccountStatus`、`cCtpReserveOpenAccountConfirm.MoneyAccountStatus`、`cCtpReserveOpenAccount.MoneyAccountStatus`

## TThostFtdcManageStatusType — 存管状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_MSS_Point` | `'0'` | 指定存管 |
| `THOST_FTDC_MSS_PrePoint` | `'1'` | 预指定 |
| `THOST_FTDC_MSS_CancelPoint` | `'2'` | 撤销指定 |

## TThostFtdcSystemTypeType — 应用系统类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SYT_FutureBankTransfer` | `'0'` | 银期转帐 |
| `THOST_FTDC_SYT_StockBankTransfer` | `'1'` | 银证转帐 |
| `THOST_FTDC_SYT_TheThirdPartStore` | `'2'` | 第三方存管 |

## TThostFtdcTxnEndFlagType — 银期转帐划转结果标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TEF_NormalProcessing` | `'0'` | 正常处理中 |
| `THOST_FTDC_TEF_Success` | `'1'` | 成功结束 |
| `THOST_FTDC_TEF_Failed` | `'2'` | 失败结束 |
| `THOST_FTDC_TEF_Abnormal` | `'3'` | 异常中 |
| `THOST_FTDC_TEF_ManualProcessedForException` | `'4'` | 已人工异常处理 |
| `THOST_FTDC_TEF_CommuFailedNeedManualProcess` | `'5'` | 通讯异常 ，请人工处理 |
| `THOST_FTDC_TEF_SysErrorNeedManualProcess` | `'6'` | 系统出错，请人工处理 |

## TThostFtdcProcessStatusType — 银期转帐服务处理状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PSS_NotProcess` | `'0'` | 未处理 |
| `THOST_FTDC_PSS_StartProcess` | `'1'` | 开始处理 |
| `THOST_FTDC_PSS_Finished` | `'2'` | 处理完成 |

## TThostFtdcCustTypeType — 客户类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CUSTT_Person` | `'0'` | 自然人 |
| `THOST_FTDC_CUSTT_Institution` | `'1'` | 机构户 |

**使用字段**（19）：`cCtpReqOpenAccount.CustType`、`cCtpReqCancelAccount.CustType`、`cCtpReqChangeAccount.CustType`、`cCtpReqTransfer.CustType`、`cCtpRspTransfer.CustType`、`cCtpReqRepeal.CustType`、`cCtpRspRepeal.CustType`、`cCtpReqQueryAccount.CustType`、`cCtpRspQueryAccount.CustType`、`cCtpReqQueryTradeResultBySerial.CustType`、`cCtpVerifyCustInfo.CustType`、`cCtpVerifyFuturePasswordAndCustInfo.CustType`、`cCtpNotifyQueryAccount.CustType`、`cCtpAccountregister.CustType`、`cCtpOpenAccount.CustType`、`cCtpCancelAccount.CustType`、`cCtpChangeAccount.CustType`、`cCtpReserveOpenAccountConfirm.CustType`、`cCtpReserveOpenAccount.CustType`

## TThostFtdcFBTTransferDirectionType — 银期转帐方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBTTD_FromBankToFuture` | `'1'` | 入金，银行转期货 |
| `THOST_FTDC_FBTTD_FromFutureToBank` | `'2'` | 出金，期货转银行 |

## TThostFtdcOpenOrDestroyType — 开销户类别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OOD_Open` | `'1'` | 开户 |
| `THOST_FTDC_OOD_Destroy` | `'0'` | 销户 |

**使用字段**（1）：`cCtpAccountregister.OpenOrDestroy`

## TThostFtdcAvailabilityFlagType — 有效标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AVAF_Invalid` | `'0'` | 未确认 |
| `THOST_FTDC_AVAF_Valid` | `'1'` | 有效 |
| `THOST_FTDC_AVAF_Repeal` | `'2'` | 冲正 |

**使用字段**（1）：`cCtpTransferSerial.AvailabilityFlag`

## TThostFtdcOrganTypeType — 机构类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OT_Bank` | `'1'` | 银行代理 |
| `THOST_FTDC_OT_Future` | `'2'` | 交易前置 |
| `THOST_FTDC_OT_PlateForm` | `'9'` | 银期转帐平台管理 |

## TThostFtdcOrganLevelType — 机构级别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OL_HeadQuarters` | `'1'` | 银行总行或期商总部 |
| `THOST_FTDC_OL_Branch` | `'2'` | 银行分中心或期货公司营业部 |

## TThostFtdcProtocalIDType — 协议类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PID_FutureProtocal` | `'0'` | 期商协议 |
| `THOST_FTDC_PID_ICBCProtocal` | `'1'` | 工行协议 |
| `THOST_FTDC_PID_ABCProtocal` | `'2'` | 农行协议 |
| `THOST_FTDC_PID_CBCProtocal` | `'3'` | 中国银行协议 |
| `THOST_FTDC_PID_CCBProtocal` | `'4'` | 建行协议 |
| `THOST_FTDC_PID_BOCOMProtocal` | `'5'` | 交行协议 |
| `THOST_FTDC_PID_FBTPlateFormProtocal` | `'X'` | 银期转帐平台协议 |

## TThostFtdcConnectModeType — 套接字连接方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CM_ShortConnect` | `'0'` | 短连接 |
| `THOST_FTDC_CM_LongConnect` | `'1'` | 长连接 |

## TThostFtdcSyncModeType — 套接字通信方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SRM_ASync` | `'0'` | 异步 |
| `THOST_FTDC_SRM_Sync` | `'1'` | 同步 |

## TThostFtdcBankAccTypeType — 银行帐号类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BAT_BankBook` | `'1'` | 银行存折 |
| `THOST_FTDC_BAT_SavingCard` | `'2'` | 储蓄卡 |
| `THOST_FTDC_BAT_CreditCard` | `'3'` | 信用卡 |

**使用字段**（28）：`cCtpReqOpenAccount.BankAccType`、`cCtpReqOpenAccount.BankSecuAccType`、`cCtpReqCancelAccount.BankAccType`、`cCtpReqCancelAccount.BankSecuAccType`、`cCtpReqChangeAccount.BankAccType`、`cCtpReqTransfer.BankAccType`、`cCtpReqTransfer.BankSecuAccType`、`cCtpRspTransfer.BankAccType`、`cCtpRspTransfer.BankSecuAccType`、`cCtpReqRepeal.BankAccType`、`cCtpReqRepeal.BankSecuAccType`、`cCtpRspRepeal.BankAccType`、`cCtpRspRepeal.BankSecuAccType`、`cCtpReqQueryAccount.BankAccType`、`cCtpReqQueryAccount.BankSecuAccType`、`cCtpRspQueryAccount.BankAccType`、`cCtpRspQueryAccount.BankSecuAccType`、`cCtpNotifyQueryAccount.BankAccType`、`cCtpNotifyQueryAccount.BankSecuAccType`、`cCtpTransferSerial.BankAccType`、`cCtpAccountregister.BankAccType`、`cCtpOpenAccount.BankAccType`、`cCtpOpenAccount.BankSecuAccType`、`cCtpCancelAccount.BankAccType`、`cCtpCancelAccount.BankSecuAccType`、`cCtpChangeAccount.BankAccType`、`cCtpReserveOpenAccountConfirm.BankAccType`、`cCtpReserveOpenAccount.BankAccType`

## TThostFtdcFutureAccTypeType — 期货公司帐号类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FAT_BankBook` | `'1'` | 银行存折 |
| `THOST_FTDC_FAT_SavingCard` | `'2'` | 储蓄卡 |
| `THOST_FTDC_FAT_CreditCard` | `'3'` | 信用卡 |

**使用字段**（1）：`cCtpTransferSerial.FutureAccType`

## TThostFtdcOrganStatusType — 接入机构状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OS_Ready` | `'0'` | 启用 |
| `THOST_FTDC_OS_CheckIn` | `'1'` | 签到 |
| `THOST_FTDC_OS_CheckOut` | `'2'` | 签退 |
| `THOST_FTDC_OS_CheckFileArrived` | `'3'` | 对帐文件到达 |
| `THOST_FTDC_OS_CheckDetail` | `'4'` | 对帐 |
| `THOST_FTDC_OS_DayEndClean` | `'5'` | 日终清理 |
| `THOST_FTDC_OS_Invalid` | `'9'` | 注销 |

## TThostFtdcCCBFeeModeType — 建行收费模式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CCBFM_ByAmount` | `'1'` | 按金额扣收 |
| `THOST_FTDC_CCBFM_ByMonth` | `'2'` | 按月扣收 |

## TThostFtdcCommApiTypeType — 通讯API类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CAPIT_Client` | `'1'` | 客户端 |
| `THOST_FTDC_CAPIT_Server` | `'2'` | 服务端 |
| `THOST_FTDC_CAPIT_UserApi` | `'3'` | 交易系统的UserApi |

## TThostFtdcLinkStatusType — 连接状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_LS_Connected` | `'1'` | 已经连接 |
| `THOST_FTDC_LS_Disconnected` | `'2'` | 没有连接 |

## TThostFtdcPwdFlagType — 密码核对标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BPWDF_NoCheck` | `'0'` | 不核对 |
| `THOST_FTDC_BPWDF_BlankCheck` | `'1'` | 明文核对 |
| `THOST_FTDC_BPWDF_EncryptCheck` | `'2'` | 密文核对 |

**使用字段**（26）：`cCtpReqOpenAccount.BankPwdFlag`、`cCtpReqOpenAccount.SecuPwdFlag`、`cCtpReqCancelAccount.BankPwdFlag`、`cCtpReqCancelAccount.SecuPwdFlag`、`cCtpReqChangeAccount.BankPwdFlag`、`cCtpReqChangeAccount.SecuPwdFlag`、`cCtpReqTransfer.BankPwdFlag`、`cCtpReqTransfer.SecuPwdFlag`、`cCtpRspTransfer.BankPwdFlag`、`cCtpRspTransfer.SecuPwdFlag`、`cCtpReqRepeal.BankPwdFlag`、`cCtpReqRepeal.SecuPwdFlag`、`cCtpRspRepeal.BankPwdFlag`、`cCtpRspRepeal.SecuPwdFlag`、`cCtpReqQueryAccount.BankPwdFlag`、`cCtpReqQueryAccount.SecuPwdFlag`、`cCtpRspQueryAccount.BankPwdFlag`、`cCtpRspQueryAccount.SecuPwdFlag`、`cCtpNotifyQueryAccount.BankPwdFlag`、`cCtpNotifyQueryAccount.SecuPwdFlag`、`cCtpOpenAccount.BankPwdFlag`、`cCtpOpenAccount.SecuPwdFlag`、`cCtpCancelAccount.BankPwdFlag`、`cCtpCancelAccount.SecuPwdFlag`、`cCtpChangeAccount.BankPwdFlag`、`cCtpChangeAccount.SecuPwdFlag`

## TThostFtdcSecuAccTypeType — 期货帐号类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SAT_AccountID` | `'1'` | 资金帐号 |
| `THOST_FTDC_SAT_CardID` | `'2'` | 资金卡号 |
| `THOST_FTDC_SAT_SHStockholderID` | `'3'` | 上海股东帐号 |
| `THOST_FTDC_SAT_SZStockholderID` | `'4'` | 深圳股东帐号 |

## TThostFtdcTransferStatusType — 转账交易状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TRFS_Normal` | `'0'` | 正常 |
| `THOST_FTDC_TRFS_Repealed` | `'1'` | 被冲正 |

**使用字段**（4）：`cCtpReqTransfer.TransferStatus`、`cCtpRspTransfer.TransferStatus`、`cCtpReqRepeal.TransferStatus`、`cCtpRspRepeal.TransferStatus`

## TThostFtdcSponsorTypeType — 发起方类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SPTYPE_Broker` | `'0'` | 期商 |
| `THOST_FTDC_SPTYPE_Bank` | `'1'` | 银行 |

## TThostFtdcReqRspTypeType — 请求响应类别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_REQRSP_Request` | `'0'` | 请求 |
| `THOST_FTDC_REQRSP_Response` | `'1'` | 响应 |

## TThostFtdcFBTUserEventTypeType — 银期转帐用户事件类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBTUET_SignIn` | `'0'` | 签到 |
| `THOST_FTDC_FBTUET_FromBankToFuture` | `'1'` | 银行转期货 |
| `THOST_FTDC_FBTUET_FromFutureToBank` | `'2'` | 期货转银行 |
| `THOST_FTDC_FBTUET_OpenAccount` | `'3'` | 开户 |
| `THOST_FTDC_FBTUET_CancelAccount` | `'4'` | 销户 |
| `THOST_FTDC_FBTUET_ChangeAccount` | `'5'` | 变更银行账户 |
| `THOST_FTDC_FBTUET_RepealFromBankToFuture` | `'6'` | 冲正银行转期货 |
| `THOST_FTDC_FBTUET_RepealFromFutureToBank` | `'7'` | 冲正期货转银行 |
| `THOST_FTDC_FBTUET_QueryBankAccount` | `'8'` | 查询银行账户 |
| `THOST_FTDC_FBTUET_QueryFutureAccount` | `'9'` | 查询期货账户 |
| `THOST_FTDC_FBTUET_SignOut` | `'A'` | 签退 |
| `THOST_FTDC_FBTUET_SyncKey` | `'B'` | 密钥同步 |
| `THOST_FTDC_FBTUET_ReserveOpenAccount` | `'C'` | 预约开户 |
| `THOST_FTDC_FBTUET_CancelReserveOpenAccount` | `'D'` | 撤销预约开户 |
| `THOST_FTDC_FBTUET_ReserveOpenAccountConfirm` | `'E'` | 预约开户确认 |
| `THOST_FTDC_FBTUET_Other` | `'Z'` | 其他 |

## TThostFtdcDBOperationType — 记录操作类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_DBOP_Insert` | `'0'` | 插入 |
| `THOST_FTDC_DBOP_Update` | `'1'` | 更新 |
| `THOST_FTDC_DBOP_Delete` | `'2'` | 删除 |

## TThostFtdcSyncFlagType — 同步标记类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SYNF_Yes` | `'0'` | 已同步 |
| `THOST_FTDC_SYNF_No` | `'1'` | 未同步 |

## TThostFtdcSyncTypeType — 同步类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SYNT_OneOffSync` | `'0'` | 一次同步 |
| `THOST_FTDC_SYNT_TimerSync` | `'1'` | 定时同步 |
| `THOST_FTDC_SYNT_TimerFullSync` | `'2'` | 定时完全同步 |

## TThostFtdcExDirectionType — 换汇方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBEDIR_Settlement` | `'0'` | 结汇 |
| `THOST_FTDC_FBEDIR_Sale` | `'1'` | 售汇 |

## TThostFtdcFBEResultFlagType — 换汇成功标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBERES_Success` | `'0'` | 成功 |
| `THOST_FTDC_FBERES_InsufficientBalance` | `'1'` | 账户余额不足 |
| `THOST_FTDC_FBERES_UnknownTrading` | `'8'` | 交易结果未知 |
| `THOST_FTDC_FBERES_Fail` | `'x'` | 失败 |

## TThostFtdcFBEExchStatusType — 换汇交易状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBEES_Normal` | `'0'` | 正常 |
| `THOST_FTDC_FBEES_ReExchange` | `'1'` | 交易重发 |

## TThostFtdcFBEFileFlagType — 换汇文件标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBEFG_DataPackage` | `'0'` | 数据包 |
| `THOST_FTDC_FBEFG_File` | `'1'` | 文件 |

## TThostFtdcFBEAlreadyTradeType — 换汇已交易标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBEAT_NotTrade` | `'0'` | 未交易 |
| `THOST_FTDC_FBEAT_Trade` | `'1'` | 已交易 |

## TThostFtdcFBEUserEventTypeType — 银期换汇用户事件类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBEUET_SignIn` | `'0'` | 签到 |
| `THOST_FTDC_FBEUET_Exchange` | `'1'` | 换汇 |
| `THOST_FTDC_FBEUET_ReExchange` | `'2'` | 换汇重发 |
| `THOST_FTDC_FBEUET_QueryBankAccount` | `'3'` | 银行账户查询 |
| `THOST_FTDC_FBEUET_QueryExchDetial` | `'4'` | 换汇明细查询 |
| `THOST_FTDC_FBEUET_QueryExchSummary` | `'5'` | 换汇汇总查询 |
| `THOST_FTDC_FBEUET_QueryExchRate` | `'6'` | 换汇汇率查询 |
| `THOST_FTDC_FBEUET_CheckBankAccount` | `'7'` | 对账文件通知 |
| `THOST_FTDC_FBEUET_SignOut` | `'8'` | 签退 |
| `THOST_FTDC_FBEUET_Other` | `'Z'` | 其他 |

## TThostFtdcFBEReqFlagType — 换汇发送标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FBERF_UnProcessed` | `'0'` | 未处理 |
| `THOST_FTDC_FBERF_WaitSend` | `'1'` | 等待发送 |
| `THOST_FTDC_FBERF_SendSuccess` | `'2'` | 发送成功 |
| `THOST_FTDC_FBERF_SendFailed` | `'3'` | 发送失败 |
| `THOST_FTDC_FBERF_WaitReSend` | `'4'` | 等待重发 |

## TThostFtdcNotifyClassType — 风险通知类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_NC_NOERROR` | `'0'` | 正常 |
| `THOST_FTDC_NC_Warn` | `'1'` | 警示 |
| `THOST_FTDC_NC_Call` | `'2'` | 追保 |
| `THOST_FTDC_NC_Force` | `'3'` | 强平 |
| `THOST_FTDC_NC_CHUANCANG` | `'4'` | 穿仓 |
| `THOST_FTDC_NC_Exception` | `'5'` | 异常 |

## TThostFtdcForceCloseTypeType — 强平单类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FCT_Manual` | `'0'` | 手工强平 |
| `THOST_FTDC_FCT_Single` | `'1'` | 单一投资者辅助强平 |
| `THOST_FTDC_FCT_Group` | `'2'` | 批量投资者辅助强平 |

## TThostFtdcRiskNotifyMethodType — 风险通知途径类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RNM_System` | `'0'` | 系统通知 |
| `THOST_FTDC_RNM_SMS` | `'1'` | 短信通知 |
| `THOST_FTDC_RNM_EMail` | `'2'` | 邮件通知 |
| `THOST_FTDC_RNM_Manual` | `'3'` | 人工通知 |

## TThostFtdcRiskNotifyStatusType — 风险通知状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RNS_NotGen` | `'0'` | 未生成 |
| `THOST_FTDC_RNS_Generated` | `'1'` | 已生成未发送 |
| `THOST_FTDC_RNS_SendError` | `'2'` | 发送失败 |
| `THOST_FTDC_RNS_SendOk` | `'3'` | 已发送未接收 |
| `THOST_FTDC_RNS_Received` | `'4'` | 已接收未确认 |
| `THOST_FTDC_RNS_Confirmed` | `'5'` | 已确认 |

## TThostFtdcRiskUserEventType — 风控用户操作事件类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RUE_ExportData` | `'0'` | 导出数据 |

## TThostFtdcConditionalOrderSortTypeType — 条件单索引条件类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_COST_LastPriceAsc` | `'0'` | 使用最新价升序 |
| `THOST_FTDC_COST_LastPriceDesc` | `'1'` | 使用最新价降序 |
| `THOST_FTDC_COST_AskPriceAsc` | `'2'` | 使用卖价升序 |
| `THOST_FTDC_COST_AskPriceDesc` | `'3'` | 使用卖价降序 |
| `THOST_FTDC_COST_BidPriceAsc` | `'4'` | 使用买价升序 |
| `THOST_FTDC_COST_BidPriceDesc` | `'5'` | 使用买价降序 |

## TThostFtdcSendTypeType — 报送状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_UOAST_NoSend` | `'0'` | 未发送 |
| `THOST_FTDC_UOAST_Sended` | `'1'` | 已发送 |
| `THOST_FTDC_UOAST_Generated` | `'2'` | 已生成 |
| `THOST_FTDC_UOAST_SendFail` | `'3'` | 报送失败 |
| `THOST_FTDC_UOAST_Success` | `'4'` | 接收成功 |
| `THOST_FTDC_UOAST_Fail` | `'5'` | 接收失败 |
| `THOST_FTDC_UOAST_Cancel` | `'6'` | 取消报送 |

## TThostFtdcClientIDStatusType — 交易编码状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_UOACS_NoApply` | `'1'` | 未申请 |
| `THOST_FTDC_UOACS_Submited` | `'2'` | 已提交申请 |
| `THOST_FTDC_UOACS_Sended` | `'3'` | 已发送申请 |
| `THOST_FTDC_UOACS_Success` | `'4'` | 完成 |
| `THOST_FTDC_UOACS_Refuse` | `'5'` | 拒绝 |
| `THOST_FTDC_UOACS_Cancel` | `'6'` | 已撤销编码 |

## TThostFtdcQuestionTypeType — 特有信息类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_QT_Radio` | `'1'` | 单选 |
| `THOST_FTDC_QT_Option` | `'2'` | 多选 |
| `THOST_FTDC_QT_Blank` | `'3'` | 填空 |

## TThostFtdcBusinessTypeType — 业务类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BT_Request` | `'1'` | 请求 |
| `THOST_FTDC_BT_Response` | `'2'` | 应答 |
| `THOST_FTDC_BT_Notice` | `'3'` | 通知 |

## TThostFtdcCfmmcReturnCodeType — 监控中心返回码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CRC_Success` | `'0'` | 成功 |
| `THOST_FTDC_CRC_Working` | `'1'` | 该客户已经有流程在处理中 |
| `THOST_FTDC_CRC_InfoFail` | `'2'` | 监控中客户资料检查失败 |
| `THOST_FTDC_CRC_IDCardFail` | `'3'` | 监控中实名制检查失败 |
| `THOST_FTDC_CRC_OtherFail` | `'4'` | 其他错误 |

## TThostFtdcClientTypeType — 客户类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CfMMCCT_All` | `'0'` | 所有 |
| `THOST_FTDC_CfMMCCT_Person` | `'1'` | 个人 |
| `THOST_FTDC_CfMMCCT_Company` | `'2'` | 单位 |
| `THOST_FTDC_CfMMCCT_Other` | `'3'` | 其他 |
| `THOST_FTDC_CfMMCCT_SpecialOrgan` | `'4'` | 特殊法人 |
| `THOST_FTDC_CfMMCCT_Asset` | `'5'` | 资管户 |

## TThostFtdcExchangeIDTypeType — 交易所编号类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_EIDT_SHFE` | `'S'` | 上海期货交易所 |
| `THOST_FTDC_EIDT_CZCE` | `'Z'` | 郑州商品交易所 |
| `THOST_FTDC_EIDT_DCE` | `'D'` | 大连商品交易所 |
| `THOST_FTDC_EIDT_CFFEX` | `'J'` | 中国金融期货交易所 |
| `THOST_FTDC_EIDT_INE` | `'N'` | 上海国际能源交易中心股份有限公司 |

## TThostFtdcExClientIDTypeType — 交易编码类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ECIDT_Hedge` | `'1'` | 套保 |
| `THOST_FTDC_ECIDT_Arbitrage` | `'2'` | 套利 |
| `THOST_FTDC_ECIDT_Speculation` | `'3'` | 投机 |

## TThostFtdcUpdateFlagType — 更新状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_UF_NoUpdate` | `'0'` | 未更新 |
| `THOST_FTDC_UF_Success` | `'1'` | 更新全部信息成功 |
| `THOST_FTDC_UF_Fail` | `'2'` | 更新全部信息失败 |
| `THOST_FTDC_UF_TCSuccess` | `'3'` | 更新交易编码成功 |
| `THOST_FTDC_UF_TCFail` | `'4'` | 更新交易编码失败 |
| `THOST_FTDC_UF_Cancel` | `'5'` | 已丢弃 |

## TThostFtdcApplyOperateIDType — 申请动作类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AOID_OpenInvestor` | `'1'` | 开户 |
| `THOST_FTDC_AOID_ModifyIDCard` | `'2'` | 修改身份信息 |
| `THOST_FTDC_AOID_ModifyNoIDCard` | `'3'` | 修改一般信息 |
| `THOST_FTDC_AOID_ApplyTradingCode` | `'4'` | 申请交易编码 |
| `THOST_FTDC_AOID_CancelTradingCode` | `'5'` | 撤销交易编码 |
| `THOST_FTDC_AOID_CancelInvestor` | `'6'` | 销户 |
| `THOST_FTDC_AOID_FreezeAccount` | `'8'` | 账户休眠 |
| `THOST_FTDC_AOID_ActiveFreezeAccount` | `'9'` | 激活休眠账户 |

## TThostFtdcApplyStatusIDType — 申请状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ASID_NoComplete` | `'1'` | 未补全 |
| `THOST_FTDC_ASID_Submited` | `'2'` | 已提交 |
| `THOST_FTDC_ASID_Checked` | `'3'` | 已审核 |
| `THOST_FTDC_ASID_Refused` | `'4'` | 已拒绝 |
| `THOST_FTDC_ASID_Deleted` | `'5'` | 已删除 |

## TThostFtdcSendMethodType — 发送方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_UOASM_ByAPI` | `'1'` | 文件发送 |
| `THOST_FTDC_UOASM_ByFile` | `'2'` | 电子发送 |

## TThostFtdcEventModeType — 操作方法类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_EvM_ADD` | `'1'` | 增加 |
| `THOST_FTDC_EvM_UPDATE` | `'2'` | 修改 |
| `THOST_FTDC_EvM_DELETE` | `'3'` | 删除 |
| `THOST_FTDC_EvM_CHECK` | `'4'` | 复核 |
| `THOST_FTDC_EvM_COPY` | `'5'` | 复制 |
| `THOST_FTDC_EvM_CANCEL` | `'6'` | 注销 |
| `THOST_FTDC_EvM_Reverse` | `'7'` | 冲销 |

## TThostFtdcUOAAutoSendType — 统一开户申请自动发送类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_UOAA_ASR` | `'1'` | 自动发送并接收 |
| `THOST_FTDC_UOAA_ASNR` | `'2'` | 自动发送，不自动接收 |
| `THOST_FTDC_UOAA_NSAR` | `'3'` | 不自动发送，自动接收 |
| `THOST_FTDC_UOAA_NSR` | `'4'` | 不自动发送，也不自动接收 |

## TThostFtdcFlowIDType — 流程ID类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_EvM_InvestorGroupFlow` | `'1'` | 投资者对应投资者组设置 |
| `THOST_FTDC_EvM_InvestorRate` | `'2'` | 投资者手续费率设置 |
| `THOST_FTDC_EvM_InvestorCommRateModel` | `'3'` | 投资者手续费率模板关系设置 |

## TThostFtdcCheckLevelType — 复核级别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CL_Zero` | `'0'` | 零级复核 |
| `THOST_FTDC_CL_One` | `'1'` | 一级复核 |
| `THOST_FTDC_CL_Two` | `'2'` | 二级复核 |

## TThostFtdcCheckStatusType — 复核级别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CHS_Init` | `'0'` | 未复核 |
| `THOST_FTDC_CHS_Checking` | `'1'` | 复核中 |
| `THOST_FTDC_CHS_Checked` | `'2'` | 已复核 |
| `THOST_FTDC_CHS_Refuse` | `'3'` | 拒绝 |
| `THOST_FTDC_CHS_Cancel` | `'4'` | 作废 |

## TThostFtdcUsedStatusType — 生效状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CHU_Unused` | `'0'` | 未生效 |
| `THOST_FTDC_CHU_Used` | `'1'` | 已生效 |
| `THOST_FTDC_CHU_Fail` | `'2'` | 生效失败 |

## TThostFtdcBankAcountOriginType — 账户来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BAO_ByAccProperty` | `'0'` | 手工录入 |
| `THOST_FTDC_BAO_ByFBTransfer` | `'1'` | 银期转账 |

## TThostFtdcMonthBillTradeSumType — 结算单月报成交汇总方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_MBTS_ByInstrument` | `'0'` | 同日同合约 |
| `THOST_FTDC_MBTS_ByDayInsPrc` | `'1'` | 同日同合约同价格 |
| `THOST_FTDC_MBTS_ByDayIns` | `'2'` | 同合约 |

## TThostFtdcFBTTradeCodeEnumType — 银期交易代码枚举类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FTC_BankLaunchBankToBroker` | `'102001'` | 银行发起银行转期货 |
| `THOST_FTDC_FTC_BrokerLaunchBankToBroker` | `'202001'` | 期货发起银行转期货 |
| `THOST_FTDC_FTC_BankLaunchBrokerToBank` | `'102002'` | 银行发起期货转银行 |
| `THOST_FTDC_FTC_BrokerLaunchBrokerToBank` | `'202002'` | 期货发起期货转银行 |

## TThostFtdcOTPTypeType — 动态令牌类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OTP_NONE` | `'0'` | 无动态令牌 |
| `THOST_FTDC_OTP_TOTP` | `'1'` | 时间令牌 |

**使用字段**（2）：`cCtpBrokerUserOTPParam.OTPType`、`cCtpManualSyncBrokerUserOTP.OTPType`

## TThostFtdcOTPStatusType — 动态令牌状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OTPS_Unused` | `'0'` | 未使用 |
| `THOST_FTDC_OTPS_Used` | `'1'` | 已使用 |
| `THOST_FTDC_OTPS_Disuse` | `'2'` | 注销 |

## TThostFtdcBrokerUserTypeType — 经济公司用户类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BUT_Investor` | `'1'` | 投资者 |
| `THOST_FTDC_BUT_BrokerUser` | `'2'` | 操作员 |

## TThostFtdcFutureTypeType — 期货类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FUTT_Commodity` | `'1'` | 商品期货 |
| `THOST_FTDC_FUTT_Financial` | `'2'` | 金融期货 |

## TThostFtdcFundEventTypeType — 资金管理操作类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FET_Restriction` | `'0'` | 转账限额 |
| `THOST_FTDC_FET_TodayRestriction` | `'1'` | 当日转账限额 |
| `THOST_FTDC_FET_Transfer` | `'2'` | 期商流水 |
| `THOST_FTDC_FET_Credit` | `'3'` | 资金冻结 |
| `THOST_FTDC_FET_InvestorWithdrawAlm` | `'4'` | 投资者可提资金比例 |
| `THOST_FTDC_FET_BankRestriction` | `'5'` | 单个银行帐户转账限额 |
| `THOST_FTDC_FET_Accountregister` | `'6'` | 银期签约账户 |
| `THOST_FTDC_FET_ExchangeFundIO` | `'7'` | 交易所出入金 |
| `THOST_FTDC_FET_InvestorFundIO` | `'8'` | 投资者出入金 |

## TThostFtdcAccountSourceTypeType — 资金账户来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AST_FBTransfer` | `'0'` | 银期同步 |
| `THOST_FTDC_AST_ManualEntry` | `'1'` | 手工录入 |

**使用字段**（1）：`cCtpAccountProperty.AccountSourceType`

## TThostFtdcCodeSourceTypeType — 交易编码来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CST_UnifyAccount` | `'0'` | 统一开户(已规范) |
| `THOST_FTDC_CST_ManualEntry` | `'1'` | 手工录入(未规范) |

## TThostFtdcUserRangeType — 操作员范围类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_UR_All` | `'0'` | 所有 |
| `THOST_FTDC_UR_Single` | `'1'` | 单一操作员 |

## TThostFtdcByGroupType — 交易统计表按客户统计方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BG_Investor` | `'2'` | 按投资者统计 |
| `THOST_FTDC_BG_Group` | `'1'` | 按类统计 |

## TThostFtdcTradeSumStatModeType — 交易统计表按范围统计方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TSSM_Instrument` | `'1'` | 按合约统计 |
| `THOST_FTDC_TSSM_Product` | `'2'` | 按产品统计 |
| `THOST_FTDC_TSSM_Exchange` | `'3'` | 按交易所统计 |

## TThostFtdcExprSetModeType — 日期表达式设置类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ESM_Relative` | `'1'` | 相对已有规则设置 |
| `THOST_FTDC_ESM_Typical` | `'2'` | 典型设置 |

## TThostFtdcRateInvestorRangeType — 投资者范围类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RIR_All` | `'1'` | 公司标准 |
| `THOST_FTDC_RIR_Model` | `'2'` | 模板 |
| `THOST_FTDC_RIR_Single` | `'3'` | 单一投资者 |

## TThostFtdcSyncDataStatusType — 主次用系统数据同步状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SDS_Initialize` | `'0'` | 未同步 |
| `THOST_FTDC_SDS_Settlementing` | `'1'` | 同步中 |
| `THOST_FTDC_SDS_Settlemented` | `'2'` | 已同步 |

## TThostFtdcTradeSourceType — 成交来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TSRC_NORMAL` | `'0'` | 来自交易所普通回报 |
| `THOST_FTDC_TSRC_QUERY` | `'1'` | 来自查询 |

**使用字段**（2）：`cCtpExchangeTrade.TradeSource`、`cCtpTrade.TradeSource`

## TThostFtdcFlexStatModeType — 产品合约统计方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FSM_Product` | `'1'` | 产品统计 |
| `THOST_FTDC_FSM_Exchange` | `'2'` | 交易所统计 |
| `THOST_FTDC_FSM_All` | `'3'` | 统计所有 |

## TThostFtdcByInvestorRangeType — 投资者范围统计方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BIR_Property` | `'1'` | 属性统计 |
| `THOST_FTDC_BIR_All` | `'2'` | 统计所有 |

## TThostFtdcPropertyInvestorRangeType — 投资者范围类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PIR_All` | `'1'` | 所有 |
| `THOST_FTDC_PIR_Property` | `'2'` | 投资者属性 |
| `THOST_FTDC_PIR_Single` | `'3'` | 单一投资者 |

## TThostFtdcFileStatusType — 文件状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FIS_NoCreate` | `'0'` | 未生成 |
| `THOST_FTDC_FIS_Created` | `'1'` | 已生成 |
| `THOST_FTDC_FIS_Failed` | `'2'` | 生成失败 |

## TThostFtdcFileGenStyleType — 文件生成方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FGS_FileTransmit` | `'0'` | 下发 |
| `THOST_FTDC_FGS_FileGen` | `'1'` | 生成 |

## TThostFtdcSysOperModeType — 系统日志操作方法类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SoM_Add` | `'1'` | 增加 |
| `THOST_FTDC_SoM_Update` | `'2'` | 修改 |
| `THOST_FTDC_SoM_Delete` | `'3'` | 删除 |
| `THOST_FTDC_SoM_Copy` | `'4'` | 复制 |
| `THOST_FTDC_SoM_AcTive` | `'5'` | 激活 |
| `THOST_FTDC_SoM_CanCel` | `'6'` | 注销 |
| `THOST_FTDC_SoM_ReSet` | `'7'` | 重置 |

## TThostFtdcSysOperTypeType — 系统日志操作类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SoT_UpdatePassword` | `'0'` | 修改操作员密码 |
| `THOST_FTDC_SoT_UserDepartment` | `'1'` | 操作员组织架构关系 |
| `THOST_FTDC_SoT_RoleManager` | `'2'` | 角色管理 |
| `THOST_FTDC_SoT_RoleFunction` | `'3'` | 角色功能设置 |
| `THOST_FTDC_SoT_BaseParam` | `'4'` | 基础参数设置 |
| `THOST_FTDC_SoT_SetUserID` | `'5'` | 设置操作员 |
| `THOST_FTDC_SoT_SetUserRole` | `'6'` | 用户角色设置 |
| `THOST_FTDC_SoT_UserIpRestriction` | `'7'` | 用户IP限制 |
| `THOST_FTDC_SoT_DepartmentManager` | `'8'` | 组织架构管理 |
| `THOST_FTDC_SoT_DepartmentCopy` | `'9'` | 组织架构向查询分类复制 |
| `THOST_FTDC_SoT_Tradingcode` | `'A'` | 交易编码管理 |
| `THOST_FTDC_SoT_InvestorStatus` | `'B'` | 投资者状态维护 |
| `THOST_FTDC_SoT_InvestorAuthority` | `'C'` | 投资者权限管理 |
| `THOST_FTDC_SoT_PropertySet` | `'D'` | 属性设置 |
| `THOST_FTDC_SoT_ReSetInvestorPasswd` | `'E'` | 重置投资者密码 |
| `THOST_FTDC_SoT_InvestorPersonalityInfo` | `'F'` | 投资者个性信息维护 |

## TThostFtdcCSRCDataQueyTypeType — 上报数据查询类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CSRCQ_Current` | `'0'` | 查询当前交易日报送的数据 |
| `THOST_FTDC_CSRCQ_History` | `'1'` | 查询历史报送的代理经纪公司的数据 |

## TThostFtdcFreezeStatusType — 休眠状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FRS_Normal` | `'1'` | 活跃 |
| `THOST_FTDC_FRS_Freeze` | `'0'` | 休眠 |

## TThostFtdcStandardStatusType — 规范状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_STST_Standard` | `'0'` | 已规范 |
| `THOST_FTDC_STST_NonStandard` | `'1'` | 未规范 |

## TThostFtdcRightParamTypeType — 配置类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RPT_Freeze` | `'1'` | 休眠户 |
| `THOST_FTDC_RPT_FreezeActive` | `'2'` | 激活休眠户 |
| `THOST_FTDC_RPT_OpenLimit` | `'3'` | 开仓权限限制 |
| `THOST_FTDC_RPT_RelieveOpenLimit` | `'4'` | 解除开仓权限限制 |

## TThostFtdcDataStatusType — 反洗钱审核表数据状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AMLDS_Normal` | `'0'` | 正常 |
| `THOST_FTDC_AMLDS_Deleted` | `'1'` | 已删除 |

## TThostFtdcAMLCheckStatusType — 审核状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AMLCHS_Init` | `'0'` | 未复核 |
| `THOST_FTDC_AMLCHS_Checking` | `'1'` | 复核中 |
| `THOST_FTDC_AMLCHS_Checked` | `'2'` | 已复核 |
| `THOST_FTDC_AMLCHS_RefuseReport` | `'3'` | 拒绝上报 |

## TThostFtdcAmlDateTypeType — 日期类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AMLDT_DrawDay` | `'0'` | 检查日期 |
| `THOST_FTDC_AMLDT_TouchDay` | `'1'` | 发生日期 |

## TThostFtdcAmlCheckLevelType — 审核级别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AMLCL_CheckLevel0` | `'0'` | 零级审核 |
| `THOST_FTDC_AMLCL_CheckLevel1` | `'1'` | 一级审核 |
| `THOST_FTDC_AMLCL_CheckLevel2` | `'2'` | 二级审核 |
| `THOST_FTDC_AMLCL_CheckLevel3` | `'3'` | 三级审核 |

## TThostFtdcExportFileTypeType — 导出文件类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_EFT_CSV` | `'0'` | CSV |
| `THOST_FTDC_EFT_EXCEL` | `'1'` | Excel |
| `THOST_FTDC_EFT_DBF` | `'2'` | DBF |

## TThostFtdcSettleManagerTypeType — 结算配置类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SMT_Before` | `'1'` | 结算前准备 |
| `THOST_FTDC_SMT_Settlement` | `'2'` | 结算 |
| `THOST_FTDC_SMT_After` | `'3'` | 结算后核对 |
| `THOST_FTDC_SMT_Settlemented` | `'4'` | 结算后处理 |

## TThostFtdcSettleManagerLevelType — 结算配置等级类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SML_Must` | `'1'` | 必要 |
| `THOST_FTDC_SML_Alarm` | `'2'` | 警告 |
| `THOST_FTDC_SML_Prompt` | `'3'` | 提示 |
| `THOST_FTDC_SML_Ignore` | `'4'` | 不检查 |

## TThostFtdcSettleManagerGroupType — 模块分组类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SMG_Exhcange` | `'1'` | 交易所核对 |
| `THOST_FTDC_SMG_ASP` | `'2'` | 内部核对 |
| `THOST_FTDC_SMG_CSRC` | `'3'` | 上报数据核对 |

## TThostFtdcLimitUseTypeType — 保值额度使用类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_LUT_Repeatable` | `'1'` | 可重复使用 |
| `THOST_FTDC_LUT_Unrepeatable` | `'2'` | 不可重复使用 |

## TThostFtdcDataResourceType — 数据来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_DAR_Settle` | `'1'` | 本系统 |
| `THOST_FTDC_DAR_Exchange` | `'2'` | 交易所 |
| `THOST_FTDC_DAR_CSRC` | `'3'` | 报送数据 |

## TThostFtdcMarginTypeType — 保证金类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_MGT_ExchMarginRate` | `'0'` | 交易所保证金率 |
| `THOST_FTDC_MGT_InstrMarginRate` | `'1'` | 投资者保证金率 |
| `THOST_FTDC_MGT_InstrMarginRateTrade` | `'2'` | 投资者交易保证金率 |

## TThostFtdcActiveTypeType — 生效类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ACT_Intraday` | `'1'` | 仅当日生效 |
| `THOST_FTDC_ACT_Long` | `'2'` | 长期生效 |

## TThostFtdcMarginRateTypeType — 冲突保证金率类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_MRT_Exchange` | `'1'` | 交易所保证金率 |
| `THOST_FTDC_MRT_Investor` | `'2'` | 投资者保证金率 |
| `THOST_FTDC_MRT_InvestorTrade` | `'3'` | 投资者交易保证金率 |

## TThostFtdcBackUpStatusType — 备份数据状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BUS_UnBak` | `'0'` | 未生成备份数据 |
| `THOST_FTDC_BUS_BakUp` | `'1'` | 备份数据生成中 |
| `THOST_FTDC_BUS_BakUped` | `'2'` | 已生成备份数据 |
| `THOST_FTDC_BUS_BakFail` | `'3'` | 备份数据失败 |

## TThostFtdcInitSettlementType — 结算初始化状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SIS_UnInitialize` | `'0'` | 结算初始化未开始 |
| `THOST_FTDC_SIS_Initialize` | `'1'` | 结算初始化中 |
| `THOST_FTDC_SIS_Initialized` | `'2'` | 结算初始化完成 |

## TThostFtdcReportStatusType — 报表数据生成状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SRS_NoCreate` | `'0'` | 未生成报表数据 |
| `THOST_FTDC_SRS_Create` | `'1'` | 报表数据生成中 |
| `THOST_FTDC_SRS_Created` | `'2'` | 已生成报表数据 |
| `THOST_FTDC_SRS_CreateFail` | `'3'` | 生成报表数据失败 |

## TThostFtdcSaveStatusType — 数据归档状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SSS_UnSaveData` | `'0'` | 归档未完成 |
| `THOST_FTDC_SSS_SaveDatad` | `'1'` | 归档完成 |

## TThostFtdcSettArchiveStatusType — 结算确认数据归档状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SAS_UnArchived` | `'0'` | 未归档数据 |
| `THOST_FTDC_SAS_Archiving` | `'1'` | 数据归档中 |
| `THOST_FTDC_SAS_Archived` | `'2'` | 已归档数据 |
| `THOST_FTDC_SAS_ArchiveFail` | `'3'` | 归档数据失败 |

## TThostFtdcCTPTypeType — CTP交易系统类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CTPT_Unkown` | `'0'` | 未知类型 |
| `THOST_FTDC_CTPT_MainCenter` | `'1'` | 主中心 |
| `THOST_FTDC_CTPT_BackUp` | `'2'` | 备中心 |

## TThostFtdcCloseDealTypeType — 平仓处理类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CDT_Normal` | `'0'` | 正常 |
| `THOST_FTDC_CDT_SpecFirst` | `'1'` | 投机平仓优先 |

**使用字段**（1）：`cCtpProduct.CloseDealType`

## TThostFtdcMortgageFundUseRangeType — 货币质押资金可用范围类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_MFUR_None` | `'0'` | 不能使用 |
| `THOST_FTDC_MFUR_Margin` | `'1'` | 用于保证金 |
| `THOST_FTDC_MFUR_All` | `'2'` | 用于手续费、盈亏、保证金 |
| `THOST_FTDC_MFUR_CNY3` | `'3'` | 人民币方案3 |

**使用字段**（1）：`cCtpProduct.MortgageFundUseRange`

## TThostFtdcSpecProductTypeType — 特殊产品类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SPT_CzceHedge` | `'1'` | 郑商所套保产品 |
| `THOST_FTDC_SPT_IneForeignCurrency` | `'2'` | 货币质押产品 |
| `THOST_FTDC_SPT_DceOpenClose` | `'3'` | 大连短线开平仓产品 |

## TThostFtdcFundMortgageTypeType — 货币质押类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FMT_Mortgage` | `'1'` | 质押 |
| `THOST_FTDC_FMT_Redemption` | `'2'` | 解质 |

## TThostFtdcAccountSettlementParamIDType — 投资者账户结算参数代码类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ASPI_BaseMargin` | `'1'` | 基础保证金 |
| `THOST_FTDC_ASPI_LowestInterest` | `'2'` | 最低权益标准 |

## TThostFtdcFundMortDirectionType — 货币质押方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FMD_In` | `'1'` | 货币质入 |
| `THOST_FTDC_FMD_Out` | `'2'` | 货币质出 |

## TThostFtdcBusinessClassType — 换汇类别类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BT_Profit` | `'0'` | 盈利 |
| `THOST_FTDC_BT_Loss` | `'1'` | 亏损 |
| `THOST_FTDC_BT_Other` | `'Z'` | 其他 |

## TThostFtdcSwapSourceTypeType — 换汇数据来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SST_Manual` | `'0'` | 手工 |
| `THOST_FTDC_SST_Automatic` | `'1'` | 自动生成 |

## TThostFtdcCurrExDirectionType — 换汇类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CED_Settlement` | `'0'` | 结汇 |
| `THOST_FTDC_CED_Sale` | `'1'` | 售汇 |

## TThostFtdcCurrencySwapStatusType — 申请状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CSS_Entry` | `'1'` | 已录入 |
| `THOST_FTDC_CSS_Approve` | `'2'` | 已审核 |
| `THOST_FTDC_CSS_Refuse` | `'3'` | 已拒绝 |
| `THOST_FTDC_CSS_Revoke` | `'4'` | 已撤销 |
| `THOST_FTDC_CSS_Send` | `'5'` | 已发送 |
| `THOST_FTDC_CSS_Success` | `'6'` | 换汇成功 |
| `THOST_FTDC_CSS_Failure` | `'7'` | 换汇失败 |

## TThostFtdcReqFlagType — 换汇发送标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_REQF_NoSend` | `'0'` | 未发送 |
| `THOST_FTDC_REQF_SendSuccess` | `'1'` | 发送成功 |
| `THOST_FTDC_REQF_SendFailed` | `'2'` | 发送失败 |
| `THOST_FTDC_REQF_WaitReSend` | `'3'` | 等待重发 |

## TThostFtdcResFlagType — 换汇返回成功标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RESF_Success` | `'0'` | 成功 |
| `THOST_FTDC_RESF_InsuffiCient` | `'1'` | 账户余额不足 |
| `THOST_FTDC_RESF_UnKnown` | `'8'` | 交易结果未知 |

## TThostFtdcExStatusType — 修改状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_EXS_Before` | `'0'` | 修改前 |
| `THOST_FTDC_EXS_After` | `'1'` | 修改后 |

## TThostFtdcClientRegionType — 开户客户地域类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CR_Domestic` | `'1'` | 国内客户 |
| `THOST_FTDC_CR_GMT` | `'2'` | 港澳台客户 |
| `THOST_FTDC_CR_Foreign` | `'3'` | 国外客户 |

## TThostFtdcHasBoardType — 是否有董事会类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_HB_No` | `'0'` | 没有 |
| `THOST_FTDC_HB_Yes` | `'1'` | 有 |

## TThostFtdcStartModeType — 启动模式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SM_Normal` | `'1'` | 正常 |
| `THOST_FTDC_SM_Emerge` | `'2'` | 应急 |
| `THOST_FTDC_SM_Restore` | `'3'` | 恢复 |

## TThostFtdcTemplateTypeType — 模型类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TPT_Full` | `'1'` | 全量 |
| `THOST_FTDC_TPT_Increment` | `'2'` | 增量 |
| `THOST_FTDC_TPT_BackUp` | `'3'` | 备份 |

## TThostFtdcLoginModeType — 登录模式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_LM_Trade` | `'0'` | 交易 |
| `THOST_FTDC_LM_Transfer` | `'1'` | 转账 |

**使用字段**（1）：`cCtpFensUserInfo.LoginMode`

## TThostFtdcPromptTypeType — 日历提示类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CPT_Instrument` | `'1'` | 合约上下市 |
| `THOST_FTDC_CPT_Margin` | `'2'` | 保证金分段生效 |

## TThostFtdcHasTrusteeType — 是否有托管人类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_HT_Yes` | `'1'` | 有 |
| `THOST_FTDC_HT_No` | `'0'` | 没有 |

## TThostFtdcAmTypeType — 机构类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AMT_Bank` | `'1'` | 银行 |
| `THOST_FTDC_AMT_Securities` | `'2'` | 证券公司 |
| `THOST_FTDC_AMT_Fund` | `'3'` | 基金公司 |
| `THOST_FTDC_AMT_Insurance` | `'4'` | 保险公司 |
| `THOST_FTDC_AMT_Trust` | `'5'` | 信托公司 |
| `THOST_FTDC_AMT_Other` | `'9'` | 其他 |

## TThostFtdcCSRCFundIOTypeType — 出入金类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CFIOT_FundIO` | `'0'` | 出入金 |
| `THOST_FTDC_CFIOT_SwapCurrency` | `'1'` | 银期换汇 |

## TThostFtdcCusAccountTypeType — 结算账户类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CAT_Futures` | `'1'` | 期货结算账户 |
| `THOST_FTDC_CAT_AssetmgrFuture` | `'2'` | 纯期货资管业务下的资管结算账户 |
| `THOST_FTDC_CAT_AssetmgrTrustee` | `'3'` | 综合类资管业务下的期货资管托管账户 |
| `THOST_FTDC_CAT_AssetmgrTransfer` | `'4'` | 综合类资管业务下的资金中转账户 |

## TThostFtdcLanguageTypeType — 通知语言类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_LT_Chinese` | `'1'` | 中文 |
| `THOST_FTDC_LT_English` | `'2'` | 英文 |

## TThostFtdcAssetmgrClientTypeType — 资产管理客户类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AMCT_Person` | `'1'` | 个人资管客户 |
| `THOST_FTDC_AMCT_Organ` | `'2'` | 单位资管客户 |
| `THOST_FTDC_AMCT_SpecialOrgan` | `'4'` | 特殊单位资管客户 |

## TThostFtdcAssetmgrTypeType — 投资类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ASST_Futures` | `'3'` | 期货类 |
| `THOST_FTDC_ASST_SpecialOrgan` | `'4'` | 综合类 |

## TThostFtdcCheckInstrTypeType — 合约比较类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CIT_HasExch` | `'0'` | 合约交易所不存在 |
| `THOST_FTDC_CIT_HasATP` | `'1'` | 合约本系统不存在 |
| `THOST_FTDC_CIT_HasDiff` | `'2'` | 合约比较不一致 |

## TThostFtdcDeliveryTypeType — 交割类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_DT_HandDeliv` | `'1'` | 手工交割 |
| `THOST_FTDC_DT_PersonDeliv` | `'2'` | 到期交割 |

## TThostFtdcMaxMarginSideAlgorithmType — 大额单边保证金算法类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_MMSA_NO` | `'0'` | 不使用大额单边保证金算法 |
| `THOST_FTDC_MMSA_YES` | `'1'` | 使用大额单边保证金算法 |

**使用字段**（1）：`cCtpInstrument.MaxMarginSideAlgorithm`

## TThostFtdcDAClientTypeType — 资产管理客户类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CACT_Person` | `'0'` | 自然人 |
| `THOST_FTDC_CACT_Company` | `'1'` | 法人 |
| `THOST_FTDC_CACT_Other` | `'2'` | 其他 |

## TThostFtdcUOAAssetmgrTypeType — 投资类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_UOAAT_Futures` | `'1'` | 期货类 |
| `THOST_FTDC_UOAAT_SpecialOrgan` | `'2'` | 综合类 |

## TThostFtdcDirectionEnType — 买卖方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_DEN_Buy` | `'0'` | Buy |
| `THOST_FTDC_DEN_Sell` | `'1'` | Sell |

## TThostFtdcOffsetFlagEnType — 开平标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OFEN_Open` | `'0'` | Position Opening |
| `THOST_FTDC_OFEN_Close` | `'1'` | Position Close |
| `THOST_FTDC_OFEN_ForceClose` | `'2'` | Forced Liquidation |
| `THOST_FTDC_OFEN_CloseToday` | `'3'` | Close Today |
| `THOST_FTDC_OFEN_CloseYesterday` | `'4'` | Close Prev. |
| `THOST_FTDC_OFEN_ForceOff` | `'5'` | Forced Reduction |
| `THOST_FTDC_OFEN_LocalForceClose` | `'6'` | Local Forced Liquidation |

## TThostFtdcHedgeFlagEnType — 投机套保标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_HFEN_Speculation` | `'1'` | Speculation |
| `THOST_FTDC_HFEN_Arbitrage` | `'2'` | Arbitrage |
| `THOST_FTDC_HFEN_Hedge` | `'3'` | Hedge |

## TThostFtdcFundIOTypeEnType — 出入金类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FIOTEN_FundIO` | `'1'` | Deposit/Withdrawal |
| `THOST_FTDC_FIOTEN_Transfer` | `'2'` | Bank-Futures Transfer |
| `THOST_FTDC_FIOTEN_SwapCurrency` | `'3'` | Bank-Futures FX Exchange |

## TThostFtdcFundTypeEnType — 资金类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FTEN_Deposite` | `'1'` | Bank Deposit |
| `THOST_FTDC_FTEN_ItemFund` | `'2'` | Payment/Fee |
| `THOST_FTDC_FTEN_Company` | `'3'` | Brokerage Adj |
| `THOST_FTDC_FTEN_InnerTransfer` | `'4'` | Internal Transfer |

## TThostFtdcFundDirectionEnType — 出入金方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FDEN_In` | `'1'` | Deposit |
| `THOST_FTDC_FDEN_Out` | `'2'` | Withdrawal |

## TThostFtdcFundMortDirectionEnType — 货币质押方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FMDEN_In` | `'1'` | Pledge |
| `THOST_FTDC_FMDEN_Out` | `'2'` | Redemption |

## TThostFtdcOptionsTypeType — 期权类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CP_CallOptions` | `'1'` | 看涨 |
| `THOST_FTDC_CP_PutOptions` | `'2'` | 看跌 |

**使用字段**（1）：`cCtpInstrument.OptionsType`

## TThostFtdcStrikeModeType — 执行方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_STM_Continental` | `'0'` | 欧式 |
| `THOST_FTDC_STM_American` | `'1'` | 美式 |
| `THOST_FTDC_STM_Bermuda` | `'2'` | 百慕大 |

## TThostFtdcStrikeTypeType — 执行类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_STT_Hedge` | `'0'` | 自身对冲 |
| `THOST_FTDC_STT_Match` | `'1'` | 匹配执行 |

## TThostFtdcApplyTypeType — 中金所期权放弃执行申请类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_APPT_NotStrikeNum` | `'4'` | 不执行数量 |

## TThostFtdcGiveUpDataSourceType — 放弃执行申请数据来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_GUDS_Gen` | `'0'` | 系统生成 |
| `THOST_FTDC_GUDS_Hand` | `'1'` | 手工添加 |

## TThostFtdcExecResultType — 执行结果类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OER_NoExec` | `'n'` | 没有执行 |
| `THOST_FTDC_OER_Canceled` | `'c'` | 已经取消 |
| `THOST_FTDC_OER_OK` | `'0'` | 执行成功 |
| `THOST_FTDC_OER_NoPosition` | `'1'` | 期权持仓不够 |
| `THOST_FTDC_OER_NoDeposit` | `'2'` | 资金不够 |
| `THOST_FTDC_OER_NoParticipant` | `'3'` | 会员不存在 |
| `THOST_FTDC_OER_NoClient` | `'4'` | 客户不存在 |
| `THOST_FTDC_OER_NoInstrument` | `'6'` | 合约不存在 |
| `THOST_FTDC_OER_NoRight` | `'7'` | 没有执行权限 |
| `THOST_FTDC_OER_InvalidVolume` | `'8'` | 不合理的数量 |
| `THOST_FTDC_OER_NoEnoughHistoryTrade` | `'9'` | 没有足够的历史成交 |
| `THOST_FTDC_OER_Unknown` | `'a'` | 未知 |

**使用字段**（4）：`cCtpExecOrder.ExecResult`、`cCtpExchangeExecOrder.ExecResult`、`cCtpOptionSelfClose.ExecResult`、`cCtpExchangeOptionSelfClose.ExecResult`

## TThostFtdcCombinationTypeType — 组合类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_COMBT_Future` | `'0'` | 期货组合 |
| `THOST_FTDC_COMBT_BUL` | `'1'` | 垂直价差BUL |
| `THOST_FTDC_COMBT_BER` | `'2'` | 垂直价差BER |
| `THOST_FTDC_COMBT_STD` | `'3'` | 跨式组合 |
| `THOST_FTDC_COMBT_STG` | `'4'` | 宽跨式组合 |
| `THOST_FTDC_COMBT_PRT` | `'5'` | 备兑组合 |
| `THOST_FTDC_COMBT_CAS` | `'6'` | 时间价差组合 |
| `THOST_FTDC_COMBT_OPL` | `'7'` | 期权对锁组合 |
| `THOST_FTDC_COMBT_BFO` | `'8'` | 买备兑组合 |
| `THOST_FTDC_COMBT_BLS` | `'9'` | 买入期权垂直价差组合 |
| `THOST_FTDC_COMBT_BES` | `'a'` | 卖出期权垂直价差组合 |

**使用字段**（1）：`cCtpInstrument.CombinationType`

## TThostFtdcDceCombinationTypeType — 组合类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_DCECOMBT_SPL` | `'0'` | 期货对锁组合 |
| `THOST_FTDC_DCECOMBT_OPL` | `'1'` | 期权对锁组合 |
| `THOST_FTDC_DCECOMBT_SP` | `'2'` | 期货跨期组合 |
| `THOST_FTDC_DCECOMBT_SPC` | `'3'` | 期货跨品种组合 |
| `THOST_FTDC_DCECOMBT_BLS` | `'4'` | 买入期权垂直价差组合 |
| `THOST_FTDC_DCECOMBT_BES` | `'5'` | 卖出期权垂直价差组合 |
| `THOST_FTDC_DCECOMBT_CAS` | `'6'` | 期权日历价差组合 |
| `THOST_FTDC_DCECOMBT_STD` | `'7'` | 期权跨式组合 |
| `THOST_FTDC_DCECOMBT_STG` | `'8'` | 期权宽跨式组合 |
| `THOST_FTDC_DCECOMBT_BFO` | `'9'` | 买入期货期权组合 |
| `THOST_FTDC_DCECOMBT_SFO` | `'a'` | 卖出期货期权组合 |

**使用字段**（1）：`cCtpSyncDeltaDceCombInstrument.CombinationType`

## TThostFtdcOptionRoyaltyPriceTypeType — 期权权利金价格类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ORPT_PreSettlementPrice` | `'1'` | 昨结算价 |
| `THOST_FTDC_ORPT_OpenPrice` | `'4'` | 开仓价 |
| `THOST_FTDC_ORPT_MaxPreSettlementPrice` | `'5'` | 最新价与昨结算价较大值 |

**使用字段**（1）：`cCtpBrokerTradingParams.OptionRoyaltyPriceType`

## TThostFtdcBalanceAlgorithmType — 权益算法类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BLAG_Default` | `'1'` | 不计算期权市值盈亏 |
| `THOST_FTDC_BLAG_IncludeOptValLost` | `'2'` | 计算期权市值亏损 |

**使用字段**（1）：`cCtpBrokerWithdrawAlgorithm.BalanceAlgorithm`

## TThostFtdcActionTypeType — 执行类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ACTP_Exec` | `'1'` | 执行 |
| `THOST_FTDC_ACTP_Abandon` | `'2'` | 放弃 |

**使用字段**（6）：`cCtpInputExecOrder.ActionType`、`cCtpExecOrder.ActionType`、`cCtpExecOrderAction.ActionType`、`cCtpExchangeExecOrder.ActionType`、`cCtpExchangeExecOrderAction.ActionType`、`cCtpErrExecOrder.ActionType`

## TThostFtdcForQuoteStatusType — 询价状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_FQST_Submitted` | `'a'` | 已经提交 |
| `THOST_FTDC_FQST_Accepted` | `'b'` | 已经接受 |
| `THOST_FTDC_FQST_Rejected` | `'c'` | 已经被拒绝 |

**使用字段**（2）：`cCtpForQuote.ForQuoteStatus`、`cCtpExchangeForQuote.ForQuoteStatus`

## TThostFtdcValueMethodType — 取值方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_VM_Absolute` | `'0'` | 按绝对值 |
| `THOST_FTDC_VM_Ratio` | `'1'` | 按比率 |

**使用字段**（1）：`cCtpOptionInstrMiniMargin.ValueMethod`

## TThostFtdcExecOrderPositionFlagType — 期权行权后是否保留期货头寸的标记类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_EOPF_Reserve` | `'0'` | 保留 |
| `THOST_FTDC_EOPF_UnReserve` | `'1'` | 不保留 |

**使用字段**（4）：`cCtpInputExecOrder.ReservePositionFlag`、`cCtpExecOrder.ReservePositionFlag`、`cCtpExchangeExecOrder.ReservePositionFlag`、`cCtpErrExecOrder.ReservePositionFlag`

## TThostFtdcExecOrderCloseFlagType — 期权行权后生成的头寸是否自动平仓类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_EOCF_AutoClose` | `'0'` | 自动平仓 |
| `THOST_FTDC_EOCF_NotToClose` | `'1'` | 免于自动平仓 |

**使用字段**（4）：`cCtpInputExecOrder.CloseFlag`、`cCtpExecOrder.CloseFlag`、`cCtpExchangeExecOrder.CloseFlag`、`cCtpErrExecOrder.CloseFlag`

## TThostFtdcProductTypeType — 产品类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PTE_Futures` | `'1'` | 期货 |
| `THOST_FTDC_PTE_Options` | `'2'` | 期权 |

## TThostFtdcCZCEUploadFileNameType — 郑商所结算文件名类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CUFN_CUFN_O` | `'O'` | ^\d{8}_zz_\d{4} |
| `THOST_FTDC_CUFN_CUFN_T` | `'T'` | ^\d{8}成交表 |
| `THOST_FTDC_CUFN_CUFN_P` | `'P'` | ^\d{8}单腿持仓表new |
| `THOST_FTDC_CUFN_CUFN_N` | `'N'` | ^\d{8}非平仓了结表 |
| `THOST_FTDC_CUFN_CUFN_L` | `'L'` | ^\d{8}平仓表 |
| `THOST_FTDC_CUFN_CUFN_F` | `'F'` | ^\d{8}资金表 |
| `THOST_FTDC_CUFN_CUFN_C` | `'C'` | ^\d{8}组合持仓表 |
| `THOST_FTDC_CUFN_CUFN_M` | `'M'` | ^\d{8}保证金参数表 |

## TThostFtdcDCEUploadFileNameType — 大商所结算文件名类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_DUFN_DUFN_O` | `'O'` | ^\d{8}_dl_\d{3} |
| `THOST_FTDC_DUFN_DUFN_T` | `'T'` | ^\d{8}_成交表 |
| `THOST_FTDC_DUFN_DUFN_P` | `'P'` | ^\d{8}_持仓表 |
| `THOST_FTDC_DUFN_DUFN_F` | `'F'` | ^\d{8}_资金结算表 |
| `THOST_FTDC_DUFN_DUFN_C` | `'C'` | ^\d{8}_优惠组合持仓明细表 |
| `THOST_FTDC_DUFN_DUFN_D` | `'D'` | ^\d{8}_持仓明细表 |
| `THOST_FTDC_DUFN_DUFN_M` | `'M'` | ^\d{8}_保证金参数表 |
| `THOST_FTDC_DUFN_DUFN_S` | `'S'` | ^\d{8}_期权执行表 |

## TThostFtdcSHFEUploadFileNameType — 上期所结算文件名类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SUFN_SUFN_O` | `'O'` | ^\d{4}_\d{8}_\d{8}_DailyFundChg |
| `THOST_FTDC_SUFN_SUFN_T` | `'T'` | ^\d{4}_\d{8}_\d{8}_Trade |
| `THOST_FTDC_SUFN_SUFN_P` | `'P'` | ^\d{4}_\d{8}_\d{8}_SettlementDetail |
| `THOST_FTDC_SUFN_SUFN_F` | `'F'` | ^\d{4}_\d{8}_\d{8}_Capital |

## TThostFtdcCFFEXUploadFileNameType — 中金所结算文件名类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CFUFN_SUFN_T` | `'T'` | ^\d{4}_SG\d{1}_\d{8}_\d{1}_Trade |
| `THOST_FTDC_CFUFN_SUFN_P` | `'P'` | ^\d{4}_SG\d{1}_\d{8}_\d{1}_SettlementDetail |
| `THOST_FTDC_CFUFN_SUFN_F` | `'F'` | ^\d{4}_SG\d{1}_\d{8}_\d{1}_Capital |
| `THOST_FTDC_CFUFN_SUFN_S` | `'S'` | ^\d{4}_SG\d{1}_\d{8}_\d{1}_OptionExec |

## TThostFtdcCombDirectionType — 组合指令方向类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_CMDR_Comb` | `'0'` | 申请组合 |
| `THOST_FTDC_CMDR_UnComb` | `'1'` | 申请拆分 |
| `THOST_FTDC_CMDR_DelComb` | `'2'` | 操作员删组合单 |

**使用字段**（3）：`cCtpInputCombAction.CombDirection`、`cCtpCombAction.CombDirection`、`cCtpExchangeCombAction.CombDirection`

## TThostFtdcStrikeOffsetTypeType — 行权偏移类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_STOV_RealValue` | `'1'` | 实值额 |
| `THOST_FTDC_STOV_ProfitValue` | `'2'` | 盈利额 |
| `THOST_FTDC_STOV_RealRatio` | `'3'` | 实值比例 |
| `THOST_FTDC_STOV_ProfitRatio` | `'4'` | 盈利比例 |

**使用字段**（1）：`cCtpStrikeOffset.OffsetType`

## TThostFtdcReserveOpenAccStasType — 预约开户状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ROAST_Processing` | `'0'` | 等待处理中 |
| `THOST_FTDC_ROAST_Cancelled` | `'1'` | 已撤销 |
| `THOST_FTDC_ROAST_Opened` | `'2'` | 已开户 |
| `THOST_FTDC_ROAST_Invalid` | `'3'` | 无效请求 |

**使用字段**（1）：`cCtpReserveOpenAccount.ReserveOpenAccStas`

## TThostFtdcWeakPasswordSourceType — 弱密码来源类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_WPSR_Lib` | `'1'` | 弱密码库 |
| `THOST_FTDC_WPSR_Manual` | `'2'` | 手工录入 |

## TThostFtdcOptSelfCloseFlagType — 期权行权的头寸是否自对冲类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OSCF_CloseSelfOptionPosition` | `'1'` | 自对冲期权仓位 |
| `THOST_FTDC_OSCF_ReserveOptionPosition` | `'2'` | 保留期权仓位 |
| `THOST_FTDC_OSCF_SellCloseSelfFuturePosition` | `'3'` | 自对冲卖方履约后的期货仓位 |
| `THOST_FTDC_OSCF_ReserveFuturePosition` | `'4'` | 保留卖方履约后的期货仓位 |

**使用字段**（4）：`cCtpInputOptionSelfClose.OptSelfCloseFlag`、`cCtpOptionSelfClose.OptSelfCloseFlag`、`cCtpExchangeOptionSelfClose.OptSelfCloseFlag`、`cCtpExchangeOptionSelfCloseAction.OptSelfCloseFlag`

## TThostFtdcBizTypeType — 业务类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_BZTP_Future` | `'1'` | 期货 |
| `THOST_FTDC_BZTP_Stock` | `'2'` | 证券 |

**使用字段**（4）：`cCtpTradingCode.BizType`、`cCtpTradingAccount.BizType`、`cCtpInstrumentCommissionRate.BizType`、`cCtpQryTradingAccount.BizType`

## TThostFtdcAppTypeType — 用户App类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_APP_TYPE_Investor` | `'1'` | 直连的投资者 |
| `THOST_FTDC_APP_TYPE_InvestorRelay` | `'2'` | 为每个投资者都创建连接的中继 |
| `THOST_FTDC_APP_TYPE_OperatorRelay` | `'3'` | 所有投资者共享一个操作员连接的中继 |
| `THOST_FTDC_APP_TYPE_UnKnown` | `'4'` | 未知 |

**使用字段**（2）：`cCtpRspAuthenticate.AppType`、`cCtpAuthenticationInfo.AppType`

## TThostFtdcResponseValueType — 应答类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_RV_Right` | `'0'` | 检查成功 |
| `THOST_FTDC_RV_Refuse` | `'1'` | 检查失败 |

## TThostFtdcOTCTradeTypeType — OTC成交类型类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OTC_TRDT_Block` | `'0'` | 大宗交易 |
| `THOST_FTDC_OTC_TRDT_EFP` | `'1'` | 期转现 |

## TThostFtdcMatchTypeType — 期现风险匹配方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_OTC_MT_DV01` | `'1'` | 基点价值 |
| `THOST_FTDC_OTC_MT_ParValue` | `'2'` | 面值 |

## TThostFtdcAuthTypeType — 用户终端认证方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_AU_WHITE` | `'0'` | 白名单校验 |
| `THOST_FTDC_AU_BLACK` | `'1'` | 黑名单校验 |

**使用字段**（1）：`cCtpAuthUserID.AuthType`

## TThostFtdcClassTypeType — 合约分类方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_INS_ALL` | `'0'` | 所有合约 |
| `THOST_FTDC_INS_FUTURE` | `'1'` | 期货、即期、期转现、Tas、金属指数合约 |
| `THOST_FTDC_INS_OPTION` | `'2'` | 期货、现货期权合约 |
| `THOST_FTDC_INS_COMB` | `'3'` | 组合合约 |

**使用字段**（1）：`cCtpQryClassifiedInstrument.ClassType`

## TThostFtdcTradingTypeType — 合约交易状态分类方式类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_TD_ALL` | `'0'` | 所有状态 |
| `THOST_FTDC_TD_TRADE` | `'1'` | 交易 |
| `THOST_FTDC_TD_UNTRADE` | `'2'` | 非交易 |

**使用字段**（1）：`cCtpQryClassifiedInstrument.TradingType`

## TThostFtdcProductStatusType — 产品状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_PS_tradeable` | `'1'` | 可交易 |
| `THOST_FTDC_PS_untradeable` | `'2'` | 不可交易 |

**使用字段**（2）：`cCtpRiskSettleProductStatus.ProductStatus`、`cCtpSyncDeltaProductStatus.ProductStatus`

## TThostFtdcSyncDeltaStatusType — 追平状态类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_SDS_Readable` | `'1'` | 交易可读 |
| `THOST_FTDC_SDS_Reading` | `'2'` | 交易在读 |
| `THOST_FTDC_SDS_Readend` | `'3'` | 交易读取完成 |
| `THOST_FTDC_SDS_OptErr` | `'e'` | 追平失败 交易本地状态结算不存在 |

**使用字段**（1）：`cCtpSyncDeltaInfo.SyncDeltaStatus`

## TThostFtdcActionDirectionType — 操作标志类型

| 常量 | 值 | 含义 |
|---|---|---|
| `THOST_FTDC_ACD_Add` | `'1'` | 增加 |
| `THOST_FTDC_ACD_Del` | `'2'` | 删除 |
| `THOST_FTDC_ACD_Upd` | `'3'` | 更新 |

**使用字段**（14）：`cCtpSyncDeltaInvstPosDtl.ActionDirection`、`cCtpSyncDeltaInvstPosCombDtl.ActionDirection`、`cCtpSyncDeltaDceCombInstrument.ActionDirection`、`cCtpSyncDeltaInvstMarginRate.ActionDirection`、`cCtpSyncDeltaExchMarginRate.ActionDirection`、`cCtpSyncDeltaOptExchMargin.ActionDirection`、`cCtpSyncDeltaOptInvstMargin.ActionDirection`、`cCtpSyncDeltaInvstMarginRateUL.ActionDirection`、`cCtpSyncDeltaOptInvstCommRate.ActionDirection`、`cCtpSyncDeltaInvstCommRate.ActionDirection`、`cCtpSyncDeltaProductExchRate.ActionDirection`、`cCtpSyncDeltaDepthMarketData.ActionDirection`、`cCtpSyncDeltaIndexPrice.ActionDirection`、`cCtpSyncDeltaEWarrantOffset.ActionDirection`

