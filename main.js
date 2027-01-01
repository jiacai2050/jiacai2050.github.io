(() => {
  const root = document.documentElement;
  const THEME_KEY = 'jiacai-theme';
  const LANG_KEY = 'jiacai-lang';

  // ---- i18n: single-file dictionary, data-i18n* attributes ----
  const I18N = {
    en: {
      'meta.title': 'Jiacai Liu (刘家财)',
      'meta.description':
        'Personal site of Jiacai Liu (jiacai2050): systems programmer, open source builder, Emacs hacker, and host of EmacsTalk and RustTalk.',
      'nav.aria': 'Primary',
      'nav.about': 'About',
      'nav.services': 'Services',
      'nav.projects': 'Projects',
      'nav.podcasts': 'Podcasts',
      'nav.experience': 'Career',
      'nav.blog': 'Blog',
      'hero.portraitAlt': 'Jiacai Liu at Golden Gate Bridge',
      'hero.summary':
        'Systems programmer, Emacs hacker, and open source builder. Writing code in Rust, Zig, Go, and Clojure, and hosting EmacsTalk and RustTalk.',
      'hero.cta': 'Explore GitHub',
      'social.aria': 'Social links',
      'social.followers': '1k+ followers',
      'about.title': 'About',
      'about.p1':
        'I am a Senior Software Architect at <strong>Xiaomi Technology</strong>, currently leading incremental Rust adoption across <strong>HyperOS</strong> from the application layer down to the core service framework, eliminating memory safety risks while improving developer productivity with modern compiler checks.',
      'about.p2':
        'Previously, I worked at <strong>Ant Group</strong> as an Infrastructure Platform Engineer, designing and implementing <strong>CeresDB</strong>, a distributed time-series database powering internet-scale metrics storage.',
      'about.p3':
        'My technical focus centers on <strong>systems programming, software architecture, OS and runtime internals, compilers, and database engines</strong>. I am a long-time Emacs hacker and active builder in <strong>Rust, Zig, Go, and Clojure</strong>.',
      'about.focus':
        '<strong>Core domains:</strong> Rust &amp; HyperOS, Software Architecture, Distributed Storage (TSDB), Zig Ecosystem',
      copy: 'Copy',
      'copy.done': 'Copied',
      'copy.failed': 'Failed',
      'services.title': 'Live Services & Web Apps',
      'services.subtitle': 'Production utility services and web applications hosted on edge infrastructure.',
      'service.ip.title': 'IP Information',
      'service.ip.desc':
        'Fast, edge-powered public IP and geolocation lookup service running on Cloudflare Workers, with dark/light themes and instant JSON API responses.',
      'service.ip.meta': 'Cloudflare Edge · JSON API',
      'service.markpad.desc':
        'All-in-one Markdown workbench for instant preview, quick note-taking, and on-the-fly conversion from web pages, PDFs, Office files, and images.',
      'service.markpad.meta': 'Preview · Notes · Converter',
      'service.qianliyan.title': 'Qianliyan Web (千里眼)',
      'service.qianliyan.desc':
        'Client-side SQLite viewer and SQL editor running directly in browser WebAssembly, powered by a native Zig core engine with zero uploads.',
      'service.qianliyan.meta': 'Zig · WebAssembly · Local-First',
      'service.peekd.desc':
        'In-browser file and archive previewer compiled to WebAssembly, supporting Markdown, Org-mode, PDFs, archives, and media locally.',
      'service.peekd.meta': 'Go · WebAssembly · File Preview',
      'service.news.desc':
        'Daily curated top discussions from Hacker News and V2EX with AI-generated Chinese summaries, full-archive search, and RSS feeds.',
      'service.news.meta': 'Hacker News · V2EX · AI Summaries',
      'service.elpa.title': 'ELPA Proxy',
      'service.elpa.desc':
        'Fast ELPA package archive proxy for Emacs users in China, covering GNU ELPA, NonGNU ELPA, MELPA, and MELPA Stable.',
      'service.elpa.meta': 'Emacs · GNU ELPA · MELPA',
      'service.openService': 'Open service',
      'service.openApp': 'Open app',
      'projects.title': 'Projects & Creations',
      'projects.subtitle': 'Selected open-source developer tools and systems experiments.',
      'projects.exploreAll': 'Explore all on /x/',
      'project.menshen.desc':
        'Lightweight, local-first AI gateway for OpenAI and Anthropic protocols with key injection, model overriding, caching, and SQLite auditing in a single Go binary.',
      'project.menshen.stack': 'Go · AI Gateway · SQLite',
      'project.peekd.desc':
        'High-performance web file server for browsing and sharing local files, with rich previews for Markdown, Org-mode, PDFs, archives, and media with HTTP range support.',
      'project.peekd.stack': 'Go · File Server · Wasm',
      'project.flauth.desc':
        'Privacy-first, open-source 2FA/TOTP authenticator with cross-platform GUI (Android, macOS, Linux, Windows), CLI, WebDAV cloud sync, and hardware encryption.',
      'project.flauth.stack': 'Security · 2FA · Cross-Platform',
      'project.stdgo.desc':
        'Brings Go standard library ergonomics to Zig with 30+ packages (strings, regexp, net.http, database.sql, html.template), explicit allocators, and native std.Io interop.',
      'project.stdgo.stack': 'Zig · Standard Library',
      'project.lighting.desc':
        'High-performance, zero-dependency HTTP/1.1 web framework for Zig with Go net/http ergonomics, structured fiber concurrency, and bounded per-request arenas.',
      'project.lighting.stack': 'Zig · Web Framework',
      'project.awesomeZig.desc':
        'Curated community collection of Zig libraries, build utilities, frameworks, tutorials, and ecosystem resources.',
      'project.awesomeZig.stack': 'Zig Ecosystem · Community',
      'project.zigcli.desc':
        'Toolkit and framework for building ergonomic, high-performance command-line programs in Zig.',
      'project.zigcli.stack': 'Zig · CLI Framework',
      'project.x.desc':
        'Open source monorepo of browser extensions, CLI utilities, native SQLite tooling, and Zig deep-dive books.',
      'project.x.stack': 'Monorepo · Open Source',
      'podcasts.title': 'Podcasts & Content Creation',
      'podcast.emacs.desc':
        'A Chinese-speaking podcast focused on GNU Emacs, editor philosophy, Lisp culture, and the hacker spirit, interviewing developers, contributors, and package maintainers.',
      'podcast.emacs.type': 'Audio Podcast',
      'podcast.emacs.cta': 'Listen to episodes',
      'podcast.rust.desc':
        'A podcast sharing deep-dive experiences with the Rust programming language, memory safety idioms, production practices, and the Rust open-source ecosystem.',
      'podcast.rust.type': 'Community & Podcast',
      'podcast.rust.cta': 'Visit RustTalk',
      'experience.title': 'Career Experience',
      'career.xiaomi.period': 'Jul 2025–Present',
      'career.xiaomi.location': 'Nanjing · On-site',
      'career.xiaomi.company': 'Xiaomi Technology (小米)',
      'career.xiaomi.role': 'Senior Software Architect',
      'career.xiaomi.desc':
        "Driving incremental Rust adoption across <strong>HyperOS</strong> from the application layer to the service framework layer, replacing C/C++ modules to eliminate memory safety risks while boosting development efficiency via Rust's toolchain and compile-time checks.",
      'career.xiaomi.focus': 'Rust · Software Architecture · HyperOS',
      'career.ant.period': 'Apr 2019–Jun 2025',
      'career.ant.location': 'Hangzhou',
      'career.ant.company': 'Ant Group (蚂蚁集团)',
      'career.ant.role': 'Infrastructure Platform Engineer',
      'career.ant.desc':
        'Designed and implemented the time-series database <strong>CeresDB</strong>, storing massive metrics data across Ant Group as a distributed TSDB built for global, internet-scale high availability and scalability.',
      'career.ant.focus': 'Distributed TSDB · Rust · High Availability',
      'career.leancloud.period': 'Apr 2017–Mar 2019',
      'career.leancloud.location': 'Suzhou',
      'career.leancloud.role': 'Backend Systems Engineer',
      'career.leancloud.desc':
        'Designed and maintained BaaS microservices, message queues, and high-concurrency real-time notification infrastructure.',
      'career.youzan.period': 'Apr 2015–Apr 2017',
      'career.youzan.location': 'Hangzhou',
      'career.youzan.company': 'Youzan (有赞)',
      'career.youzan.role': 'Data Platform Engineer',
      'career.youzan.desc':
        'Engineered large-scale real-time data streaming pipelines, distributed computation clusters, and merchant analytics.',
      'career.ucloud.period': 'Jul 2014–Mar 2015',
      'career.ucloud.location': 'Shanghai',
      'career.ucloud.role': 'Hadoop / Distributed Storage Engineer',
      'career.ucloud.desc':
        'Managed Hadoop and HDFS distributed clusters, performance tuning, and big data cloud services.',
      'writing.title': 'Tech Blog & Essays (2014–2026)',
      'writing.desc':
        'Over a decade of writing on compiler internals, Zig 0.17 build pipelines, JVM garbage collection in depth, Lisp metaprogramming, and hacker culture.',
      'writing.cta': 'Read Blog',
      'writing.rss': 'Subscribe via RSS',
      'footer.copyright': '© 2014–2026 Jiacai Liu. All rights reserved.',
      'footer.blog': 'Blog',
      'footer.projects': 'Projects (/x/)',
      'theme.toDark': 'Switch to dark theme',
      'theme.toLight': 'Switch to light theme',
    },
    zh: {
      'meta.title': '刘家财 (Jiacai Liu)',
      'meta.description':
        '刘家财（jiacai2050）的个人主页：基础软件工程师、开源作者、Emacs 玩家，也是 EmacsTalk 与 RustTalk 的播客主播。',
      'nav.aria': '主导航',
      'nav.about': '关于',
      'nav.services': '在线工具',
      'nav.projects': '开源项目',
      'nav.podcasts': '播客',
      'nav.experience': '经历',
      'nav.blog': '博客',
      'hero.portraitAlt': '刘家财在金门大桥',
      'hero.summary':
        '基础软件工程师、Emacs 玩家、开源作者。平时用 Rust、Zig、Go 和 Clojure 写代码，也主持着 EmacsTalk 和 RustTalk 两档播客。',
      'hero.cta': '逛逛 GitHub',
      'social.aria': '社交链接',
      'social.followers': '1k+ 关注',
      'about.title': '关于我',
      'about.p1':
        '目前在<strong>小米</strong>担任高级软件架构师，主导 Rust 在 <strong>HyperOS</strong> 中从应用层到核心服务框架的渐进式落地——在消除内存安全隐患的同时，借助现代编译期检查提升开发效率。',
      'about.p2':
        '此前在<strong>蚂蚁集团</strong>做基础架构平台工程师，参与设计与实现分布式时序数据库 <strong>CeresDB</strong>，支撑互联网规模的监控指标存储。',
      'about.p3':
        '平时主要关注<strong>系统编程、软件架构、操作系统与运行时底层、编译器和数据库引擎</strong>。重度 Emacs 玩家，日常写 <strong>Rust、Zig、Go 和 Clojure</strong>。',
      'about.focus':
        '<strong>关注领域：</strong>Rust 与 HyperOS、软件架构、分布式存储（TSDB）、Zig 生态',
      copy: '复制',
      'copy.done': '已复制',
      'copy.failed': '复制失败',
      'services.title': '在线工具与 Web 应用',
      'services.subtitle': '部署在边缘节点上的一些实用小工具和 Web 应用，打开即用。',
      'service.ip.title': 'IP 信息查询',
      'service.ip.desc':
        '跑在 Cloudflare Workers 上的公网 IP 与归属地查询工具，响应快，支持深浅主题，也提供 JSON API。',
      'service.ip.meta': 'Cloudflare 边缘节点 · JSON API',
      'service.markpad.desc':
        '一站式 Markdown 工作台，能实时预览、随手记笔记，也能把网页、PDF、Office 文档和图片直接转成 Markdown。',
      'service.markpad.meta': '预览 · 笔记 · 格式转换',
      'service.qianliyan.title': '千里眼 Web (Qianliyan)',
      'service.qianliyan.desc':
        '直接在浏览器里查看和查询 SQLite 数据库，底层由 Zig 编译成 WebAssembly 运行，数据全程留在本地、无需上传。',
      'service.qianliyan.meta': 'Zig · WebAssembly · 纯本地运行',
      'service.peekd.desc':
        '编译成 WebAssembly 跑在浏览器里的文件预览工具，本地即可查看 Markdown、Org-mode、PDF、压缩包和音视频。',
      'service.peekd.meta': 'Go · WebAssembly · 文件预览',
      'service.news.desc':
        '每日精选 Hacker News 与 V2EX 高分热帖，附 AI 中文摘要，支持全站历史搜索与 RSS 订阅。',
      'service.news.meta': 'Hacker News · V2EX · AI 摘要',
      'service.elpa.title': 'ELPA 代理',
      'service.elpa.desc':
        '面向国内 Emacs 用户的 ELPA 包镜像代理，覆盖 GNU ELPA、NonGNU ELPA、MELPA 和 MELPA Stable，装包更稳更快。',
      'service.elpa.meta': 'Emacs · GNU ELPA · MELPA',
      'service.openService': '访问服务',
      'service.openApp': '打开应用',
      'projects.title': '开源项目',
      'projects.subtitle': '平时写的一些开发工具和系统向实验项目。',
      'projects.exploreAll': '在 /x/ 查看全部',
      'project.menshen.desc':
        '轻量、跑在本地的 AI 网关，兼容 OpenAI 和 Anthropic 协议，单个 Go 二进制就搞定密钥注入、模型改写、缓存和 SQLite 审计。',
      'project.menshen.stack': 'Go · AI 网关 · SQLite',
      'project.peekd.desc':
        '高性能本地文件浏览与分享工具，支持 Markdown、Org-mode、PDF、压缩包及音视频预览，并支持 HTTP Range 分段加载。',
      'project.peekd.stack': 'Go · 文件服务 · Wasm',
      'project.flauth.desc':
        '注重隐私的开源 2FA/TOTP 验证器，覆盖 Android、macOS、Linux、Windows 桌面端与命令行，支持 WebDAV 同步和硬件加密。',
      'project.flauth.stack': '安全 · 2FA · 跨平台',
      'project.stdgo.desc':
        '把 Go 标准库的好用之处搬到 Zig，包含 30 多个包（strings、regexp、net.http、database.sql、html.template 等），采用显式内存分配，可直接配合原生 std.Io 使用。',
      'project.stdgo.stack': 'Zig · 标准库',
      'project.lighting.desc':
        '零依赖的高性能 Zig HTTP/1.1 Web 框架，写起来像 Go 的 net/http，支持结构化协程并发和单请求有界内存池。',
      'project.lighting.stack': 'Zig · Web 框架',
      'project.awesomeZig.desc':
        '社区共同维护的 Zig 资源清单，收录常用的库、构建工具、框架和学习资料。',
      'project.awesomeZig.stack': 'Zig 生态 · 社区',
      'project.zigcli.desc':
        '帮你在 Zig 里顺手写出高性能命令行程序的开发框架与工具集。',
      'project.zigcli.stack': 'Zig · 命令行框架',
      'project.x.desc':
        '开源大仓库，收录了不少浏览器扩展、命令行小工具、原生 SQLite 工具，以及 Zig 深度技术书籍。',
      'project.x.stack': 'Monorepo · 开源',
      'podcasts.title': '播客与内容创作',
      'podcast.emacs.desc':
        '聊 GNU Emacs、编辑器哲学、Lisp 文化和黑客精神的中文播客，常请一线开发者、社区贡献者和插件作者来做客。',
      'podcast.emacs.type': '音频播客',
      'podcast.emacs.cta': '收听节目',
      'podcast.rust.desc':
        '聊 Rust 实战经验的技术播客，分享内存安全实践、生产落地心得以及 Rust 开源生态动态。',
      'podcast.rust.type': '社区与播客',
      'podcast.rust.cta': '访问 RustTalk',
      'experience.title': '工作经历',
      'career.xiaomi.period': '2025 年 7 月 – 至今',
      'career.xiaomi.location': '南京 · 线下办公',
      'career.xiaomi.company': '小米 (Xiaomi Technology)',
      'career.xiaomi.role': '高级软件架构师',
      'career.xiaomi.desc':
        '推动 Rust 在 <strong>HyperOS</strong> 中从应用层到服务框架层逐步落地，替换原有 C/C++ 模块以消除内存安全隐患，借助 Rust 工具链和编译期检查提升开发效率。',
      'career.xiaomi.focus': 'Rust · 软件架构 · HyperOS',
      'career.ant.period': '2019 年 4 月 – 2025 年 6 月',
      'career.ant.location': '杭州',
      'career.ant.company': '蚂蚁集团 (Ant Group)',
      'career.ant.role': '基础架构平台工程师',
      'career.ant.desc':
        '参与设计与实现分布式时序数据库 <strong>CeresDB</strong>，承载蚂蚁集团海量监控指标，满足互联网规模下的高可用与水平扩展需求。',
      'career.ant.focus': '分布式时序数据库 · Rust · 高可用',
      'career.leancloud.period': '2017 年 4 月 – 2019 年 3 月',
      'career.leancloud.location': '苏州',
      'career.leancloud.role': '后端系统工程师',
      'career.leancloud.desc':
        '负责 BaaS 微服务、消息队列和高并发实时推送系统的设计与维护。',
      'career.youzan.period': '2015 年 4 月 – 2017 年 4 月',
      'career.youzan.location': '杭州',
      'career.youzan.company': '有赞 (Youzan)',
      'career.youzan.role': '数据平台工程师',
      'career.youzan.desc':
        '负责大规模实时数据流处理、分布式计算集群和商家数据分析系统的开发。',
      'career.ucloud.period': '2014 年 7 月 – 2015 年 3 月',
      'career.ucloud.location': '上海',
      'career.ucloud.role': 'Hadoop / 分布式存储工程师',
      'career.ucloud.desc':
        '负责 Hadoop 与 HDFS 分布式集群的运维、性能调优以及大数据云服务。',
      'writing.title': '技术博客与随笔（2014–2026）',
      'writing.desc':
        '写了十几年博客，聊过编译器原理、Zig 0.17 构建流水线、JVM 垃圾回收、Lisp 元编程，也写了不少黑客文化相关的随笔。',
      'writing.cta': '阅读博客',
      'writing.rss': 'RSS 订阅',
      'footer.copyright': '© 2014–2026 刘家财，保留所有权利。',
      'footer.blog': '博客',
      'footer.projects': '项目 (/x/)',
      'theme.toDark': '切换到深色主题',
      'theme.toLight': '切换到浅色主题',
    },
  };

  let currentLang = window.SITE_LANG === 'zh' ? 'zh' : 'en';
  const t = (key) => I18N[currentLang][key] ?? I18N.en[key] ?? key;

  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');

  const getSystemTheme = () => (darkMedia.matches ? 'dark' : 'light');

  const getSavedTheme = () => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {
      // Ignore storage access restrictions
    }
    return null;
  };

  const syncToggleLabel = (effectiveTheme) => {
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      const label = effectiveTheme === 'dark' ? t('theme.toLight') : t('theme.toDark');
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
    }
  };

  const applyTheme = (savedTheme) => {
    if (savedTheme === 'light' || savedTheme === 'dark') {
      root.setAttribute('data-theme', savedTheme);
      syncToggleLabel(savedTheme);
    } else {
      root.removeAttribute('data-theme');
      syncToggleLabel(getSystemTheme());
    }
  };

  const applyLang = (lang) => {
    currentLang = lang === 'zh' ? 'zh' : 'en';
    const dict = I18N[currentLang];
    root.lang = currentLang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict['meta.title'];
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', dict['meta.description']);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const v = dict[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const v = dict[el.getAttribute('data-i18n-html')];
      if (v != null) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const v = dict[el.getAttribute('data-i18n-aria')];
      if (v != null) el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const v = dict[el.getAttribute('data-i18n-alt')];
      if (v != null) el.setAttribute('alt', v);
    });

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = currentLang === 'zh' ? 'EN' : '中文';
      langBtn.setAttribute('aria-label', currentLang === 'zh' ? 'Switch to English' : '切换到中文版');
    }

    syncToggleLabel(root.getAttribute('data-theme') || getSystemTheme());
  };

  applyTheme(getSavedTheme());

  darkMedia.addEventListener('change', () => {
    if (!getSavedTheme()) {
      applyTheme(null);
    }
  });

  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const effective = root.getAttribute('data-theme') || getSystemTheme();
      const next = effective === 'dark' ? 'light' : 'dark';
      const system = getSystemTheme();

      if (next === system) {
        applyTheme(null);
        try {
          localStorage.removeItem(THEME_KEY);
        } catch (_) {}
      } else {
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (_) {}
      }
    });
  }

  // Header surface separation on scroll
  const nav = document.getElementById('site-nav');
  if (nav) {
    const syncNavState = () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    syncNavState();
    window.addEventListener('scroll', syncNavState, { passive: true });
  }

  // Project category segmented filter with keyboard navigation
  const tabs = Array.from(document.querySelectorAll('[data-project-tab]'));
  const rows = Array.from(document.querySelectorAll('[data-project-category]'));
  const countEl = document.getElementById('project-count');

  const activateFilter = (category) => {
    let visible = 0;
    rows.forEach((row) => {
      const matches = category === 'all' || row.dataset.projectCategory === category;
      row.hidden = !matches;
      if (matches) visible += 1;
    });

    tabs.forEach((tab) => {
      const selected = tab.dataset.projectTab === category;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });

    if (countEl) {
      countEl.textContent = `${visible} ${visible === 1 ? 'project' : 'projects'}`;
    }
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateFilter(tab.dataset.projectTab));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      const nextTab = tabs[(index + step + tabs.length) % tabs.length];
      nextTab.focus();
      activateFilter(nextTab.dataset.projectTab);
    });
  });

  // Copy Clojure bio snippet
  const copyBtn = document.getElementById('copy-clj');
  const codeBlock = document.getElementById('clj-code');
  if (copyBtn && codeBlock) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(codeBlock.textContent || '');
        copyBtn.textContent = t('copy.done');
        window.setTimeout(() => {
          copyBtn.textContent = t('copy');
        }, 1600);
      } catch (_) {
        copyBtn.textContent = t('copy.failed');
      }
    });
  }

  // Language toggle: switches in place; manual choice overrides browser language.
  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = currentLang === 'zh' ? 'en' : 'zh';
      try {
        localStorage.setItem(LANG_KEY, next);
      } catch (_) {}
      applyLang(next);
    });
  }

  applyLang(currentLang);
})();
