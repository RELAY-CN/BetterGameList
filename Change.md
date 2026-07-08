# 更新历史
## 2026/7/9
1. 对齐官方 MasterServer 协议：补齐 `error_report`、`get` 的 `ERROR_WRONG_C` / `ERROR_MISSING_PASSWORD`，列表查询补回 `private_token`
2. 性能：同步/更新/删除后立即失效列表缓存；`list` 热路径合并扫描；不可见字符清理改为按需 SQL 过滤；PDO 关闭模拟预处理
3. 安全：`sync_upstream` / debug 接口限制本机访问
4. 美化落地页与状态页，保持 API 响应格式不变

## 2026/5/15
1. 初次发布 提供demo验证
2. API发布  反广告 : `interface` 广告差分 :`adinterface`

## 2026/5/16
1. 更新TSV AI过滤词
2. API发布  过滤数据查询 : `server`

## 2026/5/24
1. 添加 IP 白名单