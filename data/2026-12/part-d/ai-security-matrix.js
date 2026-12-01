window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.aiSecurityMatrix = {
  id: "d2",
  code: "D2",
  navTitle: "AI 安全战略框架与三大热点",
  eyebrowTags: ["专题研判 · 上"],
  title: "AI 安全双轴战略框架与三大前沿热点",
  thesis: "以「AI 安全（内生 / 应用与 AI4S / 延伸与 AI4SS）」与「AI for 安全」双轴透视技术演进，2026 年底产业最关键的三个增量拐点集中在后量子密码敏捷性、多智能体认知与意识形态对抗，以及面向“人的薄弱环”的反社工新赛道。",
  cashflowLabel: "战略纵深主线",
  cashflow: "商业化侧重应用控制面与自主攻防提效，国家与院所侧重密码敏捷性、AI4S 科研沙箱与 AI4SS 认知对抗",
  lenses: [
    { key: "all", label: "全览视图" },
    { key: "us_vc", label: "美国 VC 重仓" },
    { key: "cn_gap", label: "国内追赶缺口" },
    { key: "national", label: "国家战略刚需" }
  ],
  stages: [
    {
      code: "AI 安全 · 内生",
      name: "内生安全（模型、算力与密码底座）",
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
            { label: "核心洞察", text: "Anthropic 格密码研究虽无近期实用威胁，但打破单一算法永久安全幻想，将溢价推向密码敏捷性（算法热插拔）。" },
            { label: "中国优势", text: "兼具商用密码信创替换周期与全球领先 QKD 骨干网，适合在金融与关基推行 PQC 加 QKD 双轨融合。" }
          ]
        }
      ]
    },
    {
      code: "AI 安全 · 应用",
      name: "应用安全（企业智能体与 AI4S 场景）",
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
            { label: "中美落差", text: "美国 Cyera 估值冲向 120 至 200 亿美元，红杉加注 Cymphony，而国内多云智能体动态权限纯软件控制面仍处早期。" },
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
            { label: "格局动向", text: "Protect AI 与 Lakera 已被巨头收编，独立软件供应链独角兽 Chainguard 估值达 35 至 40 亿美元。" },
            { label: "国内落点", text: "国内仍缺乏开发者级零漏洞开源供应链底座，深信服与奇安信正把 GenAI 网关纳入政企标配。" }
          ]
        },
        {
          title: "AI4S 科研设施与高危科学领域安全",
          sub: "生物化学红线 · 科研数据不出域 · 自主实验沙箱",
          tag: "院所核心场景",
          lenses: ["national", "cn_gap"],
          players: [
            { name: "生物安全合规评测", hot: true },
            { name: "自主实验室权限沙箱" },
            { name: "科学数据分级隔离", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "AI 蛋白设计与自主干湿实验平台提速，带来生物化学高危红线越界、科研数据泄露与实验设备越权三重风险。" },
            { label: "防御重点", text: "构建科学数据隔离网关、防篡改自动验证环境以及面向合成生物/材料实验的前置安全筛查。" },
            { label: "院所优势", text: "传统商业网安缺乏跨学科科学语境，科研院所与大药企联合定义 AI4S 安全标准具备天然护城河。" }
          ]
        }
      ]
    },
    {
      code: "AI 安全 · 延伸",
      name: "延伸安全（AI4SS 国家与社会安全）",
      accent: "stage-c",
      cols: 3,
      nodes: [
        {
          title: "多智能体认知与意识形态对抗",
          sub: "四角色协同舆论操纵 · 间接提示词认知投毒",
          tag: "国家级新战场",
          lenses: ["national"],
          players: [
            { name: "跨平台协同图谱溯源", hot: true },
            { name: "监督智能体沙箱" },
            { name: "知识库防认知投毒", cn: true }
          ],
          detailItems: [
            { label: "攻击演进", text: "从单点黑客入侵升级为“情报侦察 → 多模态话术定制 → 矩阵分发 → 情绪反馈调优”的多智能体认知战闭环。" },
            { label: "混合威胁", text: "通过间接提示词注入污染公开网页与知识库，无声劫持机构内部检索智能体放大偏见或虚假信息。" },
            { label: "防御架构", text: "传统单条内容审核失效，须升级为跨平台协同行为图谱溯源、实时鉴伪与监督智能体沙箱。" }
          ]
        },
        {
          title: "人的防线：AI 社工培训与实时鉴伪",
          sub: "高仿真语音/视频演练 · 品牌防冒充 · 多模态鉴伪",
          tag: "高复购新蓝海",
          lenses: ["us_vc", "cn_gap"],
          players: [
            { name: "Adaptive Security", note: "a16z+OAI $146M", hot: true },
            { name: "Doppel", note: "$600M+估值", hot: true },
            { name: "Hoxhunt" },
            { name: "Reality Defender", note: "KPMG入股" }
          ],
          detailItems: [
            { label: "技术本质", text: "以 AI 生成高仿真语音克隆、深度伪造视频与钓鱼演练加固“人的薄弱环”，并在通信/会议中实时鉴伪。" },
            { label: "资本验证", text: "OpenAI Startup Fund 与 a16z 联合重仓 Adaptive Security（融超 1.46 亿美元），KPMG 战略入股 Reality Defender。" },
            { label: "国内缺口", text: "直接切入企业合规培训与金融反诈预算、上线摩擦极低，国内企业级反社工 SaaS 仍处蓝海。" }
          ]
        },
        {
          title: "关键基础设施安全与可控变更管理",
          sub: "能源/航空/金融防瘫 · 自动化灰度回滚",
          tag: "防止次生停服",
          lenses: ["national", "cn_gap"],
          players: [
            { name: "关基高频补丁验证", hot: true },
            { name: "网络配置故障隔离" },
            { name: "信创关基应急演练", cn: true }
          ],
          detailItems: [
            { label: "现实教训", text: "NSA 因仓促推送 PHP2Shell 补丁致绝密网宕机近四天，FAA 因单台路由器误配置引发全美停飞。" },
            { label: "核心门槛", text: "年超十万 CVE 下漏洞发现不再稀缺，能做到自动生成可验证补丁、严格故障隔离与秒级回滚才是真壁垒。" },
            { label: "产业落点", text: "能源电网、金融核心网与通信骨干网的高确定性变更编排与信创应急演练。" }
          ]
        }
      ]
    },
    {
      code: "AI for 安全",
      name: "以 AI 重构传统网安与自主攻防（AI for Security）",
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
            { label: "商业价值", text: "海外 Corma 成立即获 10 亿美元独角兽估值，验证 AI 自主运营的极高资本认可度。" },
            { label: "国内破局", text: "安恒、深信服借安全大模型重构 MSS 托管运营，是打破国内网安重人力低毛利魔咒的最现实路径。" }
          ]
        },
        {
          title: "前沿白名单审计与自主 AI 渗透测试",
          sub: "机器速度挖洞 · 持续主动攻击面验证",
          tag: "2027 预计 $50B+",
          lenses: ["us_vc", "cn_gap"],
          players: [
            { name: "Anthropic Glasswing", hot: true },
            { name: "OpenAI Daybreak", hot: true },
            { name: "Palo Alto Unit 42" },
            { name: "XBOW", note: "$1B+独角兽", hot: true },
            { name: "绿盟风云卫", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "多智能体 7×24 小时模拟真实黑客扫描核心源码、API 与云配置，直接输出可利用攻击路径验证。" },
            { label: "商业价值", text: "Anthropic 与 OpenAI 直签大企业八至九位数美元防御大单，XBOW 晋级 10 亿美元独角兽。" },
            { label: "国内发力", text: "依托国产高性价比开源模型，孵化“自主红队 + 沙箱补丁验证”平台兼具国内替代与出海潜力。" }
          ]
        },
        {
          title: "AI 辅助密码分析与形式化安全验证",
          sub: "数学证明辅助 · Lean 4 验证 · 底层代码免疫",
          tag: "前沿科研制高点",
          lenses: ["national"],
          players: [
            { name: "Anthropic 格密码研究", hot: true },
            { name: "Lean 4 形式化验证" },
            { name: "芯片与内核安全验证", cn: true }
          ],
          detailItems: [
            { label: "技术本质", text: "结合前沿推理模型与形式化验证工具（Lean 4），在密码算法、操作系统内核与芯片设计阶段数学证明消除缺陷。" },
            { label: "战略意义", text: "代表科研院所最难被商业公司替代的源头安全能力，直接关系基础软件、国密标准与芯片底层可信度。" },
            { label: "布局建议", text: "建设面向编译器、密码协议与国产芯片架构的高保真形式化自动验证环境。" }
          ]
        }
      ]
    }
  ],
  spotlights: [
    {
      kicker: "热点 01 · 后量子密码与量子加密",
      title: "PQC vs QKD 路线对照与 Anthropic 格密码 Insight",
      type: "compare",
      columns: ["对比维度", "后量子密码（PQC）", "量子密钥分发（QKD）"],
      rows: [
        ["原理与部署", "抗量子数学难题，纯软件/固件与芯片 IP 升级，复用现有互联网", "单光子量子物理不可克隆，需专用量子收发设备与定制光纤/卫星链路"],
        ["核心场景", "全网 TLS、代码签名、云平台、金融支付与物联网全量替换", "国家级政务专网、国防军工、金融核心城域与干线专线"],
        ["2026 进度", "NIST FIPS 203/204/205 已定标，美 CNSA 2.0 强制 2027–2035 替换", "中国骨干网与卫星全球领先，商密信创与运营商专网加速融合"],
        ["代表玩家", "SandboxAQ / PQShield / QuSecure / Cloudflare / IBM", "国盾量子（PQC+QKD 融合）/ 三未信安 / 电科网安"]
      ],
      takeaways: [
        { label: "核心 Insight", text: "Anthropic 11 月 30 日格密码论文无近期实用威胁（CIRG 已确认），但打破“单算法永久安全”幻想，高溢价从卖算法转向密码敏捷性（算法热插拔编排）。" },
        { label: "中国窗口", text: "欧美主攻纯软件 PQC，中国兼具商密信创替换周期与 QKD 骨干网，金融与关基推行 PQC + QKD 双轨融合具备独特工程落点。" }
      ]
    },
    {
      kicker: "热点 02 · AI4SS 延伸安全新战场",
      title: "多智能体认知与意识形态对抗演进",
      type: "flow",
      steps: [
        { num: "01", title: "情报侦察智能体", desc: "抓取社媒开源数据，定位特定群体焦虑点与文化裂痕" },
        { num: "02", title: "多模态话术智能体", desc: "批量定制本地化文案、克隆语音与短视频，精准情绪共振" },
        { num: "03", title: "协同分发智能体", desc: "模拟真实作息跨平台矩阵投放，撬动推荐算法放大传播" },
        { num: "04", title: "反馈调优 + 认知投毒", desc: "监测舆论动态迭代话术，并借间接提示词污染内部知识库" }
      ],
      takeaways: [
        { label: "防御架构升级", text: "传统单条违禁词审核已彻底失效，防御必须升级为「跨平台异常协同图谱溯源 + 实时多模态鉴伪 + 内部监督智能体沙箱（Supervisor Agents）」。" }
      ]
    },
    {
      kicker: "热点 03 · 硅谷低摩擦高复购新蓝海",
      title: "面向人的 AI 防线与反社会工程学",
      type: "cases",
      items: [
        { name: "Adaptive Security", meta: "a16z + OpenAI $146M+", desc: "OpenAI Startup Fund 网安首投，用高仿真 CEO 语音克隆与视频伪造演练员工防骗" },
        { name: "Doppel", meta: "a16z / Bessemer $600M+", desc: "跨社交媒体、域名、电话与暗网自动识别并关停针对高管与品牌的 AI 仿冒欺诈" },
        { name: "Reality Defender", meta: "KPMG 战略入股", desc: "实时多模态音视频深度伪造检测接口，直接嵌入金融核身、客服中心与政企会议" },
        { name: "Cymphony", meta: "红杉领投 $30M", desc: "打通人类员工与 AI 智能体统一的劳动力权限图谱，堵住人机交界数据泄密缺口" }
      ],
      takeaways: [
        { label: "商业闭环逻辑", text: "人类基础失误仍是最大损失源头，企业本就有刚性年度安全合规培训预算（参考 KnowBe4 46 亿美元私有化），零底层 IT 改造按人头订阅，国内企业级市场仍处蓝海。" }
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
