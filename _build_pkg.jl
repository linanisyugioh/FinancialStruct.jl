using Pkg
using Sockets

# 智能网络配置：检测代理可用性，自动选择代理或国内源
function configure_network()
    proxy_host = "127.0.0.1"
    proxy_port = 7890
    
    # 检测代理是否可用
    proxy_available = try
        sock = TCPSocket()
        connect(sock, proxy_host, proxy_port)
        close(sock)
        @info "代理可用: $(proxy_host):$(proxy_port)"
        true
    catch e
        @info "代理不可用: $(proxy_host):$(proxy_port)，将使用国内镜像源"
        false
    end
    
    if proxy_available
        # 使用代理，删除国内源配置（如果存在）
        ENV["http_proxy"] = "http://$(proxy_host):$(proxy_port)"
        ENV["https_proxy"] = "http://$(proxy_host):$(proxy_port)"
        delete!(ENV, "JULIA_PKG_SERVER")
        @info "已配置代理模式"
    else
        # 使用国内镜像源
        delete!(ENV, "http_proxy")
        delete!(ENV, "https_proxy")
        ENV["JULIA_PKG_SERVER"] = "https://mirrors.bfsu.edu.cn/julia"
        @info "已配置国内镜像源模式: https://mirrors.bfsu.edu.cn/julia"
    end
end

configure_network()

# 自动从 Project.toml 读取包名和项目路径
project_path = @__DIR__
toml = Pkg.TOML.parsefile(joinpath(project_path, "Project.toml"))
pkg_name = toml["name"]

@info "正在打包: $pkg_name (路径: $project_path)"

# 删除编译缓存，强制重新预编译
function clear_compile_cache(pkg_name)
    julia_version = "v$(VERSION.major).$(VERSION.minor)"
    cache_dir = joinpath(homedir(), ".julia", "compiled", julia_version, pkg_name)
    if isdir(cache_dir)
        @info "删除编译缓存: $cache_dir"
        rm(cache_dir; recursive=true, force=true)
    else
        @info "无编译缓存需要清理"
    end
end

clear_compile_cache(pkg_name)

try
    Pkg.rm(pkg_name)
catch e
    @info "Pkg.rm 跳过（包不在当前 project 中）: $(e.msg)"
end
Pkg.add(path=project_path)
