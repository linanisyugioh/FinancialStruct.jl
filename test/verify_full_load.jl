# 在独立临时环境中完整加载本地 FinancialStruct 源码（不改动共用环境）
#   julia test/verify_full_load.jl
using Pkg
envdir = mktempdir()
Pkg.activate(envdir)
Pkg.develop(path = joinpath(@__DIR__, ".."))   # 仅在这个临时环境里指向本地源码
Pkg.instantiate()

using FinancialStruct
const F = FinancialStruct
println("loaded from: ", pathof(F))
println("HDB_SDK_VERSION = ", F.HDB_SDK_VERSION)
println("sizes: HDataItem=", sizeof(F.HDataItem), " HDataField=", sizeof(F.HDataField),
        " HDataType=", sizeof(F.HDataType), " HCodeInfo=", sizeof(F.HCodeInfo),
        " HFunctionInfo=", sizeof(F.HFunctionInfo))
println("cOrder=", sizeof(F.cOrder), " cFuOrder=", sizeof(F.cFuOrder),
        " cOmOrder=", sizeof(F.cOmOrder), " SecurityKdata=", sizeof(F.SecurityKdata))
println("HFieldType count=", length(instances(F.HFieldType)), " type_tuple=", length(F.type_tuple))
println("FULL LOAD OK")
