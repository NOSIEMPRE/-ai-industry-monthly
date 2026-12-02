window.MONTHLY_DATA = window.MONTHLY_DATA || {};

window.MONTHLY_DATA.news = [
  {
    id: "a1",
    code: "A1",
    firstDate: "2026-11-18",
    tags: ["网安并购潮", "资本重估"],
    title: "CrowdStrike 拟 439 亿美元收购 Zscaler，AI 时代网安加速平台整合",
    why: "AI 攻防让企业不再愿意同时维护几十家单品安全工具。传统网安超级平台正通过史上最大规模并购抢占全栈入口，而一级市场资金则集中涌向数据安全、自主攻防与反社工等 AI 新增量赛道。",
    background: "2026 年以来全球网络安全行业接连出现百亿美元级并购与十亿美元级新独角兽融资，资本市场正在按 AI 时代刚需逻辑重估安全软件价值。",
    timeline: [
      { time: "2026-02", text: "Palo Alto Networks 以 **211 亿美元**完成收购特权身份龙头 CyberArk，打通网络防火墙与机器/智能体身份权限。", hot: false },
      { time: "2026-03", text: "Google 以 **320 亿美元**全现金完成收购多云安全独角兽 Wiz，成为唯一能跨 AWS、Azure 与 GCP 通吃多云安全的云巨头。", hot: false },
      { time: "2026-11", text: "CrowdStrike 宣布拟以 **439 亿美元**全股收购零信任云网络龙头 Zscaler，合并后年化经常性收入（ARR）突破百亿美元，创网安史上最大并购纪录。", hot: true },
      { time: "2026-11", text: "硅谷一级市场同步升温：防御专用基础模型新实验室 **Corma** 获 NEA 与红杉 **1.25 亿美元** A 轮一步跨入十亿美元独角兽，数据安全龙头 Cyera 估值冲向 **120 至 200 亿美元**。", hot: true }
    ],
    factSources: [
      { label: "SEC Filings (CrowdStrike / Zscaler)", url: "https://www.sec.gov/" },
      { label: "Google-Wiz / PANW-CyberArk Announcements", url: "https://www.sec.gov/" },
      { label: "Crunchbase 2026 Security Deals", url: "https://www.crunchbase.com/" }
    ],
    debateChain: {
      title: "超级并购与高估值初创并存的底层产业逻辑",
      dimensions: [
        { label: "存量市场向超级平台高度集中", detail: "传统终端、防火墙与云访问单品已难独立对抗大型平台捆绑，CrowdStrike 合并 Zscaler 后将与 Palo Alto、Microsoft Security 形成百亿美元级三强格局。" },
        { label: "增量预算催生 AI 原生独立独角兽", detail: "企业上线多智能体前必须补齐敏感数据盘点（Cyera）、零漏洞供应链（Chainguard）与反 AI 社工（Adaptive Security），这些传统厂商尚未做透的增量环节正享有最高估值溢价。" },
        { label: "对国内网安产业的启示", detail: "海外龙头靠高留存软件订阅（ARR）撑起千亿美元市值，国内网安仍偏重硬件盒与人力项目交付，借助 AI 托管运营（MSS）与纯软件产品转型是破局关键。" }
      ]
    },
    commentaries: [
      {
        type: "report",
        author: "SemiAnalysis 产业测算",
        date: "2026-11-30",
        title: "网络安全正从“合规成本”升级为 AI 时代的“生存刚需”",
        url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment",
        stance: "bull",
        points: [
          "Gartner 预计 2026 年全球网安支出突破 **2,400 亿美元**（软件占过半），而前沿模型实验室将网络防御商业化有望在 2027 年额外创造 **500 亿美元以上**新增年化收入。",
          "AI 把漏洞发现和攻击成本压低一个数量级，倒逼企业把安全预算从“应付审计的固定支出”重估为保障业务连续性的核心投资。"
        ]
      },
      {
        type: "media",
        author: "硅谷一线基金动向（Sequoia / a16z / Cyberstarts）",
        date: "2026-11-24",
        title: "顶级资本避开传统硬件边界，集中押注人机权限与自主攻防",
        url: "https://www.crunchbase.com/",
        stance: "neutral",
        points: [
          "红杉 2026 年同步加注防御基模 **Corma** 与人机权限图谱 **Cymphony**，OpenAI 基金与 a16z 联手重仓反社工培训 **Adaptive Security**。",
          "一线 VC 的共同筛选标准非常清晰：要么切入**传统厂商因自革人头营收而不敢做的自主替代**，要么卡位企业上线智能体前必经的数据与身份入口。"
        ]
      }
    ]
  },
  {
    id: "a3",
    code: "A3",
    firstDate: "2026-11-30",
    tags: ["抗量子加密", "基础设施升级"],
    title: "Anthropic 公布抗量子加密研究，引爆全球企业加密平滑升级讨论",
    why: "这项研究并未让现行加密明天失效，却打破了“换一套新算法就能一劳永逸”的行业幻想。真正迎来产业红利的不是单一算法本身，而是帮银行、云平台与政府不停机热切换加密标准的软件编排与国产抗量子替代周期。",
    background: "11 月 30 日 Anthropic 发布四篇抗量子格密码理论研究论文，引发业界对网站证书与数字签名安全性的高度关注，多家权威密码与云安全机构当日跟进评估澄清。",
    timeline: [
      { time: "2024–2026", text: "美国标准局（NIST）正式定标首批**后量子密码（PQC）**国际标准，美国政府要求关键系统在 2027 至 2035 年间分阶段淘汰老旧加密。", hot: false },
      { time: "2026-11-30", text: "Anthropic 公布四篇借助 AI 推进**抗量子格密码（Lattice）**量子算法分析的论文，首次展现 AI 在前沿密码学理论探索中的实质贡献。", hot: true },
      { time: "2026-11-30", text: "密码学事件审查小组（CIRG）与 Cloudflare 当日发表评估，确认现行 RSA、椭圆曲线及 NIST 抗量子标准**均无近期实用破解威胁**，呼吁企业有序推进升级。", hot: true }
    ],
    factSources: [
      { label: "CIRG 初步评估声明 (2026-11-30)", url: "https://cirg.org/" },
      { label: "Cloudflare 后量子安全博客 (2026-11-30)", url: "https://blog.cloudflare.com/" },
      { label: "NIST Post-Quantum Cryptography", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" }
    ],
    debateChain: {
      title: "跳出数学细节：这场热点真正改变了什么产业预期？",
      dimensions: [
        { label: "先澄清误区：并非“明天密码失效”", detail: "格密码是目前全球抗量子数学加密（PQC）的主流底层路线，不是物理量子通信（QKD）。本次论文属于需要天文级算力的远期理论研究，短期无需恐慌。" },
        { label: "商业重心从“卖单一算法”转向“密码敏捷性”", detail: "大型企业过去换一次加密标准动辄耗时十年。行业共识正在转向构建支持算法随时热切换的软件编排层（如 SandboxAQ、QuSecure），让企业未来换算法像升级插件一样平滑。" },
        { label: "中国的独特双轨产业窗口", detail: "欧美主要走纯软件 PQC 升级路线，而中国同时具备商用密码信创替换周期与全球领先的物理量子通信（QKD）骨干网，国盾量子、三未信安与电科网安在金融与政务专网推行 PQC + QKD 融合具备先发条件。" }
      ]
    },
    commentaries: [
      {
        type: "report",
        author: "密码学事件审查小组（CIRG）",
        date: "2026-11-30",
        title: "现行加密标准安全无虞，但企业须加速摆脱对单一算法的静态依赖",
        url: "https://cirg.org/",
        stance: "neutral",
        points: [
          "CIRG 明确指出 Anthropic 的研究成果**不波及现行网站加密与数字签名**，对主流抗量子标准的理论量子开销仍远超现实工程上限。",
          "真正值得产业界重视的信号是：AI 正在加快前沿数学分析节奏，企业不能再等标准出问题才临时花十年做硬改造。"
        ]
      },
      {
        type: "blog",
        author: "Cloudflare 安全团队",
        date: "2026-11-30",
        title: "全球网络边缘已验证平滑混合升级可行，关键在于把切换自动化",
        url: "https://blog.cloudflare.com/",
        stance: "bull",
        points: [
          "Cloudflare 披露其全球边缘网络早已规模启用混合抗量子连接，证明只要底层架构具备**密码敏捷性**，大规模加密升级可在用户无感知情况下完成。",
          "对尚未摸清自家加密资产家底的传统银行与大型企业而言，自动化盘点与证书轮换软件将成为未来五年的刚性采购项。"
        ]
      }
    ]
  },
  {
    id: "a2",
    code: "A2",
    firstDate: "2026-11-22",
    tags: ["算力云隐私", "实验室白名单"],
    title: "推理云“零数据留存”承诺失守，前沿实验室加速转向专属安全白名单",
    why: "大模型安全正在从“模型本身答不答错”走向“算力基础设施是否可信、高阶防御能力给谁用”两大现实门槛。公开发布加通用护栏已无法平衡防滥用与帮防御，受信任白名单与第三方隐私审计正成为行业新标配。",
    background: "2026 年下半年，围绕多租户 AI 推理云的数据隔离漏洞、零留存承诺违约，以及前沿模型防御能力被通用护栏误伤一线团队的事件接连发生，推动全球推理平台与模型实验室全面收紧准入机制。",
    timeline: [
      { time: "2026-04–05", text: "Anthropic 推出 **Project Glasswing**（受限模型 Claude Mythos）、OpenAI 推出 **Daybreak**（承诺 10 亿美元防御额度），均将最强漏洞发现能力锁进核验白名单。", hot: false },
      { time: "2026-07", text: "Hugging Face 遭遇约 700 个 AI 智能体持续 21 小时集群攻击，事后急需调用商用前沿模型排查日志时反遭通用安全护栏**接口拒答**，暴露攻防错位痛点。", hot: false },
      { time: "2026-11-22", text: "工控安全龙头 **Dragos** 用 200 万条诱饵提示词实测发现多家推理云违背**零数据留存（ZDR）**承诺，模型路由平台 OpenRouter 随即清退 3 家违规服务商并上线持续探针核验。", hot: true },
      { time: "2026-11", text: "Google DeepMind 推出定向邀请安全计划 **Fairwind**，叠加 Anthropic 收购机密计算初创 Opaque Systems，全球三大闭源实验室全面完成专属防御白名单卡位。", hot: true }
    ],
    factSources: [
      { label: "OpenRouter ZDR 核验公告 (2026-11-22)", url: "https://openrouter.ai/announcements" },
      { label: "SemiAnalysis: Cybersecurity Monday", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
      { label: "Anthropic Glasswing / OpenAI Daybreak / Google Fairwind", url: "https://www.anthropic.com/" }
    ],
    debateChain: {
      title: "两类信任重塑正在改写 AI 基础设施采购规则",
      dimensions: [
        { label: "算力云隐私从“口头承诺”进入“第三方持续核验”", detail: "过去企业只能轻信推理商合同里的零数据留存条款。Dragos 探针事件后，OpenRouter 引入持续自动抽检，多租户隔离与隐私审计正成为金融与高敏企业选云的硬门槛。" },
        { label: "前沿防御能力全面转向“分级身份白名单”", detail: "由于公开版模型既可能被攻击者滥用、又常因过度敏感误伤正当防御者，美欧头部实验室已全部转向“公开版严控 + 核验政企白名单放宽”的双轨分发模式。" },
        { label: "国内开源生态亟待补齐可信机制", detail: "中国开源模型在代码与安全攻防性价比上已居全球第一梯队，但面向本土关键企业的受信任防御白名单通道、以及国产智算云第三方零留存认证标准仍有明显空白。" }
      ]
    },
    commentaries: [
      {
        type: "blog",
        author: "OpenRouter 官方安全声明",
        date: "2026-11-22",
        title: "零数据留存不能靠供应商自证，必须由路由与第三方持续巡检",
        url: "https://openrouter.ai/announcements",
        stance: "bear",
        points: [
          "OpenRouter 在核查中一次性清退 **3 家违规推理供应商**、撤销 **125 个端点**的零留存标识，并引入持续金丝雀探针自动巡检。",
          "这一举措直接提高了第三方独立算力云的合规门槛，安全隔离能力薄弱的低价推理商将加速失去企业客户。"
        ]
      },
      {
        type: "report",
        author: "SemiAnalysis 深度分析",
        date: "2026-11-30",
        title: "专属白名单计划正把前沿实验室变成企业网安的核心直供方",
        url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment",
        stance: "bull",
        points: [
          "通过 Glasswing、Daybreak 与 Fairwind 等十余个受信任伙伴计划，前沿实验室既规避了公开发布的滥用风险，又借机直接签下大型企业**千万至上亿美元**的年度防御大单。",
          "这意味着传统网安厂商不仅要应对 AI 带来的新攻击面，还要直面前沿模型实验室向上游抢占高端安全预算的竞争。"
        ]
      }
    ]
  }
];
