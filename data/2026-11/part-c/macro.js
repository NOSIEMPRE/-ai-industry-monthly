window.MONTHLY_DATA = window.MONTHLY_DATA || {};

window.MONTHLY_DATA.macro = [
  {
    id: "c2",
    code: "C2",
    tags: ["宏观约束", "算力成本", "科研与创业启示"],
    title: "宏观利率与北美限电如何传导到 AI 研发与创业",
    verdict: "对科研团队与创业公司而言，美国高利率和北美地方数据中心禁令并非遥远的金融新闻：它们正直接抬高算力扩建门槛、倒逼投资方从看参数规模转向看单位推理效率与真实商业收入。",
    chartType: "c2MacroUnified",
    chartCaption: "BLS 10 月通胀报告 · 美联储与英格兰银行 11 月《金融稳定报告》· Ballotpedia · USC Annenberg · SemiAnalysis（2026 年 11 月）",
    sections: [
      {
        title: "一、资金变贵如何改写 AI 融资门槛与研发节奏",
        tone: "default",
        bullets: [
          { lead: "美国高利率周期拉长压缩试错宽容度", text: "10 月美国核心通胀同比升至 **3.3%**，纽约联储主席公开指出 AI 投资热潮与能源涨价正在推高物价，市场甚至重新讨论加息可能。无风险资金变贵后，**靠长期烧钱换规模的故事在一级市场明显遇冷**。" },
          { lead: "美英央行密集提示算力杠杆与循环注资风险", text: "今年前 10 月 AI 算力发债超 **6,800 亿美元**（约为 2023 年 5 倍），美英央行均警示大厂与算力商互相注资买卡的杠杆风险，导致缺乏稳定现金流的新兴算力云融资收紧，上游算力供给进一步向大云厂集中。" }
        ]
      },
      {
        title: "二、北美电力与地方审批收紧如何制约算力落地",
        tone: "default",
        bullets: [
          { lead: "芯片买得到不再等于机房能通电", text: "美国中期选举后，全美地方数据中心限制议案以 **43 比 1** 通过，地方禁令由年初约 40 项激增至 **500 项以上**，得州许可冻结直接牵动 **2028 年全美近三成新增容量**。" },
          { lead: "科技巨头被迫转向自建电源与独立电网承担", text: "新掌权国会委员会重点追查算力推高居民电价问题，OpenAI 等头部厂商已公开承诺全额自担园区电网升级费用，**电力并网周期与每瓦能效**正成为比单卡峰值更硬的物理瓶颈。" }
        ]
      },
      {
        title: "三、对国内科研选题与创业方向的直接启示",
        tone: "accent",
        bullets: [
          { lead: "技术演进与资本偏好同步向“省算力、提效率”倾斜", text: "在海外算力成本与用电约束同步抬升的背景下，**算法效率优化、低能耗推理芯片、存算一体与多芯片调度**正成为最受资本认可的技术突围方向（本月 Fractile、Marlowe、趋境、微纳核芯集中获大额融资即为明证）。" },
          { lead: "中国在物理供电侧具备确定性，利于重设施型方向突围", text: "对照北美电网审批拉长，中国依托特高压与东数西算的算电协同体系，在**电力供给与园区交付确定性**上具备优势。对国内科研与创业团队而言，结合本土算电条件切入 **AI 制药湿实验、高能效推理系统与工业具身交付**，比正面硬拼海外通用闭源大模型更具比较优势。" }
        ]
      }
    ],
    sources: [
      { label: "BLS CPI 官方发布", url: "https://www.bls.gov/cpi/" },
      { label: "美联储 11 月金融稳定报告", url: "https://www.federalreserve.gov/publications/files/financial-stability-report-20261113.pdf" },
      { label: "美联储主席 Warsh 讲话", url: "https://www.federalreserve.gov/newsevents/speech/warsh20261116a.htm" },
      { label: "Axios (纽约联储主席访谈)", url: "https://www.axios.com/2026/11/17/john-williams-new-york-fed-axios-bfd" },
      { label: "英格兰银行 11 月报告", url: "https://www.bankofengland.co.uk/financial-stability-report/2026/november-2026" },
      { label: "Ballotpedia 2026 国会选举", url: "https://ballotpedia.org/United_States_Congress_elections,_2026" },
      { label: "USC Annenberg 公众调研", url: "https://annenberg.usc.edu/news/research-and-impact/new-usc-annenberg-survey-finds-data-centers-and-ai-are-top-issue-country" },
      { label: "SemiAnalysis 阻力分析", url: "https://newsletter.semianalysis.com/p/the-datacenter-backlash-goes-bipartisan" }
    ]
  }
];
