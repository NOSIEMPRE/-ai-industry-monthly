window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.aiSecurityMatrix = {
  id: "d1",
  code: "D1",
  layout: "twoPillar",
  navTitle: "网安产业解读与核心框架",
  eyebrowTags: ["产业背景与框架"],
  title: "AI 网络安全产业解读与核心框架",
  thesis: "AI 正沿两条主线重塑网络安全产业：**主线一是保护 AI 与社会**（由模型与算力底座延伸至企业智能体与社会认知安全），**主线二是用 AI 重构传统网安**（以自动化攻防与智能托管替代高人力外包）。商业增长集中在权限管控与运营提效，国家级与院所重点落在科研沙箱、抗量子升级与认知对抗。",
  valueHighlights: [
    {
      label: "全球网安市场规模（2026E）",
      value: "$240B+",
      note: "Gartner 测算软件支出占比过半，同期中国市场规模突破 800 亿元人民币（IDC）"
    },
    {
      label: "模型实验室防御新增收入（2027E）",
      value: "$50B+",
      note: "SemiAnalysis 预测闭源实验室防御商业化年化增量，大企业单笔年约达千万至上亿美元"
    },
    {
      label: "AI 攻击 vs 复盘成本",
      value: "$12.3K vs $400K",
      note: "Hugging Face 遭 700 个开源模型智能体攻击的算力开销，对比 METR 事后人工翻查日志复盘成本"
    },
    {
      label: "2026 年三大并购合计",
      value: "$97B",
      note: "CrowdStrike 拟收购 Zscaler（$43.9B）、Google 收购 Wiz（$32B）与 Palo Alto 收购 CyberArk（$21.1B）"
    }
  ],
  industryPrimer: [
    {
      kicker: "产业解读 01 · 盈利模式",
      title: "海外靠软件订阅，国内向托管运营与纯软件转型",
      text: "海外网安龙头以**高留存年度订阅（ARR）**为主，靠多模块平台捆绑撑起千亿美元市值。国内过去偏重一次性硬件设备与人力密集型驻场交付，引入 **AI 安全托管运营（MSS）**与纯软件产品是提升盈利质量的核心拐点。"
    },
    {
      kicker: "产业解读 02 · 预算迁移",
      title: "安全预算从合规支出转向业务连续性刚需",
      text: "AI 把自动化漏洞挖掘与攻击成本压低一个数量级，企业新增安全预算不再流向传统边界防火墙，而是集中涌向**智能体数据权限、零漏洞供应链、自主攻防与反社工**等增量软件环节。"
    },
    {
      kicker: "产业解读 03 · 格局分化",
      title: "传统平台整合、模型实验室直供、初创抢占增量层",
      text: "**传统超级平台**借百亿美元并购把分散单品压成平台模块，**云巨头与前沿模型实验室**沿云底座与顶配模型向下直供高端防御，**独立 AI 原生初创**唯有切入巨头尚未做透的增量软件层才能守住高估值。"
    }
  ],
  lenses: [
    { key: "all", label: "全览视图" },
    { key: "commercial", label: "商业化高增长" },
    { key: "national", label: "国家与院所刚需" }
  ],
  pillars: [
    {
      code: "主线一",
      title: "AI 安全：保护 AI 与社会",
      sub: "底座安全 → 企业与科研应用 → 社会与国家延伸",
      accent: "pillar-left",
      nodes: [
        {
          step: "L1",
          title: "模型、算力与加密底座安全",
          sub: "防范模型失窃与蒸馏、多租户算力云数据泄露，并提前布局抗量子加密升级",
          lenses: ["commercial", "national"],
          players: [
            { name: "Anthropic", tier: "bigtech" },
            { name: "OpenAI", tier: "bigtech" },
            { name: "Dragos", tier: "ainative" },
            { name: "OpenRouter", tier: "ainative" },
            { name: "SandboxAQ", tier: "ainative" },
            { name: "国盾量子", tier: "legacy", cn: true },
            { name: "三未信安", tier: "legacy", cn: true }
          ],
          detailItems: [
            { label: "产业痛点", text: "企业将核心业务与数据接入大模型与第三方算力云时，最担心三类风险：**敏感提示词被算力商留存、多租户宿主机隔离被击穿，以及长期机密数据面临远期量子解密威胁**。" },
            { label: "代表玩家", text: "海外由 Anthropic（收购机密计算 Opaque Systems）、Dragos 与 OpenRouter（零留存探针核验）及 SandboxAQ（加密编排软件）领跑，国内由国盾量子、三未信安与电科网安主导商密硬件与量子专网。" },
            { label: "产业价值", text: "算力隐私核验与抗量子平滑升级正从可选项变成金融、政务与大企业采购云算力的**硬性准入门槛**。" }
          ]
        },
        {
          step: "L2",
          title: "企业智能体与科研应用安全（含 AI4S）",
          sub: "管控企业办公智能体与生物、材料科研平台的数据读取及工具调用边界",
          lenses: ["commercial", "national"],
          players: [
            { name: "Cyera", tier: "ainative" },
            { name: "Chainguard", tier: "ainative" },
            { name: "Cymphony", tier: "ainative" },
            { name: "SecureBio / IBBIS", tier: "ainative" },
            { name: "瑞莱智慧 RealAI", tier: "ainative", cn: true }
          ],
          detailItems: [
            { label: "产业痛点", text: "企业上线内部知识库（RAG）与自主执行任务的 AI 智能体时，**最怕智能体越权读取机密数据、误操作业务系统，或因上游开源组件投毒导致整体沦陷**，科研实验室还面临生物化学高危红线（CBRN）约束。" },
            { label: "代表玩家", text: "美国 Cyera 凭敏感数据盘点估值冲向 **120 至 200 亿美元**，Chainguard 凭零漏洞容器镜像估值 **35 至 40 亿美元**，SecureBio 与 IBBIS 专注生物科研安全评测，国内瑞莱智慧以大模型防火墙切入政企场景。" },
            { label: "产业价值", text: "这是目前**一级市场估值天花板最高**的独立软件板块，企业不补齐数据与权限安检，合规部门就不会批准 AI 智能体大规模投产。" }
          ]
        },
        {
          step: "L3",
          title: "社会与国家延伸安全（AI4SS）",
          sub: "应对多智能体舆论操纵、高仿真音视频诈骗与关键基础设施停服风险",
          lenses: ["national", "commercial"],
          players: [
            { name: "Adaptive Security", tier: "ainative" },
            { name: "Doppel", tier: "ainative" },
            { name: "Graphika", tier: "ainative" },
            { name: "Dragos", tier: "ainative" },
            { name: "瑞莱智慧 RealAI", tier: "ainative", cn: true }
          ],
          detailItems: [
            { label: "产业痛点", text: "AI 安全风险已跳出机房，外溢至**高仿真音视频诈骗、多智能体协同舆论操纵，以及电力、航空与金融等关键基础设施因频繁打补丁或误操作引发的次生停服**。" },
            { label: "代表玩家", text: "海外 Adaptive Security 与 Doppel 主攻企业反社工与品牌防冒充，Graphika 专注跨平台舆论协同溯源，Dragos 守卫能源工控，国内瑞莱智慧率先落地实时音视频鉴伪。" },
            { label: "产业价值", text: "兼具**国家级延伸安全（AI4SS）刚需**与**金融反诈、企业合规培训的高复购商业闭环**，传统网安厂商缺乏多模态生成与鉴伪积累，为 AI 原生与科研团队留出显著空间。" }
          ]
        }
      ]
    },
    {
      code: "主线二",
      title: "AI for 安全：用 AI 重构网安",
      sub: "漏洞审计 → 安全运营托管 → 源头缺陷验证",
      accent: "pillar-right",
      nodes: [
        {
          step: "S1",
          title: "自动化漏洞审计与渗透测试",
          sub: "用 AI 全天候模拟攻击持续查洞，替代低频昂贵的人工渗透外包",
          lenses: ["commercial"],
          players: [
            { name: "Anthropic", tier: "bigtech" },
            { name: "OpenAI", tier: "bigtech" },
            { name: "XBOW", tier: "ainative" },
            { name: "绿盟科技", tier: "legacy", cn: true },
            { name: "墨云科技", tier: "ainative", cn: true }
          ],
          detailItems: [
            { label: "产业痛点", text: "全球公开软件漏洞年破十万、AI 发起攻击的算力成本已压至万元级美元，传统企业**一年花重金请人工红队查一两次漏洞的模式彻底跟不上节奏**。" },
            { label: "代表玩家", text: "前沿实验室（Anthropic Project Glasswing、OpenAI Daybreak）直签财富 500 强**千万至上亿美元**年度防御大单，独立独角兽 XBOW 估值破十亿美元，国内绿盟科技与墨云科技正在推进自动化红队。" },
            { label: "产业价值", text: "SemiAnalysis 测算仅前沿模型防御商业化在 2027 年即可新增 **500 亿美元以上**收入，是整个网安行业增速最快的纯增量池。" }
          ]
        },
        {
          step: "S2",
          title: "智能化安全运营托管（AI SOC / MSS）",
          sub: "用防御专用模型自动分诊绝大多数初级告警，将人工外包改造成高毛利订阅",
          lenses: ["commercial"],
          players: [
            { name: "Corma", tier: "ainative" },
            { name: "CrowdStrike", tier: "legacy" },
            { name: "Microsoft Sentinel", tier: "bigtech" },
            { name: "安恒信息", tier: "legacy", cn: true },
            { name: "深信服", tier: "legacy", cn: true }
          ],
          detailItems: [
            { label: "产业痛点", text: "传统安全运营中心（SOC）每天淹没在海量误报里，企业招不起也留不住足够多的全天候值守专家，**国内网安公司更因此长期困在人力密集、低毛利的交付结构中**。" },
            { label: "代表玩家", text: "以色列新实验室 Corma 从零训练防御专用基础模型，A 轮即获 **10 亿美元**估值，国内安恒信息（恒脑）与深信服（安全 GPT）正借 AI 大幅压缩托管值守人力。" },
            { label: "产业价值", text: "直接改写网安行业的商业模型，把传统约 30% 毛利率的人力外包服务升级为 **70% 以上毛利率的年度订阅服务**。" }
          ]
        },
        {
          step: "S3",
          title: "软件与芯片源头缺陷验证",
          sub: "在代码、加密协议与芯片出厂前用 AI 辅助开展数学级严格排错",
          lenses: ["national"],
          players: [
            { name: "Google", tier: "bigtech" },
            { name: "Anthropic", tier: "bigtech" },
            { name: "Harmonic AI", tier: "ainative" },
            { name: "国内高校与院所", tier: "bigtech", cn: true }
          ],
          detailItems: [
            { label: "产业痛点", text: "AI 编程让全球代码产出暴增，靠事后发现漏洞再打补丁已难以为继，操作系统内核、加密协议与芯片底层需要**在出厂前从源头消除高危缺陷**。" },
            { label: "代表玩家", text: "Google DeepMind 已用 AI 自动完成真实加密通信协议的形式化验证，Anthropic 与 AWS 用来校验云授权策略与芯片指令，Harmonic AI 切入神经符号数学验证。" },
            { label: "产业价值", text: "代表商业网安公司最难替代的**源头底层能力**，直接服务基础软件、国密标准与国产芯片自主可控，是国家级科研院所的天然制高点。" }
          ]
        }
      ]
    }
  ],
  spotlightsTitle: "值得关注的增量产业方向",
  spotlightsSub: "聚焦商业逻辑与国内外产业机会",
  spotlightsCards: [
    {
      num: "01",
      tag: "基础设施升级",
      title: "抗量子加密升级：纯软件全网替换（PQC）vs 物理专网（QKD）",
      summary: "两条完全不同的产业路线：欧美押注全网纯软件平滑替换与算法热切换编排，中国兼具信创周期与物理量子骨干网。",
      rows: [
        { label: "路线区分", text: "**后量子密码（PQC）**靠抗量子数学算法纯软件升级，直接覆盖全网网站、云平台与金融支付。**量子密钥分发（QKD）**靠物理光量子与专用光纤或卫星链路，服务政务、国防与金融核心专线。" },
        { label: "产业机会", text: "Anthropic 研究打破一次替换算法永久无忧的预期，高毛利软件机会转向**帮大企业不停机热切换加密标准的编排平台**（SandboxAQ、QuSecure），国内国盾量子、三未信安与电科网安适合在金融与关基推行 **PQC + QKD 双轨融合**。" }
      ]
    },
    {
      num: "02",
      tag: "AI4SS 国家级刚需",
      title: "多智能体认知与舆论对抗：攻击外溢至社会信任与知识库",
      summary: "网络攻击正从窃取数据与勒索赎金，升级为多智能体协同舆论操纵与知识库认知投毒，传统单条内容审核已经失效。",
      rows: [
        { label: "威胁变化", text: "攻击方已能组织**侦察画像 → 多模态定制话术 → 跨平台矩阵分发 → 实时反馈调优**的自动化协同集群，并借外部网页污染企业与机构内部检索智能体的知识库。" },
        { label: "产业机会", text: "传统敏感词过滤彻底过时，预算正向**跨平台异常协同图谱溯源（Graphika）、实时音视频鉴伪（瑞莱智慧）与内部智能体监督沙箱**迁移。" }
      ]
    },
    {
      num: "03",
      tag: "高复购商业蓝海",
      title: "面向人的反社工防线：OpenAI 基金与 a16z 重仓的高复购蓝海",
      summary: "人类失误仍是企业最大安全缺口，AI 仿真钓鱼演练与防冒充无需改造底层 IT，直接切入刚性合规培训预算。",
      rows: [
        { label: "资本验证", text: "**Adaptive Security**（OpenAI Startup Fund 网安首投加 a16z 融资超 1.46 亿美元）用高仿真高管克隆语音和视频演练员工防骗，**Doppel**（估值超 6 亿美元）跨社媒与暗网关停品牌仿冒，**Reality Defender** 获毕马威入股嵌入金融核身。" },
        { label: "产业机会", text: "欧美大企业原本就有强制安全培训预算（老牌龙头 KnowBe4 曾以 46 亿美元私有化），按人头收年费、上线零摩擦，而**国内企业级反社工仿真演练 SaaS 目前仍是一片蓝海**。" }
      ]
    }
  ],
  sources: [
    { label: "SemiAnalysis: Cybersecurity Monday", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
    { label: "CIRG / Cloudflare PQC Assessments (2026-11-30)", url: "https://cirg.org/" },
    { label: "Adaptive Security / Doppel / Cyera / Chainguard", url: "https://www.crunchbase.com/" }
  ]
};
