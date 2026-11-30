window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.embodied = {
  id: "d1",
  code: "D1",
  title: "具身智能中美演进对照",
  verdict: "美国重金押注人手操作数据与通用基础模型，中国依托供应链压低本体定价并向灵巧手、模组与工业交付下沉。",
  phases: [
    { period: "2022–2023", label: "大模型进入机器人" },
    { period: "2024–2025", label: "机器人基础模型与人形融资潮" },
    { period: "2026", label: "订单验证与资本分化" }
  ],
  regions: [
    {
      name: "美国",
      accent: true,
      cells: [
        {
          heading: "研究先行",
          text: "大厂实验室将视觉语言模型接入机器人控制，创业公司以核心研究团队形态起步。",
          companies: [{ name: "Figure", hot: false }]
        },
        {
          heading: "机器人大脑独立融资",
          text: "通用基础模型与硬件本体开始分工，软件/模型层公司估值迅速抬升。",
          companies: [
            { name: "Physical Intelligence", hot: false },
            { name: "Skild AI", hot: false },
            { name: "Figure", hot: false }
          ]
        },
        {
          heading: "数据路线成为核心壁垒",
          text: "Skild AI 1 月完成 $14 亿融资（估值超 $140 亿），PI 传以约 $200 亿估值洽谈新轮次，Genesis AI 押注穿戴手套采集人手操作数据。",
          companies: [
            { name: "Genesis AI", hot: true },
            { name: "Skild AI", hot: false },
            { name: "Physical Intelligence", hot: false }
          ]
        }
      ]
    },
    {
      name: "中国",
      accent: false,
      cells: [
        {
          heading: "本体与供应链起量",
          text: "四足与人形本体厂商依托本土电机、减速器与供应链优势快速迭代。",
          companies: [{ name: "宇树科技", hot: false }]
        },
        {
          heading: "人形本体融资高峰",
          text: "大量整机公司密集完成多轮融资，2026 上半年行业融资笔数触及阶段高点。",
          companies: [
            { name: "智元机器人", hot: false },
            { name: "银河通用", hot: false },
            { name: "星尘智能", hot: false }
          ]
        },
        {
          heading: "定价下探与零部件分化",
          text: "星尘智能 T1 起售价下探至 8.99 万元并完成 10 亿元融资。10 月后单笔大额减少，资金向灵巧手、模组与细分场景扩散。",
          companies: [
            { name: "星尘智能", hot: true },
            { name: "章鱼动力", hot: true },
            { name: "傲意科技", hot: true }
          ]
        }
      ]
    }
  ],
  sources: [
    { label: "Skild AI 官网", url: "https://www.skild.ai/" },
    { label: "Physical Intelligence 官网", url: "https://www.physicalintelligence.company/" },
    { label: "TechCrunch (Genesis AI)", url: "https://techcrunch.com/2026/11/17/genesis-ai-raises-500-million-to-deploy-electric-glove-wearing-robots/" },
    { label: "21 财经 (星尘智能)", url: "https://m.21jingji.com/article/20261013/herald/d8aad2c95cb49b527d3f8648d9a29157.html" }
  ]
};

window.MONTHLY_DATA.maps.embodiedCases = {
  id: "d2",
  code: "D2",
  title: "具身标杆案例拆解",
  verdict: "两家标杆呈现截然不同的起点：Genesis AI 重资押注通用操作的泛化上限，星尘智能则依靠极致量产定价率先跑通商业订单与成本闭环。",
  cases: [
    {
      name: "Genesis AI",
      region: "美国 · 数据与通用模型驱动",
      highlight: "$500M A 轮 · 估值 $3.5B",
      rows: [
        ["最新事件", "11-17 宣布 5 亿美元 A 轮融资，投后估值 35 亿美元"],
        ["核心投资方", "Premji、Khosla、Eclipse 领投，英伟达、AMD、三星参投"],
        ["技术路线", "穿戴数据手套采集人手精细操作，训练通用模型，旗舰整机 Eno"],
        ["商业起点", "先切入先进制造与物流场景，中长期走向服务业与家庭"],
        ["组织模式", "垂直一体化，自建数据采集、基础模型与整机制造闭环"],
        ["创始团队", "周衔、Théophile Gervet（卡内基梅隆大学同实验室）"]
      ],
      sources: [
        { label: "TechCrunch", url: "https://techcrunch.com/2026/11/17/genesis-ai-raises-500-million-to-deploy-electric-glove-wearing-robots/" },
        { label: "Robotics 24/7", url: "https://www.robotics247.com/article/genesis-ai-announces-500m-series-a-at-3.5b-valuation" }
      ]
    },
    {
      name: "星尘智能",
      region: "中国 · 绳驱精细操作与量产降本",
      highlight: "约 10 亿元融资 · 估值 150 亿元",
      rows: [
        ["近期事件", "10-13 完成约 10 亿元融资，投后估值 150 亿元（半年内第四轮）"],
        ["核心投资方", "投控东海（深投控）领投，洪泰基金等机构参投"],
        ["技术路线", "绳驱 AI 机器人构型，主打高自由度与高精细灵巧操作"],
        ["商业起点", "2025-09 获 S 系列千台级订单，2026-06 人形机器人 T1 交付"],
        ["定价策略", "T1 起售价 8.99 万元，以高性价比率先撬动商业部署"],
        ["资金投向", "具身模型迭代、核心研发团队扩充、产能建设与规模化交付"]
      ],
      sources: [
        { label: "21 财经", url: "https://m.21jingji.com/article/20261013/herald/d8aad2c95cb49b527d3f8648d9a29157.html" },
        { label: "东方财富", url: "https://finance.eastmoney.com/a/202610133893952917.html" }
      ]
    }
  ]
};
