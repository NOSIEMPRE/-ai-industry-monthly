window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.compute = {
  id: "d3",
  code: "D3",
  title: "AI 算力全产业链图谱",
  thesis: "核心利润仍集中于上游芯片、HBM 与先进封装，而电力并网、算力云融资成本与下游应用真实付费已成为决定行业扩张节奏的三大约束。",
  stages: [
    {
      code: "上游 · L1",
      name: "核心芯片与硬件",
      accent: "stage-a",
      cols: 5,
      nodes: [
        {
          title: "AI 芯片与 IP",
          sub: "GPU · ASIC · 软件栈",
          tag: "核心利润池",
          lenses: ["profit", "china"],
          logos: ["NVIDIA", "AMD", "Broadcom", "Huawei", "Cambricon"],
          detail: "NVIDIA Q2 FY27 数据中心收入 $890.2 亿（GAAP 毛利率 75.0%），Rubin 全面量产。Broadcom Q3 FY26 AI 半导体 $167 亿（同比 +221%），FY27 订单锁定约 $1,150 亿。国内华为昇腾推出 Atlas 950 超节点，寒武纪 Q3 营收 35.3 亿元（同比 +104%），阿里平头哥真武芯片累计出货 56 万颗并分拆赴港上市。"
        },
        {
          title: "晶圆代工与先进封装",
          sub: "先进制程 · CoWoS · 设备",
          tag: "产能紧缺",
          lenses: ["profit", "bottleneck", "china"],
          logos: ["TSMC", "ASML", "AMAT", "SMIC"],
          detail: "TSMC Q3 2026 HPC 占比达 68%、营业利润率 58.7%，全年 CapEx $600–640 亿。ASML 称 2027–28 年产能仍无法完全满足需求。国内中芯国际 Q3 产能利用率升至 97.3%，国产先进封装与光刻设备加速推进。"
        },
        {
          title: "高带宽存储（HBM）",
          sub: "HBM · 企业级 SSD",
          tag: "长约锁定",
          lenses: ["profit", "bottleneck"],
          logos: ["SKHynix", "Samsung", "Micron", "CXMT"],
          detail: "解码阶段受显存带宽硬约束，NVIDIA 单季供应与产能承诺跃升至 $2,790 亿用于锁定 HBM 产能。SK 海力士正持续扩产 HBM4，国内长鑫存储（CXMT）加速 DRAM 与高带宽存储追赶，仍是国产链条核心攻坚环节。"
        },
        {
          title: "高速互连与光通信",
          sub: "Scale-up · Scale-out · 1.6T",
          tag: "带宽瓶颈",
          lenses: ["profit", "bottleneck", "china"],
          logos: ["NVIDIA", "Broadcom", "Arista", "Innolight"],
          detail: "十万卡集群 MFU 高度依赖柜内 NVLink/铜缆与柜间 InfiniBand/高速以太网及 800G/1.6T 光模块。Marvell 11 月宣布 $115B 收购 Lumentum 补齐光互连，中国光模块龙头（中际旭创等）稳居全球核心供给地位。"
        },
        {
          title: "AI 服务器与整机柜",
          sub: "整柜集成 · 液冷适配 · ODM",
          tag: "整柜交付",
          lenses: ["china"],
          logos: ["Supermicro", "Foxconn", "Dell", "Inspur"],
          detail: "GB200/GB300 NVL72 将 72 颗 GPU 集成进单台 100–140 kW 液冷机柜，交付单位全面升级为整机柜系统。Dell Q3 AI 服务器在手订单达 $1,323 亿，中国供应链（工业富联、浪潮信息等）具备全球领先的整柜制造与交付能力。"
        }
      ]
    },
    {
      code: "中游 · L2",
      name: "智算基建（AIDC）",
      accent: "stage-b",
      cols: 3,
      nodes: [
        {
          title: "电力与能源供给",
          sub: "电网接入 · 核电 PPA · 算电协同",
          tag: "GW 级约束",
          lenses: ["bottleneck", "china"],
          logos: ["Bloom", "GEVernova", "Constellation", "StateGrid", "CGN"],
          detail: "美国核心电网并网排队超 4 年且得州许可冻结牵动近三成 2028 年新增容量，大厂密集转向核电 PPA 与表后发电。中国依托特高压电网、核电/新能源基地及“东数西算”算电协同（国家电网、中国广核等），电力供给成为显著结构性优势。"
        },
        {
          title: "供配电与液冷散热",
          sub: "HVDC · 变压器 · 冷板液冷 CDU",
          tag: "交期瓶颈",
          lenses: ["bottleneck", "china"],
          logos: ["Vertiv", "Eaton", "Envicool", "Megmeet"],
          detail: "单柜功率密度突破 100 kW 后冷板液冷、CDU 与高压直流（HVDC）成为刚需，大型变压器与机电交期排至数年后。中国厂商在液冷散热（英维克等）与服务器电源/配电设备（麦格米特等）已深度切入国内外头部智算供应链。"
        },
        {
          title: "智算中心开发与运营",
          sub: "AIDC 园区 · 定制机房 · 东数西算",
          tag: "园区交付",
          lenses: ["china"],
          logos: ["Equinix", "DigitalRealty", "TelecomOps", "GDS"],
          detail: "新增装机不等于可售算力，选址审批、并网通电与上架调试决定交付节奏。海外以 Equinix、Digital Realty 等商业 REITs 为主，中国则由三大运营商（移动/电信/联通）国有智算集群与万国数据等头部 IDC 共同承建。"
        }
      ]
    },
    {
      code: "中游 · L3",
      name: "云平台与算力服务",
      accent: "stage-c",
      cols: 2,
      nodes: [
        {
          title: "超大规模云厂商（Hyperscalers）",
          sub: "自研芯片 · 公有智算云 · 全栈基建",
          tag: "重 CapEx",
          lenses: ["china"],
          logos: ["AWS", "Google", "Microsoft", "Oracle", "AlibabaCloud", "Volcengine"],
          detail: "依靠自身经营现金流承接重资产 CapEx 并加码自研 ASIC（TPU、Trainium、含光/真武）以降低单一芯片依赖。国内阿里云、火山引擎、腾讯云构成公有智算云与企业 AI 平台主力。"
        },
        {
          title: "专业智算云与推理云（Neocloud）",
          sub: "裸金属集群 · 弹性算力 · Token 工厂",
          tag: "杠杆 / 折旧",
          lenses: ["bottleneck", "china"],
          logos: ["CoreWeave", "Nebius", "Lambda", "fal", "Approaching"],
          detail: "中游信用与折旧风险最集中：CoreWeave 借贷成本升破 16%，回报高度敏感于利用率与 GPU 经济寿命。专注高吞吐推理的 Token 工厂（海外 fal、国内趋境科技）成为高增速分支。"
        }
      ]
    },
    {
      code: "下游 · L4",
      name: "模型与应用商业化",
      accent: "stage-d",
      cols: 3,
      nodes: [
        {
          title: "基础模型训练与后训练",
          sub: "预训练 · 强化学习 · 万卡集群",
          tag: "研发前置",
          lenses: ["profit", "china"],
          logos: ["OpenAI", "Anthropic", "Meta", "DeepSeek"],
          detail: "前沿实验室签下千亿美元级长期算力承诺，训练投入属研发型资本前置。海外 Anthropic 上市、OpenAI 私募迈向万亿估值，国内 DeepSeek、通义、智谱、Kimi 持续迭代开源与闭源旗舰模型。"
        },
        {
          title: "模型推理与 Agent 运行",
          sub: "长上下文 · 推理思考 · 异步智能体",
          tag: "Token 消耗",
          lenses: ["china"],
          logos: ["OpenAI", "Anthropic", "Cursor", "Volcengine", "Kimi"],
          detail: "推理思考模型与自主 Agent 贡献约 80% 企业 Token 消耗，推理成本直接计入 COGS。海内外头部模型 API 与火山引擎、Kimi、腾讯混元等在编程与长上下文场景持续拉动推理调用量。"
        },
        {
          title: "企业软件与垂直应用",
          sub: "企业订阅 · 按量计费 · 按结果交付",
          tag: "商业变现",
          lenses: ["china"],
          logos: ["Microsoft", "Harvey", "OpenEvidence", "WPS", "Feishu"],
          detail: "终端企业与个人付费是整条算力产业链的最终现金流源头：海外形成编程、医疗与法务高客单闭环（Menlo 统计企业 AI 年化支出达 $1,768 亿），国内以 WPS AI、飞书、钉钉及垂直行业软件推进规模化付费落地。"
        }
      ]
    }
  ],
  migration: [
    { step: "上游 · 核心硬件产能紧张", text: "HBM、CoWoS 先进封装与光刻设备产能持续偏紧，定价权与高毛利集中在芯片与晶圆代工龙头。" },
    { step: "中游 · 智算基建与信用约束", text: "电力并网、液冷机电交期与新兴算力云融资约束成为新增可售算力的核心瓶颈。" },
    { step: "下游 · 模型与应用商业变现", text: "大模型调用量与企业软件真实付费增速，决定了前期数千亿美元资本开支的回报周期。" }
  ],
  cashflow: "企业与个人应用付费 → 模型与智算云平台 → AIDC 基建与上游芯片硬件",
  sources: [
    { label: "NVIDIA Q2 FY27 IR", url: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Financial-Results-for-Second-Quarter-Fiscal-2027/default.aspx" },
    { label: "AMD Q3 2026 IR", url: "https://ir.amd.com/news-events/press-releases/detail/1303/amd-reports-third-quarter-2026-financial-results" },
    { label: "Broadcom Q3 FY26 IR", url: "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-third-quarter-fiscal-year-2026-financial" },
    { label: "中国日报 (昇腾 950)", url: "https://cn.chinadaily.com.cn/a/202609/20/WS6aaf7ecce4b09a165c78b429.html" }
  ]
};
