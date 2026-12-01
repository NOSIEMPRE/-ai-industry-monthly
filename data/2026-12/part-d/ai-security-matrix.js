window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.aiSecurityMatrix = {
  id: "d2",
  code: "D2",
  navTitle: "AI 安全框架与前沿热点",
  eyebrowTags: ["专题研判 · 上"],
  title: "AI 安全框架与前沿热点",
  thesis: "AI 安全的风险边界正同时向底层与社会域外溢：**密码防护从单一算法替换转向可热切换的密码敏捷性**，**网络攻击从系统入侵升级为多智能体认知操纵与高仿真社工欺骗**，商业产品聚焦企业权限与自主攻防，科研院所则在形式化验证、科研沙箱与认知对抗具备代差优势。",
  spotlightsPosition: "top",
  matrixHeading: "AI 安全 × AI for 安全 · 双轴分类框架与代表机构",
  lenses: [
    { key: "all", label: "全览视图" },
    { key: "us_vc", label: "美国 VC 重仓" },
    { key: "cn_gap", label: "国内追赶缺口" },
    { key: "national", label: "国家战略刚需" }
  ],
  stages: [
    {
      code: "AI 安全 01",
      name: "内生安全",
      accent: "stage-a",
      cols: 3,
      nodes: [
        {
          title: "模型权重、对齐护栏与反蒸馏",
          sub: "思维链加密 · 权重防窃取 · 越狱防线",
          tag: "前沿实验室核心",
          lenses: ["national"],
          players: [
            { name: "Anthropic", note: "思维链加密" },
            { name: "OpenAI", note: "并Promptfoo", hot: true },
            { name: "DeepSeek / 智谱", cn: true },
            { name: "奇安信", note: "大模型评估", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "防止前沿模型权重失窃、被低成本蒸馏复刻，以及被绕过对齐护栏输出高危内容。" },
            { label: "格局动向", text: "闭源厂商加密思维链与严控 API 风控，直接推高黑市老账户 API 密钥溢价。" },
            { label: "国内落点", text: "国产模型在开源领跑的同时，需面向政企与关基建设受控防御白名单与统一评测基准。" }
          ]
        },
        {
          title: "算力云隔离、TEE 与 ZDR 审计",
          sub: "宿主机内核加固 · 机密计算 · 金丝雀探针",
          tag: "信任链最薄弱环",
          lenses: ["cn_gap", "national"],
          players: [
            { name: "Opaque Systems", note: "Anthropic并购", hot: true },
            { name: "Dragos", note: "ZDR探针", hot: true },
            { name: "OpenRouter", note: "持续探针" },
            { name: "国内智算云", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "加固多租户 GPU 宿主机内核隔离（防 PwnEscape 类跨租户逃逸），并以 TEE 与金丝雀探针验证 ZDR 承诺。" },
            { label: "中美落差", text: "海外已落地 Anthropic 收购 Opaque Systems 与 Dragos 第三方探针审计，算力安全升至集群评级第一权重。" },
            { label: "国内落点", text: "出海推理云与本土智算中心亟需建立可验证的第三方隔离与零留存认证标准。" }
          ]
        },
        {
          title: "后量子密码（PQC）与量子融合",
          sub: "密码敏捷性 · ML-KEM/DSA · PQC+QKD",
          tag: "2026 热点拐点",
          lenses: ["us_vc", "national"],
          players: [
            { name: "SandboxAQ", note: "超$300M融资", hot: true },
            { name: "PQShield / QuSecure", note: "芯片IP/编排" },
            { name: "Cloudflare / IBM" },
            { name: "国盾 / 三未 / 电科网安", hot: true, cn: true }
          ],
          detailItems: [
            { label: "路线区分", text: "后量子密码（PQC）靠数学算法支持全网软件平滑升级，量子密钥分发（QKD）靠物理光量子保障高敏专网。" },
            { label: "核心洞察", text: "Anthropic 抗量子格密码（Lattice）研究虽无近期实用威胁，但打破单一数学假设永久安全幻想，将溢价推向算法热切换（密码敏捷性）。" },
            { label: "中国优势", text: "兼具商用密码信创替换周期与全球领先 QKD 骨干网，适合在金融与关基推行 PQC 加 QKD 双轨融合。" }
          ]
        }
      ]
    },
    {
      code: "AI 安全 02",
      name: "应用安全（含 AI4S）",
      accent: "stage-b",
      cols: 3,
      nodes: [
        {
          title: "智能体权限（NHI）与数据态势（DSPM）",
          sub: "敏感数据盘点 · 人机统一权限图谱 · 防越权",
          tag: "美 VC 最高估值",
          lenses: ["us_vc", "cn_gap"],
          players: [
            { name: "Cyera", note: "$12B-$20B", hot: true },
            { name: "Cymphony", note: "红杉$30M", hot: true },
            { name: "CyberArk", note: "PANW并购" },
            { name: "启明星辰 / 安恒", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "在企业部署 RAG 与多智能体前自动盘点多云敏感数据分布，统一管控人类与非人类身份（NHI）最小权限。" },
            { label: "中美落差", text: "美国 Cyera 估值冲向 120 至 **200 亿美元**，红杉加注 Cymphony，而国内面向多云智能体的动态权限管控软件仍处早期。" },
            { label: "产业机会", text: "卡位国内政企与金融机构大规模上线智能体前夜的数据不出域与权限治理刚需。" }
          ]
        },
        {
          title: "运行时提示词护栏与零 CVE 供应链",
          sub: "提示词注入拦截 · 工具沙箱 · 开源包防投毒",
          tag: "平台并购焦点",
          lenses: ["us_vc", "cn_gap"],
          players: [
            { name: "Chainguard", note: "$3.5B-$4B", hot: true },
            { name: "Protect AI / Lakera", note: "已被巨头并购" },
            { name: "HiddenLayer" },
            { name: "深信服 / 奇安信", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "应用运行时毫秒级拦截提示词注入与工具越权调用，并以零 CVE 极简容器镜像切断 LiteLLM 类软件供应链投毒。" },
            { label: "格局动向", text: "Protect AI 与 Lakera 已被巨头收编，独立软件供应链独角兽 Chainguard 估值达 35 至 **40 亿美元**。" },
            { label: "国内落点", text: "国内仍缺乏开发者级零漏洞开源供应链底座，深信服与奇安信正把 GenAI 网关纳入政企标配。" }
          ]
        },
        {
          title: "AI4S 科研设施安全",
          sub: "生物化学红线 · 基因合成筛查 · 自主实验沙箱",
          tag: "院所核心场景",
          lenses: ["national", "cn_gap"],
          players: [
            { name: "SecureBio", note: "ABC-Bench", hot: true },
            { name: "IBBIS", note: "基因合成筛查", hot: true },
            { name: "Twist Bioscience", note: "DNA安全筛查" },
            { name: "Anthropic", note: "CBRN红线评测" }
          ],
          detailItems: [
            { label: "技术本质", text: "AI 蛋白设计与自主干湿实验平台提速，带来生物化学高危红线越界、科研数据泄露与实验设备越权三重风险。" },
            { label: "代表实践", text: "SecureBio 推出智能体生物风险评测基准 **ABC-Bench**，IBBIS 联合 Twist Bioscience 推动全球基因合成订单合规自动筛查，Anthropic 持续强化 CBRN 红线评测。" },
            { label: "院所优势", text: "传统商业网安缺乏跨学科科学语境，国内科研院所与大药企联合定义 AI4S 科研沙箱与安全标准具备天然护城河。" }
          ]
        }
      ]
    },
    {
      code: "AI 安全 03",
      name: "延伸安全（AI4SS）",
      accent: "stage-c",
      cols: 3,
      nodes: [
        {
          title: "多智能体认知与意识形态对抗",
          sub: "四角色协同舆论操纵 · 间接提示词认知投毒",
          tag: "国家级新战场",
          lenses: ["national"],
          players: [
            { name: "Graphika", note: "协同图谱溯源", hot: true },
            { name: "Logically", note: "虚假信息监测" },
            { name: "NewsGuard", note: "可信度核验" },
            { name: "瑞莱智慧 RealAI", note: "DeepReal鉴伪", cn: true, hot: true }
          ],
          detailItems: [
            { label: "攻击演进", text: "从单点黑客入侵升级为“情报侦察 → 多模态话术定制 → 矩阵分发 → 情绪反馈调优”的多智能体认知战闭环，并借间接提示词污染内部知识库。" },
            { label: "代表机构", text: "海外 Graphika 与 Logically 主攻跨平台异常协同行为图谱溯源与信息战监测，国内瑞莱智慧 RealAI 在多模态深度伪造实时鉴伪领域率先落地。" },
            { label: "防御架构", text: "传统单条违禁词审核已失效，须升级为跨平台协同行为图谱溯源、实时鉴伪与监督智能体沙箱。" }
          ]
        },
        {
          title: "反社工培训与实时鉴伪",
          sub: "高仿真语音/视频演练 · 品牌防冒充 · 多模态鉴伪",
          tag: "高复购新蓝海",
          lenses: ["us_vc", "cn_gap"],
          players: [
            { name: "Adaptive Security", note: "a16z+OAI $146M", hot: true },
            { name: "Doppel", note: "$600M+估值", hot: true },
            { name: "Reality Defender", note: "KPMG入股" },
            { name: "瑞莱智慧 RealAI", note: "实时通话鉴伪", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "以 AI 生成高仿真语音克隆、深度伪造视频与钓鱼演练加固“人的薄弱环”，并在通信与会议中实时鉴伪。" },
            { label: "资本验证", text: "OpenAI Startup Fund 与 a16z 联合重仓 Adaptive Security（融超 **1.46 亿美元**），KPMG 战略入股 Reality Defender，国内瑞莱智慧推出实时视频通话鉴伪。" },
            { label: "国内缺口", text: "直接切入企业合规培训与金融反诈预算、上线摩擦极低，国内企业级反社工仿真培训 SaaS 仍处蓝海。" }
          ]
        },
        {
          title: "关基防护与可控变更",
          sub: "能源/航空/金融防瘫 · 自动化灰度回滚",
          tag: "防止次生停服",
          lenses: ["national", "cn_gap"],
          players: [
            { name: "Dragos", note: "工控/能源龙头", hot: true },
            { name: "Claroty", note: "OT/医疗关基" },
            { name: "Nozomi Networks", note: "工业物联网" },
            { name: "奇安信", note: "国内关基防护", cn: true }
          ],
          detailItems: [
            { label: "现实教训", text: "NSA 因仓促推送 PHP2Shell 补丁致绝密网宕机近四天，FAA 因单台路由器误配置引发全美停飞。" },
            { label: "代表玩家", text: "海外 Dragos、Claroty 与 Nozomi Networks 主导能源、电力与工控（OT）关键基础设施防护，国内由奇安信、电科网安等承接能源金融信创关基防线。" },
            { label: "核心门槛", text: "年超十万 CVE 下漏洞发现不再稀缺，能做到自动生成可验证补丁、严格故障隔离与秒级回滚才是真壁垒。" }
          ]
        }
      ]
    },
    {
      code: "AI for 安全",
      name: "自主攻防与运营",
      accent: "stage-d",
      cols: 3,
      nodes: [
        {
          title: "AI SOC 与安全托管运营（MSS）",
          sub: "防御专用基础模型 · 告警自动分诊与闭环",
          tag: "改写人效毛利",
          lenses: ["us_vc", "cn_gap"],
          players: [
            { name: "Corma", note: "$1B / 红杉NEA", hot: true },
            { name: "CrowdStrike / Microsoft" },
            { name: "安恒恒脑 / 深信服安全GPT", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "用防御专用基础模型与多智能体自动接管安全运营中心（SOC）80% 以上初级告警分诊、溯源与一键封禁。" },
            { label: "商业价值", text: "海外 Corma 成立即获 **10 亿美元**独角兽估值，验证 AI 自主运营的极高资本认可度。" },
            { label: "国内破局", text: "安恒、深信服借安全大模型重构 MSS 托管运营，是打破国内网安重人力低毛利魔咒的最现实路径。" }
          ]
        },
        {
          title: "白名单审计与自主渗透",
          sub: "机器速度挖洞 · 持续主动攻击面验证",
          tag: "2027 预计 $50B+",
          lenses: ["us_vc", "cn_gap"],
          players: [
            { name: "Anthropic Glasswing", hot: true },
            { name: "OpenAI Daybreak", hot: true },
            { name: "XBOW", note: "$1B+独角兽", hot: true },
            { name: "绿盟风云卫 / 墨云科技", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "多智能体 7×24 小时模拟真实黑客扫描核心源码、API 与云配置，直接输出可利用攻击路径验证。" },
            { label: "商业价值", text: "Anthropic 与 OpenAI 直签大企业**千万至上亿美元**年度防御大单，XBOW 晋级 **10 亿美元**独角兽。" },
            { label: "国内发力", text: "绿盟与墨云科技已落地自动化红队探索，依托国产高性价比开源模型孵化“自主红队 + 沙箱补丁验证”平台兼具替代与出海潜力。" }
          ]
        },
        {
          title: "AI 密码分析与形式化验证",
          sub: "抗量子格密码分析 · Lean 4 证明 · 内核免疫",
          tag: "前沿科研制高点",
          lenses: ["national"],
          players: [
            { name: "Anthropic", note: "抗量子格密码", hot: true },
            { name: "Google DeepMind", note: "AlphaProof", hot: true },
            { name: "Harmonic AI", note: "Lean 4验证" },
            { name: "Lean FRO", note: "开源验证底座" }
          ],
          detailItems: [
            { label: "技术本质", text: "结合前沿推理模型与形式化验证（Lean 4），在密码算法、操作系统内核与芯片设计阶段用数学证明彻底消除缺陷。" },
            { label: "代表进展", text: "DeepMind **AlphaProof Code** 已实现对 Signal 加密协议等生产代码的自动形式化验证，Anthropic 与 AWS 利用 Lean 验证芯片汇编与云授权策略，Harmonic AI 主攻神经符号验证。" },
            { label: "布局建议", text: "代表科研院所最难被商业公司替代的源头安全能力，建议建设面向编译器、国密协议与国产芯片的高保真形式化验证环境。" }
          ]
        }
      ]
    }
  ],
  spotlights: [
    {
      kicker: "热点 01 · 抗量子密码与量子通信",
      title: "PQC vs QKD 与 Anthropic 抗量子格密码（Lattice）洞察",
      type: "compare",
      columns: ["对比维度", "后量子密码（PQC，含格密码 Lattice）", "量子密钥分发（QKD，物理量子通信）"],
      rows: [
        ["原理与部署", "基于**“格密码（Lattice）”**等连量子计算机也难求解的数学难题，**纯软件/固件与芯片 IP 升级**，直接复用现有互联网", "基于**单光子量子物理不可克隆原理**，需专用量子收发设备与定制光纤或卫星骨干链路"],
        ["核心场景", "**全网 TLS 证书**、代码签名、云平台、金融支付与物联网全量替换", "**国家级政务专网**、国防军工、金融核心城域与干线专线"],
        ["2026 进度", "NIST FIPS 203/204/205（主力即模格密码 ML-KEM/DSA）已定标，美 CNSA 2.0 强制 **2027–2035 替换**", "**中国骨干网与卫星全球领先**，商密信创与运营商专网加速融合"],
        ["代表玩家", "SandboxAQ / PQShield / QuSecure / Cloudflare / IBM", "**国盾量子（PQC+QKD 融合）** / 三未信安 / 电科网安"]
      ],
      takeaways: [
        { label: "概念厘清", text: "“格密码（Lattice）”**并非物理量子通信**，而是目前全球主流抗量子数学加密（PQC）的底层数学路线。Anthropic 11 月 30 日论文推进了该方向量子算法理论边界，CIRG 确认对现行加密与 NIST 标准**无近期实用威胁**。" },
        { label: "产业 Insight", text: "该研究打破了“单一数学算法永久安全”的幻想，高溢价从卖算法转向支持算法热切换的**“密码敏捷性”软件**，中国兼具商密信创周期与 QKD 骨干网，适合推行 **PQC + QKD 双轨融合**。" }
      ]
    },
    {
      kicker: "热点 02 · AI4SS 延伸安全",
      title: "多智能体认知与意识形态对抗",
      type: "flow",
      steps: [
        { num: "01", title: "情报侦察智能体", desc: "抓取社媒开源数据，定位特定群体**焦虑点与文化裂痕**" },
        { num: "02", title: "多模态话术智能体", desc: "批量定制本地化文案、**克隆语音与短视频**，精准情绪共振" },
        { num: "03", title: "协同分发智能体", desc: "模拟真实作息跨平台矩阵投放，**撬动推荐算法放大传播**" },
        { num: "04", title: "反馈调优 + 认知投毒", desc: "监测舆论动态迭代话术，并借**间接提示词污染内部知识库**" }
      ],
      takeaways: [
        { label: "防御架构升级", text: "传统单条违禁词审核已彻底失效，防御必须升级为**「跨平台异常协同图谱溯源 + 实时多模态鉴伪 + 内部监督智能体沙箱」**。" }
      ]
    },
    {
      kicker: "热点 03 · 面向人的反社工赛道",
      title: "反 AI 社工防线与资本标杆",
      type: "cases",
      items: [
        { name: "Adaptive Security", meta: "a16z + OpenAI $146M+", desc: "**OpenAI Startup Fund 网安首投**，用高仿真 CEO 语音克隆与视频伪造演练员工防骗" },
        { name: "Doppel", meta: "a16z / Bessemer $600M+", desc: "跨社交媒体、域名、电话与暗网自动识别并关停针对高管与品牌的 **AI 仿冒欺诈**" },
        { name: "Reality Defender", meta: "KPMG 战略入股", desc: "实时多模态音视频深度伪造检测接口，直接嵌入**金融核身、客服中心与政企会议**" },
        { name: "Cymphony", meta: "红杉领投 $30M", desc: "打通人类员工与 AI 智能体统一的**劳动力权限图谱**，堵住人机交界数据泄密缺口" }
      ],
      takeaways: [
        { label: "商业闭环逻辑", text: "**人类基础失误仍是最大损失源头**，企业本就有刚性年度安全合规培训预算（参考 KnowBe4 46 亿美元私有化），**零底层 IT 改造按人头订阅**，国内企业级市场仍处蓝海。" }
      ]
    }
  ],
  sources: [
    { label: "SemiAnalysis: Cybersecurity Monday", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
    { label: "CIRG Lattice Cryptography Assessment", url: "https://cirg.org/" },
    { label: "Adaptive Security / Doppel / Cymphony Filings", url: "https://www.adaptivesecurity.com/" },
    { label: "SandboxAQ / NIST PQC Standards", url: "https://www.sandboxaq.com/" }
  ]
};
