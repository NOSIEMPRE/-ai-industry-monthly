window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.funding = window.MONTHLY_DATA.funding || {};

window.MONTHLY_DATA.funding.overview = {
  id: "c1",
  code: "C1",
  period: "2026-11-28 至 12-07 · 12 月上旬重点更新",
  ribbonChartType: "c1SummaryRibbon202612",
  title: "12 月上旬全球 AI 投融资总览",
  verdict: "12 月首周一级市场火力空前集中：海外百亿美元级资金聚焦已跑出十亿美元级收入的编程智能体与推理运营层，而 AI 网络安全以密集大额融资与并购成为本月增速最陡的独立赛道。国内大额交易由国资基金与产业链资本主导，资金向具身整机、上游芯片与开源基础设施聚焦。",
  usChartTitle: "海外 12 月上旬重点股权与并购分布",
  cnChartTitle: "中国 11 月底至 12 月上旬重点融资分布",
  kpis: [
    { value: "74%", label: "Crunchbase 11 月全球创投 AI 占比（$37B / $50B）" },
    { value: "$9.6B+", label: "海外 12 月上旬监测重点股权融资与并购（12 笔）" },
    { value: "5 笔", label: "海外 12 月上旬直接涉及 AI 网络安全与代码安全大单" },
    { value: "具身·芯片·开源", label: "国内 12 月上旬国资与产业资本核心流向" }
  ],
  waterTemp: [
    {
      sector: "AI 网络安全",
      delta: "密集爆发 ↑↑",
      tone: "hot",
      note: "一周内连落 **Aikido $3.7 亿**（10 个月估值翻 4 倍至 $40 亿）、**Method $1.4 亿**、**Mint $3,500 万**及 **F5 $7 亿收购 Zenity**，叠加 Cognition 把 20% 会话切入软件安全。"
    },
    {
      sector: "AI 编程与推理运营层",
      delta: "超额吸金 ↑↑",
      tone: "hot",
      note: "资本只给跑出硬增速的头部平台开出超大规模支票：**Cognition 融超 $30 亿**（ARR 破 $14 亿，估值 $780 亿）、**Baseten 融 $30 亿**（估值 $300 亿，净留存超 400%）。"
    },
    {
      sector: "自主科研与数据基建",
      delta: "高额首轮 ↑",
      tone: "hot",
      note: "Jeff Dean 等四人创立 **Discovery Loop 种子轮即获 $12 亿**，数据备份与 AI 上下文平台 **Eon 一年内估值从 $40 亿升至 $70 亿**，前苹果团队 NUVACORE 芯片 A 轮估值破 $22 亿。"
    },
    {
      sector: "中国具身、芯片与上市节奏",
      delta: "结构分化 ↔",
      tone: "split",
      note: "国内具身与端侧芯片获大额加注（智元据报数十亿元、影微创新过 10 亿元、维泛/鹿明/零次方各数亿元），同期路透报道阶跃星辰与无问芯穹暂缓港股上市筹备。"
    }
  ],
  marketWind: {
    us: [
      "**网络安全成为 12 月首周最大独立主题**：从应用层自动修补（Aikido）、国防与企业自主防御（Method）、智能体运行时管控（Zenity 并购、Mint 早期轮）到云数据韧性（Eon），资金密集押注能直接替代人工修复与拦截智能体越权的高毛利软件。",
      "**头部成长轮进入单笔 30 亿美元时代**：Cognition（7 个月估值翻 3 倍、ARR 破 14 亿美元）与 Baseten（ARR 自 F 轮翻 3 倍）证明，只要拿下企业核心生产工作流或推理运营层，一级市场仍愿给出极高估值溢价。",
      "**顶级科学家与连续创业者免验证直接获巨额弹药**：Discovery Loop（43 人获 12 亿美元种子轮）、NUVACORE（成立 8 个月估值超 22 亿美元）与 TerraFirma（前 SpaceX 团队获 2.9 亿美元 B 轮）体现资本对核心系统工程班底的前置重注。"
    ],
    china: [
      "**具身智能从单机演示转向芯片、触觉与高频场景数据**：11 月底至 12 月初，国内具身融资覆盖头部整机（智元据报数十亿元、估值超 600 亿元）、清华系量产与数据开源（零次方、鹿明各数亿元）以及上游大小脑芯片（维泛智能）与触觉传感器（猿声科技）。",
      "**端侧与开源基础设施获国资及产业方接力**：商汤系孵化的端侧 AI 芯片企业影微创新完成过 10 亿元 C 轮，开源中国完成 D 轮累计融资破 25 亿元，国家级 AI 基金与地方未来产业基金仍是主力出资方。",
      "**港股上市节奏受地方国资审查扰动**：据路透社与联合早报 12 月 5 日报道，获上海国资投资的阶跃星辰与无问芯穹已暂缓香港上市筹备，显示部分地方引导基金系项目的资本化节奏短期承压。"
    ]
  },
  synthesis: [
    {
      title: "海外 12 月上旬资金流向",
      bullets: [
        { lead: "两笔 30 亿美元超级成长轮领跑", text: "Cognition（**>$3B**，估值 $78B）与 Baseten（**$3B**，估值 $30B）合计吸走超 60 亿美元，共同特征是极高企业留存与规模化 ARR。" },
        { lead: "网络安全单周密集落地 4 笔纯网安交易", text: "Aikido Security（**$370M**）、Method Security（**$140M**）、Mint Security（**$35M**）叠加 F5 以 **$700M** 收购 Zenity，纯网安股权与并购单周合计超 **12.45 亿美元**。" }
      ]
    },
    {
      title: "中国资本与上市动态",
      bullets: [
        { lead: "具身与上游芯片维持亿元至数十亿元热度", text: "智元机器人（据报数十亿元）、影微创新（过 10 亿元）与维泛、鹿明、零次方、猿声集中落袋，资本更看重真机高频数据与自主芯片架构。" },
        { lead: "国内 AI 安全融资集中于年中大额轮次", text: "12 月上旬暂未见国内纯网安大额新披露，全年主力集中于长亭科技（5 亿元）、瑞莱智慧（7 月 B1+B2 合计数亿元）与墨云科技（下半年 B+ 轮亿元级）。" }
      ]
    },
    {
      title: "算力租金与基建融资信号",
      bullets: [
        { lead: "高端 GPU 短期租价首次出现环比松动", text: "SemiAnalysis 12 月 5 日披露，英伟达 **B300 与 GB300 租赁合约价 11 月环比降 10%**，原因在于短期算力供给恢复流动性，2027 年新增产能开始进入市场出清。" },
        { lead: "算力园区高收益债继续借巨头信用落地", text: "路透报道矿企转型商 TeraWulf 拟发约 **50 亿美元高收益债**建肯塔基园区租给 Anthropic，底层由谷歌提供信用担保支持。" }
      ]
    },
    {
      title: "12 月重点洽谈与潜在大单",
      bullets: [
        { lead: "超级独角兽估值继续抬升", text: "据媒体报道 Databricks 正洽谈以 **2,320 亿美元**投前估值融资，AI 客服公司 Decagon 以 **60 亿美元**估值试探融资并聘投行评估并购意向。" },
        { lead: "应用层马太效应加剧", text: "头部玩家高歌猛进的同时，印度 AI 编程初创 Rocket 因融资取消宣布年底清算，无壁垒应用层正快速出清。" }
      ]
    }
  ],
  sectorChart: [
    { label: "AI 编程与代码安全 (Cognition)", value: 3.0, display: ">$3.0B", region: "us" },
    { label: "AI 推理与芯片 (Baseten · NUVACORE)", value: 3.2, display: "$3.2B+", region: "us" },
    { label: "AI 网络安全融资与并购 (4 笔)", value: 1.25, display: "$1.25B", region: "us" },
    { label: "自主科研实验室 (Discovery Loop)", value: 1.2, display: "$1.2B", region: "us" },
    { label: "AI 制药并购与数据韧性 (Coefficient · Eon)", value: 0.65, display: "$650M", region: "us" },
    { label: "具身施工与新硬件 (TerraFirma · TacitAI)", value: 0.38, display: "$384M", region: "us" }
  ],
  cnMixChart: [
    { label: "具身头部整机（智元机器人 · 媒体报道）", amount: 25, display: "数十亿元" },
    { label: "端侧 AI SoC 芯片（影微创新 C 轮）", amount: 11, display: ">10 亿元" },
    { label: "开源与信创底座（开源中国 D 轮）", amount: 6, display: "累融破 25 亿" },
    { label: "具身大小脑芯片（维泛智能天使轮）", amount: 3, display: "数亿元" },
    { label: "具身本体与数据（鹿明 · 零次方）", amount: 3, display: "各数亿元" },
    { label: "具身触觉感知（猿声科技新一轮）", amount: 1.5, display: "超亿元" }
  ],
  sources: [
    { label: "AI 前沿动态追踪（12 月 1–7 日日报）", url: "https://ai-daily.ihainan.me/" },
    { label: "Crunchbase 11 月全球创投报告", url: "https://news.crunchbase.com/venture/november-2026-global-startup-funding-anthropic-ipo-numbers/" },
    { label: "TechCrunch / WSJ / Reuters 12 月交易报道", url: "https://techcrunch.com/2026/12/03/aikido-quadruples-its-valuation-to-4b-becoming-europes-most-valuable-cybersecurity-startup/" }
  ]
};
