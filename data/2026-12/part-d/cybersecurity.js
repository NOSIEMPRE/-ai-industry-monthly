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
  inclusionRule: "按「传统网安平台 / 大厂与模型实验室生态 / 独立 AI 原生初创」三大阵营 MECE 划分，已并购标的统一归入收购方生态不重复列示。入选口径：海外传统平台取纯网安市值 Top 5，中国传统平台取营收第一梯队 Top 6，大厂与模型实验室取百亿美元级安全体量或推出旗舰 AI 防御计划及并购者，独立初创取 2026 年公开估值最高及核心实战突破标的。",
  cashflowLabel: "预算与价值流向：",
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
          title: "海外纯网安超级平台（市值 Top 5 及收编版图）",
          sub: "端网云身份一体化 · 平台化并购整合",
          tag: "市值 Top 5",
          lenses: ["ma", "ai_native"],
          players: [
            { name: "Palo Alto", note: "并CyberArk/Protect AI", hot: true },
            { name: "CrowdStrike", note: "拟并Zscaler $43.9B", hot: true },
            { name: "Cloudflare", note: "边缘/PQC" },
            { name: "Fortinet", note: "网络防火墙" },
            { name: "Check Point", note: "并Lakera $300M", hot: true }
          ],
          detail: "入选依据：全球纯网络安全上市公司市值前五。技术与收编版图：Palo Alto Networks（市值超 3,200 亿美元）完成 211 亿美元收购 CyberArk 补齐特权与机器身份，并收购 Protect AI 构筑 Prisma AIRS 模型防护，同时推出整合前沿模型的 Unit 42 Continuous Frontier AI Defense。CrowdStrike（约 2,500 亿美元）11 月宣布以 439 亿美元全股收购 Zscaler，打通终端 EDR 与零信任 SASE，合并 ARR 达百亿美元级。Cloudflare 领跑边缘 WAF、TLS 与后量子迁移。Fortinet 稳居混合网络防火墙基本盘。Check Point 以 3 亿美元收购 Lakera 补齐大模型运行时防火墙。商业模式：高毛利年度 SaaS 订阅叠加多模块交叉销售。"
        },
        {
          title: "中国头部网安上市公司（营收第一梯队 Top 6）",
          sub: "硬件网关基本盘 · 安全大模型 · MSS 托管运营",
          tag: "国内营收 Top 6",
          lenses: ["china", "ai_native"],
          players: [
            { name: "深信服", note: "安全GPT", cn: true },
            { name: "奇安信", note: "大模型评估", cn: true },
            { name: "启明星辰", note: "中移动/数据安全", cn: true },
            { name: "天融信", note: "防火墙龙头", cn: true },
            { name: "绿盟科技", note: "风云卫SecLLM", cn: true },
            { name: "安恒信息", note: "恒脑/MSS", cn: true }
          ],
          detail: "入选依据：国内公开财报与行业百强中综合营收与网安份额稳居第一梯队的六家上市公司。技术与产品：深信服以安全 GPT 与 GenAI 防泄密网关切入企业安全用 AI。奇安信主打政企全栈防护、API 安全卫士与大模型安全评估。启明星辰融入中国移动体系，领跑运营商与政务大数据安全。天融信守住防火墙与信创硬件基本盘并延伸至 AI 安全。绿盟科技依托风云卫 SecLLM 布局自动化攻防与漏洞挖掘。安恒信息借恒脑智能体发力非公有云数据治理与 MSS 安全托管运营。商业模式：正从重人力、重硬件的项目交付转向 AI 提效的订阅式安全托管与合规评估。"
        }
      ]
    },
    {
      code: "阵营 02",
      name: "大厂与前沿模型实验室生态（Big Tech & Frontier Lab Scope）",
      accent: "stage-b",
      cols: 3,
      nodes: [
        {
          title: "云与科技巨头安全版图（原生栈 + 百亿级并购）",
          sub: "云原生 CNAPP · 生态捆绑 · 威胁情报",
          tag: "百亿级体量",
          lenses: ["ma", "china"],
          players: [
            { name: "Microsoft Security", note: "营收>$20B", hot: true },
            { name: "Google", note: "并Wiz $32B/Mandiant", hot: true },
            { name: "Cisco", note: "并Splunk", hot: true },
            { name: "AWS Security" },
            { name: "阿里云 / 腾讯云 / 华为安全", cn: true }
          ],
          detail: "入选依据：具备百亿美元级年安全营收或完成超百亿美元级安全并购的云与科技巨头。技术与并购：Microsoft Security 年安全营收超 200 亿美元（全球最大单一安全业务），依靠 Defender、Entra ID 身份与 Sentinel 日志在办公与云生态原生捆绑。Google 于 2026 年 3 月完成 320 亿美元全现金收购多云 CNAPP 龙头 Wiz，与早年收购的 Mandiant 威胁情报组成全栈云安全王牌。Cisco 整合 Splunk 强化安全运营与网络遥测。国内阿里云、腾讯云与华为安全依托公有云底座及信创政企渠道承接云原生安全与等保合规需求。商业模式：云消耗捆绑订阅与生态级企业大协议。"
        },
        {
          title: "前沿闭源模型实验室（自研防御计划 + 生态并购）",
          sub: "受控白名单审计 · 机密计算 · 评测红队",
          tag: "2027 预计 $50B+",
          lenses: ["ma", "ai_native"],
          players: [
            { name: "Anthropic", note: "Glasswing/并Opaque", hot: true },
            { name: "OpenAI", note: "Daybreak/并Promptfoo", hot: true },
            { name: "Google DeepMind", note: "前沿安全研究" }
          ],
          detail: "入选依据：直接下场商业化网络防御并收购关键安全能力的前沿闭源模型实验室。内部进展与并购：Anthropic 于 2026 年 4 月推出 Project Glasswing（联合苹果、AWS、Google、微软与思科，以 Claude Mythos 排查关键软件零日漏洞），上线 AWS GovCloud 公共部门防御能力，并收购机密 AI 安全初创 Opaque Systems 加固生产部署，11 月底亦发布格密码前沿研究。OpenAI 于 5 月推出对标计划 Daybreak（基于 GPT-5.5/5.6-Cyber 与 Codex Security，投入 10 亿美元额度支持一线防御者），收购大模型安全红队平台 Promptfoo 并入 OpenAI Frontier，同时与顶级安全研究公司 Trail of Bits 展开收购磋商。商业模式：直接与全球大企业签下八至九位数美元年度防御合约。"
        },
        {
          title: "开源模型安全能力底座（低成本扫描与攻防外溢）",
          sub: "高性价比代码审计 · 私有化自托管 · 攻防双刃剑",
          tag: "开源第一梯队",
          lenses: ["ai_native", "china"],
          players: [
            { name: "DeepSeek 4.1 Flash", note: "$0.88/任务", hot: true, cn: true },
            { name: "智谱 GLM 5.3", note: "自托管$12K", hot: true, cn: true },
            { name: "通义 Qwen 4 Max", cn: true },
            { name: "Kimi K3.1 Pro", cn: true }
          ],
          detail: "入选依据：GDPx 与 ExploitBench 网络安全评测中得分与性价比位居全球开源第一梯队的模型阵营。技术与能力：DeepSeek 4.1 Flash 在 GDPx 拿到 16.7% 得分且单任务成本仅 0.88 美元，Qwen 4 Max 与 Kimi K3.1 Pro 达 18.5%。GLM 5.3 在 ExploitBench 成功率（12%）逼近受限的 Claude Mythos Preview（14%）。商业与生态影响：大幅压低中小企业与研发团队私有化代码审计成本，但权重被去除拒答护栏后也把大规模集群攻击成本压至 1.23 万美元级别，迫使全行业加速构建防御侧白名单与自动化基线巡检。"
        }
      ]
    },
    {
      code: "阵营 03",
      name: "独立 AI 原生安全初创与新实验室（AI-Native Startups & Neolabs）",
      accent: "stage-c",
      cols: 3,
      nodes: [
        {
          title: "独立高估值独角兽（数据、邮件与供应链 Top 3）",
          sub: "DSPM · 行为邮件防御 · 零 CVE 开源供应链",
          tag: "估值 $3.5B–$20B",
          lenses: ["ma", "ai_native"],
          players: [
            { name: "Cyera", note: "$12B–$20B", hot: true },
            { name: "Abnormal Security", note: "~$5.1B" },
            { name: "Chainguard", note: "$3.5B–$4B" }
          ],
          detail: "入选依据：剔除已被并购企业后，2026 年公开市场估值最高的三家独立 AI 安全独角兽。技术与商业化：Cyera（估值 120 亿至 200 亿美元，累计融资超 20 亿美元并约 10 亿美元收购 Oasis Security）主攻多云数据安全态势管理（DSPM）与 AI 智能体数据权限管控，卡位企业接入 AI 前的必经数据安检。Abnormal Security（估值约 51 亿美元，ARR 超 2 亿美元）以行为数据科学阻断 AI 生成的高仿真商务钓鱼与账号接管。Chainguard（估值 35 亿至 40 亿美元）通过零 CVE 极简容器镜像与 Wolfi 开源底座，从源头阻断软件供应链漏洞与投毒。"
        },
        {
          title: "自主攻防与防御基础模型 Neolab（独立新锐）",
          sub: "防御专用模型 · 自主 AI 渗透 · 人机权限图谱",
          tag: "2026 爆发赛道",
          lenses: ["ai_native"],
          players: [
            { name: "XBOW", note: "$1B+ 独角兽", hot: true },
            { name: "Corma", note: "$1B / 红杉NEA", hot: true },
            { name: "Cymphony", note: "红杉$30M", hot: true },
            { name: "HiddenLayer", note: "$156M融资" },
            { name: "pwn.ai / Calif", note: "实战挖高危洞", hot: true }
          ],
          detail: "入选依据：2026 年晋级独角兽或获一线基金重仓的独立 AI 安全新实验室（Neolab）。技术与商业化：XBOW（估值超 10 亿美元，累计融资超 2.7 亿美元）以多智能体自主渗透测试替代低频人工外包，直接输出可验证利用证据。Corma（估值 10 亿美元，2026 年 11 月获 NEA、红杉等 1.25 亿美元 A 轮）专注从零训练防御专用基础模型并编排自主安全智能体。Cymphony（红杉领投 3,000 万美元）构建人类员工加 AI 智能体统一的劳动力权限图谱。HiddenLayer（累计融资 1.56 亿美元）保持独立，聚焦模型运行时对抗防护。pwn.ai 与 Calif 分别借助前沿模型挖出 PwnEscape 与 PHP2Shell。"
        },
        {
          title: "后量子密码、人因防线与算力审计（特色独立方）",
          sub: "PQC 迁移 · 反 AI 社工培训 · ZDR 探针审计",
          tag: "高增长细分",
          lenses: ["ai_native", "china"],
          players: [
            { name: "SandboxAQ / PQShield", note: "PQC领跑", hot: true },
            { name: "Adaptive Security", note: "a16z+OAI $146M", hot: true },
            { name: "Doppel", note: "$600M+估值", hot: true },
            { name: "Dragos", note: "ZDR探针" },
            { name: "国盾量子 / 三未信安 / 电科网安", cn: true }
          ],
          detail: "入选依据：切中 2026 年三大结构性新增场景（后量子加密迁移、针对人的 AI 反社工培训与算力云 ZDR 审计）的头部独立代表。海外：SandboxAQ（累计融资超 3 亿美元）与 PQShield 领跑企业后量子密码盘点与芯片 IP 核，Adaptive Security（a16z 与 OpenAI Startup Fund 联合领投，累计融资超 1.46 亿美元）与 Doppel（估值超 6 亿美元）切入 AI 深度伪造演练与反社工，Dragos 以 200 万条金丝雀探针开辟推理云零数据留存审计。国内：国盾量子推进 QKD 加 PQC 双轨融合，三未信安与电科网安提供抗量子密码芯片与整机产品线。"
        }
      ]
    }
  ],
  migration: [
    {
      step: "格局 01 · 三大阵营边界改写，单点初创加速被巨头收编",
      text: "面对自动化机器攻击，企业不愿再拼接数十家点状工具。Google 并 Wiz、Palo Alto 并 CyberArk 与 Protect AI、CrowdStrike 拟并 Zscaler、Check Point 并 Lakera，独立单品必须做到数据或自主攻防级绝对壁垒方能保持独立。"
    },
    {
      step: "格局 02 · 模型实验室既做上游底座，又直接切分终端大客户预算",
      text: "Anthropic（Glasswing + Opaque Systems）与 OpenAI（Daybreak + Promptfoo）不再只卖通用 Token，而是直接承接财富 500 强高客单防御合约，与 Palo Alto、CrowdStrike 形成既合作调用又竞争增量的竞合关系。"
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
    { label: "Anthropic / OpenAI Security Updates", url: "https://cirg.org/" }
  ]
};
