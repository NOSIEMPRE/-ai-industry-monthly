window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.aiSecurityBigBets = {
  id: "d4",
  code: "D4",
  navTitle: "中美对照与重点方向",
  eyebrowTags: ["专题研判 · 中美对照"],
  title: "中美布局对照与重点产业方向",
  thesis: "美国一线基金重仓的是**高毛利独立软件与防御专用模型**，中国网安的破局点不在重复造防火墙硬件，而在于把**国产低成本开源模型、商用密码信创周期与多模态科研积累**转化为替代人工外包、切入上线验收的标准化产品。",
  lenses: [
    { key: "all", label: "全览对照" },
    { key: "gap", label: "国内空白与追赶" },
    { key: "lead", label: "中国底座优势" }
  ],
  matrix: {
    tracks: [
      { key: "t1", code: "01 自主攻防", label: "防御基模与红队", lens: "gap" },
      { key: "t2", code: "02 智能体数据", label: "DSPM 与 NHI", lens: "gap" },
      { key: "t3", code: "03 供应链与抗量子", label: "零CVE与PQC", lens: "lead" },
      { key: "t4", code: "04 人因与鉴伪", label: "反社工与防冒充", lens: "gap" },
      { key: "t5", code: "05 模型与算力", label: "直供防御与ZDR", lens: "lead" }
    ],
    regions: [
      {
        name: "美国",
        accent: true,
        cells: [
          {
            lens: "gap",
            heading: "独立新实验室破十亿美元",
            text: "红杉与 NEA 重仓从零训练防御基模与全自主 AI 红队，替代人工运维与渗透。",
            companies: [
              { name: "Corma", hot: true },
              { name: "XBOW", hot: true },
              { name: "Method Security", hot: true }
            ]
          },
          {
            lens: "gap",
            heading: "百亿美元独立数据控制层",
            text: "Cyera 领跑多云敏感数据盘点与智能体权限收口，传统巨头百亿并购身份龙头。",
            companies: [
              { name: "Cyera", hot: true },
              { name: "Cymphony" },
              { name: "CyberArk" }
            ]
          },
          {
            lens: "lead",
            heading: "纯软件供应链与算法热切换",
            text: "零漏洞极简容器底座与企业级抗量子密码盘点编排跑出高估值独立软件。",
            companies: [
              { name: "Chainguard", hot: true },
              { name: "SandboxAQ" },
              { name: "PQShield" }
            ]
          },
          {
            lens: "gap",
            heading: "高复购企业级反社工 SaaS",
            text: "OpenAI 基金与 a16z 重仓高仿真语音和视频演练与跨渠道品牌防冒充。",
            companies: [
              { name: "Adaptive Security", hot: true },
              { name: "Doppel" },
              { name: "Reality Defender" }
            ]
          },
          {
            lens: "lead",
            heading: "闭源白名单直供与探针审计",
            text: "前沿实验室直签千万至上亿美元防御年约，第三方金丝雀探针重塑推理云信任标准。",
            companies: [
              { name: "Anthropic", hot: true },
              { name: "OpenAI", hot: true },
              { name: "Dragos" }
            ]
          }
        ]
      },
      {
        name: "中国",
        accent: false,
        cells: [
          {
            lens: "gap",
            heading: "传统厂外挂模型，缺独立龙头",
            text: "头部网安厂借安全大模型提效 MSS 托管，但缺高估值独立攻防团队与自动补丁工程。",
            companies: [
              { name: "安恒信息" },
              { name: "绿盟科技" },
              { name: "墨云科技", hot: true }
            ]
          },
          {
            lens: "gap",
            heading: "偏重静态合规，动态权限早期",
            text: "数据库审计与等保基础扎实，但面向多云知识库与多智能体的纯软件权限网关早期。",
            companies: [
              { name: "启明星辰" },
              { name: "奇安信" },
              { name: "瑞莱智慧 RealAI", hot: true }
            ]
          },
          {
            lens: "lead",
            heading: "硬件与 QKD 领先，软件编排待补",
            text: "商用密码芯片与量子通信骨干网居全球前列，但缺软件级算法热切换与零 CVE 底座。",
            companies: [
              { name: "国盾量子", hot: true },
              { name: "三未信安", hot: true },
              { name: "电科网安" }
            ]
          },
          {
            lens: "gap",
            heading: "鉴伪已落地，企业反社工蓝海",
            text: "反诈集中在运营商与公安通信侧，实时音视频鉴伪已跑出标杆，企业仿真培训仍空白。",
            companies: [
              { name: "瑞莱智慧 RealAI", hot: true },
              { name: "企业级 SaaS 空白" }
            ]
          },
          {
            lens: "lead",
            heading: "开源攻防第一梯队，标准待建",
            text: "国产开源模型攻防性价比领跑全球，但面向关键企业的白名单通道与智算云 ZDR 认证待建。",
            companies: [
              { name: "DeepSeek / 智谱", hot: true },
              { name: "通义 / Kimi", hot: true },
              { name: "国内智算云" }
            ]
          }
        ]
      }
    ]
  },
  bigBetsTitle: "重点产业机会与 Big Bet",
  bigBetsSub: "",
  bigBets: [
    {
      num: "01",
      lens: "gap",
      title: "开源模型驱动的自主渗透与自动修补托管平台",
      tag: "对标 XBOW + Corma",
      summary: "以国产高性价比开源底座替代政企与金融每年数百万至上千万元的护网外包与驻场运维人力。",
      rows: [
        { label: "产品形态", text: "基于 DeepSeek / GLM / Qwen 做攻防强化学习后训练，输出**可复现漏洞利用脚本与通过单测的最小补丁 PR**，并自动处置安全运营中心（SOC）80% 以上低危告警。" },
        { label: "付费场景", text: "直接替代金融、运营商与互联网中大厂每年数百万至上千万元的**护网外包红队与全天候驻场运维预算**，将传统安全外包约 30% 毛利率提升至 70% 以上软件订阅水平。" },
        { label: "竞争壁垒", text: "传统网安上市公司营收高度绑定人力交付与硬件出货，以 AI 压缩驻场规模会直接冲击既有营收结构，**AI 原生独立团队在结果导向的订阅替代上包袱更轻**。" },
        { label: "落地路径", text: "以**国产开源模型加私有化部署**优先切入城商行、券商与出海 SaaS 企业的常态化 Web/API 渗透验证，同步向海外开发者市场输出高性价比自动化渗透工具。" }
      ]
    },
    {
      num: "02",
      lens: "gap",
      title: "企业与科研智能体数据与工具权限防火墙（DSPM + NHI）",
      tag: "对标 Cyera + Cymphony",
      summary: "无代理旁路扫描密级数据并签发任务级最小权限 Token，切入大模型投产前夜合规验收刚需。",
      rows: [
        { label: "产品形态", text: "无代理旁路部署的**智能体上线安检与权限网关**：自动盘点飞书、钉钉与内网数据库密级资产，按任务签发**用完即毁的最小权限 Token**，并在 AI4S 生物与化学场景内置高危序列拦截规则。" },
        { label: "付费场景", text: "切入央国企、头部金融机构、三甲医院与大药企的**大模型投产前安全合规验收刚性预算**，解决智能体越权泄密风险是核心业务获批上线的前置条件。" },
        { label: "竞争壁垒", text: "传统防泄密软件侧重拦截静态文件外发，难以识别智能体多步调用工具链引发的语义越权，亦缺乏**生物、材料等 AI4S 跨学科风险语境**。" },
        { label: "落地路径", text: "依托头部金融、能源央企私有化大模型项目及国家级 AI4S 自主实验室打造标杆案例，沉淀标准化**智能体权限网关纯软件模块**。" }
      ]
    },
    {
      num: "03",
      lens: "lead",
      title: "密码资产盘点、抗量子热切换软件与智算云安全认证",
      tag: "对标 SandboxAQ + Dragos",
      summary: "避开商密硬件红海，用上游软件编排协同国产芯片与 QKD 骨干网，并建立智算云 ZDR 评测标准。",
      rows: [
        { label: "产品形态", text: "避开硬件密码机红海，聚焦两类高毛利软件工具：一是**全网加密资产扫描与算法热切换编排软件**（不停机从老 RSA 平滑切至国密或 PQC，高敏专线对接 QKD），二是**智算云金丝雀探针与宿主机隔离自动评测工具**。" },
        { label: "付费场景", text: "前者承接银行、电网与运营商 **2027–2030 商密信创与抗量子升级专项预算**，后者由出海模型团队、金融算力采购方及智算云采购作为**第三方零留存（ZDR）可信认证**。" },
        { label: "竞争壁垒", text: "国内商密硬件龙头（三未信安、电科网安等）核心营收来自芯片与密码机硬件，云原生软件编排相对薄弱，需上游软件发现与编排工具协同切入复杂业务网络。" },
        { label: "落地路径", text: "与商密硬件及量子骨干网共建**软件盘点编排加硬件与 QKD 底座联合方案**，并联手主流推理平台发布国内首个**智算云隔离与 ZDR 公开评测基准**。" }
      ]
    },
    {
      num: "04",
      lens: "gap",
      title: "多智能体认知溯源、实时音视频鉴伪与反社工演练",
      tag: "对标 Graphika + Adaptive",
      summary: "以金融大额视频核身防换脸与高管防仿冒演练切入商业现金流，同步反哺国家级认知对抗底座。",
      rows: [
        { label: "产品形态", text: "同一多模态底层能力、双端产品落地：国家级与政企侧为**跨平台异常协同图谱溯源与知识库防认知投毒沙箱**，商业侧为**毫秒级音视频换脸与变声鉴伪 API** 以及 **AI 模拟高管语音与邮件防骗演练 SaaS**。" },
        { label: "付费场景", text: "G 端承接国家级认知域安保、重大活动防伪与反诈预算，B 端切入**银行远程视频核身风控、跨境品牌防仿冒与大企业年度安全合规培训预算**（零 IT 改造按人头订阅）。" },
        { label: "竞争壁垒", text: "传统网安厂商以网络流量与日志工程为主，普遍缺乏**自研多模态生成与鉴伪模型以及大规模群体博弈图谱能力**，顶尖 AI 科研院所与多模态团队具备显著代差优势。" },
        { label: "落地路径", text: "以**金融大额视频核身防换脸加政企高管防仿冒与反社工演练**作为优先商业化落点，同步沉淀数据与模型能力反哺国家级 AI4SS 认知对抗底座。" }
      ]
    }
  ],
  founderInsight: {
    title: "创始人背景迁移：从以色列情报技术小世界到多元化能力入口",
    cols: 2,
    cards: [
      {
        kicker: "上一波 · 云与企业网安",
        badge: "Israel Cyber Clique 高密度",
        title: "以色列情报技术部队与二次创业网络主导",
        rows: [
          { label: "核心管线", text: "**Wiz、Cyera、Armis、Claroty、CyberArk 与 Palo Alto Networks** 均有 Unit 8200、Talpiot 或 IDF 情报技术背景，辅以 Cyberstarts、Team8 与 Adallom 校友网络" },
          { label: "客观边界", text: "投资圈对 **Israel Cyber Clique**（以色列网安小圈子）存在明显筛选偏好（SentinelOne 创始人公开提及），但 **CrowdStrike** 证明美国企业安全与威胁情报背景同样能跑出头部平台" }
        ]
      },
      {
        kicker: "这一波 · AI 与机密计算安全",
        badge: "入口显著拓宽",
        title: "美政府网战、学术密码、大厂 ML 与欧洲齐发",
        accent: true,
        rows: [
          { label: "多元新入口", text: "问题转向模型与智能体后，涌现美政府网战与 Palantir 系（**Method Security 14 亿美元 B 轮**）、高校密码与机密计算（**Opaque Systems** 授权加收购式招聘入 Anthropic）、大厂 ML 红队（Promptfoo、Abnormal、Fiddler、Dreadnode）及欧洲工程团队（Lakera、Aikido）" },
          { label: "延续趋势", text: "Unit 8200 管线仍在 AI 代理与 GenAI 安全活跃（**Zenity、Aim**），但已不再是唯一入场券，为国内顶级 AI 科研与系统工程团队跨界网安提供信心参照" }
        ]
      }
    ]
  },
  sources: [
    { label: "Sequoia / a16z / Cyberstarts 2025–2026 Security Deals", url: "https://www.crunchbase.com/" },
    { label: "Method Security Series B ($1.4B Valuation, 2026-12-03)", url: "https://www.method.security/blog/series-b" },
    { label: "SemiAnalysis: Cybersecurity Monday", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
    { label: "NIST PQC & China Quantum Security Roadmap", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" }
  ]
};
