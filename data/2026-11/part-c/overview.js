window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.funding = window.MONTHLY_DATA.funding || {};

window.MONTHLY_DATA.funding.overview = {
  id: "c1",
  code: "C1",
  title: "11 月全球 AI 投融资总览",
  verdict: "全球资金明显向两端集中：前沿实验室转向公开上市与巨头联合出资，私募新钱不再为纯参数故事买单，转而重注 AI 制药、具身自主、专用推理芯片和已跑出规模收入的按结果收费智能体。",
  kpis: [
    { value: "$148.8B", label: "11 月海外监测 ≥$100M 股权与 IPO 总额（22 笔）" },
    { value: "10 笔", label: "海外除头部模型外单笔 ≥$500M 大额轮次" },
    { value: ">$680B", label: "2026 年前 10 月 AI 算力基础设施发债规模（美联储 11 月）" },
    { value: "大模型·芯片·AI4S", label: "11 月中国重点资本与主权基金核心投向" }
  ],
  waterTemp: [
    {
      sector: "前沿基础模型",
      delta: "私募降温 · 转向公开",
      tone: "cool",
      note: "Anthropic 完成上市，OpenAI 本轮目标下调且上市推迟至 2027 年，**单靠传统私募已难以承接千亿级扩建**，国内则切换为产业巨头与国资接盘。"
    },
    {
      sector: "AI 制药与自主科研",
      delta: "环比显著升温 ↑",
      tone: "hot",
      note: "海外 Isomorphic（**$50 亿**）、Mirendil（**$10 亿**）与 Boltz 集中吸金，国内镁伽（近 **$2 亿**）与青葵智造获主权及产业资金加码，**干湿闭环与验证环境**成核心叙事。"
    },
    {
      sector: "具身与自主系统",
      delta: "持续高热 · 中美分化",
      tone: "hot",
      note: "美国 6 笔合计 **$53.8 亿**（含 Agility 纳斯达克上市、Genesis 与 Embo 押注操作数据与世界模型），中国整机单笔大额放缓，资金转向**灵巧手与动力模组**。"
    },
    {
      sector: "应用层与推理基建",
      delta: "极致分化 · 只追硬数据",
      tone: "split",
      note: "浅层封装无人问津，但**按业务结果收费且高增速的平台**估值暴涨（Sierra ARR 破 $4 亿估值 $300 亿、Mercor 估值 $200 亿），推理工厂与专用芯片同步走强。"
    }
  ],
  marketWind: {
    us: [
      "**成长轮只认硬收入与硬订单**：Sierra（ARR 破 $4 亿、估值半年翻倍至 $300 亿）、Mercor（27 个月做到 $30 亿年化收入）、Traversal（月排障量年内涨超 100 倍），均已证明企业级真实付费而非概念验证。",
      "**从 0 到 1 敢给顶级学者开出 1 至 10 亿美元支票**：Mirendil（自动化前沿研发）、Noeri（斯坦福崔艺珍创办自我改进 AI）、Embo（Dreamer 作者做机器人世界模型）、Marlowe（多芯片推理工厂），资本愿意为能改写底层范式的核心科学家前置重金。",
      "**安全与硬件工程成为新蓝海**：随着群体智能体带来攻防升级与物理世界落地，AI 安全（Cyera $8 亿、Corma $1.25 亿）与复杂硬件工程平台（Nominal $2.4 亿）迅速跑出独角兽。"
    ],
    china: [
      "**出资方结构彻底重塑**：美元纯财务基金退居次位，11 月大额交易几乎全部由**国资基金、互联网与产业链巨头、中东主权基金**（如阿曼投资局参投镁伽）三方主导。",
      "**押注方向与美国形成清晰镜像**：美国重注通用机器人大脑、制药大分子算法与高毛利企业软件，中国资本则更务实地锁定**国产推理芯片与 Token 工厂**（趋境、微纳核芯、平头哥、灵睿智芯）、**自动化湿实验基础设施**（镁伽、青葵）及**具身核心零部件**。",
      "**科研团队创业窗口清晰**：对国内高校与研究院团队而言，纯做通用大模型或浅层应用已难获大额融资，具备**系统级推理优化、存算一体硬件、AI4S 干湿实验闭环**壁垒的团队正成为资本最稀缺的标的。"
    ]
  },
  synthesis: [
    {
      title: "海外资金流向",
      bullets: [
        { lead: "头部实验室转向公开化", text: "Anthropic 交割 **$119.5B**（上市与科技巨头联合认购），OpenAI 本轮目标下调并完成首笔 **$11B** 到账，单靠私募大额筹资已接近上限。" },
        { lead: "非头部 $18.3B 聚焦四大硬科技", text: "资金集中流向 **AI 制药（$5.1B）**、**具身自主（$5.4B）**、**推理芯片（$2.65B）** 与按结果收费的智能体（Sierra **$1.75B**）。" }
      ]
    },
    {
      title: "中国资本格局",
      bullets: [
        { lead: "大模型与芯片加速整合", text: "DeepSeek 完成**近 $16B 产业融资**，平头哥推进分拆赴港，月之暗面回迁境内架构，国内头部玩家全面进入重资源比拼。" },
        { lead: "国资、产业与主权基金主导", text: "大额资金锁定 **AI4S 自动化实验室**（镁伽近 $200M）、**Token 推理服务**（趋境超 13 亿元）、**国产芯片**（微纳核芯超 10 亿元）与具身零部件。" }
      ]
    },
    {
      title: "巨头全栈并购",
      bullets: [
        { lead: "光互连与智能体安全成焦点", text: "Marvell 拟以 **$115B 收购 Lumentum** 补齐光互连能力，CrowdStrike 拟以 **$43.9B 收购 Zscaler** 抢占智能体安全控制层。" },
        { lead: "芯片与云巨头收编核心团队", text: "AMD 交割 World Labs（$8.2B）与 Taalas（$2.9B），亚马逊被曝以 $7.5B 买下 Decart 优化栈。" }
      ]
    },
    {
      title: "算力资金与供给约束",
      bullets: [
        { lead: "算力发债扩容引发央行警示", text: "今年前 10 月 AI 算力发债超 **$680B**（约为 2023 年 5 倍），本月 SpaceX $44B 算力债落地，美英央行密集提示循环注资风险。" },
        { lead: "管制与审批收紧有效供给", text: "美国远程算力新规落地后英伟达暂停部分东南亚发运，得州数据中心许可冻结也牵动 **2028 年近三成新增容量**。" }
      ]
    }
  ],
  sectorChart: [
    { label: "头部模型实验室 (Anthropic · OpenAI)", value: 130.5, display: "$130.5B", region: "us" },
    { label: "具身与自主系统 (6 笔 · 含 Agility 上市)", value: 5.38, display: "$5.38B", region: "us" },
    { label: "AI 制药 (Isomorphic $5B · Boltz)", value: 5.11, display: "$5.11B", region: "us" },
    { label: "推理与芯片 (fal · Fractile · Marlowe)", value: 2.65, display: "$2.65B", region: "us" },
    { label: "研发数据 & AI 安全 (Mirendil · Cyera 等 5 笔)", value: 2.79, display: "$2.79B", region: "us" },
    { label: "智能体与软件 (Sierra · LangChain 等 4 笔)", value: 2.41, display: "$2.41B", region: "us" }
  ],
  cnMixChart: [
    { label: "AI4S 自动化实验室（镁伽科技）", amount: 14, display: "近 $200M" },
    { label: "Token 推理服务（趋境科技）", amount: 13, display: ">13 亿元" },
    { label: "存算一体 AI 芯片（微纳核芯）", amount: 10, display: ">10 亿元" },
    { label: "智能体 CPU / 量子计算（灵睿 · 向量奇点）", amount: 8, display: "各数亿元" },
    { label: "具身零部件集群（章鱼 · 傲意 · 英汉思）", amount: 3, display: "各亿元级" },
    { label: "AI 科研实验室（青葵智造 A 轮）", amount: 1.5, display: "亿元级" }
  ],
  sources: [
    { label: "AI 前沿动态追踪 (11 月日报)", url: "https://ai-daily.ihainan.me/" },
    { label: "Anthropic IPO 交割公告", url: "https://www.anthropic.com/news/ipo-close" },
    { label: "美联储 11 月金融稳定报告", url: "https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf" },
    { label: "英格兰银行 11 月金融稳定报告", url: "https://www.bankofengland.co.uk/financial-stability-report/2026/november-2026" },
    { label: "Crunchbase 创投月报", url: "https://news.crunchbase.com/venture/q3-2026-charts-funding-amounts-vs-round-counts/" },
    { label: "21 财经", url: "https://m.21jingji.com/article/20261126/herald/a1e1b4404c6a9c33087bb82064ad2456.html" }
  ]
};
