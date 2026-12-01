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
  bigBetsSub: "聚焦明确产品形态、真实买单预算、非对称壁垒与首年切口",
  bigBets: [
    {
      num: "01",
      title: "开源模型驱动的「自主渗透 + 自动修补验证」托管平台",
      tag: "对标 XBOW + Corma",
      rows: [
        { label: "具体产品", text: "基于 DeepSeek / GLM / Qwen 做攻防强化学习后训练，输出**可复现漏洞利用脚本 + 通过单测的最小补丁 PR**，并自动处置安全运营中心（SOC）80% 以上低危告警。" },
        { label: "谁来买单", text: "直接替代金融、运营商与互联网中大厂每年数百万至上千万元的**“护网外包红队 + 7×24 驻场运维人头”预算**，把传统外包 30% 毛利拉向 70%+ 软件订阅毛利。" },
        { label: "为何能赢", text: "传统网安上市公司营收绑在人头交付与硬件盒上，用 AI 砍掉自家驻场人头会直接冲击当期收入，**只有 AI 原生新团队敢做纯结果导向的订阅替代**。" },
        { label: "近期切口", text: "先用**国产开源模型 + 私有化部署**切入城商行/券商与出海 SaaS 的常态化 Web/API 渗透验证，同步把高性价比自动化渗透工具推向海外开发者市场。" }
      ]
    },
    {
      num: "02",
      title: "企业与科研智能体「数据与工具权限防火墙（DSPM + NHI）」",
      tag: "对标 Cyera + Cymphony",
      rows: [
        { label: "具体产品", text: "无代理旁路部署的**智能体上线安检与权限网关**：自动扫描飞书/钉钉/数据库密级资产，按任务签发**用完即毁的最小权限 Token**，并在 AI4S 生物/化学场景内置高危序列拦截规则。" },
        { label: "谁来买单", text: "切入央国企、头部金融机构、三甲医院与大药企的**“大模型上生产前夜合规验收”硬预算**，不堵住智能体越权泄密漏洞，合规部门不批业务上线。" },
        { label: "为何能赢", text: "传统防泄密软件只拦静态文件下载，看不懂智能体多步调用工具链的语义越权，也缺乏**生物/材料等 AI4S 跨学科风险语境**。" },
        { label: "近期切口", text: "绑定头部金融/能源央企私有化大模型项目与国家级 AI4S 自主实验室做标杆，沉淀标准化**“智能体权限网关”纯软件模块**。" }
      ]
    },
    {
      num: "03",
      title: "「密码资产盘点 + 抗量子热切换」软件与智算云安全认证",
      tag: "对标 SandboxAQ + Dragos",
      rows: [
        { label: "具体产品", text: "避开硬件密码机红海，专做两款高毛利软件工具：一是**全网加密资产扫描与算法热切换编排软件**（不停机从老 RSA 平滑切至国密/PQC，高敏专线对接 QKD），二是**智算云金丝雀探针与宿主机隔离自动评测工具**。" },
        { label: "谁来买单", text: "前者承接银行、电网与运营商 **2027–2030 商密信创与抗量子升级专项预算**，后者由出海模型团队、金融算力采购方与智算云买单作为**第三方零留存（ZDR）可信背书**。" },
        { label: "为何能赢", text: "国内商密硬件龙头（三未/电科网安等）核心营收在卖芯片和密码机，缺云原生软件编排能力，反而极需上游发现与编排软件帮其把硬件卖进复杂业务网。" },
        { label: "近期切口", text: "与商密硬件/量子骨干网共建**“软件盘点编排 + 硬件/QKD 底座”联合方案**，并联手主流推理平台发布国内首个**智算云隔离与 ZDR 公开评测榜单**。" }
      ]
    },
    {
      num: "04",
      title: "多智能体认知溯源 + 实时音视频鉴伪与反社工演练",
      tag: "对标 Graphika + Adaptive",
      rows: [
        { label: "具体产品", text: "一条多模态底层技术、两端变现：国家级与政企侧做**跨平台异常协同图谱溯源与知识库防认知投毒沙箱**，商业侧做**毫秒级音视频换脸/变声鉴伪 API** 与 **AI 模拟高管语音/邮件防骗演练 SaaS**。" },
        { label: "谁来买单", text: "G 端承接国家级认知域安保、重大活动防伪与反诈预算，B 端直接切入**银行远程视频核身风控、跨境品牌防仿冒与大企业年度员工安全合规培训预算**（零 IT 改造按人头订阅）。" },
        { label: "为何能赢", text: "传统网安厂全是网络包与日志工程背景，普遍缺乏**自研多模态生成/鉴伪模型与大规模群体博弈图谱能力**，这正是顶尖 AI 科研院所与多模态团队的代差主场。" },
        { label: "近期切口", text: "以**金融大额视频核身防换脸 + 政企高管防仿冒与反社工仿真演练**作为最快产生现金流的商业切口，同步反哺国家级 AI4SS 认知对抗底座。" }
      ]
    }
  ],
  sources: [
    { label: "Sequoia / a16z / Cyberstarts 2025–2026 Security Deals", url: "https://www.crunchbase.com/" },
    { label: "SemiAnalysis: Cybersecurity Monday", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
    { label: "NIST PQC & China Quantum Security Roadmap", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" }
  ]
};
