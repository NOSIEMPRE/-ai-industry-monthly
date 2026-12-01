window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.cybersecurity = {
  id: "d1",
  code: "D1",
  navTitle: "AI 网络安全产业图谱",
  eyebrowTags: ["产业图谱"],
  title: "AI 网络安全产业图谱",
  thesis: "按基础防御底座、数据与 AI 运行时、自主攻防运营、抗量子与反社工四大行业主线梳理，**传统超级平台正借百亿美元并购构筑全栈防线**，**云巨头与前沿模型实验室沿算力与模型能力向下渗透**，**独立 AI 原生独角兽则在数据态势、零漏洞供应链、自主红队与反社工等增量环跑出高估值壁垒**。",
  valueHighlights: [
    {
      label: "全球网安市场规模（2026E）",
      value: "$240B+",
      note: "Gartner 预计全球安全支出 **2,400–2,475 亿美元**（软件占过半），IDC 预计中国市场破 **800 亿元人民币**"
    },
    {
      label: "模型实验室防御新增收入（2027E）",
      value: "$50B+",
      note: "SemiAnalysis 测算前沿模型防御商业化年化新增收入，大企业单笔年约已达**千万至上亿美元**"
    },
    {
      label: "AI 攻击 vs 复盘成本（Hugging Face 案例）",
      value: "$12.3K vs $400K",
      note: "SemiAnalysis 测算，开源模型自建算力复现 700 智能体攻击仅花 **1.23 万美元**，评估机构 METR 事后翻查日志复盘耗 **40 万美元**"
    },
    {
      label: "2026 头部并购规模",
      value: "$43.9B / $32B",
      note: "CrowdStrike 拟 **439 亿美元**收购 Zscaler，Google **320 亿美元**收购 Wiz，Palo Alto **211 亿美元**收购 CyberArk"
    }
  ],
  chipFilter: true,
  regionFilter: true,
  enableProfiles: true,
  legend: [
    { tier: "legacy", label: "传统网安平台" },
    { tier: "bigtech", label: "大厂与模型实验室" },
    { tier: "ainative", label: "独立 AI 原生初创" }
  ],
  lenses: [
    { key: "all", label: "全部阵营" },
    { key: "legacy", label: "传统网安平台" },
    { key: "bigtech", label: "大厂与模型实验室" },
    { key: "ainative", label: "独立 AI 原生初创" }
  ],
  stages: [
    {
      code: "赛道 01",
      name: "基础防御底座",
      accent: "stage-a",
      cols: 3,
      nodes: [
        {
          title: "网络边界与边缘安全",
          sub: "防火墙 · SASE · WAF · DDoS 清洗",
          tag: "传统平台基本盘",
          lenses: ["legacy", "bigtech", "china"],
          players: [
            { name: "Palo Alto", note: "$320B+", tier: "legacy", hot: true },
            { name: "Cloudflare", note: "边缘/PQC", tier: "legacy", hot: true },
            { name: "Fortinet", note: "ASIC", tier: "legacy" },
            { name: "Check Point", tier: "legacy" },
            { name: "Cisco", note: "并Splunk", tier: "bigtech" },
            { name: "天融信", tier: "legacy", cn: true },
            { name: "深信服", tier: "legacy", cn: true },
            { name: "华为安全", tier: "bigtech", cn: true }
          ],
          detailItems: [
            { label: "传统平台", tier: "legacy", meta: "市值 Top 5 领衔", text: "Palo Alto（年收 $11.4B+）借多模块平台整合替代分散单品，Cloudflare 主导全球边缘防火墙与抗量子加密，Fortinet 靠自研芯片稳守高性价比硬件墙，国内天融信与深信服主导政企与信创边界。" },
            { label: "大厂生态", tier: "bigtech", meta: "网络与日志整合", text: "Cisco 将 Splunk 安全日志运营与网络硬件数据深度打通，华为安全依托政企网络与自研硬件稳守关键基础设施边界。" },
            { label: "格局趋势", meta: "从硬件转向云订阅", text: "纯边界防火墙增速放缓，高毛利增长来自云边融合组网（SASE）与面向 AI 流量的应用层网关升级。" }
          ],
          bizModel: "海外以高毛利 SaaS 订阅 + 流量/席位收费为主，国内正从一次性硬件盒向信创一体机与云安全订阅过渡。"
        },
        {
          title: "终端（EDR）与多云原生（CNAPP）",
          sub: "轻量终端探针 · 无代理多云防护",
          tag: "百亿并购主战场",
          lenses: ["legacy", "bigtech", "china"],
          players: [
            { name: "CrowdStrike", note: "拟并Zscaler", tier: "legacy", hot: true },
            { name: "Google", note: "并Wiz/Mandiant", tier: "bigtech", hot: true },
            { name: "Microsoft", note: "安全>$20B", tier: "bigtech", hot: true },
            { name: "AWS Security", tier: "bigtech" },
            { name: "奇安信", tier: "legacy", cn: true },
            { name: "阿里云 / 腾讯云", tier: "bigtech", cn: true }
          ],
          detailItems: [
            { label: "传统平台", tier: "legacy", meta: "$43.9B 超级并购", text: "CrowdStrike 拟 **439 亿美元**全股收购零信任云网络龙头 Zscaler（合并 ARR 破百亿），打通终端到云网闭环，奇安信稳守国内政企与关基终端及全栈交付。" },
            { label: "大厂生态", tier: "bigtech", meta: "云原生绑定 + $32B", text: "Microsoft 安全年收超 **200 亿美元**居全球第一，Google **320 亿美元**全现金收购 Wiz 成为唯一通吃多云 CNAPP 的云巨头，阿里云与腾讯云承接国内上云底盘。" },
            { label: "格局趋势", meta: "端云一体化收编", text: "独立单点云安全初创基本完成向超级平台与云巨头的整合，竞争重心转为多云资产可视化与跨云自动响应。" }
          ],
          bizModel: "按受保护终端、云工作负载与账号席位收取年度订阅费，云厂商借生态捆绑具备极强获客成本优势。"
        },
        {
          title: "身份认证与特权访问（IAM / NHI）",
          sub: "人机统一权限 · 凭据轮换 · 防密钥失窃",
          tag: "智能体核心瓶颈",
          lenses: ["legacy", "bigtech", "ainative", "china"],
          players: [
            { name: "Palo Alto", note: "并CyberArk $21.1B", tier: "legacy", hot: true },
            { name: "Microsoft Entra", tier: "bigtech" },
            { name: "Cymphony", note: "红杉$30M", tier: "ainative", hot: true },
            { name: "1Password / Vault", tier: "ainative" },
            { name: "启明星辰", tier: "legacy", cn: true }
          ],
          detailItems: [
            { label: "传统平台", tier: "legacy", meta: "$21.1B 补齐身份", text: "Palo Alto **211 亿美元**收购 CyberArk 卡位特权访问与非人类身份（NHI），国内启明星辰依托中国移动深耕政务与运营商身份与审计。" },
            { label: "大厂生态", tier: "bigtech", meta: "办公生态默认入口", text: "Microsoft Entra ID 绑定全球企业办公目录，正在将权限模型从人类员工扩展至 Copilot 与企业智能体。" },
            { label: "AI 原生", tier: "ainative", meta: "人机统一权限图谱", text: "红杉领投 Cymphony 构建“人类 + 智能体”统一劳动力权限图谱，1Password 与 HashiCorp Vault 成为防 API 密钥泄露与防蒸馏核心基础设施。" }
          ],
          bizModel: "按活跃人类身份、非人类机器身份（NHI）数量与密钥调用频次分层订阅，客户迁移成本极高。"
        }
      ]
    },
    {
      code: "赛道 02",
      name: "数据与 AI 运行时",
      accent: "stage-b",
      cols: 3,
      nodes: [
        {
          title: "数据态势与智能体治理（DSPM）",
          sub: "RAG 敏感数据盘点 · 访问权限管控",
          tag: "独角兽估值最高",
          lenses: ["ainative", "legacy", "china"],
          players: [
            { name: "Cyera", note: "$12B-$20B/并Oasis", tier: "ainative", hot: true },
            { name: "启明星辰", tier: "legacy", cn: true },
            { name: "奇安信", tier: "legacy", cn: true },
            { name: "安恒信息", tier: "legacy", cn: true }
          ],
          detailItems: [
            { label: "AI 原生", tier: "ainative", meta: "估值 $12B–$20B", text: "Cyera 为全球估值最高的独立私募网安独角兽，累计融资超 **20 亿美元**并约 **10 亿美元**收购 Oasis Security，卡位企业接入 AI 智能体前必经的数据安检与权限治理。" },
            { label: "传统平台", tier: "legacy", meta: "政企合规基本盘", text: "国内启明星辰、奇安信与安恒信息在数据库审计、数据脱敏与非公有云数据安全领域占优，正加速向大模型知识库防泄密延伸。" },
            { label: "格局缺口", meta: "纯软件管控稀缺", text: "面向多云知识库（RAG）与自主智能体的动态最小权限管控软件，国内尚未跑出独立高估值龙头。" }
          ],
          bizModel: "按扫描数据体量与云环境节点收年度 SaaS 费用，是企业上线多智能体前最刚性的前置预算。"
        },
        {
          title: "零 CVE 供应链与 AI 运行时护栏",
          sub: "极简容器镜像 · 防提示词注入 · 工具沙箱",
          tag: "单品加速被收编",
          lenses: ["ainative", "legacy", "bigtech", "china"],
          players: [
            { name: "Chainguard", note: "$3.5B-$4B", tier: "ainative", hot: true },
            { name: "HiddenLayer", note: "$156M", tier: "ainative" },
            { name: "瑞莱智慧 RealAI", note: "大模型安全", tier: "ainative", cn: true, hot: true },
            { name: "Palo Alto", note: "并Protect AI", tier: "legacy" },
            { name: "Check Point", note: "并Lakera $300M", tier: "legacy" },
            { name: "OpenAI", note: "并Promptfoo", tier: "bigtech", hot: true },
            { name: "深信服", note: "GenAI网关", tier: "legacy", cn: true }
          ],
          detailItems: [
            { label: "AI 原生", tier: "ainative", meta: "供应链与模型护栏", text: "海外 Chainguard（估值 $3.5B–$4B）以零 CVE 极简容器镜像切断供应链投毒，HiddenLayer 专注对抗防护，国内瑞莱智慧 RealAI（清华系，2026 年获**数亿元 B 轮**）以安全 Token 与大模型防火墙切入政企与金融核心场景。" },
            { label: "传统平台", tier: "legacy", meta: "密集并购补齐", text: "Palo Alto 收购 Protect AI 构筑 **Prisma AIRS**，Check Point **3 亿美元**收购 Lakera 补齐提示词防火墙，国内深信服推出 GenAI 访问网关防员工向外部模型泄密。" },
            { label: "大厂生态", tier: "bigtech", meta: "原生评估闭环", text: "OpenAI 收购主流大模型红队与提示词评估平台 Promptfoo 并融入 Frontier 企业平台，直接内化模型评测与护栏能力。" }
          ],
          bizModel: "供应链镜像按企业研发规模与镜像包订阅，运行时提示词网关按 API 吞吐或网关节点打包进平台年费。"
        },
        {
          title: "算力云隔离、机密计算与 ZDR 审计",
          sub: "防宿主机逃逸 · TEE · 金丝雀探针核验",
          tag: "信任链最薄弱环",
          lenses: ["bigtech", "ainative", "china"],
          players: [
            { name: "Anthropic", note: "并Opaque", tier: "bigtech", hot: true },
            { name: "Dragos", note: "ZDR探针", tier: "ainative", hot: true },
            { name: "OpenRouter", note: "持续核验", tier: "ainative" },
            { name: "国内智算云", note: "隔离加固", tier: "bigtech", cn: true }
          ],
          detailItems: [
            { label: "大厂生态", tier: "bigtech", meta: "机密计算落子", text: "Anthropic 收购机密 AI 初创 Opaque Systems，将可信执行环境（TEE）纳入企业级隐私部署，应对多租户 GPU 宿主机隔离信任危机。" },
            { label: "AI 原生", tier: "ainative", meta: "第三方探针审计", text: "Dragos 借 200 万条金丝雀诱饵揭穿多家推理商违背零数据留存（ZDR）承诺，OpenRouter 随即清退违规节点并上线持续探针核验。" },
            { label: "国内落点", meta: "亟需认证标准", text: "PwnEscape 类跨租户逃逸将算力安全推至集群评级第一权重，国内智算云与出海推理服务亟需建立第三方隔离与 ZDR 认证体系。" }
          ],
          bizModel: "高端加密推理按算力溢价计费，第三方 ZDR 探针与宿主机隔离评测正演化为独立审计与认证服务。"
        }
      ]
    },
    {
      code: "赛道 03",
      name: "自主攻防与运营",
      accent: "stage-c",
      cols: 2,
      nodes: [
        {
          title: "白名单漏洞审计与自主渗透",
          sub: "机器速度挖洞 · 持续主动攻击面验证",
          tag: "2027 预计 $50B+",
          lenses: ["bigtech", "legacy", "ainative", "china"],
          players: [
            { name: "Anthropic", note: "Glasswing", tier: "bigtech", hot: true },
            { name: "OpenAI", note: "Daybreak/洽Trail of Bits", tier: "bigtech", hot: true },
            { name: "DeepSeek / 智谱 / 通义 / Kimi", note: "开源底座", tier: "bigtech", cn: true },
            { name: "Palo Alto", note: "Unit 42", tier: "legacy" },
            { name: "绿盟科技", note: "风云卫", tier: "legacy", cn: true },
            { name: "XBOW", note: "$1B+独角兽", tier: "ainative", hot: true },
            { name: "墨云科技", note: "AI渗透", tier: "ainative", cn: true },
            { name: "pwn.ai / Calif", tier: "ainative" }
          ],
          detailItems: [
            { label: "大厂生态", tier: "bigtech", meta: "直签千万至上亿大单", text: "Anthropic 推 **Project Glasswing**（Claude Mythos），OpenAI 推 **Daybreak** 并洽购 Trail of Bits，中国 DeepSeek / GLM 5.3 / Qwen 4 / Kimi 开源模型稳居全球高性价比攻防底座第一梯队。" },
            { label: "AI 原生", tier: "ainative", meta: "自主渗透新锐", text: "海外 XBOW（估值 $1B+）用多智能体替代人工渗透外包，pwn.ai 与 Calif 借前沿模型挖出高危零日漏洞，国内墨云科技以 **Vackbot** 与 **VackGPT** 发力自动化 AI 渗透验证。" },
            { label: "传统平台", tier: "legacy", meta: "生态合作防御", text: "Palo Alto **Unit 42** 整合 OpenAI 与 Anthropic 模型推出持续前沿防御，绿盟科技以 SecLLM **风云卫**发力自动化红队与漏洞挖掘。" }
          ],
          bizModel: "前沿实验室直接向大企业签八至九位数美元年度防御合约，独立自主渗透平台按资产面与扫描频次订阅。"
        },
        {
          title: "AI SOC 与安全托管运营（MSS）",
          sub: "防御专用基础模型 · 告警自动分诊与闭环",
          tag: "改写重人力毛利",
          lenses: ["ainative", "legacy", "bigtech", "china"],
          players: [
            { name: "Corma", note: "$1B/红杉NEA", tier: "ainative", hot: true },
            { name: "Microsoft Sentinel", tier: "bigtech" },
            { name: "CrowdStrike", note: "Charlotte AI", tier: "legacy" },
            { name: "安恒信息", note: "恒脑MSS", tier: "legacy", cn: true, hot: true },
            { name: "深信服", note: "安全GPT", tier: "legacy", cn: true }
          ],
          detailItems: [
            { label: "AI 原生", tier: "ainative", meta: "$1B 新实验室", text: "Corma 获 NEA、红杉与 Khosla 重仓（A 轮 **1.25 亿美元**即达 **10 亿美元**估值），从零训练防御专用基础模型编排自主智能体接管日志研判与自动修复。" },
            { label: "大厂与传统", tier: "legacy", meta: "存量客户提效", text: "Microsoft Sentinel 与 CrowdStrike Charlotte AI 面向存量企业自动分诊 80% 以上初级告警，压降一线分析员人力缺口。" },
            { label: "国内破局", tier: "legacy", meta: "MSS 订阅转型", text: "安恒“**恒脑**”与深信服“**安全 GPT**”借智能体大幅压降安全托管值守人力，推动 MSS 成为国内网安厂跳出重人力低毛利困境的核心引擎。" }
          ],
          bizModel: "按托管日志量、告警闭环量或企业节点收高续费率年度托管费，AI 自动化将毛利率由传统外包拉向软件水平。"
        }
      ]
    },
    {
      code: "赛道 04",
      name: "抗量子与人因防线",
      accent: "stage-d",
      cols: 2,
      nodes: [
        {
          title: "后量子密码（PQC）与量子通信",
          sub: "密码敏捷性编排 · 芯片 IP · 物理量子专网",
          tag: "2026 热点拐点",
          lenses: ["ainative", "legacy", "bigtech", "china"],
          players: [
            { name: "SandboxAQ", note: "$300M+", tier: "ainative", hot: true },
            { name: "PQShield", note: "芯片IP", tier: "ainative" },
            { name: "QuSecure", note: "敏捷编排", tier: "ainative" },
            { name: "IBM", note: "Quantum Safe", tier: "bigtech" },
            { name: "Cloudflare", note: "边缘TLS", tier: "legacy" },
            { name: "国盾量子", note: "PQC+QKD", tier: "legacy", cn: true, hot: true },
            { name: "三未信安", note: "抗量子芯片", tier: "legacy", cn: true },
            { name: "电科网安", note: "关基替代", tier: "legacy", cn: true }
          ],
          detailItems: [
            { label: "AI 原生与专精", tier: "ainative", meta: "纯软件与芯片 IP", text: "SandboxAQ 主攻超大型企业密码资产盘点与迁移，PQShield 卡位半导体芯片抗量子 IP 核，QuSecure 构建跨网络算法热插拔编排层。" },
            { label: "大厂与平台", tier: "bigtech", meta: "基础设施预埋", text: "IBM Quantum Safe 提供全套迁移套件，Cloudflare 在全球边缘节点率先规模部署混合后量子 TLS。" },
            { label: "中国国家队", tier: "legacy", meta: "PQC + QKD 双轨", text: "国盾量子推进物理 QKD 与算法 PQC 融合骨干网，三未信安覆盖抗量子商密芯片与密码机，电科网安“**量铠**”承接党政军与能源信创替换。" }
          ],
          bizModel: "海外以企业级密码敏捷性 SaaS 订阅 + 芯片 IP 授权为主，国内以商密信创硬件替换 + 金融/政务量子专网建设为主。"
        },
        {
          title: "反社工、邮件与多模态鉴伪",
          sub: "深度伪造语音/视频演练 · 品牌防冒充 · 实时鉴伪",
          tag: "硅谷高复购蓝海",
          lenses: ["ainative", "china"],
          players: [
            { name: "Abnormal Security", note: "$5.1B", tier: "ainative", hot: true },
            { name: "Adaptive Security", note: "a16z+OAI $146M", tier: "ainative", hot: true },
            { name: "Doppel", note: "$600M+", tier: "ainative", hot: true },
            { name: "Reality Defender", note: "KPMG入股", tier: "ainative" },
            { name: "瑞莱智慧 RealAI", note: "DeepReal鉴伪", tier: "ainative", cn: true, hot: true },
            { name: "Hoxhunt", tier: "ainative" }
          ],
          detailItems: [
            { label: "邮件与行为防线", tier: "ainative", meta: "$5.1B 独立龙头", text: "Abnormal Security（ARR 超 $200M）以行为数据科学阻断 AI 生成的高仿真商务钓鱼与账号接管，已成独立 AI 安全商业化标杆。" },
            { label: "反社工与防冒充", tier: "ainative", meta: "a16z + OpenAI 重仓", text: "Adaptive Security 为 OpenAI Startup Fund 网安首投，用高仿真 CEO 语音与视频克隆演练员工防骗，Doppel（$600M+）跨社媒与暗网关停品牌仿冒。" },
            { label: "实时多模态鉴伪", tier: "ainative", meta: "中美双线落地", text: "海外 Reality Defender 获 KPMG 战略入股切入金融核身与会议鉴伪，国内瑞莱智慧 RealAI 推出 **DeepReal** 平台与实时视频通话鉴伪产品，但企业级反社工仿真培训 SaaS 仍处蓝海。" }
          ],
          bizModel: "零底层 IT 改造、按企业员工人头或检测调用量收年度订阅费，直接承接刚性安全合规培训与金融反诈预算。"
        }
      ]
    }
  ],
  migration: [
    {
      step: "格局判断 01 · 三类玩家边界正在加速重构",
      text: "传统平台靠**百亿美元并购把单品压成平台模块**，前沿模型实验室靠顶级漏洞挖掘能力跳过渠道直签财富 500 强，只有占据**数据权限与自主攻防等增量软件层**的独立初创才能守住高估值。"
    },
    {
      step: "格局判断 02 · 开源安全底座的平权与双刃剑效应",
      text: "中国开源模型已将大规模智能体自动化攻防门槛压低至**万元级美元**，既为本土孵化高性价比自主防御平台提供土壤，也倒逼全行业强制建立基础防御基线。"
    },
    {
      step: "格局判断 03 · 高溢价正从硬件合规迁移至增量安全软件与人因防线",
      text: "**数据安全态势（DSPM）、零漏洞供应链、自主攻防与反 AI 社工**正在吃下最高估值溢价，国内网安厂能否借 **AI 托管运营（MSS）**和纯软件产品摆脱重人力交付是胜负手。"
    }
  ],
  sources: [
    { label: "SemiAnalysis: Cybersecurity Monday (2026-11-30)", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
    { label: "Gartner 2026 Global Information Security Forecast", url: "https://www.gartner.com/" },
    { label: "CrowdStrike-Zscaler / Google-Wiz / PANW-CyberArk Filings", url: "https://www.sec.gov/" },
    { label: "Cyera / Chainguard / XBOW / Corma / Adaptive Security", url: "https://www.crunchbase.com/" }
  ]
};
