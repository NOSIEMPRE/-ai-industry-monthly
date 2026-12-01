window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.aiSecurityBigBets = {
  id: "d3",
  code: "D3",
  navTitle: "中美对照与四大 Big Bet",
  eyebrowTags: ["专题研判 · 下"],
  title: "中美布局对照与四大产业 Big Bet",
  thesis: "美国一线基金重仓的是**高毛利独立软件与防御专用模型**，中国网安的破局点不在重复造防火墙硬件，而在于把**国产低成本开源模型、商用密码信创周期与多模态科研积累**转化为替代人头外包、卡位上线验收的标准化产品。",
  comparisonTitle: "中美一线资本与产业布局对照",
  comparisonSub: "美国 Sequoia / a16z / Cyberstarts / NEA 2025–2026 代表标的 vs 国内现状",
  comparisonRows: [
    {
      track: "防御基模与自主攻防",
      us: "**Corma**（$1B，NEA / 红杉）、**XBOW**（$1B+，DFJ）",
      cn: "传统网安厂在旧产品外挂安全大模型为主，**缺独立高估值攻防团队**，自动补丁与灰度回滚弱",
      status: "缺独立龙头",
      statusTone: "alert"
    },
    {
      track: "智能体数据与权限（DSPM / NHI）",
      us: "**Cyera**（$12B–$20B）、**Cymphony**（红杉）、PANW 并 CyberArk",
      cn: "偏重静态数据库审计，面向**多云知识库与智能体动态最小权限**的纯软件产品尚处早期",
      status: "纯软件早期",
      statusTone: "alert"
    },
    {
      track: "供应链与抗量子迁移（PQC）",
      us: "**Chainguard**（$3.5B–$4B）、**SandboxAQ**（$300M+）、PQShield",
      cn: "国盾、三未、电科网安在**芯片与 QKD 专网领先**，但**软件级加密盘点热切换与零 CVE 底座**薄弱",
      status: "硬强软弱",
      statusTone: "neutral"
    },
    {
      track: "反社工培训与实时鉴伪",
      us: "**Adaptive Security**（$146M+）、**Doppel**（$600M+）、Reality Defender",
      cn: "瑞莱智慧已落地深度伪造鉴伪，但**企业级 AI 社工仿真培训与高管防伪冒 SaaS** 仍处蓝海",
      status: "企业级蓝海",
      statusTone: "accent"
    },
    {
      track: "模型直供防御与智算云审计",
      us: "**Anthropic**（Glasswing / Opaque）、**OpenAI**（Daybreak / Promptfoo）、Dragos",
      cn: "**DeepSeek / GLM / Qwen / Kimi 攻防性价比居全球第一梯队**，但白名单通道与智算云 ZDR 认证待建",
      status: "底座领先",
      statusTone: "accent"
    }
  ],
  bigBetsTitle: "可落地的四大产业 Big Bet",
  bigBetsSub: "按产品形态、付费场景、竞争壁垒与落地路径逐项拆解",
  bigBets: [
    {
      num: "01",
      title: "开源模型驱动的「自主渗透 + 自动修补验证」托管平台",
      tag: "对标 XBOW + Corma",
      rows: [
        { label: "产品形态", text: "基于 DeepSeek / GLM / Qwen 做攻防强化学习后训练，输出**可复现漏洞利用脚本 + 通过单测的最小补丁 PR**，并自动处置安全运营中心（SOC）80% 以上低危告警。" },
        { label: "付费场景", text: "直接替代金融、运营商与互联网中大厂每年数百万至上千万元的**“护网外包红队 + 7×24 驻场运维”预算**，将传统安全外包约 30% 毛利率提升至 70% 以上软件订阅水平。" },
        { label: "竞争壁垒", text: "传统网安上市公司营收高度绑定人力交付与硬件出货，以 AI 压缩驻场规模会直接冲击既有营收结构，**AI 原生独立团队在结果导向的订阅替代上包袱更轻**。" },
        { label: "落地路径", text: "以**国产开源模型 + 私有化部署**优先切入城商行、券商与出海 SaaS 企业的常态化 Web/API 渗透验证，同步向海外开发者市场输出高性价比自动化渗透工具。" }
      ]
    },
    {
      num: "02",
      title: "企业与科研智能体「数据与工具权限防火墙（DSPM + NHI）」",
      tag: "对标 Cyera + Cymphony",
      rows: [
        { label: "产品形态", text: "无代理旁路部署的**智能体上线安检与权限网关**：自动盘点飞书、钉钉与内网数据库密级资产，按任务签发**用完即毁的最小权限 Token**，并在 AI4S 生物/化学场景内置高危序列拦截规则。" },
        { label: "付费场景", text: "切入央国企、头部金融机构、三甲医院与大药企的**“大模型投产前安全合规验收”刚性预算**，解决智能体越权泄密风险是核心业务获批上线的前置条件。" },
        { label: "竞争壁垒", text: "传统防泄密软件侧重拦截静态文件外发，难以识别智能体多步调用工具链引发的语义越权，亦缺乏**生物、材料等 AI4S 跨学科风险语境**。" },
        { label: "落地路径", text: "依托头部金融、能源央企私有化大模型项目及国家级 AI4S 自主实验室打造标杆案例，沉淀标准化**“智能体权限网关”纯软件模块**。" }
      ]
    },
    {
      num: "03",
      title: "「密码资产盘点 + 抗量子热切换」软件与智算云安全认证",
      tag: "对标 SandboxAQ + Dragos",
      rows: [
        { label: "产品形态", text: "避开硬件密码机红海，聚焦两类高毛利软件工具：一是**全网加密资产扫描与算法热切换编排软件**（不停机从老 RSA 平滑切至国密/PQC，高敏专线对接 QKD），二是**智算云金丝雀探针与宿主机隔离自动评测工具**。" },
        { label: "付费场景", text: "前者承接银行、电网与运营商 **2027–2030 商密信创与抗量子升级专项预算**，后者由出海模型团队、金融算力采购方及智算云采购作为**第三方零留存（ZDR）可信认证**。" },
        { label: "竞争壁垒", text: "国内商密硬件龙头（三未、电科网安等）核心营收来自芯片与密码机硬件，云原生软件编排相对薄弱，需上游软件发现与编排工具协同切入复杂业务网络。" },
        { label: "落地路径", text: "与商密硬件及量子骨干网共建**“软件盘点编排 + 硬件/QKD 底座”联合方案**，并联手主流推理平台发布国内首个**智算云隔离与 ZDR 公开评测基准**。" }
      ]
    },
    {
      num: "04",
      title: "多智能体认知溯源 + 实时音视频鉴伪与反社工演练",
      tag: "对标 Graphika + Adaptive",
      rows: [
        { label: "产品形态", text: "同一多模态底层能力、双端产品落地：国家级与政企侧为**跨平台异常协同图谱溯源与知识库防认知投毒沙箱**，商业侧为**毫秒级音视频换脸/变声鉴伪 API** 与 **AI 模拟高管语音/邮件防骗演练 SaaS**。" },
        { label: "付费场景", text: "G 端承接国家级认知域安保、重大活动防伪与反诈预算，B 端切入**银行远程视频核身风控、跨境品牌防仿冒与大企业年度安全合规培训预算**（零 IT 改造按人头订阅）。" },
        { label: "竞争壁垒", text: "传统网安厂商以网络流量与日志工程为主，普遍缺乏**自研多模态生成/鉴伪模型与大规模群体博弈图谱能力**，顶尖 AI 科研院所与多模态团队具备显著代差优势。" },
        { label: "落地路径", text: "以**金融大额视频核身防换脸 + 政企高管防仿冒与反社工演练**作为优先商业化落点，同步沉淀数据与模型能力反哺国家级 AI4SS 认知对抗底座。" }
      ]
    }
  ],
  sources: [
    { label: "Sequoia / a16z / Cyberstarts 2025–2026 Security Deals", url: "https://www.crunchbase.com/" },
    { label: "SemiAnalysis: Cybersecurity Monday", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
    { label: "NIST PQC & China Quantum Security Roadmap", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" }
  ]
};
