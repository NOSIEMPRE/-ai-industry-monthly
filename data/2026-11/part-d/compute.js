window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.compute = {
  id: "d2",
  code: "D2",
  title: "AI 算力全产业链图谱",
  thesis: "核心利润仍集中于上游芯片、HBM 与先进封装，而电力并网、算力云融资成本与下游应用真实付费已成为决定行业扩张节奏的三大约束。",
  inclusionRule: "按「四段十三层」算力底图结构维护：每环节收录 4 至 6 家具有一手财报、产能或订单披露的代表玩家，按近 90 天变化滚动更新瓶颈与利润迁移。",
  stages: [
    {
      code: "上游 · L1",
      name: "核心芯片与硬件",
      accent: "stage-a",
      cols: 5,
      nodes: [
        {
          title: "AI 芯片与 IP",
          sub: "GPU · ASIC · 存算一体 · RISC-V",
          tag: "核心利润池",
          lenses: ["profit", "china"],
          logos: ["NVIDIA", "AMD", "Broadcom", "Huawei", "Cambricon"],
          detail: "NVIDIA Q3 营收达 $1,158 亿（同比 +103%），Rubin 推进量产。Broadcom AI 半导体订单强劲。11 月专用推理芯片爆发：英国 Fractile 融 $7.2 亿（DRAM 逻辑堆叠），国内微纳核芯（3D 存算一体）融超 10 亿元、灵睿智芯（智能体 RISC-V CPU）获美团领投，阿里平头哥（真武芯片出货 56 万颗）正式分拆赴港上市。"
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
          detail: "解码与长程强化学习受显存带宽硬约束，NVIDIA 单季供应与产能承诺跃升至 $2,790 亿用于锁定 HBM 产能。SK 海力士正持续扩产 HBM4，国内长鑫存储（CXMT）加速本土 HBM3 研发并入股 DeepSeek，仍是国产链条核心攻坚环节。"
        },
        {
          title: "高速互连与光通信",
          sub: "Scale-up · Scale-out · 1.6T",
          tag: "带宽瓶颈",
          lenses: ["profit", "bottleneck", "china"],
          logos: ["NVIDIA", "Broadcom", "Arista", "Innolight"],
          detail: "十万卡集群有效算力高度依赖柜内 NVLink/铜缆与柜间 InfiniBand/高速以太网及 800G/1.6T 光模块。Marvell 11 月拟以 $115B 收购 Lumentum 补齐光互连能力，华为昇腾依托 Atlas 950 全光超节点突围，中国光模块龙头（中际旭创等）稳居全球核心供给地位。"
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
          detail: "美国中期选举后地方数据中心禁令激增至 500 项以上，得州许可冻结牵动 2028 年近三成新增容量，科技巨头密集转向核电长协与自建微网。中国依托特高压电网与“东数西算”算电协同（国家电网、中国广核等），在物理供电侧具备显著确定性优势。"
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
          detail: "新增装机不等于可售算力，选址审批、并网通电与上架调试决定交付节奏。美国远程算力管制收紧后，东南亚服务中资的海外机房普遍面临停贷撤资，国内则由三大运营商国有智算集群与万国数据等头部 IDC 共同承建本土底座。"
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
          detail: "依靠自身经营现金流承接重资产资本开支并加码自研 ASIC（TPU、Trainium、真武）以降低单一芯片依赖。国内阿里云（AI 占外部云收入约 30%）、火山引擎（字节 AI 年化近 $40 亿）与腾讯云构成公有智算云主力。"
        },
        {
          title: "专业智算云与推理工厂（Neocloud）",
          sub: "裸金属集群 · 多芯片推理 · Token 工厂",
          tag: "杠杆 / 折旧",
          lenses: ["bottleneck", "china"],
          logos: ["CoreWeave", "Nebius", "Lambda", "fal", "Approaching"],
          detail: "中游信用与折旧风险分化加剧：纯借债扩产的通用新云融资受阻（CoreWeave 转向大客户预付与绑定 Meta 的项目贷），而专注高吞吐与多芯片协同的专用推理工厂爆发（11 月海外 fal 融 $16.5 亿、Marlowe 种子轮 $2.77 亿，国内趋境科技 B 轮超 13 亿元）。"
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
          detail: "前沿实验室签下数千亿美元远期算力承诺（Anthropic 披露约 $9,000 亿）。海外 Anthropic 纳斯达克上市、OpenAI 放缓募资节奏推迟至 2027 年上市，国内 DeepSeek 完成近 $160 亿产业融资，月之暗面回迁境内筹备赴港。"
        },
        {
          title: "模型推理与 Agent 运行",
          sub: "长上下文 · 推理思考 · 异步智能体",
          tag: "Token 消耗",
          lenses: ["china"],
          logos: ["OpenAI", "Anthropic", "Cursor", "Volcengine", "Kimi"],
          detail: "推理思考模型与持续多步骤执行任务的 AI 智能体贡献约 80% 开发者 Token 消耗。Cognition（Devin）不到两年 ARR 破 $10 亿，头部模型 API、火山引擎与 Kimi 在软件工程与长程推理上持续拉动调用量。"
        },
        {
          title: "企业软件与垂直应用",
          sub: "企业订阅 · 按量计费 · 按结果交付",
          tag: "商业变现",
          lenses: ["china"],
          logos: ["Microsoft", "Harvey", "OpenEvidence", "WPS", "Feishu"],
          detail: "终端企业付费是整条算力产业链的最终现金流源头：Menlo 统计 2026 年企业 AI 部署支出达 $1,768 亿，按结果收费的 Sierra ARR 破 $4 亿、估值 $300 亿，国内以飞书、WPS AI 及垂直行业软件加快落地。"
        }
      ]
    }
  ],
  migration: [
    { step: "上游 · 核心硬件产能与显存墙", text: "HBM、CoWoS 先进封装持续偏紧，11 月资金加速涌向打破显存瓶颈的存算一体与近存推理芯片（Fractile、微纳核芯）及光互连并购。" },
    { step: "中游 · 电力审批与新云融资分化", text: "北美地方数据中心禁令与纯信用借款收紧并存，算力扩建全面向大云厂、客户预付款项目贷及多芯片推理工厂集中。" },
    { step: "下游 · 按结果交付决定回报周期", text: "Anthropic 公开财务模型与 Sierra 等高留存平台走强，验证只有跑通真实业务结果付费的应用才能支撑上游千亿级资本开支。" }
  ],
  cashflow: "企业与应用付费 → 模型与推理工厂 → 智算基建与上游芯片硬件",
  sources: [
    { label: "NVIDIA Q3 FY27 / Anthropic FWP", url: "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm" },
    { label: "Broadcom Q3 FY26 IR", url: "https://investors.broadcom.com/news-releases/news-release-details/broadcom-inc-announces-third-quarter-fiscal-year-2026-financial" },
    { label: "AI 前沿动态追踪 (11 月算力投融资)", url: "https://ai-daily.ihainan.me/" },
    { label: "中国日报 (昇腾 950)", url: "https://cn.chinadaily.com.cn/a/202609/20/WS6aaf7ecce4b09a165c78b429.html" }
  ]
};
