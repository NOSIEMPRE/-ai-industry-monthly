window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.cybersecurity = {
  id: "d1",
  code: "D1",
  navTitle: "网络安全与 AI 防御产业图谱",
  eyebrowTags: ["网络安全图谱", "四层十环节"],
  title: "网络安全与 AI 防御产业图谱",
  thesis: "AI 大幅压低自动化漏洞挖掘与网络攻击成本，正推动网络安全从合规基线支出升级为生存刚需。传统网安巨头通过大型并购补齐端网云闭环，前沿模型实验室凭专属安全白名单直接切入大企业防御预算，模型防护、机器凭据治理与算力云隔离成为增速最快的新增防线。",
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
  cashflowLabel: "预算与价值流向：",
  cashflow: "企业合规基线 + 净新增 AI 防御预算 → 平台型网安巨头（整合替代点状工具）与前沿模型实验室（高客单直供）",
  lenses: [
    { key: "all", label: "全览视图" },
    { key: "ai_growth", label: "AI 增量高地" },
    { key: "fragile", label: "高危薄弱环" },
    { key: "china", label: "中国生态" }
  ],
  stages: [
    {
      code: "底座 · L1",
      name: "边界、云与基础设施防护",
      accent: "stage-a",
      cols: 3,
      nodes: [
        {
          title: "网络边界、零信任与 SASE",
          sub: "防火墙 · 零信任网关 · WAF · DDoS",
          tag: "平台大整合",
          lenses: ["china"],
          players: [
            { name: "Palo Alto", hot: true },
            { name: "Zscaler", note: "被并购", hot: true },
            { name: "Cloudflare" },
            { name: "Fortinet" },
            { name: "深信服", cn: true },
            { name: "天融信", cn: true }
          ],
          detail: "技术与产品：将传统硬件防火墙升级为云端交付的零信任边缘网关（SASE/SSE）与 WAF，对每次远程办公、多云与 API 访问持续核验权限并拦截恶意流量。商业模式：海外以按用户数或带宽计费的高毛利年度 SaaS 订阅为主，平台化交叉销售拉高净留存率，国内仍以政企硬件网关为主并逐步叠加云订阅。最新进展：CrowdStrike 拟以 439 亿美元全股收购 Zscaler，Cloudflare 稳居全球边缘 TLS 与后量子迁移一线。"
        },
        {
          title: "云原生安全与软件供应链",
          sub: "CNAPP · 代码审计 · 开源包防护",
          tag: "漏洞激增承压",
          lenses: ["ai_growth", "fragile", "china"],
          players: [
            { name: "Wiz", note: "Google $32B", hot: true },
            { name: "Snyk" },
            { name: "Tenable" },
            { name: "Chainguard" },
            { name: "青藤云", cn: true },
            { name: "长亭科技", cn: true }
          ],
          detail: "技术与产品：以无代理方式快速扫描多云环境配置错误、容器与开源依赖漏洞，梳理真实可利用的攻击路径并前置到代码开发阶段修复。商业模式：按受保护的云工作负载数量或开发者席位收取年费，属于企业上云刚性订阅。最新进展：Google 完成 320 亿美元收购 Wiz。随着 AI 推动年度 CVE 突破 10.7 万且 LiteLLM 等开源投毒频发，快速筛选高危攻击路径与可控补丁回滚能力成为核心刚需。"
        },
        {
          title: "终端防护与安全运营中枢",
          sub: "EDR · XDR · SIEM · AI SOC",
          tag: "AI 重构中枢",
          lenses: ["ai_growth", "china"],
          players: [
            { name: "CrowdStrike", note: "拟并Zscaler", hot: true },
            { name: "Microsoft" },
            { name: "SentinelOne" },
            { name: "Cisco / Splunk" },
            { name: "奇安信", cn: true },
            { name: "安恒信息", cn: true }
          ],
          detail: "技术与产品：在终端与服务器部署轻量探针实时拦截入侵（EDR），并在安全运营中心（SOC）汇总全网日志、引入安全大模型与智能体自动完成初级告警研判与封禁。商业模式：海外按受保护终端数加模块化订阅（CrowdStrike 与 Zscaler 合并后 ARR 达百亿美元级），国内正借 AI 智能体升级安全托管运营（MSS），突破传统重人力交付毛利瓶颈。"
        }
      ]
    },
    {
      code: "核心 · L2",
      name: "身份凭据与数据安全",
      accent: "stage-b",
      cols: 2,
      nodes: [
        {
          title: "身份治理、特权访问与机器凭据",
          sub: "IAM · PAM · API 密钥托管 · NHI",
          tag: "密钥成首要目标",
          lenses: ["ai_growth", "fragile", "china"],
          players: [
            { name: "Okta" },
            { name: "CyberArk" },
            { name: "1Password", note: "遭入侵", hot: true },
            { name: "HashiCorp" },
            { name: "竹云 / 派拉", cn: true }
          ],
          detail: "技术与产品：管控员工单点登录（IAM）、管理员高危权限（PAM）以及 API 密钥、服务账号与 AI 智能体等非人类身份（NHI）的保管与自动轮换。商业模式：按受控员工身份、特权账号或机密保管库调用规模按年订阅，替换成本极高。最新进展：前沿模型反蒸馏推高 API 密钥黑市价格，OpenCode 与 Railway 密钥失窃事件暴露开发框架集中存钥软肋，智能体非人类身份治理需求快速爆发。"
        },
        {
          title: "数据安全态势与防泄密",
          sub: "DSPM · 数据分类分级 · GenAI 防泄密",
          tag: "AI 语料守门人",
          lenses: ["ai_growth", "china"],
          players: [
            { name: "Cyera", note: "$800M", hot: true },
            { name: "Varonis" },
            { name: "Rubrik" },
            { name: "启明星辰", cn: true },
            { name: "安恒 / 奇安信", cn: true }
          ],
          detail: "技术与产品：自动发现分散在多云、数据库与协作工具里的敏感数据，厘清访问权限并阻断机密文档被误喂给外部大模型或被 AI 智能体越权读取（DSPM）。商业模式：按扫描数据体量或云资产规模收年费，大客户客单价高。最新进展：Cyera 获 8 亿美元巨额融资。国内启明星辰、安恒依托运营商与政务大数据场景，领跑非公有云数据治理与合规市场。"
        }
      ]
    },
    {
      code: "新战场 · L3",
      name: "保护 AI（Security for AI）",
      accent: "stage-c",
      cols: 2,
      nodes: [
        {
          title: "模型安全、提示词护栏与智能体管控",
          sub: "AI-SPM · 提示词注入拦截 · 工具权限",
          tag: "新兴刚需",
          lenses: ["ai_growth", "china"],
          players: [
            { name: "HiddenLayer" },
            { name: "Lakera" },
            { name: "Protect AI" },
            { name: "Corma", note: "$125M", hot: true },
            { name: "奇安信 / 深信服", cn: true }
          ],
          detail: "技术与产品：围绕企业部署的 AI 模型与智能体构建运行时防火墙与姿态管理，拦截提示词注入、越狱诱导、敏感数据外泄与智能体越权调用工具，并扫描 ML 供应链依赖。商业模式：按受保护模型端点、API 调用量或企业智能体规模订阅，正从独立初创单品向平台级标配演进。最新进展：国内奇安信、深信服已将大模型安全评估与 GenAI 访问管控网关纳入政企 AI 基础设施标配。"
        },
        {
          title: "算力云隔离、ZDR 审计与后量子迁移",
          sub: "Neocloud 加固 · 宿主机内核 · ZDR 核验 · PQC",
          tag: "全链最薄弱环",
          lenses: ["fragile", "china"],
          players: [
            { name: "Dragos", note: "ZDR探针", hot: true },
            { name: "OpenRouter", note: "清退3家", hot: true },
            { name: "Cloudflare", note: "PQC领跑" },
            { name: "CIRG", note: "密码审查" },
            { name: "国内智算云与信创密码", cn: true }
          ],
          detail: "技术与产品：保障多租户 GPU 集群宿主机内核隔离（防范 PwnEscape 等跨租户逃逸）、以金丝雀探针持续核验推理路由商零数据留存（ZDR）承诺，并推进后量子密码（PQC）平滑迁移。商业模式：表现为大算力买家的强制准入门槛、第三方安全审计服务以及高安全合规溢价。最新进展：Fireworks 失守波及 Cursor、Uber 与 Notion，Dragos 揭露多家推理商违背 ZDR，推动算力安全成为集群评级第一权重。"
        }
      ]
    },
    {
      code: "前沿 · L4",
      name: "AI 驱动攻防与模型实验室直供（AI for Security）",
      accent: "stage-d",
      cols: 3,
      nodes: [
        {
          title: "前沿模型实验室专属防御计划",
          sub: "受控放宽护栏 · 顶级代码审计 · 直签大客户",
          tag: "2027 预计 $50B+",
          lenses: ["ai_growth"],
          players: [
            { name: "Anthropic", note: "Glasswing", hot: true },
            { name: "OpenAI", note: "Daybreak", hot: true },
            { name: "Google DeepMind" }
          ],
          detail: "技术与产品：向通过审核的关键基础设施与全球大企业开放高能力前沿模型（如 Claude Mythos）的放宽护栏版本，用于深度代码审计与潜伏零日漏洞排查。商业模式：直接与财富 500 强签下八至九位数美元年度大单，SemiAnalysis 预计 2027 年该板块将为前沿实验室贡献 500 亿美元以上纯增量年化收入。最新进展：由于实验室难以为中小企业逐一做准入审核，顶级防御能力呈现向头部巨头集中的趋势。"
        },
        {
          title: "自动化红队与持续主动攻防",
          sub: "智能体渗透测试 · 持续攻击面验证",
          tag: "替代人工外包",
          lenses: ["ai_growth", "china"],
          players: [
            { name: "Palo Alto Unit 42", note: "Frontier AI", hot: true },
            { name: "XBOW" },
            { name: "pwn.ai", note: "挖PwnEscape", hot: true },
            { name: "Calif", note: "挖PHP2Shell", hot: true },
            { name: "绿盟风云卫", cn: true }
          ],
          detail: "技术与产品：编排多模型智能体集群模拟真实黑客，7×24 小时自动扫描 Web 应用、API 与核心源码并验证可利用攻击路径，把数周一次的人工渗透压缩为常态化机器巡检。商业模式：从按次计费的人力咨询转向按资产规模订阅或按验证高危漏洞计费。最新进展：Palo Alto Networks 推出 Unit 42 Continuous Frontier AI Defense，国内绿盟 SecLLM 与多家团队也在加速布局自动化攻防演练。"
        },
        {
          title: "开源安全模型与高性价比攻防底座",
          sub: "低成本漏洞扫描 · 防御自检 · 风险外溢",
          tag: "攻防双刃剑",
          lenses: ["ai_growth", "fragile", "china"],
          players: [
            { name: "DeepSeek 4.1 Flash", note: "$0.88/任务", hot: true, cn: true },
            { name: "GLM 5.3", note: "自托管$12K", hot: true, cn: true },
            { name: "Qwen 4 Max", cn: true },
            { name: "Kimi K3.1 Pro", cn: true },
            { name: "Hinoki" }
          ],
          detail: "技术与产品：开放权重的高速模型使大规模浅层代码审计与凭据巡检成本暴跌（DeepSeek 4.1 Flash 在 GDPx 仅 0.88 美元/任务），但权重一旦被剥离拒答护栏也同样大幅压低攻击方集群自托管门槛。商业模式：以低价 API 调用与企业私有化推理部署为主。最新进展：中国开源模型已占据全球自动化安全能力第一梯队，如何在开放生态与面向防御方的白名单工具之间取得平衡成为关键议题。"
        }
      ]
    }
  ],
  migration: [
    {
      step: "演进 01 · 点状工具向超级平台收敛",
      text: "面对机器速度的自动化攻击，客户难以协同数十家割裂安全单品。Google 收购 Wiz、CrowdStrike 拟购 Zscaler，标志端、网、云、SOC 正加速并入少数平台巨头。"
    },
    {
      step: "演进 02 · 模型实验室切分高客单增量预算",
      text: "AI 既放大漏洞暴露面，又成为最强防御武器。Anthropic Glasswing 与 OpenAI Daybreak 直接切入全球大企业年度安全预算，与传统网安巨头形成既合作调用又竞争增量的竞合关系。"
    },
    {
      step: "演进 03 · 竞争焦点从“发现漏洞”转向“可控修复与托管运营”",
      text: "廉价开源模型让找洞不再稀缺，真正的护城河转向高确定性的变更管理、灰度回滚与多租户算力隔离。国内网安则借安全大模型升级 MSS 托管运营，推动商业模式从项目硬件向订阅演进。"
    }
  ],
  sources: [
    { label: "SemiAnalysis 原文", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
    { label: "CrowdStrike 拟购 Zscaler", url: "https://www.crowdstrike.com/" },
    { label: "Palo Alto Unit 42 Frontier AI Defense", url: "https://www.paloaltonetworks.com/" },
    { label: "CIRG 初步评估", url: "https://cirg.org/" }
  ]
};
