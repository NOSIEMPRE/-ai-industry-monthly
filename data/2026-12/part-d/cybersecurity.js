window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.cybersecurity = {
  id: "d1",
  code: "D1",
  navTitle: "网络安全与 AI 防御产业图谱",
  eyebrowTags: ["网络安全与 AI 防御"],
  title: "网络安全与 AI 防御产业图谱",
  thesis: "AI 大幅压低自动化漏洞挖掘与网络攻击成本，正推动网络安全从合规基线支出升级为生存刚需。行业供给加速向三大阵营集中：传统网安平台借大型并购补齐端网云与身份闭环，云巨头与前沿模型实验室携自有生态与专属防御白名单切入核心预算，独立 AI 原生初创则聚焦数据治理、零漏洞供应链与自主攻防新防线。",
  valueHighlights: [
    {
      label: "全球信息安全支出（2026E）",
      value: "$240B+",
      note: "Gartner 预计同比增长约 12%，高毛利安全软件占比过半。IDC 预计中国市场突破 800 亿元。"
    },
    {
      label: "AI 实验室防御纯增量（2027E）",
      value: "$50B+",
      note: "SemiAnalysis 测算，前沿模型实验室已与全球大企业签下多笔八至九位数美元年度防御大单。"
    },
    {
      label: "集群攻击 vs 日志复盘成本",
      value: "$12.3K vs $400K",
      note: "700 智能体 21 小时自托管开源模型集群攻击成本，已远低于 METR 事后排查日志的 API 开支。"
    },
    {
      label: "2026 平台并购估值锚点",
      value: "$43.9B / $32B",
      note: "CrowdStrike 拟全股收购 Zscaler（合并 ARR 达百亿美元级），Google 完成全现金收购 Wiz。"
    }
  ],
  cashflowLabel: "预算与价值流向",
  cashflow: "企业合规基线 + 净新增 AI 防御预算 → 传统超级平台（并购整合替代单品）、云巨头与模型实验室（高客单直供）",
  lenses: [
    { key: "all", label: "全览视图" },
    { key: "ma", label: "2026 并购整合" },
    { key: "ai_native", label: "AI 增量防线" },
    { key: "china", label: "中国生态" }
  ],
  stages: [
    {
      code: "阵营 01",
      name: "传统网安平台（Legacy Players）",
      accent: "stage-a",
      cols: 2,
      nodes: [
        {
          title: "海外纯网安超级平台",
          sub: "端网云身份一体化 · 平台化并购收编",
          tag: "市值 Top 5",
          lenses: ["ma", "ai_native"],
          players: [
            { name: "Palo Alto", note: "并CyberArk/Protect AI", hot: true },
            { name: "CrowdStrike", note: "拟并Zscaler $43.9B", hot: true },
            { name: "Cloudflare", note: "边缘/PQC" },
            { name: "Fortinet", note: "网络防火墙" },
            { name: "Check Point", note: "并Lakera $300M", hot: true }
          ],
          detailItems: [
            { label: "Palo Alto Networks", meta: "~$320B+", text: "完成 211 亿美元收购 CyberArk 补齐特权与机器身份，并购 Protect AI 构筑 Prisma AIRS，推出 Unit 42 Continuous Frontier AI Defense。" },
            { label: "CrowdStrike", meta: "~$250B", text: "云原生终端 EDR 龙头，11 月宣布 439 亿美元全股收购零信任龙头 Zscaler，合并 ARR 达百亿美元级。" },
            { label: "Cloudflare / Fortinet", meta: "边缘与网络", text: "Cloudflare 领跑边缘 WAF、TLS 与后量子迁移，Fortinet 凭自研 ASIC 守住混合网络防火墙基本盘。" },
            { label: "Check Point", meta: "并Lakera", text: "3 亿美元收购 AI 运行时防护初创 Lakera，补齐大模型提示词与智能体应用防火墙。" }
          ],
          bizModel: "高毛利年度 SaaS 订阅叠加多模块交叉销售，以平台整合替代数十款割裂单品。"
        },
        {
          title: "中国头部网安上市公司",
          sub: "硬件网关基本盘 · 安全大模型 · MSS 托管运营",
          tag: "营收第一梯队 Top 6",
          lenses: ["china", "ai_native"],
          players: [
            { name: "深信服", note: "安全GPT", cn: true },
            { name: "奇安信", note: "大模型评估", cn: true },
            { name: "启明星辰", note: "中移动/数据安全", cn: true },
            { name: "天融信", note: "防火墙龙头", cn: true },
            { name: "绿盟科技", note: "风云卫SecLLM", cn: true },
            { name: "安恒信息", note: "恒脑/MSS", cn: true }
          ],
          detailItems: [
            { label: "深信服 / 奇安信", meta: "AI 网关与评估", text: "深信服主推安全 GPT 与 GenAI 防泄密网关，奇安信聚焦政企全栈防护、API 安全卫士与大模型安全评估。" },
            { label: "启明星辰 / 天融信", meta: "数据与信创", text: "启明星辰融入中国移动领跑运营商与政务大数据安全，天融信守住防火墙与信创硬件基本盘并延伸至 AI 安全。" },
            { label: "绿盟科技 / 安恒信息", meta: "攻防与托管", text: "绿盟依托风云卫 SecLLM 发力自动化攻防演练，安恒借恒脑智能体推进非公有云数据治理与 MSS 安全托管运营。" }
          ],
          bizModel: "正从重人力、重硬件的项目交付，借安全大模型向订阅式 MSS 托管与合规评估转型。"
        }
      ]
    },
    {
      code: "阵营 02",
      name: "大厂与前沿模型实验室（Big Tech & Frontier Lab Scope）",
      accent: "stage-b",
      cols: 3,
      nodes: [
        {
          title: "云与科技巨头安全版图",
          sub: "云原生 CNAPP · 生态捆绑 · 威胁情报",
          tag: "百亿级体量",
          lenses: ["ma", "china"],
          players: [
            { name: "Microsoft Security", note: "营收>$20B", hot: true },
            { name: "Google", note: "并Wiz $32B/Mandiant", hot: true },
            { name: "Cisco", note: "并Splunk", hot: true },
            { name: "AWS Security" },
            { name: "阿里 / 腾讯 / 华为安全", cn: true }
          ],
          detailItems: [
            { label: "Microsoft Security", meta: "年收>$20B", text: "全球单一最大安全业务，依托 Defender、Entra ID 身份与 Sentinel 日志在办公与云生态原生捆绑。" },
            { label: "Google Cloud", meta: "并Wiz $32B", text: "3 月完成 320 亿美元全现金收购多云 CNAPP 龙头 Wiz，叠加 Mandiant 威胁情报通吃多云安全。" },
            { label: "Cisco / AWS / 国内云厂", meta: "云网协同", text: "Cisco 整合 Splunk 强化安全运营，AWS 与阿里/腾讯/华为云依托公有云与信创底座承接云原生合规底盘。" }
          ],
          bizModel: "云消耗捆绑订阅与生态级企业大协议，获客成本远低于独立安全厂商。"
        },
        {
          title: "前沿闭源模型实验室",
          sub: "受控白名单审计 · 机密计算 · 评测红队",
          tag: "2027 预计 $50B+",
          lenses: ["ma", "ai_native"],
          players: [
            { name: "Anthropic", note: "Glasswing/并Opaque", hot: true },
            { name: "OpenAI", note: "Daybreak/并Promptfoo", hot: true },
            { name: "Google DeepMind", note: "前沿安全研究" }
          ],
          detailItems: [
            { label: "Anthropic", meta: "Glasswing", text: "推出 Project Glasswing（联合苹果/AWS/Google/微软/思科，以 Claude Mythos 排查关键零日），收购机密 AI 安全商 Opaque Systems，并发布格密码研究。" },
            { label: "OpenAI", meta: "Daybreak", text: "推出 Daybreak（GPT-5.5/5.6-Cyber + Codex Security，10 亿美元一线防御额度），收购红队平台 Promptfoo，并与 Trail of Bits 洽谈收购。" },
            { label: "Google DeepMind", meta: "前沿研究", text: "推动自动化代码安全研究与多智能体防御评测，协同 Google Cloud 与 Wiz 生态。" }
          ],
          bizModel: "直接与财富 500 强签下八至九位数美元年度防御大单，开辟纯增量 ARR 引擎。"
        },
        {
          title: "开源模型安全能力底座",
          sub: "高性价比代码审计 · 私有化自托管 · 攻防双刃剑",
          tag: "开源第一梯队",
          lenses: ["ai_native", "china"],
          players: [
            { name: "DeepSeek 4.1 Flash", note: "$0.88/任务", hot: true, cn: true },
            { name: "智谱 GLM 5.3", note: "自托管$12K", hot: true, cn: true },
            { name: "通义 Qwen 4 Max", cn: true },
            { name: "Kimi K3.1 Pro", cn: true }
          ],
          detailItems: [
            { label: "DeepSeek 4.1 Flash", meta: "$0.88/任务", text: "GDPx 网络安全得分 16.7% 且极速低成本，成为大规模老代码漏洞扫描的性价比标杆。" },
            { label: "智谱 GLM 5.3", meta: "ExploitBench 12%", text: "漏洞利用成功率逼近受限 Claude Mythos Preview（14%），自托管 700 智能体 21 小时成本低至 1.23 万美元。" },
            { label: "Qwen 4 Max / Kimi K3.1", meta: "GDPx 18.5%", text: "位居开源安全评测第一梯队，大幅压低企业私有化代码审计门槛，同时倒逼防御白名单与基线巡检普及。" }
          ],
          bizModel: "低价 API 按量调用与企业私有化 GPU 集群自托管部署。"
        }
      ]
    },
    {
      code: "阵营 03",
      name: "独立 AI 原生初创与新实验室（AI-Native Startups & Neolabs）",
      accent: "stage-c",
      cols: 3,
      nodes: [
        {
          title: "独立高估值独角兽",
          sub: "DSPM · 行为邮件防御 · 零 CVE 开源供应链",
          tag: "独立估值 Top 3",
          lenses: ["ma", "ai_native"],
          players: [
            { name: "Cyera", note: "$12B–$20B", hot: true },
            { name: "Abnormal Security", note: "~$5.1B" },
            { name: "Chainguard", note: "$3.5B–$4B" }
          ],
          detailItems: [
            { label: "Cyera", meta: "$12B–$20B", text: "累计融资超 20 亿美元并购 Oasis Security，主攻多云数据安全态势（DSPM）与 AI 智能体数据权限管控。" },
            { label: "Abnormal Security", meta: "~$5.1B", text: "ARR 超 2 亿美元，以行为数据科学阻断 AI 生成的高仿真商务钓鱼与企业账号接管。" },
            { label: "Chainguard", meta: "$3.5B–$4B", text: "提供零 CVE 极简容器镜像与 Wolfi 开源供应链底座，从源头阻断软件包漏洞与投毒。" }
          ],
          bizModel: "按扫描数据体量、受保护邮箱或容器工作负载收取高毛利年度 SaaS 订阅。"
        },
        {
          title: "自主攻防与防御模型 Neolab",
          sub: "防御专用模型 · 自主 AI 渗透 · 人机权限图谱",
          tag: "2026 独立新锐",
          lenses: ["ai_native"],
          players: [
            { name: "XBOW", note: "$1B+ 独角兽", hot: true },
            { name: "Corma", note: "$1B / 红杉NEA", hot: true },
            { name: "Cymphony", note: "红杉$30M", hot: true },
            { name: "HiddenLayer", note: "$156M融资" },
            { name: "pwn.ai / Calif", note: "实战挖高危洞", hot: true }
          ],
          detailItems: [
            { label: "XBOW", meta: "$1B+", text: "累计融资超 2.7 亿美元，以多智能体自主渗透测试替代低频人工外包并输出可验证利用证明。" },
            { label: "Corma", meta: "$1B", text: "11 月获 NEA、红杉等 1.25 亿美元 A 轮，从零训练防御专用基础模型并编排自主安全智能体。" },
            { label: "Cymphony / HiddenLayer", meta: "权限与运行时", text: "红杉领投 3,000 万美元的 Cymphony 管人机统一权限图谱，HiddenLayer 保持独立专注模型运行时对抗防护。" },
            { label: "pwn.ai / Calif", meta: "前沿零日", text: "分别借助前沿模型挖出云宿主机逃逸 PwnEscape 与潜伏 14 年的 PHP2Shell。" }
          ],
          bizModel: "按受测资产规模年度订阅或按有效高危漏洞验证结果计费。"
        },
        {
          title: "后量子密码、人因防线与算力审计",
          sub: "PQC 迁移 · 反 AI 社工培训 · ZDR 探针审计",
          tag: "高增长细分",
          lenses: ["ai_native", "china"],
          players: [
            { name: "SandboxAQ / PQShield", note: "PQC领跑", hot: true },
            { name: "Adaptive Security", note: "a16z+OAI $146M", hot: true },
            { name: "Doppel", note: "$600M+估值", hot: true },
            { name: "Dragos", note: "ZDR探针" },
            { name: "国盾 / 三未 / 电科网安", cn: true }
          ],
          detailItems: [
            { label: "SandboxAQ / PQShield", meta: "海外 PQC", text: "领跑企业加密资产盘点、密码敏捷性迁移与芯片级后量子硬件 IP 核。" },
            { label: "Adaptive / Doppel", meta: "反 AI 社工", text: "Adaptive Security（a16z 与 OpenAI 首笔网安投资，融超 1.46 亿美元）与 Doppel 切入深度伪造仿真培训与品牌防冒充。" },
            { label: "Dragos", meta: "ZDR 审计", text: "以 200 万条金丝雀探针揭穿多家推理云违背零数据留存承诺，开辟第三方推理隐私审计。" },
            { label: "国盾 / 三未 / 电科网安", meta: "国内抗量子", text: "国盾量子推进 QKD 加 PQC 双轨融合，三未信安与电科网安提供抗量子芯片与关基整机产品。" }
          ],
          bizModel: "企业合规与培训按人头订阅、第三方安全审计认证，以及国家级抗量子软硬一体化采购。"
        }
      ]
    }
  ],
  migration: [
    {
      step: "格局 01 · 三大阵营边界改写，单点初创加速被巨头收编",
      text: "面对自动化机器攻击，企业不愿再拼接数十家点状工具。Google 并 Wiz、Palo Alto 并 CyberArk 与 Protect AI、CrowdStrike 拟并 Zscaler、Check Point 并 Lakera，独立单品必须具备数据或自主攻防级绝对壁垒。"
    },
    {
      step: "格局 02 · 模型实验室既做上游底座，又直接切分终端大客户预算",
      text: "Anthropic（Glasswing + Opaque Systems）与 OpenAI（Daybreak + Promptfoo）不再只卖通用 Token，而是直接承接财富 500 强高客单防御合约，与传统巨头形成竞合。"
    },
    {
      step: "格局 03 · 价值重心从“发现漏洞”转向“可控补丁回滚与托管运营”",
      text: "高性价比开源模型让扫描漏洞不再稀缺，真正的溢价能力转向低风险变更管理、多租户算力隔离审计与智能体驱动的 7×24 小时托管运营（MSS）。"
    }
  ],
  sources: [
    { label: "SemiAnalysis: Cybersecurity Monday", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
    { label: "Palo Alto Networks Newsroom", url: "https://www.paloaltonetworks.com/" },
    { label: "CrowdStrike Newsroom", url: "https://www.crowdstrike.com/" },
    { label: "CIRG Initial Assessment", url: "https://cirg.org/" }
  ]
};
