/* ═══════════════════════════════════════
   MAKSIM BELOUSOV — PORTFOLIO
   script.js
═══════════════════════════════════════ */

/* ─── TRANSLATIONS ─── */
const I18N = {
  en: {
    nav_games:   'Games',
    nav_web:     'Web & Apps',
    nav_python:  'Python / AI',
    nav_bots:    'Game Bots',
    nav_contact: 'Contact',

    hero_eyebrow: 'Open to freelance & remote work',
    hero_desc:    'Unity Developer & Software Engineer — 6+ years building mid-core games, Python AI systems, web tools, and intelligent automation.',
    stat_years:   'Years exp.',
    stat_shipped: 'Shipped titles',
    stat_lang:    'Primary lang',
    hero_hire:    'Hire me →',
    hero_code:    'View Code ↗',
    scroll:       'scroll',

    fl_title:  'Available for freelance & remote projects',
    fl_sub:    'Fixed-price · Hourly · Long-term contract',
    fl_b1: 'Game dev',  fl_b2: 'Python / AI',
    fl_b3: 'Automation', fl_b4: 'Consulting',

    /* ── section 1: games ── */
    s1_kicker: 'Game Development',
    s1_title:  'Unity Games &<br>Shipped Titles',
    s1_desc:   'Strategy, card games, tower defense, puzzles, multiplayer — published on Steam, Google Play and App Store. Deep expertise in ECS, shaders, and performance-critical systems.',
    s1_h1: 'What I build',
    s1_h2: 'Published titles',
    s1_f1: 'ECS architecture — LeoECS, Unity DOTS, custom entity systems',
    s1_f2: 'Custom shaders: Shader Graph, Amplify, post-processing FX',
    s1_f3: 'Multiplayer: Unity Mirror (client/server, P2P), Netcode for GameObjects',
    s1_f4: 'Monetisation: offers, in-apps, promo codes, analytics, cross-promo',
    s1_f5: 'Performance: object pooling, Addressables streaming, DOTS on mobile',
    s1_f6: 'AI navigation: A*, crowd simulation, FSM enemy logic',
    s1_f7: 'Lua scripting for moddable game logic',
    s1_p1: 'Elementals Fight',  s1_p1s: '— Steam RTS/MOBA',
    s1_p2: 'Backpack Monsters', s1_p2s: '— Steam',
    s1_p3: 'Evermerge',         s1_p3s: '— Google Play',
    s1_p4: 'Fable Town',        s1_p4s: '— Google Play',
    s1_p5: '+ hyper-casual & casual titles on mobile',

    /* ── section 2: web ── */
    s2_kicker: 'Web & Application Development',
    s2_title:  'Frontend, Tools<br>& Integrations',
    s2_desc:   'Web interfaces, editor tooling, WebGL apps, and backend integrations — from quick prototypes to production-ready systems.',
    s2_c1t: 'WebGL Publishing',    s2_c1d: 'Unity games playable in the browser — no install. Memory budgeting, shader stripping, async asset loading, CI/CD build pipelines.',
    s2_c2t: 'Editor Tooling',      s2_c2d: 'Custom Unity editor windows, inspector drawers, automation scripts. RnD frameworks for fast prototyping and gameplay loop validation.',
    s2_c3t: 'Backend & APIs',      s2_c3d: 'Node.js services, REST API integration, analytics pipelines (devtodev), real-time client–server sync for live-ops features.',
    s2_c4t: 'Cross-platform UI',   s2_c4d: 'Adaptive game UI from 4K to budget Android. Unity UI Toolkit, WebView panels for in-game browsers, platform-specific UX patterns.',
    s2_c5t: 'SDK Integration',     s2_c5d: 'Rapid plug-in of ad networks, analytics, IAP systems, and marketplace assets via clean abstraction layers.',
    s2_c6t: 'Architecture',        s2_c6d: 'SOLID, dependency injection via VContainer, modular system design, and refactoring legacy codebases into maintainable structures.',

    /* ── section 3: python / ai ── */
    s3_kicker: 'Python · Neural Networks · Deep Learning',
    s3_title:  'AI Systems &<br>GPU Computing',
    s3_desc:   'Intelligent systems, trading algorithms, and deep learning pipelines. Specialisation in distributed GPU computation, model optimisation, and real-time inference.',
    s3_img_label:  'Algorithmic Trading System',
    s3_img_cap:    'Real-time market data analysis & signal generation',
    s3_code_label: 'GPU-distributed training — example',
    s3_f1: 'Algorithmic trading with real-time signal detection',
    s3_f2: 'Neural networks for pattern recognition in time-series data',
    s3_f3: 'Distributed multi-GPU training — reduced iteration time',
    s3_f4: 'Model quantisation & ONNX export for production inference',

    /* ── section 4: bots ── */
    s4_kicker: 'Game Bot Development',
    s4_title:  'Automated Agents<br>& Intelligent Bots',
    s4_desc:   'Game bots, automation agents, and AI opponents — from FSM logic to neural-network-driven agents that learn and adapt.',
    s4_c1t: 'RTS / MOBA AI',          s4_c1d: 'Full AI opponents with A* pathfinding, crowd navigation for squads, FSM state transitions, and strategic decision trees.',
    s4_c2t: 'Lua-Scripted Logic',     s4_c2d: 'Embedded Lua interpreter in C# engine — designers write bot behaviour without recompiling. Hot-reload of rules.',
    s4_c3t: 'Multiplayer Automation', s4_c3d: 'Simulated players for lobby fill, server load tests, matchmaking queues, and anti-cheat QA validation.',
    s4_c4t: 'ML Game Agents',         s4_c4d: 'RL agents trained via Unity ML-Agents and PyTorch — for NPC AI and automated gameplay testing.',
    s4_c5t: 'Economy Simulation',     s4_c5d: 'Bots that emulate player economy patterns — balance testing, loot calibration, and progression curve analysis.',
    s4_c6t: 'Vision-Based Bots',      s4_c6d: 'CV + lightweight neural nets read game state from screenshots. Platform-agnostic, no API required.',

    /* ── contact ── */
    contact_label: 'Get in touch',
    contact_title: "Let's build something",
    contact_sub:   'Available for freelance projects, fixed-price contracts, and full-time remote positions. Quick response guaranteed.',
    footer: 'Remote · Worldwide',
  },

  ru: {
    nav_games: 'Игры', nav_web: 'Веб и Приложения', nav_python: 'Python / ИИ',
    nav_bots: 'Игровые боты', nav_contact: 'Контакт',
    hero_eyebrow: 'Фриланс и удалённая работа',
    hero_desc: 'Unity разработчик и инженер ПО — 6+ лет в mid-core играх, Python AI-системах, веб-инструментах и интеллектуальной автоматизации.',
    stat_years: 'Лет опыта', stat_shipped: 'Игр выпущено', stat_lang: 'Основной язык',
    hero_hire: 'Нанять →', hero_code: 'Код ↗', scroll: 'листать',
    fl_title: 'Доступен для фриланса и удалённых проектов',
    fl_sub: 'Фикс · Почасово · Долгосрочный контракт',
    fl_b1: 'Разработка игр', fl_b2: 'Python / ИИ', fl_b3: 'Автоматизация', fl_b4: 'Консультинг',
    s1_kicker: 'Разработка игр', s1_title: 'Unity-игры и<br>выпущенные проекты',
    s1_desc: 'Стратегии, карточные игры, tower defense, головоломки, мультиплеер — Steam, Google Play, App Store. Глубокая экспертиза в ECS, шейдерах и оптимизации.',
    s1_h1: 'Что разрабатываю', s1_h2: 'Опубликованные игры',
    s1_f1: 'Архитектура ECS — LeoECS, Unity DOTS, кастомные entity-системы',
    s1_f2: 'Шейдеры: Shader Graph, Amplify, постпроцессинг',
    s1_f3: 'Мультиплеер: Unity Mirror (client/server, P2P), Netcode for GameObjects',
    s1_f4: 'Монетизация: офферы, in-app, промокоды, аналитика, cross-promo',
    s1_f5: 'Оптимизация: пулинг, стриминг Addressables, DOTS для мобильных',
    s1_f6: 'AI навигация: A*, crowd simulation, FSM-логика врагов',
    s1_f7: 'Lua-скриптинг для расширяемой игровой логики',
    s1_p1: 'Elementals Fight', s1_p1s: '— Steam RTS/MOBA',
    s1_p2: 'Backpack Monsters', s1_p2s: '— Steam',
    s1_p3: 'Evermerge', s1_p3s: '— Google Play',
    s1_p4: 'Fable Town', s1_p4s: '— Google Play',
    s1_p5: '+ hyper-casual и casual игры на мобильных',
    s2_kicker: 'Веб и разработка приложений', s2_title: 'Фронтенд, инструменты<br>и интеграции',
    s2_desc: 'Веб-интерфейсы, редакторный инструментарий, WebGL-приложения и серверные интеграции — от быстрых прототипов до продакшен-систем.',
    s2_c1t: 'WebGL-публикация',    s2_c1d: 'Unity игры прямо в браузере без установки. Бюджетирование памяти, шейдер-стриппинг, асинхронная загрузка ресурсов, CI/CD.',
    s2_c2t: 'Редакторные инструменты', s2_c2d: 'Кастомные окна редактора Unity, инспекторы, скрипты автоматизации. RnD-фреймворки для быстрого прототипирования.',
    s2_c3t: 'Бэкенд и API',       s2_c3d: 'Node.js сервисы, REST API, пайплайны аналитики, синхронизация клиент-сервер для live-ops функций.',
    s2_c4t: 'Кросс-платформенный UI', s2_c4d: 'Адаптивный UI от 4K до бюджетных Android. UI Toolkit, WebView-панели, платформо-специфичные UX-паттерны.',
    s2_c5t: 'Интеграция SDK',     s2_c5d: 'Быстрое подключение рекламных сетей, аналитики, IAP, ассетов через чистые абстрактные слои.',
    s2_c6t: 'Архитектура',        s2_c6d: 'SOLID, DI через VContainer, модульный дизайн, рефакторинг легаси-кода.',
    s3_kicker: 'Python · Нейросети · Глубокое обучение', s3_title: 'ИИ-системы и<br>GPU-вычисления',
    s3_desc: 'Интеллектуальные системы, торговые алгоритмы, пайплайны глубокого обучения. Специализация на распределённых GPU-вычислениях и оптимизации моделей.',
    s3_img_label: 'Алгоритмическая торговая система', s3_img_cap: 'Анализ рыночных данных в реальном времени',
    s3_code_label: 'Распределённое GPU-обучение — пример', 
    s3_f1: 'Алгоритмические торговые стратегии с детекцией сигналов',
    s3_f2: 'Нейросетевые модели распознавания паттернов в временных рядах',
    s3_f3: 'Распределённое multi-GPU обучение — ускорение итераций',
    s3_f4: 'Квантизация моделей и ONNX-экспорт для продакшен-инференса',
    s4_kicker: 'Разработка игровых ботов', s4_title: 'Автоматизированные агенты<br>и интеллектуальные боты',
    s4_desc: 'Игровые боты, агенты автоматизации и AI-противники — от FSM-логики до нейросетевых агентов, обучающихся в процессе игры.',
    s4_c1t: 'AI RTS / MOBA',       s4_c1d: 'A*-поиск пути, crowd navigation, FSM-переходы, дерево стратегических решений.',
    s4_c2t: 'Lua-скриптинг',      s4_c2d: 'Встроенный Lua в C#-движке — дизайнеры пишут поведение без перекомпиляции. Горячая перезагрузка правил.',
    s4_c3t: 'Мультиплеер авто',   s4_c3d: 'Симулированные игроки для лобби, нагрузочного тестирования, QA и античит-валидации.',
    s4_c4t: 'ML-агенты',          s4_c4d: 'RL-агенты через Unity ML-Agents и PyTorch — для NPC и автоматизированного тестирования.',
    s4_c5t: 'Симуляция экономики', s4_c5d: 'Боты, воспроизводящие паттерны игровой экономики — балансировка, дроп-таблицы, кривая прогрессии.',
    s4_c6t: 'Визуальные боты',    s4_c6d: 'CV + лёгкие нейросети читают состояние игры со скриншотов. Работают без API.',
    contact_label: 'Связаться', contact_title: 'Давайте создадим что-то',
    contact_sub: 'Фриланс, фикс-прайс контракты и долгосрочная удалённая работа. Быстрый ответ гарантирован.',
    footer: 'Удалённо · Весь мир',
  },

  es: {
    nav_games: 'Juegos', nav_web: 'Web y Apps', nav_python: 'Python / IA',
    nav_bots: 'Bots de Juego', nav_contact: 'Contacto',
    hero_eyebrow: 'Disponible para freelance y trabajo remoto',
    hero_desc: 'Desarrollador Unity e Ingeniero de Software — más de 6 años en juegos mid-core, sistemas Python/IA, herramientas web y automatización inteligente.',
    stat_years: 'Años exp.', stat_shipped: 'Títulos publicados', stat_lang: 'Lenguaje principal',
    hero_hire: 'Contratar →', hero_code: 'Ver código ↗', scroll: 'deslizar',
    fl_title: 'Disponible para proyectos freelance y remotos',
    fl_sub: 'Precio fijo · Por hora · Contrato largo plazo',
    fl_b1: 'Desarrollo de juegos', fl_b2: 'Python / IA', fl_b3: 'Automatización', fl_b4: 'Consultoría',
    s1_kicker: 'Desarrollo de Juegos', s1_title: 'Juegos Unity y<br>Títulos publicados',
    s1_desc: 'Estrategia, cartas, tower defense, puzles y multijugador — publicados en Steam, Google Play y App Store.',
    s1_h1: 'Lo que desarrollo', s1_h2: 'Títulos publicados',
    s1_f1: 'Arquitectura ECS — LeoECS, Unity DOTS, entidades personalizadas',
    s1_f2: 'Shaders: Shader Graph, Amplify, post-procesado',
    s1_f3: 'Multijugador: Unity Mirror, Netcode for GameObjects',
    s1_f4: 'Monetización: ofertas, compras integradas, analíticas',
    s1_f5: 'Rendimiento: object pooling, Addressables, DOTS móvil',
    s1_f6: 'IA: A*, simulación de multitudes, lógica FSM',
    s1_f7: 'Lua scripting para lógica de juego modificable',
    s1_p1: 'Elementals Fight', s1_p1s: '— Steam RTS/MOBA',
    s1_p2: 'Backpack Monsters', s1_p2s: '— Steam',
    s1_p3: 'Evermerge', s1_p3s: '— Google Play',
    s1_p4: 'Fable Town', s1_p4s: '— Google Play',
    s1_p5: '+ títulos hyper-casual y casual en móvil',
    s2_kicker: 'Desarrollo Web y de Aplicaciones', s2_title: 'Frontend, Herramientas<br>e Integraciones',
    s2_desc: 'Interfaces web, editor tooling, apps WebGL e integraciones de backend — desde prototipos rápidos hasta sistemas en producción.',
    s2_c1t: 'Despliegue WebGL',  s2_c1d: 'Juegos Unity en el navegador sin instalación. Gestión de memoria, shader stripping, carga asíncrona, CI/CD.',
    s2_c2t: 'Herramientas de Editor', s2_c2d: 'Ventanas de editor, inspectores y scripts de automatización. Frameworks RnD para prototipado rápido.',
    s2_c3t: 'Backend y APIs',    s2_c3d: 'Node.js, REST API, pipelines de analíticas y sincronización en tiempo real para live-ops.',
    s2_c4t: 'UI Multiplataforma', s2_c4d: 'UI adaptable de 4K a Android de gama baja. UI Toolkit, paneles WebView, UX por plataforma.',
    s2_c5t: 'Integración SDK',   s2_c5d: 'Integración rápida de redes de anuncios, analíticas, IAP y assets con capas de abstracción.',
    s2_c6t: 'Arquitectura',      s2_c6d: 'SOLID, DI con VContainer, diseño modular y refactorización de sistemas legacy.',
    s3_kicker: 'Python · Redes Neuronales · Deep Learning', s3_title: 'Sistemas IA y<br>Computación GPU',
    s3_desc: 'Sistemas inteligentes, algoritmos de trading y pipelines de deep learning. Especialización en GPU distribuida.',
    s3_img_label: 'Sistema de Trading Algorítmico', s3_img_cap: 'Análisis de mercado en tiempo real',
    s3_code_label: 'Entrenamiento GPU distribuido — ejemplo',
    s3_f1: 'Estrategias de trading algorítmico con detección de señales',
    s3_f2: 'Redes neuronales para reconocimiento de patrones en series temporales',
    s3_f3: 'Entrenamiento multi-GPU distribuido — menor tiempo de iteración',
    s3_f4: 'Cuantización de modelos y exportación ONNX para producción',
    s4_kicker: 'Desarrollo de Bots de Juego', s4_title: 'Agentes Automatizados<br>e Inteligentes',
    s4_desc: 'Bots de juego, agentes de automatización y oponentes IA — desde FSM hasta agentes de redes neuronales.',
    s4_c1t: 'IA RTS / MOBA',       s4_c1d: 'A* pathfinding, navegación de multitudes, FSM y árboles de decisión.',
    s4_c2t: 'Lógica Lua',          s4_c2d: 'Lua embebido en C# — sin recompilar. Recarga en caliente de reglas.',
    s4_c3t: 'Automatización MP',   s4_c3d: 'Jugadores simulados para lobbies, tests de carga y validación anti-trampas.',
    s4_c4t: 'Agentes ML',          s4_c4d: 'Agentes RL con ML-Agents y PyTorch para NPCs y testing automatizado.',
    s4_c5t: 'Simulación Economía',  s4_c5d: 'Bots que emulan economía del jugador — balance, drop tables, progresión.',
    s4_c6t: 'Bots de Visión',       s4_c6d: 'CV + redes neuronales ligeras leen el estado del juego desde capturas.',
    contact_label: 'Contactar', contact_title: 'Construyamos algo juntos',
    contact_sub: 'Disponible para freelance, contratos a precio fijo y trabajo remoto a largo plazo.',
    footer: 'Remoto · Todo el mundo',
  },

  zh: {
    nav_games: '游戏', nav_web: '网页与应用', nav_python: 'Python / AI',
    nav_bots: '游戏机器人', nav_contact: '联系',
    hero_eyebrow: '可接受自由职业与远程工作',
    hero_desc: 'Unity开发者及软件工程师 — 6年以上中核游戏、Python AI系统、网页工具及智能自动化开发经验。',
    stat_years: '年经验', stat_shipped: '发布作品', stat_lang: '主要语言',
    hero_hire: '雇用我 →', hero_code: '查看代码 ↗', scroll: '滚动',
    fl_title: '可接受自由职业及远程项目',
    fl_sub: '固定价格 · 按小时 · 长期合同',
    fl_b1: '游戏开发', fl_b2: 'Python / AI', fl_b3: '自动化', fl_b4: '技术咨询',
    s1_kicker: '游戏开发', s1_title: 'Unity游戏及<br>已发布作品',
    s1_desc: '策略、卡牌、塔防、益智及多人游戏 — 已在Steam、Google Play和App Store发布。',
    s1_h1: '开发内容', s1_h2: '已发布游戏',
    s1_f1: 'ECS架构 — LeoECS、Unity DOTS、自定义实体系统',
    s1_f2: '自定义着色器：Shader Graph、Amplify、后处理特效',
    s1_f3: '多人联网：Unity Mirror（客户端/服务器、P2P）',
    s1_f4: '变现系统：优惠、内购、促销码、数据分析',
    s1_f5: '性能优化：对象池、Addressables流式加载、DOTS',
    s1_f6: 'AI寻路：A*、人群模拟、FSM敌人逻辑',
    s1_f7: 'Lua脚本集成，支持可扩展的游戏逻辑',
    s1_p1: 'Elementals Fight', s1_p1s: '— Steam RTS/MOBA',
    s1_p2: 'Backpack Monsters', s1_p2s: '— Steam',
    s1_p3: 'Evermerge', s1_p3s: '— Google Play',
    s1_p4: 'Fable Town', s1_p4s: '— Google Play',
    s1_p5: '+ 多款移动端超休闲和休闲游戏',
    s2_kicker: '网页及应用开发', s2_title: '前端、工具<br>与集成',
    s2_desc: '网页界面、编辑器工具、WebGL应用及后端集成 — 从快速原型到生产就绪系统。',
    s2_c1t: 'WebGL部署',    s2_c1d: 'Unity游戏浏览器内游玩无需安装。内存管理、着色器精简、异步加载、CI/CD。',
    s2_c2t: '编辑器工具',   s2_c2d: '自定义Unity编辑器窗口、Inspector面板及自动化脚本。快速原型开发的RnD框架。',
    s2_c3t: '后端与API',    s2_c3d: 'Node.js服务、REST API集成、分析管道及客户端-服务器实时同步。',
    s2_c4t: '跨平台UI',     s2_c4d: '从4K到低端Android均可适配的游戏UI。UI Toolkit、WebView面板。',
    s2_c5t: 'SDK集成',      s2_c5d: '快速接入广告网络、分析系统、IAP及应用商店资产，通过干净抽象层。',
    s2_c6t: '架构设计',     s2_c6d: '基于SOLID的整洁代码，VContainer依赖注入，模块化设计，遗留代码重构。',
    s3_kicker: 'Python · 神经网络 · 深度学习', s3_title: 'AI系统与<br>GPU计算',
    s3_desc: '智能系统、交易算法及深度学习管道。专注于分布式GPU计算、模型优化和实时推理。',
    s3_img_label: '算法交易系统', s3_img_cap: '实时市场数据分析与信号生成',
    s3_code_label: '分布式GPU训练 — 代码示例',
    s3_f1: '具有实时信号检测的算法交易策略',
    s3_f2: '用于时间序列数据模式识别的神经网络模型',
    s3_f3: '分布式多GPU训练以缩短迭代时间',
    s3_f4: '模型量化与ONNX导出，用于生产环境推理',
    s4_kicker: '游戏机器人开发', s4_title: '自动化代理与<br>智能机器人',
    s4_desc: '游戏机器人、自动化代理及AI对手 — 从FSM游戏逻辑到可学习的神经网络驱动代理。',
    s4_c1t: 'RTS / MOBA AI',  s4_c1d: 'A*寻路、人群导航、FSM状态转换及战略决策树。',
    s4_c2t: 'Lua脚本机器人',  s4_c2d: 'C#中嵌入Lua解释器 — 无需重新编译即可编写机器人行为。支持规则热重载。',
    s4_c3t: '多人游戏自动化', s4_c3d: '模拟玩家用于填充大厅、压测服务器及反作弊QA验证。',
    s4_c4t: 'ML游戏代理',     s4_c4d: '使用Unity ML-Agents和PyTorch训练强化学习代理。适用于NPC AI及自动化QA。',
    s4_c5t: '经济模拟机器人', s4_c5d: '模拟玩家经济模式 — 平衡测试、掉落表校准及进度曲线分析。',
    s4_c6t: '视觉识别机器人', s4_c6d: 'CV + 轻量级神经网络从截图读取游戏状态。无需API访问。',
    contact_label: '联系我', contact_title: '让我们共同创造',
    contact_sub: '可接受自由职业项目、固定价格合同及全职远程职位。保证快速响应。',
    footer: '远程 · 全球',
  },

  de: {
    nav_games: 'Spiele', nav_web: 'Web & Apps', nav_python: 'Python / KI',
    nav_bots: 'Spiel-Bots', nav_contact: 'Kontakt',
    hero_eyebrow: 'Verfügbar für Freelance & Remote-Arbeit',
    hero_desc: 'Unity-Entwickler & Software-Ingenieur — 6+ Jahre in Mid-Core-Spielen, Python-KI-Systemen, Web-Tools und intelligenter Automatisierung.',
    stat_years: 'Jahre Erfahrung', stat_shipped: 'Spiele veröffentlicht', stat_lang: 'Hauptsprache',
    hero_hire: 'Beauftragen →', hero_code: 'Code ansehen ↗', scroll: 'scrollen',
    fl_title: 'Verfügbar für Freelance- und Remote-Projekte',
    fl_sub: 'Festpreis · Stundenbasis · Langzeitvertrag',
    fl_b1: 'Spieleentwicklung', fl_b2: 'Python / KI', fl_b3: 'Automatisierung', fl_b4: 'Beratung',
    s1_kicker: 'Spieleentwicklung', s1_title: 'Unity-Spiele und<br>veröffentlichte Titel',
    s1_desc: 'Strategie, Kartenspiele, Tower Defense, Rätsel und Multiplayer — veröffentlicht auf Steam, Google Play und App Store.',
    s1_h1: 'Was ich entwickle', s1_h2: 'Veröffentlichte Titel',
    s1_f1: 'ECS-Architektur — LeoECS, Unity DOTS, eigene Entity-Systeme',
    s1_f2: 'Shader: Shader Graph, Amplify, Nachbearbeitungseffekte',
    s1_f3: 'Multiplayer: Unity Mirror, Netcode for GameObjects',
    s1_f4: 'Monetarisierung: Angebote, In-App, Promo-Codes, Analytics',
    s1_f5: 'Performance: Object-Pooling, Addressables, DOTS für Mobile',
    s1_f6: 'KI-Navigation: A*, Menschenmengen, FSM-Gegner-Logik',
    s1_f7: 'Lua-Scripting für modifizierbare Spiellogik',
    s1_p1: 'Elementals Fight', s1_p1s: '— Steam RTS/MOBA',
    s1_p2: 'Backpack Monsters', s1_p2s: '— Steam',
    s1_p3: 'Evermerge', s1_p3s: '— Google Play',
    s1_p4: 'Fable Town', s1_p4s: '— Google Play',
    s1_p5: '+ Hyper-Casual- und Casual-Titel auf Mobile',
    s2_kicker: 'Web- und Anwendungsentwicklung', s2_title: 'Frontend, Werkzeuge<br>& Integrationen',
    s2_desc: 'Web-Interfaces, Editor-Werkzeuge, WebGL-Apps und Backend-Integrationen — von Prototypen bis Produktionssystemen.',
    s2_c1t: 'WebGL-Deployment',    s2_c1d: 'Unity-Spiele im Browser — ohne Installation. Speicher, Shader-Stripping, async Loading, CI/CD.',
    s2_c2t: 'Editor-Werkzeuge',    s2_c2d: 'Benutzerdefinierte Unity-Editor-Fenster, Inspector und Automatisierungsskripte. RnD-Frameworks für schnelles Prototyping.',
    s2_c3t: 'Backend & APIs',      s2_c3d: 'Node.js, REST API, Analytics-Pipelines und Echtzeit-Synchronisation für Live-Ops.',
    s2_c4t: 'Plattformübergreifende UI', s2_c4d: 'Responsive UI von 4K bis Budget-Android. UI Toolkit, WebView-Panels, plattformspezifisches UX.',
    s2_c5t: 'SDK-Integration',     s2_c5d: 'Schnelle Integration von Ad-Netzwerken, Analytics, IAP und Marketplace-Assets.',
    s2_c6t: 'Architektur',         s2_c6d: 'SOLID, Dependency Injection mit VContainer, modulares Design und Legacy-Code-Refactoring.',
    s3_kicker: 'Python · Neuronale Netze · Deep Learning', s3_title: 'KI-Systeme &<br>GPU-Computing',
    s3_desc: 'Intelligente Systeme, Handelsalgorithmen und Deep-Learning-Pipelines. Spezialisierung auf verteiltes GPU-Computing.',
    s3_img_label: 'Algorithmisches Handelssystem', s3_img_cap: 'Echtzeit-Marktdatenanalyse',
    s3_code_label: 'Verteiltes GPU-Training — Beispiel',
    s3_f1: 'Algorithmische Handelsstrategien mit Echtzeit-Signalerkennung',
    s3_f2: 'Neuronale Netze für Mustererkennung in Zeitreihendaten',
    s3_f3: 'Verteiltes Multi-GPU-Training — kürzere Iterationszeiten',
    s3_f4: 'Modell-Quantisierung und ONNX-Export für Produktion',
    s4_kicker: 'Spiel-Bot-Entwicklung', s4_title: 'Automatisierte Agenten<br>& Intelligente Bots',
    s4_desc: 'Spiel-Bots, Automatisierungsagenten und KI-Gegner — von FSM-Logik bis lernenden neuronalen Agenten.',
    s4_c1t: 'RTS / MOBA KI',       s4_c1d: 'A*-Pathfinding, Menschenmengen-Navigation, FSM-Übergänge, strategische Entscheidungsbäume.',
    s4_c2t: 'Lua-Bot-Logik',        s4_c2d: 'Eingebetteter Lua-Interpreter in C# — ohne Neukompilierung. Hot-Reload von Regeln.',
    s4_c3t: 'Multiplayer-Auto.',    s4_c3d: 'Simulierte Spieler für Lobbies, Server-Tests, Matchmaking und Anti-Cheat-QA.',
    s4_c4t: 'ML-Spiel-Agenten',     s4_c4d: 'RL-Agenten mit ML-Agents und PyTorch — für NPC-KI und automatisiertes Testen.',
    s4_c5t: 'Wirtschafts-Simulation', s4_c5d: 'Bots, die Spieler-Wirtschaftsmuster emulieren — Balance, Drop-Tabellen, Progression.',
    s4_c6t: 'Visuell-Bots',         s4_c6d: 'CV + leichte neuronale Netze lesen Spielzustand aus Screenshots. Ohne API-Zugang.',
    contact_label: 'Kontakt aufnehmen', contact_title: 'Lass uns etwas bauen',
    contact_sub: 'Verfügbar für Freelance, Festpreis-Verträge und langfristige Remote-Stellen.',
    footer: 'Remote · Weltweit',
  }
};

/* ─── LANGUAGE SWITCH ─── */
function setLang(lang) {
  const t = I18N[lang];
  if (!t) return;
  // update buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  // update text nodes
  document.querySelectorAll('[data-i]').forEach(el => {
    const key = el.dataset.i;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.documentElement.lang = lang;
}

/* ─── LIGHTBOX ─── */
function openLightbox(card) {
  const src = card.querySelector('img').src;
  document.getElementById('lb-img').src = src;
  document.getElementById('lightbox').classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

/* ─── SCROLL REVEAL ─── */
function initReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('on'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

/* ─── INIT ─── */
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
});
