window.MONTHLY_DATA = window.MONTHLY_DATA || {};

window.MONTHLY_DATA.trends = [
  {
    id: "b1",
    code: "B1",
    cluster: "企业级与商业化",
    publishDate: "2026-11-03",
    org: "Menlo Ventures · 2026.11",
    reportTitle: "2026: The State of Enterprise AI",
    reportUrl: "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/",
    title: "企业 AI 支出与 Agent 主导",
    quote: "企业 AI 已从试点预算跃迁为独立的新增投入池，自主 Agent 正在取代单次对话，成为驱动企业持续算力消耗的主导形态。",
    editorNote: "核心增量不在「企业 AI 在增长」，而在三组结构信号：支出超预算主要来自重度用户拉动；55% 为净新增预算，对传统 SaaS 仅构成约 2 个百分点增长逆风；开源用量达 19% 但支出仅占 4%，其中中国开源模型占开源支出 89%。",
    bullets: [
      "截至 2026 年 9 月年化部署支出达 $176.8B（同比 5.4×），实际增速（4.7×）远超年初财务规划（1.9×）；每 $1 模型开发对应 $1.70 部署收入。",
      "Anthropic、OpenAI、Google 占约 69% 企业部署支出，编程（$34.0B）与聊天助手（$25.0B）合计占应用支出的 76%，传统核心管理软件暂未现大规模替换。"
    ],
    chartType: "menloEnterprise",
    chartCaption: "Menlo Ventures《2026: The State of Enterprise AI》（2026 年 11 月）",
    sections: [
      {
        heading: "企业 AI 步入经济体量，增量预算主导而非零和替代",
        paragraphs: [
          "企业 AI 部署支出一年内从 $33B 跃升至 $176.8B（三年约百倍），新增年支出超 $140B，相当于公有云总收入的 30% 以上。同期模型开发侧支出为 $102.5B（同比 5.3×），部署收入已达到开发投入的 1.7 倍。",
          "针对市场担忧的传统软件被替代论，Menlo 数据显示 55% 的增量 AI 支出为净新增预算；来自既有软件预算的占 22%，且其中多数仍留在现任厂商（如升级内置 AI 套件），仅 9%（约 $12.6B）流向 AI 原生厂商，对 $600B+ 的应用软件市场仅构成约 2 个百分点的温和逆风。"
        ],
        bullets: [
          "部署侧（用 AI，$176.8B）：基础设施占 $99.5B（前沿推理、推理平台与 Agent 基础设施），应用层占 $77.3B。",
          "开发侧（建 AI，$102.5B）：训练算力 $87.2B，训练数据、评测与强化学习环境占 $15.3B。",
          "几乎未见企业替换 Salesforce、Workday、Oracle NetSuite 等核心业务记录系统。"
        ]
      },
      {
        heading: "Agent 拐点：占调用量 80%，支出改与工作量挂钩",
        paragraphs: [
          "自 2025 年底起，模型开始具备在有限人工监督下完成多步骤复杂任务的能力，Agent 迅速取代人类成为最大算力消费者。在 OpenRouter 渠道中，Agent 已占全部 token 的 80%（每周约 130.9T token），自今年 2 月超过人类流量后增长 37 倍。",
          "由于 Agent 可并行且全天候工作，企业支出不再随员工人数线性变化，而是随任务量扩张。2026 年企业平均实际 AI 支出为上年的 4.7 倍（年初计划 1.9 倍），但中位数仅 2.2 倍，说明超预期主要由一小群重度企业用户拉动。"
        ]
      },
      {
        heading: "模型分层：前沿溢价扩大，开源跑量但中国模型主导",
        paragraphs: [
          "能力仍是企业选型的第一权重：Anthropic、OpenAI、Google 三家拿走 69% 的企业部署支出；企业大模型 API 支出进一步向两强集中（Anthropic 从 40% 升至 55%，OpenAI 从 27% 升至 31%，Google 从 21% 降至 9%）。",
          "价格战集中在小模型与开源层：开源模型 token 份额从 11% 翻升至 19%（吞吐增速 22.5×），但因均价骤降 3.3 倍至 $0.13 / 百万 token，支出份额反从 6% 降至 4%。在开源支出中，中国模型合计占据 89%（Kimi 61%、DeepSeek 15%、GLM 11%、Qwen 3%），西方开源以 Llama 为主占 7%。"
        ],
        callout: "后训练采用率从 6% 升至 10% 仍处早期，其中 91% 的构建团队依赖 Fireworks、Modal、Mercor 等外部推理与数据伙伴。"
      },
      {
        heading: "应用场景分化：可行动、有上下文、可验证的三要素",
        paragraphs: [
          "应用层支出高度集中在满足三条件的场景——可接入工作系统、有完整过程上下文、结果可自动验证。编程（$34.0B，同比 7.7×）与企业聊天助手（$25.0B，3.0×）合计占应用市场的 76%。",
          "在编程赛道，实验室自有产品（Claude Code、Codex）以 $24.0B 占 70%，但其余独立工具市场仍增长 2.9× 至 $10.1B，并带动代码审阅、部署与运维工具生态爆发。垂直应用中医疗（$3.7B）与法律（$1.8B）位居前二；而主观判断更重的 HR（$0.9B）与营销（$1.2B）增速偏慢。"
        ]
      },
      {
        heading: "AI 原生 vs 现任厂商，以及机器速度基础设施",
        paragraphs: [
          "竞争分界线日益清晰：当 AI 只是增强既有系统流程时，掌握数据记录与分发关系的现任厂商守住并扩大份额（IT 91%、数据科学 88%、HR 68%）；当 Agent 重写工作方式本身时，AI 原生公司凭借产品迭代速度取胜（编程占 96%）。",
          "74% 的构建者已采用 Agent 编排工作流（32% 使用多 Agent 协同），直接催生面向机器速度的新基础设施：按任务即开即毁的数据库、代码沙箱（采用率 11% → 40%）、专用搜索（5% → 30%）与浏览器基础设施（4% → 14%）。"
        ]
      }
    ],
    chinaContextTitle: "开源格局与国内对照",
    chinaContext: [
      { label: "中国开源模型出海份额领先", text: "开源模型在特定企业任务占比持续攀升，Kimi、DeepSeek、GLM、Qwen 合计占据海外开源企业支出的 89%。" },
      { label: "国内偏存量预算替换", text: "区别于美国 55% 净新增预算，国内政企 IT 仍以存量结构调整为主，更强调私有化部署与直接降本。" }
    ],
    sources: [
      { label: "Menlo Ventures 2026 企业 AI 报告", url: "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/" },
      { label: "官方 21 页 PDF 原文", url: "https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf" }
    ]
  },
  {
    id: "b2",
    code: "B2",
    cluster: "医疗与生命科学",
    publishDate: "2026-11-16",
    org: "Menlo Ventures · 2026.11",
    reportTitle: "2026: The State of AI in Healthcare",
    reportUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
    title: "医疗与 AI 制药规模化爆发",
    quote: "医疗已跃升为 AI 最大垂直行业，制药与生命科学进入规模化部署；传统软件巨头正在收割浅层文书工具，增量机会转向临床决策、新药研发与支付方风控。",
    editorNote: "核心增量在两条机制：一是电子病历巨头反击使病历记写迅速商品化、医院采购周期拉长回 10–11 个月；二是医院用 AI 编码推高了保险理赔成本，正倒逼支付方用 AI 对抗 AI。药企预期缩短一年研发周期在临床验证前仍具争议。",
    bullets: [
      "医疗健康垂直支出增长 2.5× 至 $3.7B，超法律（$1.8B）两倍；行业专用应用占 50%（全行业平均仅 24%）。",
      "制药与生命科学支出跃升 23× 至 $700M；病历记写新增支出的 68% 已被 Microsoft 与 Epic 收割，高增长转向临床副驾驶（5.5×）与患者互动（4.5×）。"
    ],
    figures: [
      { src: "assets/2026-11/reports/menlo-healthcare/01-vertical-ai-spend-by-category.jpg", caption: "图 1：按行业划分的垂直 AI 支出（医疗 $3.7B 居首位，2025 vs 2026）", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.2" },
      { src: "assets/2026-11/reports/menlo-healthcare/02-healthcare-ai-spend-by-category.jpg", caption: "图 2：2025–2026 年医疗健康 AI 支出细分（医疗机构 77% / 制药 19% / 支付方 4%）", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.3" },
      { src: "assets/2026-11/reports/menlo-healthcare/03-share-of-ai-spend-by-vendor-type.jpg", caption: "图 3：按厂商类型划分的医疗 AI 支出份额（行业专用厂商占 50%）", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.4" },
      { src: "assets/2026-11/reports/menlo-healthcare/04-life-sciences-scaled-production.jpg", caption: "图 4：生命科学企业规模化生产部署比例一年内从 12% 升至 43%", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.5" },
      { src: "assets/2026-11/reports/menlo-healthcare/05-market-map-life-sciences.jpg", caption: "图 5：医疗健康 AI 市场地图——生命科学（生物基础模型 / 科学发现 / 临床 / 商业化）", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.6" },
      { src: "assets/2026-11/reports/menlo-healthcare/05b-tweet-life-sciences-map.jpg", caption: "图 5b：生命科学市场地图（Menlo 官方发布帖版本）", sourceUrl: "https://x.com/MenloVentures/status/2124947770268340566", page: "Map" },
      { src: "assets/2026-11/reports/menlo-healthcare/06-ai-role-in-drug-rd.jpg", caption: "图 6：AI 在药物研发中的贡献度预期、耗时缩短预期与研发预算占比变化", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.7" },
      { src: "assets/2026-11/reports/menlo-healthcare/07-incumbents-scribe-share.jpg", caption: "图 7：现任厂商（Microsoft、Epic）拿下 2026 年新增病历记写支出的 68%", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.9" },
      { src: "assets/2026-11/reports/menlo-healthcare/08-copilots-and-patient-engagement.jpg", caption: "图 8：增长最快用例——临床副驾驶（5.5×，OpenEvidence 占 64%）与患者互动（4.5×）", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.10" },
      { src: "assets/2026-11/reports/menlo-healthcare/09-providers-buying-preferences.jpg", caption: "图 9：医疗机构按工作流的采购偏好——越靠近患者，越倾向第三方 AI", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.10" },
      { src: "assets/2026-11/reports/menlo-healthcare/10-outpatient-vs-health-systems-ehr.jpg", caption: "图 10：大型医疗系统 vs 门诊独立机构对电子病历厂商的采购偏好差异", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.11" },
      { src: "assets/2026-11/reports/menlo-healthcare/11-market-map-providers-payers.jpg", caption: "图 11：医疗健康 AI 市场地图——医疗机构与支付方全景", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.12" },
      { src: "assets/2026-11/reports/menlo-healthcare/12-procurement-cycles.jpg", caption: "图 12：医疗 AI 采购周期回升至 10–11 个月（健康系统 +52%，门诊 +128%）", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.14" },
      { src: "assets/2026-11/reports/menlo-healthcare/13-domain-specific-ai-adoption.jpg", caption: "图 13：实施领域专用 AI 的医疗机构比例一年内翻倍（22% → 42%）", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.15" },
      { src: "assets/2026-11/reports/menlo-healthcare/14-payers-attention-vs-spend.jpg", caption: "图 14：支付方在治理组织上高度关注 AI，但外部支出仅为医疗机构的 1/19", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.16" },
      { src: "assets/2026-11/reports/menlo-healthcare/15-payers-respond-to-provider-coding.jpg", caption: "图 15：医疗机构 AI 编码推高理赔成本，85% 支付方计划用 AI 对抗 AI", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.17" },
      { src: "assets/2026-11/reports/menlo-healthcare/16-prior-auth-payer-priority.jpg", caption: "图 16：事先授权以 82%（同比 +23 个百分点）成为支付方首要 AI 优先级", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.18" },
      { src: "assets/2026-11/reports/menlo-healthcare/17-page19-chart.jpg", caption: "图 17：支付方 AI 优先级完整排序高清原图（PDF 第 19 页）", sourceUrl: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/", page: "P.19" }
    ],
    sections: [
      {
        heading: "从后台文书走向实验台与病床边",
        paragraphs: [
          "医疗健康以 $3.7B（同比 2.5×）稳居垂直 AI 第一大市场，单行业规模即超过去年全部垂直 AI 总和。结构上，医疗机构占 $2.85B（77%），制药占 $700M（19%），支付方仅 $150M（4%）。",
          "不同于全行业 76% 支出流向通用模型，医疗健康受重监管、数据孤岛与复杂系统集成影响，50% 支出流向行业专用应用（AI 原生 33% + 现任软件附加 17%）。"
        ],
        figureRefs: [0, 1, 2]
      },
      {
        heading: "生物突破：制药从试点进入规模化生产",
        paragraphs: [
          "生命科学成为增速最快板块：43% 的生命科学企业已规模化运行 AI（去年仅 12%），其中药企达 51%、生物技术公司 35%。外部药物发现支出（模型、工作框架与实验数据）跃升至 $600M，生态由专用生物模型（Chai Discovery、Isomorphic Labs）、科研工作框架（Benchling、Edison）与实验室闭环数据公司共同构成。",
          "通用前沿实验室也在大举切入：Anthropic 推出 Claude Science 并已覆盖全球前十药企中的九家；OpenAI 发布 GPT-Rosalind 并收购 Orchestra Bio。84% 的研发负责人预期未来 3–5 年新项目可缩短至少一年，但在首批 AI 发现药物走完临床获批前，这类预期仍将持续存在争议。"
        ],
        figureRefs: [3, 4, 5, 6]
      },
      {
        heading: "医疗机构：病历记写帝国反击，创新向患者靠近",
        paragraphs: [
          "纯病历转录已走向商品化：各大电子病历厂商均内置记写功能，Microsoft Dragon Copilot 与 Epic 拿下了 2026 年新增记写支出的 68%，把现任厂商份额从 33% 推升至 46%，迫使 Abridge、Heidi 等初创向实时事先授权与编码计费延伸。",
          "增长最快的机会正在远离电子病历核心、向患者端移动：临床副驾驶增 5.5× 至 $550M（OpenEvidence 占 64% 收入），患者互动与前台增 4.5× 至 $450M。越靠近患者导诊与事先授权，医疗机构越倾向采购第三方 AI 而非绑定原有电子病历厂商。"
        ],
        figureRefs: [7, 8, 9, 10, 11]
      },
      {
        heading: "采购周期回归 10–11 个月，系统比选取代尝鲜",
        paragraphs: [
          "医疗 AI 采购已从去年的快速试点回归严谨的传统采购节奏：大型健康系统平均成交周期从 6.6 个月拉长至 10.0 个月，门诊机构从 4.7 个月拉长至 10.7 个月。退伍军人事务部评估超 150 家厂商并试点 11 个月后才定标。",
          "采购变慢并未拖累渗透，实施领域专用 AI 的医疗机构比例一年内从 22% 升至 42%，但胜负关键正从单点演示转向严谨的临床评测体系与多用例扩展能力。"
        ],
        figureRefs: [12, 13]
      },
      {
        heading: "支付方滞后，但正被医院编码 AI 逼入“用 AI 对抗 AI”",
        paragraphs: [
          "支付方在内部委员会和战略规划上最为积极，但外部采购支出仅 $150M（只有医疗机构的 1/19）。然而 43% 的支付方（大型支付方达 57%）表示，医院采用 AI 文档与编码工具已直接推高了 2026 年的理赔支出。",
          "在成本倒逼与监管强制时限（2027 年 1 月电子化事先授权）双重推动下，85% 的支付方计划投资 AI 用于事先授权、利用管理与理赔校验，事先授权以 82% 成为首要优先级，也给 Yuzu Health、Arlo 等 AI 原生保险挑战者打开窗口。"
        ],
        figureRefs: [14, 15, 16, 17]
      }
    ],
    chinaContextTitle: "前沿动向与国内对照",
    chinaContext: [
      { label: "头部实验室深度绑定药企", text: "Anthropic 推 Claude Science（覆盖前十药企中的九家）、OpenAI 推 GPT-Rosalind 并收购 Orchestra Bio，垂直平台密集签下跨国管线。" },
      { label: "国内突破口在研发与出海", text: "院内临床受限于系统封闭与医保口径，国内商业化更易在创新药研发、CXO 提效与出海管线率先跑通。" }
    ],
    sources: [
      { label: "Menlo Ventures 医疗 AI 报告原文", url: "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/" },
      { label: "Menlo 官方发布帖", url: "https://x.com/MenloVentures/status/2124947770268340566" }
    ]
  },
  {
    id: "b3",
    code: "B3",
    cluster: "Agent 与新分发",
    publishDate: "2026-11-23",
    org: "a16z · 2026.11",
    reportTitle: "Welcome to the B2A Economy · How to Win Bots and Influence Purchases",
    reportUrl: "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents",
    title: "B2A 代理商业经济与赢得 Agent 客户",
    quote: "商业入口正从面向人类用户转向面向 AI 代理：当代理能替消费者走完浏览、比价到下单全流程，机器可读的产品信息、透明总账与免登录结账成为新的流量入口。",
    editorNote: "相比首篇概念宣言，11 月 23 日实证续篇更有增量：默认推荐 73% 重叠、单个 Agent 平均仅浏览 3 个商品页、折扣超 50% 反遭规避、强制登录 100% 终止交易。同时需注意样本来自合作方测试集，消费数据未含亚马逊。",
    bullets: [
      "代理推荐高度趋同：商品被单个 AI 代理推荐后，被其他代理同步推荐的概率达 73%，近四分之一场景四大代理首选完全一致。",
      "支付摩擦决定生死：支持访客结账的商户 81% 可走到支付末尾，强制登录失败率 100%；综合平台与多品牌零售拿走 55% 份额。"
    ],
    chartType: "a16zB2A",
    chartCaption: "a16z《Welcome to the B2A Economy》及续篇《How to Win Bots》（2026 年 11 月）",
    sections: [
      {
        heading: "平台迁移信号：互联网的一线客户正在从人变成 Agent",
        paragraphs: [
          "a16z 在 11 月 10 日首篇中提出，互联网主要流量已由 AI 代理构成。类似 Web 与移动端既改变能力又重塑分发，AI 在能力上超预期、但分发改造才刚刚启动：Shopify 2026 年一季度来自 AI 的到店流量同比增 8 倍、订单增近 13 倍；8 月至 10 月代理浏览器流量激增 8 倍。",
          "编程领域已提前演练了 B2A 逻辑：超 40% 的 GitHub PR 由 Agent 起草，Supabase 逾 60% 与 Neon 80% 的新数据库由 AI 自动创建，Stripe 约 70% 的 CLI 请求来自 Agent，Vercel 代理触发部署一年增长 28 倍。"
        ]
      },
      {
        heading: "法则一与二：赢在细分场景，并让产品页“机器可读”",
        paragraphs: [
          "在 11 月 23 日续篇中，a16z 联合 The Prompting Company 对四大代理进行了超 1.1 万次实测。结果显示宽泛请求下 Agent 选项集极窄（Muse 浏览外部网页时平均只看 3 个商品页），导致推荐高度重叠（73% 重合率）。想打破默认，必须卡位具体细分需求——如通用吹风机推荐中 Shark 胜率 91%，但用户一旦提到细软发质或高频日常使用，Dyson 胜率立刻翻升至 51%–88%。",
          "与依赖媒体评测的传统搜索不同，Agent 会直接抓取一手产品页和文档来核对价格、限制与接口。测试中 Dots 选图像工具时，因 Midjourney 缺少通用 API 且禁止自动化而直接放弃，转选提供完整 API 与官方 MCP 的 Ideogram。"
        ]
      },
      {
        heading: "法则三：Agent 是冷静的总账优化器，同时存在低价信任红线",
        paragraphs: [
          "Agent 会把运费、订阅锁定期、退货政策与保修一并计入总成本：价格相同时，86% 的测试选退货政策更好的卖家；域名商 Porkbun 凭借透明无首年陷阱的定价，在 Agent 交易笔数中排科技类第一，超过体量大数倍的 GoDaddy。",
          "但低价并非万能：在 275 次真实店铺对照中，72% 的时候 Agent 宁愿花更高价格选更可信的授权卖家；低于 10% 的折扣毫无吸引力，而超过 50% 的异常折扣反而会触发风险警报被直接避开。"
        ]
      },
      {
        heading: "法则四与五：各代理偏好迥异，聚合器与免登录结账成胜负手",
        paragraphs: [
          "不同代理因防爬机制、自有目录与商业合作呈现迥异偏好：亚马逊结账测试中仅 Grok Bot 每次可达购物车；Muse 会优先检索自有商品目录并高频指向沃尔玛与百思买；Instinct 则极看重退换货条款并常质疑表面评分。",
          "在 YipitData 统计的 Top 50 商户中，55% 支出流向综合平台、聚合器与多品牌零售商（旅游类 Expedia、Booking 居前）。结账是最后一道生死线：提供访客结账时 81% 的任务能走到支付尾声，而强制登录账号会导致 100% 提前中断，正推动 Stripe Link、Shop Pay、ChatGPT Wallet 等代付钱包协议加速成型。"
        ],
        callout: "消费级 Agent 市场地图同步发布（Olivia Moore 应用地图 + Justine Moore 配套基础设施地图），涵盖支付、身份反欺诈、通信与目录协议全层。"
      }
    ],
    postCommentaries: [
      {
        type: "blog",
        author: "Daveed Benjamin (Meta-Layer Initiative)",
        date: "2026-11-29",
        title: "买方问责盲区：当代理签约零售商，谁保证它仍站在消费者一边？",
        url: "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents",
        stance: "质疑利益对齐",
        points: [
          "指出原文预期代理与零售商签约会强化推荐偏好、且 Muse 从自有目录起步，这直接触及 B2A 的买方问责难题。",
          "呼吁建立透明购物规则与可审计机制，让委托下单的用户能看清并设定代理的选择边界。"
        ]
      },
      {
        type: "blog",
        author: "Sumus AI",
        date: "2026-11-26",
        title: "协作软件的机器可读页面不仅要写价格，还要写清团队权限与审批边界",
        url: "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents",
        stance: "产品设计补充",
        points: [
          "认为当前 B2A 优化偏重单人下单，但企业协作软件需要向 Agent 明确暴露“队友能否核验来源、接续任务或审批外部动作”。"
        ]
      }
    ],
    chinaContextTitle: "超级 App 生态对照",
    chinaContext: [
      { label: "围墙花园由平台主导入口", text: "欧美独立站靠免登录接口承接 B2A；国内强登录超级 App 生态下，代理交易入口大概率由平台自建或官方协议开放。" },
      { label: "C 端转向导购与原生广告", text: "美消费者仅 ~4.5% 为 AI 订阅付费（前 1% 年支出超 $900），倒逼消费级 AI 向导购抽佣与广告延伸。" }
    ],
    sources: [
      { label: "a16z: Welcome to the B2A Economy", url: "https://a16z.com/welcome-to-the-b2a-economy/" },
      { label: "a16z: How to Win Bots (续篇)", url: "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents" },
      { label: "a16z 消费级 Agent 应用地图 (Olivia Moore)", url: "https://x.com/omooretweets/status/2120943470345150484" },
      { label: "a16z 配套基础设施地图 (Justine Moore)", url: "https://x.com/venturetwins/status/2122393155576426565" }
    ]
  },
  {
    id: "b4",
    code: "B4",
    cluster: "医疗与生命科学",
    publishDate: "2026-02-26",
    org: "a16z 医疗 & 红杉 Sequoia",
    reportTitle: "Infinite Healthcare · Services: The New Software",
    reportUrl: "https://a16z.com/infinite-healthcare-whats-it-worth/",
    title: "信息层趋零与按结果交付",
    quote: "AI 正把信息处理成本压向零；下一代头部公司将用软件级效率直接交付医疗、法务与工程结果，切入远大于传统软件的专业服务外包市场。",
    editorNote: "a16z 长文与 11 月 Menlo 医疗报告正好互补：Menlo 回答今天谁在花钱，a16z 回答当供给不再稀缺时该如何重塑定价单位。文中宏观财政节省为作者推演，阅读时需与已实现政策效果区分。",
    bullets: [
      "a16z（医疗）：信息咨询趋于低价无限接入，按项目收费仅留给稀缺线下操作，商业模式沿按任务、按工作流、按病程、按患者四档演进并叠加按结果挂钩。",
      "红杉（企业服务）：AI 直接交付专业工作结果，正切入约 10 倍于传统软件规模的外包服务市场。"
    ],
    chartType: "pricingAndServices",
    chartCaption: "a16z《Infinite Healthcare》· Sequoia《Services: The New Software》",
    sections: [
      {
        heading: "翻转医疗稀缺逻辑：供给扩张不是失控，而是配置重构",
        paragraphs: [
          "医疗是少数把“用量上升”视为失败的行业，根源在于医生供给昂贵且稀缺，在传统按次计费体系下，消费量上升直接等于总医疗费用失控。a16z 认为 AI 正在把临床评估、影像初筛、分诊与随访等信息工作的边际成本压向零。",
          "参照电信从按分钟收费转向无限流量、音乐从按首付费转向流媒体订阅的演进规律（杰文斯悖论），医疗行业同样应将信息层与实体手术操作剥离：对信息层提供极低成本的持续接入，把按次收费留给真正稀缺的线下诊疗与手术。"
        ]
      },
      {
        heading: "面向丰裕供给的四档医疗 AI 定价谱系",
        paragraphs: [
          "a16z 总结出医疗 AI 正在实践的四类商业模式，且任意模式均可叠加“按临床结果（Per Outcome）”分成："
        ],
        bullets: [
          "按任务（Per Task）：单项 AI 诊断或分析按固定费率报销（如 Valar Labs 癌症组织病理分析申请独立报销编码），以精准诊断省去昂贵无效治疗。",
          "按工作流（Per Workflow）：多步骤亚临床任务打包定价（如 Hippocratic AI 语音代理完成预问诊、体检预约与随访），产能可按需弹性扩缩。",
          "按病程（Per Episode）：在特定治疗周期内按患者收取固定月费并对总成本共担风险（如 Thyme Care 负责肿瘤患者全周期导航与分诊）。",
          "按患者（Per Patient）：按人头收取固定订阅年费或月费，鼓励患者不限次咨询与持续健康监测（如 Counsel Health 结合个性化医疗 AI 与按需执业医师把关）。"
        ]
      },
      {
        heading: "从工具软件到“服务即软件”的跨行业共鸣",
        paragraphs: [
          "这一定价转型在红杉《Services: The New Software》中得到跨行业呼应：传统软件只卖效率工具，而 AI 代理让企业能够以接近软件的边际成本，直接交付法律审查、财务审计、IT 运维与慢病管理等完整服务结果。",
          "真正的制度阻力在于支付方博弈——在按项目付费惯性下，支付方短期内往往先收紧准入审核，而非主动改签按人头或按结果合约，这也是落地周期的关键变量。"
        ]
      }
    ],
    chinaContextTitle: "国内支付约束与本月资金印证",
    chinaContext: [
      { label: "医疗支付更贴近商保", text: "国内公立医院以医保按病种打包为主，按人头订阅与结果付费短期更易落地商保慢病管理与特药服务。" },
      { label: "高客单壁垒决定毛利", text: "国内初级人力外包单价较低，简单替代人力利润薄，本月海外大额资金亦全面向研发自动化与推理基础设施集中。" }
    ],
    sources: [
      { label: "a16z: Infinite Healthcare", url: "https://a16z.com/infinite-healthcare-whats-it-worth/" },
      { label: "Sequoia: Services: The New Software", url: "https://sequoiacap.com/article/services-the-new-software" }
    ]
  },
  {
    id: "b5",
    code: "B5",
    cluster: "前沿技术路径",
    publishDate: "2026-11-19",
    org: "Google DeepMind Institute · 2026.11",
    reportTitle: "What comes after AGI? From AGI to Superintelligence",
    reportUrl: "https://institute.deepmind.com/essays/what-comes-after-agi/",
    title: "Google DeepMind 论 AGI 之后的四条路径",
    quote: "通用智能是一条连续谱而非终点线；即便前沿能力放缓，硬件、算法与投资复利也会驱动认知工业化，而通往超智能存在四条并行路径，单一算力管制难以阻断总体演进。",
    editorNote: "文章基于 DeepMind 6 月 61 页技术报告《From AGI to ASI》，对科研读者的核心价值在于把认知工业化、多 Agent 扩展定律、递归自我改进（RSI）的评测瓶颈以及单点管制引发的“能力积压（overhang）”清晰拆解。",
    bullets: [
      "认知工业化：硬件（1.5×/年）× 算法效率（3–6×/年）× 硬件投入（2.5×/年）叠加使有效算力年增 10× 以上，固定基准推理价格自 2023 年起年降超 13×。",
      "四条并行跃迁路径：扩展模型与数据、技术范式转移、多 Agent 群体协同、递归自我改进（RSI）；其中 RSI 将率先在数学证明等可自动验证领域跑通。"
    ],
    contentType: "memo",
    sections: [
      {
        heading: "通用智能的连续谱：人类水平只是中间节点",
        paragraphs: [
          "DeepMind 研究科学家 Tim Genewein 在 11 月 19 日随笔中指出，通用智能是一条连续谱，人类水平 AGI 只是谱上的一个点。人工通用超智能（ASI）意味着在几乎所有人类关心的认知领域，用更少时间和资源持续超越大型人类专家团队（而非仅在围棋或蛋白折叠等窄域胜出）。",
          "虽然复杂系统（气候、免疫、人类社会）存在物理与复杂度硬极限，但从当前 AI 到理论极限之间的广阔区间几乎尚未绘制，建立严格的进度追踪与评测体系迫在眉睫。"
        ]
      },
      {
        heading: "认知工业化：即便前沿停滞，量变仍将重塑经济",
        paragraphs: [
          "过去十年，三大复利因子推动全球有效算力存量至少每年增长 10 倍：硬件制造改进（约 1.5×/年）、训练与推理算法效率提升（每年 3–6×）、计算硬件投入扩张（约 2.5×/年）。Epoch 研究亦显示，2023 年以来在固定基准达标的消费价格每年下降超 13 倍。",
          "数字智能具备人类不具备的五大物理优势：处理速度持续加快、超大工作记忆、基底独立可迁移、含经验状态的瞬时无损复制，以及群体间高带宽直接共享学习信号。即便冻结前沿能力，将现有水平在速度与规模上放大千倍至十亿倍，也足以引发知识工作的全面工业化。"
        ]
      },
      {
        heading: "从 AGI 到 ASI 的四条技术路径",
        paragraphs: [
          "纯粹堆量无法补齐缺失的底层认知能力（“十万名托勒密天文学家开会也发现不了广义相对论”），报告梳理了四条并行的能力跃迁路径："
        ],
        bullets: [
          "1. 扩展模型与数据：继续沿训练与测试时算力定律推进，但正面临人类高质量数据耗尽（转向仿真与 RL 交互生成）、大模型变慢制约思维链、以及电力芯片物理天花板三重瓶颈。",
          "2. 技术范式转移：当前大语言模型在持续学习、世界模型、样本效率与原创抽象概念上仍落后人类，学界对现有范式延伸是否足够仍存深刻分歧。",
          "3. 改进多 Agent 协同：把百万级实例组织为群体智能体或虚拟经济，需要摸索“多 Agent 扩展定律”并建立防串谋、防虚假信息传播的组织机制。",
          "4. 递归自我改进（RSI）：通过代码与芯片设计优化、部署期生成高质量训练数据、以及群体角色特化三种机制实现自我迭代；但核心瓶颈在于超人类区间的自动验证反馈——缺乏可靠验证就会退化停滞。"
        ]
      },
      {
        heading: "多路径叠加与单点管制的“能力积压”风险",
        paragraphs: [
          "由于四条路径相互叠加而非互斥，若一条受阻，商业与地缘竞争会迅速把资源推向其他路径。作者明确警示：仅限制单一环节（如训练算力上限）不足以阻止总体进步，反而可能造成“能力积压（overhang）”——一旦被压制的单一瓶颈被突破，积蓄的其他维度进步将引发突然、陡峭的能力跳跃。"
        ],
        callout: "原文明确承认：通往 ASI 所需的具体规模无法靠现有标度律自信外推，多 Agent 扩展定律与 RSI 是否会失控仍是高度开放的经验科学问题。"
      }
    ],
    postCommentaries: [
      {
        type: "media",
        author: "Computing.net & Hacker News 讨论",
        date: "2026-11-22",
        title: "产业与技术社区聚焦“算力封顶难阻进步”与当前模型推理短板",
        url: "https://computing.net/google-deepmind-researcher-says-compute-caps-alone-won-t-stop-ai-progress/",
        stance: "多方讨论",
        points: [
          "技术媒体重点关注“单点限制训练算力无法阻断进步且可能引发 overhang”对当前出口管制政策的直接含义。",
          "Hacker News 部分研究者则质疑当前大模型距离真正的持续学习与因果推理仍有距离，提醒避免把远景推演当成既成事实。"
        ]
      }
    ],
    chinaContextTitle: "对国内技术路线的启示",
    chinaContext: [
      { label: "四条路径中的非堆卡筹码", text: "在物理算力受限条件下，推理效率优化、可验证环境的 RL 合成数据与多 Agent 系统协同，是国内实验室最有弹性的追赶杠杆。" },
      { label: "评测与验证基础设施前置", text: "科研与工程团队需提前建设面向数学、代码、科学仿真等可自动验证领域的高保真评测闭环，决定下一代自我改进上限。" }
    ],
    sources: [
      { label: "DeepMind Institute 随笔原文", url: "https://institute.deepmind.com/essays/what-comes-after-agi/" },
      { label: "底层技术报告 From AGI to ASI (arXiv)", url: "https://arxiv.org/abs/2606.12683" }
    ]
  },
  {
    id: "b6",
    code: "B6",
    cluster: "中国大模型格局",
    publishDate: "2026-11-03",
    org: "Startup Research · 2026.11",
    reportTitle: "中国 LLM 讨论纪要（附 Winter Research 逐条核验）",
    reportUrl: "https://x.com/indigox/status/2118196026959863882",
    title: "中国 LLM 讨论纪要与反蒸馏争议",
    quote: "反蒸馏抬高追赶成本、闭源旗舰价格下探打破“提参提价”逻辑、算力稀缺使国内价值更向算力层倾斜——这份匿名纪要构成了一份尖锐的风险清单，需与逐条核验并读。",
    editorNote: "本篇系无记名讨论纪要（经 @indigox 转发引发广泛传播），并非经审计行业普查。完整阅读器将纪要六大板块观点与 Winter Research 逐条核验、X 社区高信息量反驳并列呈现，避免把单一空头视角当成终局结论。",
    bullets: [
      "纪要核心空头逻辑：海外反蒸馏趋严加上模型参数跨向 5–10T，使单纯跟蒸变贵变难；同时海外闭源模型降价下探，挤压国产模型提价空间。",
      "核验与反驳（Winter Research）：确认反蒸馏趋严属实，但「蒸馏成本暴涨 5–20 倍」「国产模型无长期价值」缺乏公开底稿与严密推演，应作为风险假设而非定论。"
    ],
    contentType: "memo",
    sections: [
      {
        heading: "一、反蒸馏趋严与国产追赶路径受阻",
        paragraphs: [
          "纪要认为海外头部实验室近期大幅加强反蒸馏（订阅与非定向 API 普遍限流或降级，第三方云商亦出现封号潮），使短期蒸馏成本大幅上升，而拆题拼接、合成数据等替代方法效果均弱于直接蒸馏。",
          "更深层的瓶颈在算力与方向：海外前沿模型参数迈向 5–10T，小规模学生模型难以吸收大容量老师模型能力；同时前沿探索正从易验证的编程转向空间理解、桌面操控、视频与封闭式 AI 制药，反向提取数据的难度急剧上升。"
        ]
      },
      {
        heading: "二、递归自我改进（RSI）与中美算力代差",
        paragraphs: [
          "纪要估算国内单家可用等效 Blackwell 算力在一万到数万张量级，而海外单家前沿实验室明年训练算力或向 4–6GW 迈进。若反蒸馏叠加海外率先跑通 RSI，中美代差可能从过去的 3–4 个月拉长至 12 个月乃至 18–24 个月。",
          "讨论指出 RSI 的核心瓶颈是结果验证（verification）——编程靠编译和测试闭环，空间智能可能借助老游戏完整物理引擎，而营销与商业场景则受限于真实线上反馈闭环。"
        ]
      },
      {
        heading: "三、国内格局三类分化与算力层溢价",
        paragraphs: [
          "与美国利润高度集中在头部模型层不同，纪要认为国内模型玩家多、同质化高而高端卡稀缺，导致国内算力层的利润占比远高于海外；且国内高端卡获取成本显著高于海外，压缩了独立模型公司的毛利率。",
          "纪要将国内玩家分为三类：有主业与资本优势的云大厂（阿里、字节）、获产业与主权力量支撑的 DeepSeek，以及纯商业化独立模型公司（智谱、Kimi、MiniMax），认为第三类在算力与融资双重挤压下将面临残酷出清。"
        ]
      },
      {
        heading: "四、海外闭源低价化打破“参数提升 + 提价”逻辑",
        paragraphs: [
          "过去闭源做高端、开源做低价的分层格局正在松动。随着新一代硬件带来单卡吞吐 3–4 倍提升，海外前沿厂商开始积极下探平价档位，动摇了国产模型靠提升参数并向海外高价看齐的商业叙事；合规要求严格的国内客户、私有化部署与可微调能力成为剩余护城河。"
        ]
      },
      {
        heading: "五、下一个大场景（AI 制药）的乐观派与谨慎派",
        paragraphs: [
          "讨论围绕 2028 年算力需求能否支撑数万亿资本开支展开，AI 制药被视为重要押注，但医药界嘉宾提出尖锐反驳：药物研发受反摩尔定律与靶点稀缺制约，AI 加快分子筛选后，真正瓶颈将转移到湿实验、动物实验与临床入组等物理环节，短期增量价值可能更多落在 CXO/CDMO 与实验资源端，而非纯算力消耗。"
        ]
      },
      {
        heading: "六、云市场分成的现实天花板",
        paragraphs: [
          "尽管部分国产开源模型已上架 AWS Bedrock（分成比例约 10%–15%），但纪要指出云市场约九成调用量仍集中在海外闭源旗舰，剩余份额由多家开源模型平分，短期难以对冲高额研发与算力投入。"
        ],
        callout: "阅读边界：上述六节忠实还原纪要原观点，文中多处倍数、单日开销与终局断言系匿名访谈转述，未经独立审计，务必结合下方核验与反驳意见交叉研判。"
      }
    ],
    postCommentaries: [
      {
        type: "report",
        author: "Winter Research",
        date: "2026-11-03",
        title: "中美 LLM 调研 56 条观点逐条核验：适合作为风险清单，不宜直接作投资定论",
        url: "https://app.winterresearch.com/b/home/china_us_llm_survey_review_1103",
        stance: "系统核验纠偏",
        points: [
          "对纪要 6 大主题 56 条复合观点逐条复核，判定为完全正确的比例较低，多数属于部分正确、无法验证或主观外推。",
          "确认反蒸馏趋严有事实支撑（Anthropic 确曾披露封禁违规账号并降低可提取推理量），但「成本暴涨 5–20 倍」无公开底稿，从「追赶更难」直接跳到「国产模型无长期价值」存在明显逻辑跳跃。",
          "指出 AI 制药部分存在事实偏差（例如称只有合作药企能用，与前沿实验室面向科研人员的开放计划不完全相符）。"
        ]
      },
      {
        type: "x",
        author: "EnochForest",
        handle: "@EnochForest",
        date: "2026-11-06",
        title: "不要被“蒸馏有罪论”绑住，策略是在约束下的动态最优化",
        url: "https://x.com/EnochForest/status/2118613186656280697",
        stance: "反驳终局论",
        points: [
          "认为能在有限资源下跑通高效蒸馏策略的团队，在规则变化后同样会快速转向下一代数据与训练路线，不能静态外推其失去竞争力。"
        ]
      },
      {
        type: "x",
        author: "iDeani & Grok9527",
        handle: "@iDeani / @Grok9527",
        date: "2026-11-07",
        title: "师生模型规模差与高质量数据稀缺才是真约束",
        url: "https://x.com/iDeani/status/2119066034498126005",
        stance: "技术维度拆解",
        points: [
          "@iDeani 质疑纯费用涨幅本身并非致命问题，国内更核心的短板在于高质量非公开训练数据。",
          "@Grok9527 认同容量差比费用更关键，但也指出「差距扩至 12 个月」的前提是海外前沿预训练规模仍能持续顺畅扩张。"
        ]
      },
      {
        type: "x",
        author: "lujunnanm & clarksu",
        handle: "@lujunnanm / @clarksu09699061",
        date: "2026-11-09",
        title: "预训练底子与算力并行实验线数是真观察，但须警惕纪要幸存者偏差",
        url: "https://x.com/lujunnanm/status/2119607748841386055",
        stance: "方法论提醒",
        points: [
          "认同算力受限直接制约团队能同时开启的实验线数量，会在反蒸馏后放大预训练功底差异。",
          "同时提醒匿名买方纪要往往自带悲观情绪与幸存者偏差，必须与开源调用量、商业收入等硬数据交叉核验。"
        ]
      }
    ],
    chinaContextTitle: "对研讨会的核心价值",
    chinaContext: [
      { label: "剥离情绪、保留可验证机制", text: "反蒸馏成本抬升、闭源平价化对商业化逻辑的冲击、以及算力决定实验并行度，是值得持续跟踪的三条真变量。" },
      { label: "结合实证数据平衡视角", text: "对照 Menlo 报告「中国开源模型占海外开源支出 89%」的硬数据，国产模型出海与本土场景并非单边下行，竞争正从低价替代转向工程与垂直闭环。" }
    ],
    sources: [
      { label: "@indigox 转发原帖", url: "https://x.com/indigox/status/2118196026959863882" },
      { label: "Winter Research 逐条核验", url: "https://app.winterresearch.com/b/home/china_us_llm_survey_review_1103" },
      { label: "纪要全文转载镜像", url: "https://www.aitntnews.com/newDetail.html?newId=31019" }
    ]
  },
  {
    id: "b7",
    code: "B7",
    cluster: "高价值播客",
    publishDate: "2026-11-27",
    org: "11 月精选一线访谈 · 6 期",
    reportTitle: "Odd Lots · Sourcery · 20VC · Tape Out · Latent Space",
    title: "11 月高价值播客观点索引",
    quote: "围绕算力金融化、GPU 租金信号失真、非冯·诺依曼低能耗芯片、训练数据采购定价与国产算力政策张力，精选 11 月六期一线操盘手深度对话。",
    editorNote: "以下 6 期节目均来自本月已入库的一手访谈整理，涵盖算力定价、资本开支、芯片架构、数据供应链与中国半导体政策五大视角，点击标题可直达官方音频或视频页。",
    contentType: "podcast-index",
    episodes: [
      {
        show: "Bloomberg Odd Lots",
        date: "2026-11-19",
        title: "人工智能最被看好的那张 GPU 租金图有什么问题？",
        guests: "Stanley Lee (Liquid Compute CPO)、Paul Kedrosky",
        url: "https://omny.fm/shows/odd-lots/this-is-the-problem-with-ais-most-bullish-chart",
        takeaways: [
          "拆解常被用作看多证据的 GPU 租金上涨图：现货价格偏高并不等同于终端需求转强，很大一部分可能源于租户拿不到长期低息融资而被迫挤进即期市场。",
          "把租金指数、贷款成数、客户预付款与显卡残值假设放进同一条信用链条，指出终端应用收入体量仍是整个基建回本的终极锚。"
        ]
      },
      {
        show: "Sourcery",
        date: "2026-11-20",
        title: "Altimeter 看 Anthropic 上市与资本开支大周期",
        guests: "Apoorv Agrawal (Altimeter)",
        url: "https://podcasters.spotify.com/pod/show/sourcery/episodes/Anthropics-2T-IPO-Altimeters-Apoorv-Agrawal-on-OpenAI--SpaceX--Google-e3sfj1o",
        takeaways: [
          "按“先芯片、后基础设施、再应用”的技术超级周期框架，判断当前 AI 基建投入仍处前半程。",
          "按其独立估算的 2027 年收入，把 Anthropic 上市前后 1.5–2 万亿美元估值框定在 11–14 倍前瞻收入，认为属于基本面驱动而非纯题材泡沫。"
        ]
      },
      {
        show: "20VC",
        date: "2026-11-21",
        title: "算力现状：Ornn 谈 GPU 基准定价与新兴算力云杠杆风险",
        guests: "Kush Bavaria (Ornn 联合创始人兼 CEO)",
        url: "https://www.youtube.com/watch?v=3ZkDiDrxDeY",
        takeaways: [
          "详解如何将 GPU 小时打造成类似布伦特原油的标准化交易基准与远期期货，并指出算力贷方可能成为算力期货最早的机构交易者。",
          "剖析新兴算力云在高杠杆与显卡快速贬值下的残值敞口，认为算力二级转租与对冲工具将成为下一阶段基础设施标配。"
        ]
      },
      {
        show: "Bloomberg Odd Lots",
        date: "2026-11-21",
        title: "AI 如何倒逼中国重塑半导体与算力产业政策",
        guests: "Kyle Chan (Brookings 研究员)",
        url: "https://omny.fm/shows/odd-lots/how-ai-is-forcing-china-to-reshape-industrial-policy",
        takeaways: [
          "分析国产 AI 芯片追赶英伟达时卡在先进晶圆产能、光刻设备与高带宽内存（HBM）的具体瓶颈。",
          "点出国内 AI 企业追求短期最强算力与政策追求供应链自主之间的张力，以及技术追赶成功与二级市场投资回报之间的错位。"
        ]
      },
      {
        show: "Tape Out (SemiAnalysis)",
        date: "2026-11-24",
        title: "Naveen Rao 谈一台试图超越生物能效的下一代芯片",
        guests: "Naveen Rao (Unconventional AI 创始人；原 Nervana、MosaicML)",
        url: "https://www.youtube.com/watch?v=FBtUWwlaBoY",
        takeaways: [
          "认为全球计算已首次撞上能源硬约束，未来芯片的核心指标不再是峰值算力而是“每 token 焦耳”，存算分离的传统通用架构越来越不划算。",
          "分享通过稀疏性、局部性设计及数模融合思路，探索将任意通用模型蒸馏到专用低能耗硬件的新范式（嘉宾称尚处实验与快速流片阶段）。"
        ]
      },
      {
        show: "Latent Space",
        date: "2026-11-27",
        title: "一线揭秘：前沿大模型实验室如何采购与定价训练数据",
        guests: "Gabe Greenberg (G2i 创始人兼 CEO)",
        url: "https://www.youtube.com/watch?v=lCtMq8jegvo",
        takeaways: [
          "还原前沿实验室买数据的真实流程：跳过漫长招标直接做数百万美元试点，按行业专家平均处理时长计价。",
          "透露新趋势正从人工标注转向构建强化学习任务环境，甚至直接收购传统企业与倒闭创业公司的原始业务档案数据。"
        ]
      }
    ],
    sources: [
      { label: "Bloomberg Odd Lots", url: "https://www.bloomberg.com/oddlots" },
      { label: "Latent Space", url: "https://latent.space/p/inside_the_ai_training_data_market_gabe_greenberg_g2i/" },
      { label: "20VC (YouTube)", url: "https://www.youtube.com/watch?v=3ZkDiDrxDeY" },
      { label: "SemiAnalysis Tape Out", url: "https://www.youtube.com/watch?v=FBtUWwlaBoY" }
    ]
  }
];
