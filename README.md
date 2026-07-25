# Grok Build 源码拆解

[在线阅读完整课程](https://hanqing.github.io/grok-build-source-analysis/)

这是一套面向 Grok Build 当前开源快照的中文源码课程，参考 dg-ai-notes 对 pi-agent 的拆解方式，从一次真实请求出发，逐层解释：

- 80 个 Rust workspace crate 的分层与依赖方向；
- TUI、Headless、ACP 和常驻 Leader 的启动路径；
- MvpAgent、SessionActor、ChatState 与 SamplerActor；
- 模型流、工具、权限、Workspace 与操作系统沙箱；
- 会话事件、持久化、重放、压缩和跨会话记忆；
- 子代理、Goal、Workflow、MCP、Plugin、Hook 与 Skill。

文档基于 Grok Build 提交 [6e386420825bd44ae648c63e7c8cba12fcec9401](https://github.com/Hanqing/grok-build/tree/6e386420825bd44ae648c63e7c8cba12fcec9401)，章节中的源码链接均固定到该快照。

## 本地预览

~~~sh
python3 -m venv .venv
. .venv/bin/activate
pip install -r requirements.txt
mkdocs serve
~~~

站点由 MkDocs Material 构建，并通过 GitHub Actions 自动部署到 GitHub Pages。
