window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.aiSecurityPrograms = {
  id: "d4",
  code: "D4",
  navTitle: "前沿实验室与国家级安全计划",
  eyebrowTags: ["专题研判 · 专属计划"],
  title: "前沿实验室与国家级安全计划",
  thesis: "前沿模型自主挖掘零日漏洞的能力已跨过双用途临界点，**“公开发布 + 通用护栏”模式正在失效**。欧美头部实验室与国家机构正全面转向**受控白名单准入与专属防御计划**，而中国开源模型虽具备顶级攻防性价比，但在受信任防御者白名单通道与国家级自主修补机制上仍存明显空白。",
  labsTitle: "前沿模型实验室专属防御计划对照",
  labsSub: "三大闭源实验室从公开发布转向“身份核验 + 受控白名单”防御体系",
  labRows: [
    {
      program: "Anthropic · Project Glasswing",
      launched: "2026.04 启动",
      model: "受限未公开发布的 **Claude Mythos** + 并购 Opaque Systems 机密推理",
      access: "**跨行业白名单邀请制**，严禁公开发布，经 **AWS GovCloud** 向美国公共部门开放防御能力",
      partners: "联合苹果、AWS、Google、微软、思科、CrowdStrike 与 Linux 基金会，直签财富 500 强**千万至上亿美元**年约",
      status: "闭源直供标杆",
      statusTone: "accent"
    },
    {
      program: "OpenAI · Daybreak & Trusted Access",
      launched: "2026.05 启动",
      model: "**GPT-5.5/5.6-Cyber** 特化模型 + **Codex Security** 持续代码防御与补丁验证",
      access: "**分级准入机制**：Daybreak Blue 面向广泛防御任务，Daybreak Red 限核验机构开展高危红队渗透",
      partners: "承诺 **10 亿美元模型额度**支持关键基础设施防御者，并入 **Promptfoo**，洽购 AIxCC 亚军 **Trail of Bits**",
      status: "分级白名单",
      statusTone: "accent"
    },
    {
      program: "Google DeepMind · Fairwind",
      launched: "2026 年底启动",
      model: "网安特化 **Gemini 模型** + **CodeMender** 自动修补智能体 + **Big Sleep** 漏洞发现",
      access: "**定向邀请准入制**，优先面向政府部门、电信与医疗等关键基础设施高优先级防御团队",
      partners: "与 Google Project Zero 及 320 亿美元收购的 **Wiz**、**Mandiant** 威胁情报打通为统一多云防御闭环",
      status: "云安一体闭环",
      statusTone: "neutral"
    }
  ],
  nationalTitle: "国家级安全攻防计划与治理机制",
  nationalSub: "欧美攻防演练与评测闸口加速成型，国内受信任防御白名单待补位",
  nationalCards: [
    {
      num: "01",
      title: "美国 DARPA AIxCC（AI 网络挑战赛）",
      tag: "$29.5M · 自主攻防开源",
      rows: [
        { label: "核心机制", text: "历时两年、总奖金 **2,950 万美元**，要求参赛团队打造全自主**网络推理系统（CRS）**，在无人工干预下自动发现并修补关键开源基础设施漏洞。" },
        { label: "落地成果", text: "2025 年 8 月 DEF CON 33 决赛由 **Team Atlanta**（佐治亚理工/三星/KAIST，$4M）、**Trail of Bits**（$3M）与 **Theori**（$1.5M）包揽前三，**全部决赛系统已开源**并直接催化 OpenAI 洽购 Trail of Bits。" }
      ]
    },
    {
      num: "02",
      title: "美国 NIST CAISI 与英国 UK AISI",
      tag: "国家级前置红队闸口",
      rows: [
        { label: "机制演进", text: "英国于 2025 年初正式将 AI 安全研究所更名为 **AI Security Institute（UK AISI）**，与美国商务部旗下 **NIST CAISI** 协同，对前沿模型上线前执行自主网络攻击与生化（CBRN）强制红队评测。" },
        { label: "战略信号", text: "欧美政府治理重心已从泛伦理对齐彻底转向**国家网络安全与双用途能力边界管控**，并与 Glasswing、Fairwind 等实验室白名单深度联动。" }
      ]
    },
    {
      num: "03",
      title: "攻防错位：通用护栏反噬一线防御者",
      tag: "白名单兴起的直接动因",
      rows: [
        { label: "现实案例", text: "Hugging Face 遭 700 个智能体攻击并急需用 Claude Opus 4.8 排查日志时，反遭通用安全护栏 **API 拒答**，SemiAnalysis 团队加固集群隔离时亦屡屡碰壁。" },
        { label: "治理共识", text: "面向公众的通用版必须严防恶意滥用，真正的一线防御者则必须通过**身份核验白名单**获取放宽护栏的高阶防御模型，这正是全球十余个专属计划密集涌现的根源。" }
      ]
    },
    {
      num: "04",
      title: "中国现状与机制补位建议",
      tag: "TC260 / CNCERT / 开源白名单",
      rows: [
        { label: "现状落差", text: "国内 **TC260** 与监管体系已建起大模型合规与内容安全基准，但国产开源模型（DeepSeek / GLM / Qwen / Kimi）攻防能力进入全球第一梯队的同时，**缺乏国家级受信任防御者白名单与类 AIxCC 自主修补众测机制**。" },
        { label: "落地切口", text: "建议由国家级科研院所牵头，联合头部模型实验室与金融/能源/电信关键基础设施单位，建立**分级身份核验防御白名单（对标 Daybreak Blue/Red）**与国产基础软件常态化自主漏洞修补演练平台。" }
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
