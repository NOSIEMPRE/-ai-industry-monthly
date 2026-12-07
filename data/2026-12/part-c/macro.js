window.MONTHLY_DATA = window.MONTHLY_DATA || {};

window.MONTHLY_DATA.macro = [
  {
    id: "c2",
    code: "C2",
    tags: ["网安多周期复盘", "连续融资", "算力宏观"],
    title: "网络安全过去一年多周期投融资与连续加注复盘",
    verdict: "按近 1 个月、近 3 个月、近半年与过去 1 年四个窗口回溯，全球 AI 网安资本呈现高度集中与极速连融特征：Cyera 半年连融三笔、Aikido 十个月估值翻四倍、Upwind 与 XBOW 年内连续加注，真金白银已明确投向数据态势（DSPM）、开发者自动修补、自主攻防与云运行时四大增量软件层。",
    chartType: "c2CyberFundingCycles",
    chartCaption: "AI 前沿动态追踪（2026-09 至 12）· TechCrunch · SecurityWeek · 公司官方披露（统计截至 2026-12-07）",
    sections: [
      {
        title: "一、按四个时间窗口拆解：网安新获融资与并购脉络",
        tone: "default",
        bullets: [
          { lead: "近 1 个月（2026-11 至 12-07）", text: "融资与并购同时冲顶：**Aikido Security 获 $3.7 亿 C 轮**（估值 $40 亿，自动修补代码漏洞）、**Method Security 获 $1.4 亿 B 轮**（估值 $14 亿，国防与企业自主防御）、**Corma 获 $1.25 亿 A 轮**（估值 $10 亿，防御专用基模）、**Daylight 获 $8,000 万 B 轮**（AI MDR 托管检测）、**Mint Security 获 $3,500 万**（智能体实时监控），同期 **Cyera 被曝再以 $200 亿估值融 $8 亿**。并购侧 **CrowdStrike 拟 $439 亿收购 Zscaler**、**Palo Alto 拟 $45 亿收购 Applied Compute** 并洽购 Clutch（~$5 亿）、**F5 以 $7 亿收购 Zenity**。" },
          { lead: "近 3 个月（2026-09 至 12-07 增量）", text: "云运行时与企业入口赛道大额频出：**Upwind Security 10 月获 $4 亿 C 轮**（估值 $38 亿，云运行时防护）、**Island 9 月获 $4 亿 F 轮**（估值 $64 亿，企业安全浏览器）、**Cyera 9 月追加 $4 亿 G 轮延展**、**Blackwall 10 月获 $1 亿**（估值 $22 亿，过滤恶意 Bot 与 AI 流量），国内**墨云科技**下半年落地 B+ 轮亿元级融资，10 月 Opaque Systems 机密计算团队经授权加收购式招聘并入 Anthropic。" },
          { lead: "近半年（2026-06 至 12-07 增量）", text: "敏感数据态势与自主渗透率先起爆：**Cyera 6 月获 $6 亿 G 轮**（估值 $120 亿）并于 7 月 **$10 亿收购非人身份初创 Oasis**、**Horizon3.ai 8 月获 $2.5 亿 E 轮**（估值翻三倍破 $20 亿，NodeZero 自主渗透）、**Corma 8 月携 $6,000 万结束隐身**，国内**瑞莱智慧 RealAI 7 月连续完成 B1+B2 合计数亿元融资**聚焦安全可信大模型系统。" },
          { lead: "过去 1 年前段（2025-12 至 2026-05）", text: "AI SOC、反社工与超级平台奠基期：**7AI（25-12，$1.3 亿 A 轮，自主 SOC）**、**Adaptive Security（25-12，$8,100 万 B 轮，反 AI 社工）**、**Torq（26-01，$1.4 亿 D 轮，AI SOC 编排）**、**Claroty（26-01，$1.5 亿 F 轮，工控安全）**、**XBOW（26-03 $1.2 亿 C 轮 + 26-05 $3,500 万，自主渗透）**、**Oasis Security（26-03，$1.2 亿 B 轮后被收购）**，国内**长亭科技**年初获国家 AI 基金参投 **5 亿元**。平台侧 Google 交割 Wiz、Palo Alto 交割 CyberArk、ServiceNow 收购 Armis（$77.5 亿）与 Veza（$12 亿）。" }
        ]
      },
      {
        title: "二、过去 12 个月获「连续多轮融资」的 7 家核心样本及其壁垒",
        tone: "accent",
        bullets: [
          { lead: "Cyera（6 个月连融 3 笔，累计 $18 亿+）", text: "2026 年 6 月 $6 亿 → 9 月 $4 亿 → 11 月被曝 $8 亿（估值从 $120 亿冲向 $200 亿）。核心在于把多云敏感数据盘点（DSPM）与非人类身份（收购 Oasis）打通，占据企业上线智能体前必过的安检口。" },
          { lead: "Aikido Security（10 个月连融 2 轮，估值 4 倍）", text: "2026 年初 $6,000 万 B 轮晋级独角兽，12 月再获 $3.7 亿 C 轮飙至 **$40 亿估值**。核心在于贴近开发者工作流，10 个月收入暴增 400% 至约 1 亿美元，直接交付自动漏洞修补而非告警列表。" },
          { lead: "Upwind Security（年内连融 2 轮，合计 $6.5 亿）", text: "年内先融 $2.5 亿、10 月再获 Bessemer 领投 $4 亿 C 轮达 $38 亿估值。靠实时内核级云运行时遥测切入 Wiz 并入谷歌后留下的中立多云空缺。" },
          { lead: "Corma / XBOW / Daylight / 瑞莱智慧（高频追投集群）", text: "**Corma** 3 个月连融 $6,000 万 + $1.25 亿（防御专用基模）、**XBOW** 两个月连融 $1.2 亿 + $3,500 万（自主渗透）、**Daylight** 一年内从种子直冲 $8,000 万 B 轮（AI 托管检测）、国内**瑞莱智慧** 7 月连落 B1+B2 两轮，共同指向高复购、直接替代人工安全运维的纯软件闭环。" }
        ]
      },
      {
        title: "三、12 月上旬宏观与算力成本补充信号",
        tone: "default",
        bullets: [
          { lead: "高端 GPU 租价松动反映短期供给恢复而非需求转冷", text: "SemiAnalysis 12 月 5 日指出，英伟达 **B300 与 GB300 租赁合约价 11 月环比降 10%**，系 2027 年 AICP 计划（600MW+）与 SpaceX 算力入市带来短期流动出清，AI 编程与安全推理的底层需求依然强劲。" },
          { lead: "国内 AI 资本化通道短期面临审查分化", text: "路透报道获上海国资投资的阶跃星辰与无问芯穹暂缓港股上市筹备，倒逼国内一级市场更加看重企业自身现金流造血与央国企大单履约能力。" }
        ]
      }
    ],
    sources: [
      { label: "AI 前沿动态追踪（9–12 月网安融资库）", url: "https://ai-daily.ihainan.me/" },
      { label: "TechCrunch: Aikido $370M Series C", url: "https://techcrunch.com/2026/12/03/aikido-quadruples-its-valuation-to-4b-becoming-europes-most-valuable-cybersecurity-startup/" },
      { label: "Method Security Series B ($1.4B)", url: "https://www.method.security/blog/series-b" },
      { label: "Cyera / Upwind / Horizon3 / Daylight 官方披露", url: "https://www.securityweek.com/" }
    ]
  }
];
