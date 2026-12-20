# FinancialStruct

金融数据结构定义库，提供行情、交易、订单管理等核心数据结构。

## 本地安装模式（推荐）

FinancialStruct.jl 采用本地安装模式，通过在 Julia REPL 中执行以下命令完成安装。

### 安装步骤

1. **克隆或下载本项目到本地目录：**
   ```bash
   git clone https://github.com/linanisyugioh/FinancialStruct.jl.git
   cd FinancialStruct.jl
   ```

2. **启动 Julia REPL 并执行安装：**
   ```julia
   using Pkg
   
   # 移除旧版本（如果已安装）
   try
       Pkg.rm("FinancialStruct")
   catch e
       # 如果未安装过，忽略错误
   end
   
   # 从本地路径安装包（将路径替换为实际的项目路径）
   Pkg.add(path="d:/workspace/julia打包/FinancialStruct.jl")
   ```

3. **验证安装：**
   ```julia
   using FinancialStruct
   println("FinancialStruct 安装成功")
   ```

### 使用说明

安装完成后，在 Julia 中可以直接使用：
```julia
using FinancialStruct
```

### 依赖说明

- 项目依赖 `CBinding.jl` 进行 C 语言互操作，会自动安装
- 头文件位于 `deps/include/` 目录，包含行情和交易数据结构定义
- 需要 Julia 1.6.7 或更高版本

---

# OrderManager

## 本地安装模式

OrderManager.jl 采用本地安装模式，通过在 Julia REPL 中执行以下命令完成安装。

### 安装步骤

1. **克隆或下载本项目到本地目录：**
   ```bash
   git clone https://github.com/linanisyugioh/OrderManager.jl.git
   cd OrderManager.jl
   ```

2. **启动 Julia REPL 并执行安装：**
   ```julia
   using Pkg
   
   # 移除旧版本（如果已安装）
   try
       Pkg.rm("OrderManager")
   catch e
       # 如果未安装过，忽略错误
   end
   
   # 从本地路径安装包（将路径替换为实际的项目路径）
   Pkg.add(path="d:/workspace/julia打包/OrderManager.jl")
   ```

### 使用说明

安装完成后，在 Julia 中可以直接使用：
```julia
using OrderManager
```

### 依赖说明

- 项目依赖 `FinancialStruct` 包，已配置为本地路径依赖（见 `Project.toml` 中的 `[sources]` 部分）
- 二进制文件通过 Julia 的 Artifacts 系统自动管理，支持 Windows 和 Linux 平台
- 需要 Julia 1.6.7 或更高版本
