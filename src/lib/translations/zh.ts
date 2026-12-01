/**
 * Copyright (c) 2026 Yanis Sebastian Zürcher
 *
 * This file is part of a proprietary software project.
 * Unauthorized copying, modification, or distribution is strictly prohibited.
 * Refer to LICENSE for details or contact yanis.sebastian.zuercher@gmail.com for permissions.
 */
import type { Translation } from "./en";

export const zh = {
  seo: {
    home: {
      description:
        "专注于可扩展、快速且精心设计的系统，涉及基础设施、身份与访问以及界面设计。",
    },
    about: {
      description:
        "Yanis Sebastian Zürcher — {age} 岁，苏黎世。全栈开发者，我的背景、GitHub 动态，以及我的工作方式。",
    },
    projects: {
      description: "精选项目合集：全栈、前端、后端与工具。",
    },
    skills: {
      description: "技术与工具：React、TypeScript、Spring Boot、Docker 等。",
    },
    experience: {
      description:
        "在 nadlo 和 Gesundheitswelt Zollikerberg 的实习、业余接的自由职业网站，以及 2027 年以应用开发方向 EFZ 结业的 WISS 课程。",
    },
    contact: {
      description: "关于项目、合作或机会，欢迎联系。",
    },
    services: {
      description: "网站、Web 应用以及背后的后端，在苏黎世完成。",
    },
    privacy: {
      description:
        "sola.ysz.life 处理哪些数据、交给谁：托管、分析、联系表单、第三方请求、浏览器存储，以及您的权利。",
    },
    notFound: {
      description: "未找到请求的资源。",
    },
    certifications: {
      description: "证书与资质，附验证链接。",
    },
    changelog: {
      description: "sola 的 git log — 来自 GitHub 历史的提交、文件树和补丁。",
    },
  },
  certifications: {
    title: "证书",
    subtitle: "我完成的课程和通过的考试。打开证书即可查看全文。",
    certificateAlt: "{title}，由 {issuer} 颁发",
    empty: "尚未发布任何证书。",
    verify: "验证",
    expired: "已过期",
    credentialId: "证书编号",
    expires: "到期",
    viewPdf: "查看 PDF",
  },
  common: {
    home: "首页",
    present: "至今",
    overview: "概览",
    a11y: {
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
      contactTopics: "选择咨询内容",
      primaryNav: "主导航",
      toggleLanguage: "切换语言",
      toggleTheme: "切换主题",
      commandPalette: "命令面板",
      commandPaletteHint: "搜索命令…",
      scrollToTop: "回到顶部",
      terminal: "终端",
      browserBack: "后退",
      browserForward: "前进",
      browserReload: "重新加载",
      browserWindow: "显示 {url} 的浏览器窗口",
      browserPages: "页面",
      codeSteps: "代码步骤",
    },
    menu: {
      appearance: "外观",
      themes: "主题",
      customThemes: "自定义主题",
      background: "背景",
    },
    diff: {
      showDiff: "显示 git diff",
      exit: "隐藏 git diff",
      hint: "显示最近一次更改当前页面的提交。",
      deployed: "本次部署基于的提交。",
      noChanges: "此页面暂无更改记录。",
      viewOnGitHub: "在 GitHub 上查看",
      error: "无法加载 diff。",
      retry: "重试",
      unavailable: "此文件没有可显示的文本 diff。",
      truncated: "已截断——完整 diff 请在 GitHub 查看。",
      file: "个文件",
      files: "个文件",
      filesNav: "此提交中的文件",
    },
    backgroundHints: {
      section: "部分背景在深色模式下效果更佳。",
    },
    callout: {
      title: "打造你的风格",
      content: "{themes}款主题和{backgrounds}款动态背景，都在这个菜单里。",
      open: "看看",
      done: "知道了",
    },
    none: "无",
    search: "搜索",
    searchSite: "搜索网站…",
    searchProjects: "搜索项目…",
    copied: "已复制。",
    copyCode: "复制代码",
    copyFailed: "复制失败。",
    wrapLines: "自动换行",
    command: {
      placeholder: "搜索网站或运行命令…",
      scopedPlaceholder: "搜索…",
      noResultsFor: "没有找到“{query}”的结果",
      noResultsHint: "试试搜索项目、技术或页面。",
      groups: {
        navigation: "导航",
        theme: "主题",
        language: "语言",
        background: "背景",
        sections: "项目详情",
      },
      footer: {
        navigate: "导航",
        select: "选择",
        close: "关闭",
      },
    },
    techStack: "技术栈",
    links: "链接",
    chromeStore: "Chrome 商店",
    visitSite: "访问网站",
    sourceCode: "源代码",
    sourcePrivate: "源代码未公开。",
    linkPrivate: "线上应用未公开。",
    demo: "演示",
    moreProjects: "更多项目",
    onThisPage: "本页内容",
    onlyInEnglish: "本文目前仅提供英文版本。",
    linkToSection: "链接到章节：{title}",
    close: "关闭",
    expandImage: "放大图片",
    expandImageNamed: "放大图片：{alt}",
    expandedImage: "已放大的图片",
    previousImage: "上一张图片",
    nextImage: "下一张图片",
    imageOf: "第 {current} 张，共 {total} 张",
    expandVideo: "放大视频",
    expandVideoNamed: "放大视频：{alt}",
    play: "播放",
    pause: "暂停",
    videoPosition: "播放位置",
    moreOnGithub: "在 GitHub 上查看更多",
    view: "查看",
    update: {
      title: "网站更新了",
      description: "刷新一下页面就能看到最新内容。",
      later: "稍后",
      refresh: "刷新",
      dismiss: "关闭",
    },
  },
  feed: {
    recentActivity: "最新活动",
    lastEvents: "最近 {count} 条",
    noActivity: "暂无活动",
    loadError: "无法加载最近动态",
    checkBack: "请稍后再查看",
    moreSuffix: "条",
    commit: "{count} 次提交",
    commits: "{count} 次提交",
  },
  nav: {
    viewAll: "查看全部",
    about: "关于我",
    experience: "经验",
    projects: "项目",
    skills: "技能",
    contact: "联系",
    services: "服务",
  },
  i18n: {
    detectedNote: "检测到: {lang}",
  },
  index: {
    greeting: "你好，我是 ",
    description1: "来自瑞士苏黎世的{age}岁软件开发者。",
    description2: "构建可扩展、高速、结构清晰的系统。",
    description3: "涉及基础设施、身份管理和界面设计。",
    description4: "注重结构、清晰性和精确性。",
    nameSwitch: "切换名字",
    currentlyWorkingOn: "目前正在开发{projects}",
    currentProjects: "进行中的项目",
    contactMe: "联系我",
    viewProjects: "查看项目",
  },
  experience: {
    title: "经验",
    subtitle:
      "两段实习、业余接的自由职业网站，以及包含这两段实习的四年制 WISS 课程。",
    sections: {
      work: "工作",
      education: "教育",
    },
    chips: {
      onsite: "现场",
      remote: "远程",
      hybrid: "混合",
      internship: "实习",
      full_time: "全职",
      part_time: "兼职",
      contract: "合同",
      freelance: "自由职业",
    },

    nadlo: {
      role: "全栈软件开发工程师",
      company: "nadlo",
      location: "巴登, 瑞士",
      description:
        "nadlo 是巴登的一家网站开发公司。我在那里开发它自己的产品和客户项目。这段实习是我 WISS 课程的实践部分，持续到 2027 年 7 月。",
      achievements: [
        "设计并开发了 nadlo 自己的产品 Ura：面向 iPhone 和 Android 的雪地摩托导航应用，用 React、Capacitor 和 MapLibre 编写，以及介绍它的 Next.js 网站。",
        "为一家配送公司开发了 Fleetmap，一张配送车队的实时地图，基于 Next.js、Supabase 和 MapLibre。",
        "为一位客户的手机应用开发了游戏服务器，基于 Nakama，并用到 Docker 和 GitHub Actions。",
        "目前正在为 nadlo 的圣诞活动开发一款浏览器游戏，使用 Next.js、Three.js 和 Supabase。",
      ],
    },
    freelance: {
      role: "自由职业 Web 开发者",
      company: "自由职业",
      location: "苏黎世, 瑞士",
      description:
        "业余时间开发的网站，基于 Next.js 和 CMS，网站主人可以自己编辑内容。",
      achievements: [
        "perspectas.ch，苏黎世附近一家咨询与招聘公司的网站，基于 Next.js 和 Sanity。两位合伙人自己编辑所有文字和图片。",
        "worklifesparring.ch，与 perspectas.ch 在同一套代码库里开发的第二个网站。",
        "Montu，一份瑞士登山路线日志，为一位客户而做。上传 GPX 文件后，每条路线连同海拔剖面都会画在 Mapbox 地形图上。",
      ],
    },
    gz: {
      role: "IAM 开发工程师",
      company: "Gesundheitswelt Zollikerberg",
      location: "瑞士，Zollikerberg",
      description: "我 WISS 课程中的第一段实习，从事身份与访问管理工作。",
      achievements: [
        "用 PowerShell 和 Python 将身份与访问管理的工作流程自动化。",
        "维护 Active Directory，并开通用户账号。",
        "参与了 IT 基础设施的改进。",
        "获得 Microsoft Applied Skills 认证：在 Power Apps 中创建和管理画布应用（2025 年 10 月）。",
      ],
    },
    wiss: {
      role: "Informatiker EFZ（应用程序开发）",
      company: "WISS",
      location: "瑞士，苏黎世",
      description:
        "四年制课程，2027 年夏天以应用开发方向的 EFZ 结业。前两年是全日制上课，从 2023 年 8 月到 2025 年 7 月。后两年是实习：先在 Gesundheitswelt Zollikerberg，现在在 nadlo。",
      achievements: [
        "ChatApp，一个带聊天室的实时聊天应用，基于 Spring Boot、MongoDB 和 WebSocket，为学校的一个模块而做。",
        "一套 Docker Compose 配置，让 MediaWiki、Nextcloud 和 Gogs 并排运行，与一位同学共同搭建并撰写文档。",
        "WISS Forum，一个论坛，前端用 React 和 TypeScript，后端用 Spring Boot 和 MongoDB，为学校的模块而做。",
      ],
    },
    sek: {
      role: "Sek A",
      company: "Lachenzelg",
      location: "瑞士，苏黎世",
      description: "在苏黎世读了三年中学，Sek A 级别。",
      achievements: ["毕业项目是用虚幻引擎搭建的一个场景。"],
    },
  },
  projects: {
    title: "项目",
    viewDetails: "查看详情",
    viewGithub: "查看代码",
    sortBy: "排序",
    sortOptions: {
      featured: "精选",
      newest: "最新",
      oldest: "最早",
      name: "名称（A–Z）",
    },
    origin: {
      label: "项目类型",
      all: "全部",
      personal: "个人",
      work: "工作",
    },
    personalProject: "个人项目",
    role: {
      nadlo: {
        label: "在 nadlo 开发",
        sourcePrivate: "这是在 nadlo 开发的项目，源代码未公开。",
      },
      freelance: {
        label: "自由职业项目",
        sourcePrivate: "这是自由职业项目，源代码未公开。",
      },
    },
    empty: "暂无内容",
    emptyDescription: "此类项目上线后将显示在这里。",
    visitProject: "访问项目",
    list: {
      codeExtractor: {
        title: "网站代码提取器",
        tagline: "把任何网站的代码打包成一个 ZIP",
        description:
          "Website Code Extractor 是一款 Chrome 和 Edge 扩展，可以把网站的 HTML、CSS、JavaScript 和图片连同目录结构一起下载为一个 ZIP 文件。一键完成，无需设置。它在 Chrome 应用商店有约 7000 名用户，对静态网站效果最好。",
        overview:
          "Website Code Extractor 是一款只有一个按钮的 Chrome 和 Edge 扩展，用来保存页面，以便研究它是怎么搭起来的。它下载的 ZIP 可以直接从文件夹里打开，因为页面 HTML 引用的样式表、脚本和图片都保存在它旁边，并以新的路径链接。",
      },
      applicare: {
        title: "AppliCare",
        tagline: "所有求职申请，集中在一处",
        description:
          "AppliCare 帮你管理求职申请。为每一份申请记录状态，从已投递到收到录用；给它关联带截止日期的任务；在带成功率和时间线的仪表盘上查看进展。使用 React、Ant Design、Spring Boot 和 MongoDB 构建。",
        overview:
          "AppliCare 是我从头到尾自己做的求职申请追踪器，从 React 界面到 Java API，再到背后的数据库。API 通过签名令牌把每个请求与其所属用户绑定起来，所以每个账号只能看到自己的申请和任务。",
      },
      osint: {
        title: "OSINT网站",
        tagline: "磨炼你的调查直觉",
        description:
          "OSINT Exercises 是一个练习开源情报（OSINT）的网站，也就是从公开来源中查找信息。每道练习都有背景说明和一组任务，难度从简单到专家级，任何人都可以通过网站提交新的练习。",
      },
      chatapp: {
        title: "聊天应用",
        tagline: "基于Spring Boot的实时聊天室",
        description:
          "ChatApp 是一个实时聊天平台：注册账号、验证邮箱后，就可以在自己创建或加入的聊天室里交流。消息通过 WebSocket 传输，后端是 Spring Boot 和 MongoDB。这是为学校的一个模块课程而做的项目。",
      },
      vmDetector: {
        title: "虚拟机检测器",
        tagline: "判断是否运行在虚拟机中",
        description:
          "一个小型 Java 工具，用来判断自己是否运行在虚拟机里。它会检查 BIOS、CPU、网卡的 MAC 地址以及 Windows 注册表，寻找虚拟机管理程序留下的痕迹。",
      },
      viewCounter: {
        title: "访问计数器",
        tagline: "基于Redis的页面访问计数器",
        description:
          "一个页面访问计数器：每次访问首页就加一，计数保存在 Redis 里，重启后也不会丢失。这是一个小型 Spring Boot 项目，用来学习 Redis 如何融入 Java Web 应用。",
      },
      dockerService: {
        title: "Docker服务部署",
        tagline: "用Compose部署MediaWiki、Nextcloud和Gogs",
        description:
          "一套 Docker Compose 配置，让 MediaWiki、Nextcloud 和 Gogs 并行运行，数据持久化保存，并用 Portainer 进行监控。这是和 Benicio Von Felten 一起搭建并撰写文档的学校项目。",
      },
      phishing: {
        title: "钓鱼网站教程",
        tagline: "了解钓鱼网页的运作方式",
        description:
          "一步步讲解钓鱼页面是如何搭建出来的，目的是让你在遇到时能够识别它。仅供学习使用。",
      },
      otw: {
        title: "OverTheWire指南",
        tagline: "Bandit，第 0 至 14 关",
        description:
          "[OverTheWire 的 Bandit](https://overthewire.org/wargames/bandit/) 战争游戏前十五关（第 0 至 14 关）的攻略。每一关都有任务和解法，解法以命令及其输出的形式给出，另有一份总览用一句话说明每一关讲什么。",
      },
      sola: {
        title: "Sola",
        tagline: "React与TypeScript打造的现代作品集",
        description:
          "Sola 是我的个人网站。基于 React、TypeScript 与 Tailwind CSS 构建，用以以干净、现代的方式展示我的项目、技能与经验。",
        overview:
          "Sola 是我的作品集网站，用 React、TypeScript 和 Tailwind CSS 构建。它的主题是一组颜色变量，每个组件读取的都是这些变量，而不是固定的颜色，所以切换主题时，整个网站会一次换色，连页面背后的动态背景也一样。",
      },
      kinoa: {
        title: "Kinoa",
        tagline: "免费观影，纯净无扰",
        description:
          "Kinoa 是一个免费的电影和剧集流媒体网站。打开一部作品，在同一页面直接播放，无需账号；注册账号后还有公开的 @用户名主页、片单、动态、私信，以及跟随房主播放进度一起观看的 Watch Together 房间。作品信息来自 TMDB，视频由第三方托管站点的嵌入式播放器播放。",
        overview:
          "Kinoa 是一个免费观看电影和剧集的网站，围绕播放器有一层社交功能：个人主页、动态、评论、私信和 Watch Together 房间。我从 2025 年 11 月开始做它，它是一个建在 Supabase 上的 Next.js 应用，每月约有 40000 人使用。",
      },
      self: {
        title: "Self",
        tagline: "为Windows重塑的Neofetch",
        description:
          "Self 会在终端里把系统信息和一张图片或 ASCII 艺术并排显示，就像 Linux 上的 Neofetch，只不过面向 Windows。一条 PowerShell 命令即可安装，图片可以用彩色方块或盲文点阵渲染，主题也可以自行配置。用 Python 编写。",
        overview:
          "Self 把 Neofetch 那种图片加系统信息的画面带到了 Windows PowerShell。我在 2025 年 5 月用 Python 写了它；它只需一条 PowerShell 命令就能按用户安装，并通过一个简短的设置向导来配置。",
      },
      taco: {
        title: "Taco",
        tagline: "一只狗的网站，做成了可复用的模板",
        description:
          "Taco 是一个介绍我哥哥的狗的网站，同时也是一套我可以复用的模板：提供英语、西班牙语和日语页面并自动识别语言，还有博客、相册和联系页面。使用 Next.js、TypeScript 和 Tailwind CSS 构建。",
        overview:
          "Taco 是我哥哥的博美犬，这是他的网站。我这样搭建它，是为了让下一个同类小网站可以从同一份代码起步，只需换上新的颜色和新的文字。",
      },
      thoughts: {
        title: "Thoughts",
        tagline: "思绪、片段与笔记",
        description:
          "Thoughts 是一个小网站，我在那里写下一些思考、片段和笔记，和这个作品集分开。文章是 MDX 文件，访客还可以在留言簿里留下自己的话。灵感来自 [Shu Ding](https://shud.in) 的个人网站。",
        overview:
          "Thoughts 是我的写作网站，和这个作品集分开：几页纯文字，加上一个任何人都可以留言的留言簿。我在 2025 年 8 月把它做成了部署在 Vercel 上的 Next.js 应用，文章是 MDX 文件，留言簿存在 Postgres 里。",
      },
      magi: {
        title: "magi",
        tagline: "以正确性为先的异步端口扫描器",
        description:
          "magi 是一款用 Rust 编写的快速 TCP/UDP 端口扫描器。它用普通连接进行扫描，因此不需要 root，而且只报告真正观察到的结果：无法测试的端口会标记为 untestable，而不是 closed。在 Linux、macOS 或 Windows 上一条命令即可安装。",
        overview:
          "magi 是一款面向 TCP 和 UDP 的命令行端口扫描器，用 Rust 在 tokio 上编写，提供适用于 Linux、macOS 和 Windows 的预构建发行版，还有一个位于 magi.ysz.life 的小网站。扫描核心是一个带有自己集成测试的库，命令行工具只是它上面很薄的一层。",
      },
      luma: {
        title: "Luma",
        tagline: "自带密钥，畅聊任意模型",
        description:
          "Luma 是一款支持各大 AI 模型的聊天应用：填入自己的 API 密钥，就能在同一段对话里切换 Claude、GPT、Gemini、Grok 等模型。编辑之前的任意一条消息，对话就会分支，两条路径都会保留。密钥在存储前会先加密。",
        overview:
          "Luma 是一款面向多家模型服务商的网页聊天应用，使用用户自己的 API 密钥运行，用 Next.js、Vercel AI SDK 和 Supabase 构建。对话以消息树的形式存储，密钥用 AES-256-GCM 加密，只在使用它的那次请求里于服务器上解密。",
      },
      perspectas: {
        title: "perspectas.ch",
        tagline: "围绕一个黄点做的咨询公司网站",
        description:
          "苏黎世附近的咨询与招聘公司 [perspectas gmbh](https://www.perspectas.ch) 的网站，我用 Next.js 和 Sanity 重新搭建。所有文案和图片都放在 CMS 里，两位合伙人可以自己发布改动。设计只有一个亮点：logo 上的黄点，它同时也是标题的句号。",
        overview:
          "perspectas gmbh 是一家位于苏黎世附近 Wetzikon 的咨询与招聘公司，由两位合伙人经营。它的网站是德语的，同时面向两类受众：需要人员配置方面帮助的公司，以及正在寻找下一份工作的人。",
      },
      ura: {
        title: "Ura",
        tagline: "芬兰雪地摩托导航，离线也能用",
        description:
          "Ura 是面向芬兰的雪地摩托导航，支持 iOS 和 Android。它把约 2900 条路线和约 3500 个地点（加油站、咖啡馆、小屋等）存在手机里，没有信号也能用。它会告诉你是否在路线上；不在的话，离最近的路线还有多远。",
        overview:
          "Ura 是我在 nadlo 设计并开发的：面向 iPhone 和 Android 的骑手应用，以及介绍它的网站 ura-app.com。应用用 React 和 TypeScript 编写，通过 Capacitor 在两种手机上运行，地图由 MapLibre 绘制。",
      },
      montu: {
        title: "Montu",
        tagline: "由GPX绘出地图与海拔的登山日志",
        description:
          "Montu 是一个用德语撰写的登山日志网站，为一位客户而做，路线由他自己写，照片也由他自己拍。他上传一个 GPX 文件，页面就会在地形图上画出路线和海拔剖面。路线、照片和其他所有文字都在 CMS 里编辑，发布新路线不需要开发者。",
        overview:
          "Montu 是一份用德语写成的瑞士登山路线日志，从夏季的山间穿越到滑雪和分板滑雪路线。路线由客户自己撰写，照片也由他自己拍摄。每条路线的页面都是他对那一天的记述，旁边附上线路、数据以及去程和返程的走法，供想跟着走的人参考。",
      },
      qr: {
        title: "QR",
        tagline: "定制样式的QR码，当场验证可扫",
        description:
          "qr.ysz.life 是一个完全在浏览器里运行的 QR 码生成器。可以设置点和角的样式，加上渐变和 logo，然后导出为 PNG、SVG、JPEG 或 WebP。内置的扫码测试会把生成的二维码重新读一遍，让你在打印之前就知道它还能扫。",
        overview:
          "qr.ysz.life 是一个用来生成带样式 QR 码的生成器：可以设置点的形状、颜色和渐变，并在中间放一个 logo。样式恰恰是让 QR 码失效的原因，所以它还能对导出的图片解码，检查它们是否仍然能扫出来。",
      },
      vault: {
        title: "Vault",
        tagline: "Keycloak加FastAPI，realm由Terraform定义",
        description:
          "Vault 是一个用来学习 OpenID Connect 的本地沙盒。Keycloak 签发令牌，FastAPI 服务验证令牌，Next.js 前端展示按角色限制的面板。身份配置用 Terraform 声明，所以一条命令就能把整套环境拆掉再重建。",
        overview:
          "Vault 是一个在一台机器上运行的 OpenID Connect 沙盒，Keycloak 及其数据库跑在 Docker 里。Keycloak 需要的一切，从 realm 到演示用户，都写在 Terraform 里，所以一条 terraform apply 就能从零重建整套身份配置。",
      },
      fleetmap: {
        title: "Fleetmap",
        tagline: "货车GPS实时投送到办公室大屏",
        description:
          "Fleetmap 是一张配送车队的实时地图。每辆货车的手机上报位置，办公室的大屏显示每辆车的移动，以及停靠点、ETA 和延误情况。最近 30 天内任何一天的行程都可以根据记录的轨迹回放。使用 Next.js、Supabase 和 MapLibre 构建。",
        overview:
          "我在 nadlo 为瑞士的一家配送公司做了 Fleetmap，作为给其办公室墙面准备的屏幕。它是一个基于 Supabase 的 Next.js 应用，地图由 MapLibre 绘制，道路路线和到达时间由 OSRM 计算。",
      },
      shipIt: {
        title: "Ship It by Christmas",
        tagline: "经营一家小公司过十二月，每天开一扇门",
        description:
          "Ship It by Christmas 是 nadlo 的圣诞活动：一款 3D 浏览器游戏，你要在整个十二月经营一家小型数字代理公司。接项目、招团队、搬进更大的办公室，每天还会打开一扇新的降临节日历门。办公室是用 Three.js 在代码里搭出来的。登录的玩家会进入公开排行榜，但只有在服务器按同样的规则重放这家公司的操作之后，分数才算数。",
        overview:
          "我在 nadlo 把 Ship It by Christmas 做成了这家公司 2026 年的圣诞活动，它于 12 月 1 日在 shipit.nadlo.ch 上线。它是一个 Next.js 应用，办公室由 React Three Fiber 绘制；同一套 TypeScript 规则同时在浏览器和服务器上运行，服务器会先重放登录玩家的操作，再把分数放上排行榜。",
      },
      gameServer: {
        title: "游戏服务器",
        tagline: "为客户应用做的十七款小游戏",
        description:
          "为一位客户的手机应用开发的游戏服务器：十七款小游戏，从纸牌和棋类游戏到益智游戏和街机经典，应用每次打开其中一款，每款都有自己的地址，并沿用应用的配色。其中十六款不联网也能玩。排行榜和在线对战通过 Nakama 进行，Nakama 把分数和开放的房间存在 CockroachDB 里。游戏和 Nakama 一起打包成一个 Docker 镜像发布，每次发布都由 GitHub Actions 构建。",
        overview:
          "我于 2026 年 5 月和 6 月在 nadlo 为一位客户的手机应用做了这个游戏服务器：十七款小游戏，以及它们背后的服务器。这些游戏是同一个用 React 和 TypeScript 写的应用，每款游戏一个路由；排行榜和在线房间运行在 Nakama 上，其中有两个我写的 Lua 模块。",
      },
      worklifesparring: {
        title: "worklifesparring.ch",
        tagline: "职业陪练网站，与 perspectas.ch 共用一个应用",
        description:
          "worklifesparring.ch 是 perspectas gmbh 的职业陪练网站，面向想理清下一步的资深专业人员和管理者：介绍服务内容，可以预约免费的初次沟通，还有参加过陪练的人用自己的话讲述的经历。它和 perspectas.ch 跑在同一个 Next.js 应用里，按访问的域名返回对应的网站，所以两个网站共用一次构建、一次部署和一个 Sanity 项目，一个只含一个 Node.js 站点的托管方案就够用了。",
        overview:
          "worklifesparring.ch 是 perspectas gmbh 提供职业陪练的网站：想理清下一步的资深专业人员和管理者，可以和公司的两位合伙人进行陪练。网站是德语的，我把它建在原本就在运行 perspectas.ch 的 Next.js 应用里，所以现在一个应用同时响应两个域名。",
      },
    },
  },
  skills: {
    title: "技能",
    subtitle: "我日常使用的技术和工具。",
    groups: {
      languages: "编程语言",
      frontend: "前端",
      backend: "后端",
      infrastructure: "基础设施",
      security: "安全",
      tools: "工具",
    },
    levels: {
      1: "学习中",
      2: "了解",
      3: "熟悉",
      4: "熟练",
      5: "精通",
    },
    usedIn: "用于 {count} 个项目",
    usedInOne: "用于 1 个项目",
    projectCount: "{count} 个项目",
    projectCountOne: "1 个项目",
    everyProject: "所有项目",
  },
  notFound: {
    backHome: "返回首页",
  },
  colophon: {
    // deliberately Traditional in a Simplified file: it's the page's identity
    // line, and Shippori Mincho B1 (a Japanese face) has no glyph for 这
    title: "這個網站是怎麼造出來的",
    lede: "旧书的最后一页，往往写着这本书是如何做成的。这里就是那一页。",
    built:
      "这是用 [React](https://react.dev) 和 [TypeScript](https://www.typescriptlang.org) 写的，用 [Vite](https://vite.dev) 搭建，好让保存到上屏的距离看不见。颜色和留白来自 [Tailwind CSS](https://tailwindcss.com) 和 [shadcn/ui](https://ui.shadcn.com) — 只用 token，不用生的色板。界面里动的东西是 [Motion](https://motion.dev)，项目详情页的标题由 [GSAP](https://gsap.com) 折叠。背景是 WebGL 着色器，大多基于 [three.js](https://threejs.org)。",
    faces:
      "字体是阅读用的 [Geist](https://vercel.com/font)，名字用的加宽 [Mona Sans](https://github.com/github/mona-sans)，代码用的 [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)，这一页的墨是 [Shippori Mincho B1](https://fonts.google.com/specimen/Shippori+Mincho+B1)。日文和韩文在 Apple 设备上用系统自带的字体，其他地方分别是 [Noto Sans JP](https://fonts.google.com/noto/specimen/Noto+Sans+JP) 和 [Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR)。住在 [Vercel](https://vercel.com)；源码在 [GitHub](https://github.com/lyfe691/sola)。",
    close: "于苏黎世手工排版。感谢到访。",
    back: "返回",
  },
  changelog: {
    title: "更新日志",
    subtitle: "本站的实时 git 历史。展开一条提交即可阅读说明、文件树和补丁。",
    empty: "暂无提交可显示。",
    error: "无法加载 git 历史。",
    retry: "重试",
    older: "加载更早的记录",
    viewOnGitHub: "在 GitHub 上查看",
    thisDeploy: "本次部署",
    truncated: "diff 已截断。完整提交见 GitHub。",
    unavailable: "已省略补丁（二进制或体积过大）。",
    files: "{count} 个文件",
    expand: "显示提交",
    collapse: "隐藏提交",
    showMore: "显示更多",
    showLess: "收起",
    pr: "PR #{number}",
  },
  footer: {
    atw: "关于这个网站",
    madeWith: "由",
    by: "制作",
    rights: "保留所有权利。",
    navigation: "导航",
    connect: "连接",
    contact: "联系",
    contactForm: "通过表单",
    privacy: "隐私政策",
    legal: "法律的",
    changelog: "更新日志",
  },
  about: {
    title: "关于",
    intro:
      "我是 Yanis Sebastian Zürcher，{age} 岁，住在苏黎世的软件开发者。在 [WISS](https://www.wiss.ch) 学了两年计算机科学。作为同一课程的一部分，我现在在 [nadlo](https://nadlo.ch) 实习，做到 2027 年 7 月。",
    hobbies:
      "我做全栈，但喜欢的是 UI 和设计。喜欢琢磨东西该长什么样、用起来该是什么感觉——工作里我真正想花时间的就是这块。",
    philosophy: {
      title: "怎么做事",
      clean: "代码半年后还得能看懂。机灵的写法我会重写到无聊为止。",
      simplicity:
        "一个功能如果需要一整段解释，多半其实是两个。砍到剩下的部分一目了然。",
      learning: "靠做下一件还不会的东西来学。文档、仓库，以及公开把东西弄坏。",
    },
    interests: {
      title: "兴趣",
      nature: {
        title: "户外",
        description:
          "我尽量经常出门——多半是徒步，有时只是没有目的地的长走。住在瑞士这件事很容易：阿尔卑斯很近，在屏幕前坐太久之后，在山路上走几个小时仍然是我最管用的清头方式之一。",
      },
      tech: {
        title: "开源",
        description:
          "只有真的感兴趣的项目我才会参与开源，不是为了凑清单。内容多半是性能、无障碍，或者我日常已经在用的工具上的小改进。",
      },
      learning: {
        title: "学习",
        description:
          "课堂之外我会继续学，书、文档，遇到新东西时也会上课程。最近主要在看系统相关的内容，以及浏览器底层是怎么跑的——这些会直接用回我自己做的项目里。",
      },
      workspace: {
        title: "设备",
        description:
          "桌子故意保持简单：双屏、机械键盘，东西不多。比起堆外设，我更在意环境别挡路，坐下来就能干活，不用先把半间屋子重新摆一遍。",
      },
    },
    testimonials: {
      title: "推荐",
      link: "与我合作",
      viewMore: "查看更多",
      visitWebsite: "访问网站",
      website: "网站",
      roleAtCompany: "{company}·{role}",
      viewLinkedIn: "查看 LinkedIn",
      modalTitle: "推荐",
      modalDescription: "来自 {author} 的完整推荐",
      items: {
        koenitzer: {
          quote:
            "和 Yanis 一起完成每一门软件工程（IT）科目，都是一段真正难忘的经历。他的技术能力、可靠性和解决问题的能力完全在另一个层次。一位真正出色的开发者和队友。",
          role: "实习生",
        },
        bichsel: {
          quote:
            "与 Yanis 合作是一段非常棒的经历。每一门科目都是他带着我完成的，他总能为复杂的问题带来富有创意的解决方案，而且一切都按时交付。一位真正出色的开发者。",
          role: "实习生",
        },
        venzin: {
          quote:
            "Yanis 难得地兼具技术实力与设计感。他为我们打造的 WISS Forum 超出了所有预期，并显著提升了我们的线上形象。",
          role: "教师",
        },
      },
    },
    certifications: {
      link: "证书",
    },
    resume: {
      buttonLabel: "简历",
      title: "简历",
      description:
        "两页，英文或德文。这里隐去了地址和电话号码；完整版发一封[邮件](mailto:yanis.sebastian.zuercher@gmail.com)即可。",
      languageLabel: "语言",
      read: "在此阅读",
      download: "下载 PDF",
      open: "打开 PDF",
      back: "返回",
      failed: "无法在此显示。请改为打开 PDF。",
    },
    github: {
      title: "GitHub 活动",
      overview: "概览",
      totalCount: "{{year}} 年共 {{count}} 次贡献",
      totalCountLastYear: "过去一年共 {{count}} 次贡献",
      legendLess: "少",
      legendMore: "多",
      dayTooltip: "{date}：{count} 次贡献",
      loadError: "暂时无法加载贡献数据。",
    },
    philosophyLabels: {
      clean: "可读代码",
      simplicity: "少，而不是多",
      learning: "做中学",
    },
  },
  contact: {
    title: "联系我",
    description: "有问题或想一起合作？随时联系我！",
    formTitle: "发送消息",
    reachOut: "或直接联系我",
    formNote:
      "通过 [Formspree](https://formspree.io) 发送 · [隐私政策](/privacy)",
    expectations: {
      title: "您可以期待",
      items: [
        "一两天内回复",
        "就您的想法进行清晰、无压力的交流",
        "关于范围、时间和契合度的坦诚意见",
        "您的信息只用于回复",
      ],
    },
    nameLabel: "姓名",
    namePlaceholder: "您的姓名",
    emailLabel: "电子邮件",
    emailPlaceholder: "your.email@example.com",
    messageLabel: "消息",
    messagePlaceholder: "在这里输入您的消息...",
    send: "发送消息",
    sending: "发送中...",
    successMessage: "感谢您的消息！我会尽快回复您。",
    errorMessage: "出现错误，请重试。",
    subjectLabel: "主题",
    subjectPlaceholder: "输入主题",
    validation: {
      nameRequired: "请输入您的姓名。",
      emailRequired: "请输入您的电子邮件。",
      emailInvalid: "请输入有效的电子邮件地址。",
      subjectRequired: "请输入主题。",
      messageRequired: "请输入消息。",
    },
  },
  services: {
    title: "服务",
    getStarted: "开始",
    services: {
      fullstack: {
        title: "全栈开发",
        price: "CHF 75/小时起",
        features: [
          "响应式Web应用",
          "RESTful API开发",
          "数据库设计和实现",
          "性能优化",
        ],
      },
      frontend: {
        title: "前端开发",
        price: "CHF 65/小时起",
        features: ["React开发", "UI/UX实现", "动画和交互", "移动优先设计"],
      },
      backend: {
        title: "后端开发",
        price: "CHF 70/小时起",
        features: ["API设计", "数据库管理", "服务器优化", "安全实现"],
      },
    },
    page: {
      statement: "网站、Web 应用以及背后的后端，在苏黎世完成。",
      offeringsLabel: "我做什么",
      offerings: {
        websites: {
          name: "网站",
          line: "加载快、在任何屏幕上都好读的企业和产品网站。",
        },
        apps: {
          name: "Web 应用",
          line: "人们每天登录使用的产品，从第一个界面到数据库。",
        },
        backend: {
          name: "后端",
          line: "API、数据库、登录，以及它们运行其上的基础设施。",
        },
      },
      cta: "联系我",
      closing: {
        title: "有想做的东西吗？",
        line: "给我写几行说明，我会告诉你我是否适合这份工作。",
      },
    },
    contactTemplate: {
      inquiry: "咨询",
      greeting: "你好 Yanis，",
      interested: "我对您的{service}服务感兴趣。",
      discuss: "我想讨论以下内容：",
      closing: "期待您的回复！",
    },
  },
  errorBoundary: {
    title: "出错了",
    message: "发生了意外错误。刷新页面通常可以解决。",
    reload: "刷新",
  },
} satisfies Translation;
