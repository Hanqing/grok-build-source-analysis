import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

const chapters = [
  { text: '总览与阅读路线', link: '/' },
  { text: '01 · 产品与总览', link: '/01-overview' },
  { text: '02 · Workspace 架构', link: '/02-workspace-architecture' },
  { text: '03 · 启动、ACP 与 Leader', link: '/03-startup-acp-and-leader' },
  { text: '04 · SessionActor 与 Agent Loop', link: '/04-session-actor-and-loop' },
  { text: '05 · 模型与 Sampler', link: '/05-model-and-sampler' },
  { text: '06 · 工具系统', link: '/06-tool-system' },
  { text: '07 · 权限、Workspace 与沙箱', link: '/07-permission-workspace-sandbox' },
  { text: '08 · 消息与上下文', link: '/08-message-and-context' },
  { text: '09 · 事件与 TUI', link: '/09-events-and-tui' },
  { text: '10 · 会话持久化与重放', link: '/10-session-persistence-replay' },
  { text: '11 · 压缩与修剪', link: '/11-compaction-and-pruning' },
  { text: '12 · 跨会话记忆', link: '/12-memory' },
  { text: '13 · 子代理、Goal 与 Workflow', link: '/13-subagents-goals-workflows' },
  { text: '14 · MCP、Plugin、Hook 与 Skill', link: '/14-extensibility' },
  { text: '15 · 工程地图', link: '/15-engineering-atlas' }
]

export default withMermaid(
  defineConfig({
    lang: 'zh-CN',
    title: 'Grok Build 源码拆解',
    description: '从入口、Actor、模型、工具、会话到扩展机制的 Grok Build 深度源码课程',
    base: '/grok-build-source-analysis/',
    cleanUrls: true,
    lastUpdated: true,
    head: [
      ['meta', { name: 'theme-color', content: '#111827' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:title', content: 'Grok Build 源码拆解' }],
      ['meta', {
        property: 'og:description',
        content: '从入口、Actor、模型、工具、会话到扩展机制的 Grok Build 深度源码课程'
      }]
    ],
    markdown: {
      lineNumbers: true
    },
    mermaid: {
      theme: 'neutral',
      themeVariables: {
        fontFamily: 'Inter, PingFang SC, Microsoft YaHei, sans-serif'
      }
    },
    themeConfig: {
      logo: {
        light: '/logo.svg',
        dark: '/logo-dark.svg',
        alt: 'Grok Build 源码拆解'
      },
      nav: [
        { text: '课程首页', link: '/' },
        { text: '工程地图', link: '/15-engineering-atlas' }
      ],
      sidebar: [
        {
          text: 'Grok Build 源码课程',
          items: chapters
        }
      ],
      outline: {
        level: [2, 3],
        label: '本页目录'
      },
      search: {
        provider: 'local',
        options: {
          translations: {
            button: {
              buttonText: '搜索文档',
              buttonAriaLabel: '搜索文档'
            },
            modal: {
              noResultsText: '无法找到相关结果',
              resetButtonTitle: '清除查询条件',
              footer: {
                selectText: '选择',
                navigateText: '切换',
                closeText: '关闭'
              }
            }
          }
        }
      },
      socialLinks: [
        { icon: 'github', link: 'https://github.com/Hanqing/grok-build-source-analysis' }
      ],
      editLink: {
        pattern: 'https://github.com/Hanqing/grok-build-source-analysis/edit/main/docs/:path',
        text: '在 GitHub 上编辑此页'
      },
      docFooter: {
        prev: '上一篇',
        next: '下一篇'
      },
      lastUpdated: {
        text: '最后更新于',
        formatOptions: {
          dateStyle: 'medium',
          timeStyle: 'short'
        }
      },
      darkModeSwitchLabel: '外观',
      lightModeSwitchTitle: '切换到浅色模式',
      darkModeSwitchTitle: '切换到深色模式',
      sidebarMenuLabel: '菜单',
      returnToTopLabel: '返回顶部',
      langMenuLabel: '切换语言',
      externalLinkIcon: true,
      footer: {
        message: '基于 Grok Build 开源快照的独立技术解读',
        copyright: '使用 VitePress 构建'
      }
    }
  })
)
