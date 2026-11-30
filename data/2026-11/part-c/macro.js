window.MONTHLY_DATA = window.MONTHLY_DATA || {};

window.MONTHLY_DATA.macro = [
  {
    id: "c2",
    code: "C2",
    tags: ["宏观环境", "资金成本", "算力政策"],
    title: "11 月宏观环境与北美算力政策约束",
    verdict: "美国通胀粘性拉长高利率周期，叠加中期选举后地方数据中心禁令浪潮，AI 产业正同时面对建群资金变贵与北美电力审批拉长双重约束。",
    chartType: "c2MacroUnified",
    chartCaption: "BLS 10 月通胀报告 · 美联储与英格兰银行 11 月《金融稳定报告》· Ballotpedia · USC Annenberg · SemiAnalysis（2026 年 11 月）",
    sections: [
      {
        title: "一、宏观利率与算力资金面",
        tone: "default",
        bullets: [
          { lead: "美国通胀反弹推高利率预期", text: "10 月美国整体物价环比上涨 0.4%，核心通胀同比升至 3.3%，显著高于美联储 2% 目标。纽约联储主席 Williams 公开指出 AI 投资热潮与芯片、能源涨价正在推高物价，市场预期 12 月可能重启加息。" },
          { lead: "美英央行密集提示 AI 算力融资风险", text: "今年前 10 月 AI 算力基础设施发债规模超 6,800 亿美元（约为 2023 年 5 倍），87% 受访市场人士将 AI 列为首要风险。美联储主席 Warsh 披露已评估 AI 回报不及预期的冲击，英格兰银行也警示大厂与算力商互相注资买卡的循环风险。" }
        ]
      },
      {
        title: "二、美国政治与数据中心审批约束",
        tone: "default",
        bullets: [
          { lead: "民主党重掌参众两院并瞄准电价问题", text: "美国中期选举中民主党同时夺回国会两院并赢下多个关键州长席位。新掌权委员会拟重点审查算力用电推高居民电价，推动强制科技巨头全额承担电网升级费用。" },
          { lead: "地方新建阻力从局部争议变为普遍禁令", text: "全美地方数据中心限制议案以约 43 比 1 压倒性通过，地方禁令由年初约 40 项激增至 500 项以上，多州新任州长计划追加全州新建暂缓令，得州许可冻结更牵动 2028 年全美近三成新增容量。" }
        ]
      },
      {
        title: "三、对 AI 研发与中美算力产业链的综合影响",
        tone: "accent",
        bullets: [
          { lead: "研发与扩产全面回归效率约束", text: "高利率叠加央行警示使纯靠借钱扩产的新兴算力云融资明显收紧，靠烧钱堆参数的路径难以为继，算法效率、单位推理成本与真实收入成为硬门槛。" },
          { lead: "北美大厂自建电源与出海，中国供电侧具确定性", text: "面对北美电力审批拉长，OpenAI 已承诺自担算力园区电网成本，云巨头加速转向自建核电或燃气微网。对照之下，中国依托特高压与东数西算的算电协同体系，在物理供电侧具备更强确定性，资金正加速向 AI 制药、具身智能、专用推理芯片和自主智能体收敛。" }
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
