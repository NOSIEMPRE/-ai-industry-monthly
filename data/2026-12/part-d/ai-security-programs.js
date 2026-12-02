window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.aiSecurityPrograms = {
  id: "d3",
  code: "D3",
  navTitle: "前沿实验室与国家级安全计划",
  eyebrowTags: ["专题研判 · 专属计划"],
  title: "前沿实验室与国家级安全计划",
  thesis: "前沿模型自主挖掘零日漏洞的能力已跨过双用途临界点，**“公开发布 + 通用护栏”模式正在失效**。欧美头部实验室与国家机构正全面转向**受控白名单准入与专属防御计划**，而中国开源模型虽具备顶级攻防性价比，但在受信任防御者白名单通道与国家级自主修补机制上仍存明显空白。",
  lenses: [
    { key: "all", label: "全部计划" },
    { key: "labs", label: "前沿实验室" },
    { key: "national", label: "国家级机制" }
  ],
  labsTitle: "三大前沿实验室专属防御计划",
  labsSub: "点击切换查看底层模型、准入分层与商业化机制",
  labPrograms: [
    {
      name: "Anthropic · Project Glasswing",
      launched: "2026.04",
      tag: "闭源直供标杆",
      sub: "受限未公开 Claude Mythos · 跨行业白名单邀请",
      chips: [
        { name: "Claude Mythos", hot: true },
        { name: "AWS GovCloud" },
        { name: "并 Opaque Systems" }
      ],
      detailItems: [
        { label: "模型与工具", text: "采用受限未公开发布的前沿模型 **Claude Mythos** 开展零日漏洞深度审计，并结合收购的 **Opaque Systems** 提供可信执行环境（TEE）机密推理。" },
        { label: "准入机制", text: "实行**跨行业白名单邀请制**，严禁公开发布底层攻防能力，同时经 **AWS GovCloud** 向美国公共部门开放受控防御通道。" },
        { label: "伙伴与商业", text: "联合苹果、AWS、Google、微软、思科、CrowdStrike 与 Linux 基金会加固关键基础软件，并直签财富 500 强**千万至上亿美元**年度防御合约。" },
        { label: "战略意义", text: "率先验证“受限前沿模型本身即顶级网络安全基础设施”的高客单闭源商业模式。" }
      ]
    },
    {
      name: "OpenAI · Daybreak",
      launched: "2026.05 / 12.02 升级",
      tag: "分级白名单 + 云渠道",
      sub: "GPT-6 / 6.2 Cyber · 登陆 AWS Bedrock · $25M 补贴",
      chips: [
        { name: "GPT-6.2 Cyber", hot: true },
        { name: "AWS Bedrock / $25M", hot: true },
        { name: "摩根大通标杆" },
        { name: "并 Promptfoo / 洽 Trail of Bits" }
      ],
      detailItems: [
        { label: "模型与工具", text: "12 月 2 日在 AWS re:Invent 推出效率更高的 **GPT-6.2 Cyber**（即将登陆 Bedrock 并开放核验申请），与 **Codex Security** 及 **AWS Continuum** 打通真实路径验洞与自动补丁测试。" },
        { label: "准入机制", text: "通过 **Trusted Access for Cyber** 分级核验：Daybreak Red（GPT-6 / 6.2 Cyber）限核验机构做授权红队渗透，Daybreak Blue（GPT-6 Sol/Luna）面向日常代码审查与防守核验。" },
        { label: "伙伴与商业", text: "摩根大通已率先在 Bedrock 上用于红队渗透，OpenAI 另出资最高 **2,500 万美元** AWS 额度补贴七大关键行业（每家上限 5 万美元），联合 AWS 派驻前线工程师（FDE），并购 **Promptfoo**、洽购 **Trail of Bits**。" },
        { label: "战略意义", text: "借全球最大公有云渠道 + 补贴 + FDE 驻场，率先跑通模型实验室直接切入关键基础设施常态化防御的规模化路径。" }
      ]
    },
    {
      name: "Google DeepMind · Fairwind",
      launched: "2026 年底",
      tag: "云安一体闭环",
      sub: "特化 Gemini · CodeMender 自动修补 · Big Sleep 挖洞",
      chips: [
        { name: "CodeMender", hot: true },
        { name: "Big Sleep" },
        { name: "联动 Wiz / Mandiant" }
      ],
      detailItems: [
        { label: "模型与工具", text: "整合网安特化 **Gemini 模型**、自动发现测试并安全修补漏洞的 **CodeMender** 智能体，以及源自 Project Zero 体系的 **Big Sleep** 漏洞发现系统。" },
        { label: "准入机制", text: "采取**定向邀请准入制**，优先向政府机构、电信运营商与医疗等高敏感关键基础设施防御团队提供早期访问。" },
        { label: "伙伴与商业", text: "与谷歌 320 亿美元收购的多云安全平台 **Wiz** 及顶级威胁情报机构 **Mandiant** 深度协同，直连全球跨云企业客户。" },
        { label: "战略意义", text: "将前沿漏洞挖掘、自动化补丁工程与多云原生安全平台整合成唯一跨云闭环。" }
      ]
    }
  ],
  nationalTitle: "国家级安全攻防计划与治理机制",
  nationalSub: "点击卡片展开核心机制、落地成果与国内补位建议",
  nationalCards: [
    {
      num: "01",
      title: "美国 DARPA AIxCC（AI 网络挑战赛）",
      tag: "$29.5M · 自主攻防开源",
      summary: "2,950 万美元悬赏全自主漏洞发现与修补系统（CRS），决赛开源方案直接催化 OpenAI 洽购亚军。",
      rows: [
        { label: "核心机制", text: "历时两年、总奖金 **2,950 万美元**，要求参赛团队打造全自主**网络推理系统（CRS）**，在无人工干预下自动发现并修补关键开源基础设施漏洞。" },
        { label: "落地成果", text: "2025 年 8 月 DEF CON 33 决赛由 **Team Atlanta**（佐治亚理工/三星/KAIST，$4M）、**Trail of Bits**（$3M）与 **Theori**（$1.5M）包揽前三，**全部决赛系统已开源**并直接催化 OpenAI 洽购 Trail of Bits。" }
      ]
    },
    {
      num: "02",
      title: "美国 NIST CAISI 与英国 UK AISI",
      tag: "国家级前置红队闸口",
      summary: "英国更名为 AI Security Institute，美英监管从泛伦理对齐转向国家级网络攻击与生化红队评测。",
      rows: [
        { label: "机制演进", text: "英国于 2025 年初正式将 AI 安全研究所更名为 **AI Security Institute（UK AISI）**，与美国商务部旗下 **NIST CAISI** 协同，对前沿模型上线前执行自主网络攻击与生化（CBRN）强制红队评测。" },
        { label: "战略信号", text: "欧美政府治理重心已从泛伦理对齐彻底转向**国家网络安全与双用途能力边界管控**，并与 Glasswing、Fairwind 等实验室白名单深度联动。" }
      ]
    },
    {
      num: "03",
      title: "攻防错位：通用护栏反噬一线防御者",
      tag: "白名单兴起的直接动因",
      summary: "Hugging Face 遭攻击排查日志反遭 Claude 通用护栏拒答，倒逼“公开严控 + 核验放宽”成为共识。",
      rows: [
        { label: "现实案例", text: "Hugging Face 遭 700 个智能体攻击并急需用 Claude Opus 4.8 排查日志时，反遭通用安全护栏 **API 拒答**，SemiAnalysis 团队加固集群隔离时亦屡屡碰壁。" },
        { label: "治理共识", text: "面向公众的通用版必须严防恶意滥用，真正的一线防御者则必须通过**身份核验白名单**获取放宽护栏的高阶防御模型，这正是全球十余个专属计划密集涌现的根源。" }
      ]
    },
    {
      num: "04",
      title: "中国现状与机制补位建议",
      tag: "TC260 / CNCERT / 开源白名单",
      summary: "国产开源模型攻防已达第一梯队，亟需建立分级防御白名单与常态化自主修补众测平台。",
      rows: [
        { label: "现状落差", text: "国内 **TC260** 与监管体系已建起大模型合规与内容安全基准，但国产开源模型（DeepSeek / GLM / Qwen / Kimi）攻防能力进入全球第一梯队的同时，**缺乏国家级受信任防御者白名单与类 AIxCC 自主修补众测机制**。" },
        { label: "落地路径", text: "建议由国家级科研院所牵头，联合头部模型实验室与金融/能源/电信关键基础设施单位，建立**分级身份核验防御白名单（对标 Daybreak Blue/Red）**与国产基础软件常态化自主漏洞修补演练平台。" }
      ]
    }
  ],
  sources: [
    { label: "Anthropic Project Glasswing (2026-04)", url: "https://www.anthropic.com/" },
    { label: "OpenAI Daybreak & Trusted Access for Cyber (2026-05)", url: "https://openai.com/" },
    { label: "Google DeepMind Fairwind & CodeMender (2026)", url: "https://deepmind.google/" },
    { label: "DARPA AIxCC Finals & NIST CAISI / UK AISI", url: "https://aicyberchallenge.com/" }
  ]
};
