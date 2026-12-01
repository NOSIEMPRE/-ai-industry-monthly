window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.aiSecurityBigBets = {
  id: "d3",
  code: "D3",
  navTitle: "中美 VC 对照与四大 Big Bet",
  eyebrowTags: ["专题研判 · 下"],
  title: "中美 AI 安全布局对照与四大产业 Big Bet",
  thesis: "美国一线基金正沿**防御专用基模、智能体数据治理、零漏洞供应链与反社工人类防线**密集押注，而中国在**开源低成本推理底座、商用密码信创与量子通信骨干网**上具备先发优势，战略发力应避开传统硬件红海，沿四大高确定性方向集中突破。",
  comparisonTitle: "美国明星基金（Sequoia / a16z / Cyberstarts / NEA）重仓地图 vs 国内落差",
  comparisonRows: [
    {
      track: "防御专用基模与自主攻防 Neolab",
      us: "**Corma**（$1B，NEA / 红杉 / Khosla）、**XBOW**（$1B+，DFJ / SentinelOne）",
      cn: "传统网安厂在旧产品外挂安全大模型为主，**缺乏独立高估值攻防 Neolab**，自动补丁验证与灰度回滚工程化弱",
      status: "缺独立龙头",
      statusTone: "gap"
    },
    {
      track: "智能体数据治理（DSPM）与非人类身份",
      us: "**Cyera**（$12B–$20B，Cyberstarts / 高盛）、**Cymphony**（红杉）、Palo Alto 并 CyberArk",
      cn: "偏重等保合规与数据库审计，面向**多云知识库（RAG）与多智能体动态最小权限**的管控软件仍处早期",
      status: "纯软件早期",
      statusTone: "gap"
    },
    {
      track: "零漏洞供应链与密码敏捷性（PQC）",
      us: "**Chainguard**（$3.5B–$4B，KP / IVP）、**SandboxAQ**（$300M+）、PQShield、QuSecure",
      cn: "国盾量子、三未信安与电科网安在**硬件芯片与 QKD 专网领先**，但**软件级算法热切换编排与零 CVE 开源底座**薄弱",
      status: "硬强软弱",
      statusTone: "mixed"
    },
    {
      track: "人的防线、反社工与多模态鉴伪",
      us: "**Adaptive Security**（OpenAI + a16z $146M+）、**Doppel**（$600M+）、Reality Defender（KPMG）",
      cn: "国内反诈集中在公安与运营商通信侧拦截，**企业级 AI 社工仿真培训与高管防伪冒 SaaS** 尚处空白",
      status: "企业级蓝海",
      statusTone: "blue"
    },
    {
      track: "前沿实验室直供防御与算力云审计",
      us: "**Anthropic**（Glasswing + Opaque）、**OpenAI**（Daybreak + Promptfoo）、Dragos ZDR 探针审计",
      cn: "**DeepSeek / GLM / Qwen / Kimi 开源攻防能力已居全球第一梯队**，但面向关键企业的白名单通道与智算云 ZDR 认证待建",
      status: "底座领先待标准",
      statusTone: "lead"
    }
  ],
  bigBetsTitle: "战略中心产业发力建议：四大高确定性 Big Bet",
  bigBets: [
    {
      num: "BIG BET 01",
      title: "国产开源底座 × 自主攻防与 AI 托管运营（MSS）",
      tag: "商业化 + 出海",
      rows: [
        { label: "中国优势", text: "DeepSeek、GLM、Qwen、Kimi 在代码与安全攻防评测上具备**全球顶级性价比**，可将自动扫描成本压至欧美闭源方案数分之一。" },
        { label: "核心卡位", text: "用国产开源模型 + 专用后训练 + 沙箱形式化验证，跑通**「漏洞发现 → 补丁生成 → 沙箱验证 → 灰度回滚」**工程闭环。" },
        { label: "落地路径", text: "对内切入政企与金融高客单**替代人工渗透与重人力安全运维**，对外输出全球高性价比自主防御工具链。" }
      ]
    },
    {
      num: "BIG BET 02",
      title: "智能体权限治理（NHI）+ 数据态势（DSPM）+ AI4S 沙箱",
      tag: "政企 + 科研刚需",
      rows: [
        { label: "对标验证", text: "美国 Cyera 估值达 **120–200 亿美元**，印证企业大规模部署多智能体前必须先解决**“数据谁能看、工具谁能调”**。" },
        { label: "核心卡位", text: "打造纯软件形态的多云敏感数据盘点、人机统一最小权限管控软件，以及面向 **AI4S 生物/材料自主实验室的防越权沙箱**。" },
        { label: "落地路径", text: "卡位国内政企、金融机构与大型科研院所上线多智能体前夜的**数据不出域与红线合规刚需**。" }
      ]
    },
    {
      num: "BIG BET 03",
      title: "密码敏捷性编排 + PQC/QKD 融合 + 智算云隔离认证",
      tag: "标准 + 信创周期",
      rows: [
        { label: "催化窗口", text: "Anthropic 抗量子格密码研究与 Dragos/Fireworks 算力云事件，使**加密升级与多租户隔离**从长期议题转为近期采购硬指标。" },
        { label: "核心卡位", text: "借国内商密信创替换周期，打造软硬结合的**算法热切换密码敏捷性底座与 PQC + QKD 双轨融合架构**。" },
        { label: "落地路径", text: "联合龙头建立国产智算中心**宿主机隔离与零留存（ZDR）第三方探针认证体系**，将技术标准转化为产业壁垒。" }
      ]
    },
    {
      num: "BIG BET 04",
      title: "多智能体认知安全监测 + 实时鉴伪 + 关键人群防社工",
      tag: "AI4SS 国家刚需",
      rows: [
        { label: "院所代差", text: "面对多智能体认知战与高仿真深度伪造，传统网安巨头缺乏多模态理解与群体博弈建模能力，**AI 原生与科研团队优势显著**。" },
        { label: "核心卡位", text: "攻坚**跨平台多智能体协同行为图谱溯源、毫秒级多模态音视频鉴伪**，以及内部检索智能体防认知投毒监督沙箱。" },
        { label: "落地路径", text: "对上承接**国家级认知域防护与重大活动安保**，对下切入金融反欺诈、跨境品牌保护与政企关键岗位反社工仿真演练。" }
      ]
    }
  ],
  sources: [
    { label: "Sequoia / a16z / Cyberstarts 2025–2026 Security Deals", url: "https://www.crunchbase.com/" },
    { label: "SemiAnalysis: Cybersecurity Monday", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
    { label: "NIST PQC & China Quantum Security Roadmap", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" }
  ]
};
