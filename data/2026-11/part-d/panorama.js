window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.maps = window.MONTHLY_DATA.maps || {};

window.MONTHLY_DATA.maps.panorama = {
  id: "d1",
  code: "D1",
  title: "AI 产业全景图谱",
  verdict: "参照「AI 产业本身 × AI＋实体产业」两层框架映射 11 月资本与上市动态：底层算力正从通用 GPU 延伸向存算一体与多芯片推理工厂，应用层加速分化为按结果交付的垂直平台，实体产业则由 AI 制药、工业自主与 B2A 零售率先跑出大额落地。",
  inclusionRule: "采用**赛道标杆 + 当月动态双轨收录**：每个细分环节收录全球与中国 Top 代表企业作为长期底图（白底），同时以**蓝底高亮**标注 2026 年 11 月新上市、新获大额融资或有重大进展的企业，按月持续沉淀。",
  coreLayers: [
    {
      num: "01",
      name: "算力层",
      tag: "芯片 · 互连 · 推理云",
      subsectors: [
        {
          name: "通用与专用 AI 芯片",
          desc: "GPU · ASIC · 存算一体 · RISC-V",
          companies: [
            { name: "NVIDIA", note: "Q3 $115.8B", hot: true },
            { name: "AMD" },
            { name: "Broadcom" },
            { name: "华为昇腾", cn: true },
            { name: "平头哥", note: "分拆赴港", hot: true, cn: true, url: "https://www.thepaper.cn/newsDetail_forward_34447251" },
            { name: "Fractile", note: "$720M", hot: true, url: "https://www.balderton.com/news/fractile-raises-720m-to-build-the-hardware-that-pushes-ais-frontier-forward/" },
            { name: "微纳核芯", note: ">10亿", hot: true, cn: true },
            { name: "灵睿智芯", note: "数亿元", hot: true, cn: true },
            { name: "寒武纪", cn: true }
          ]
        },
        {
          name: "光互连与高带宽存储",
          desc: "HBM · 光模块 · 先进封装",
          companies: [
            { name: "TSMC" },
            { name: "SK Hynix" },
            { name: "Marvell / Lumentum", note: "拟$115B并购", hot: true },
            { name: "长鑫存储", cn: true },
            { name: "中际旭创", cn: true }
          ]
        },
        {
          name: "云平台与专用推理工厂",
          desc: "大云厂 · Neocloud · Token 工厂",
          companies: [
            { name: "AWS / Azure / GCP" },
            { name: "阿里云 / 火山引擎", cn: true },
            { name: "CoreWeave", note: "融资承压", hot: true },
            { name: "fal", note: "$1.65B", hot: true, url: "https://x.com/fal/status/2117679688860508283" },
            { name: "Marlowe", note: "$277M", hot: true, url: "https://marlowe.ai/introducing-marlowe.html" },
            { name: "趋境科技", note: ">13亿", hot: true, cn: true }
          ]
        }
      ]
    },
    {
      num: "02",
      name: "模型层",
      tag: "前沿模型 · 数据 · 基座",
      subsectors: [
        {
          name: "通用基础模型实验室",
          desc: "闭源旗舰 · 开源生态",
          companies: [
            { name: "Anthropic", note: "IPO $119.5B", hot: true, url: "https://www.anthropic.com/news/ipo-close" },
            { name: "OpenAI", note: "首笔$11B", hot: true },
            { name: "Google DeepMind" },
            { name: "DeepSeek", note: "近$16B", hot: true, cn: true },
            { name: "月之暗面", note: "筹备赴港", hot: true, cn: true },
            { name: "通义千问 / 智谱 / MiniMax", cn: true }
          ]
        },
        {
          name: "智能体研发、评测与训练数据",
          desc: "RL 环境 · 自动化研发 · 编排治理",
          companies: [
            { name: "Mercor", note: "$750M", hot: true, url: "https://www.mercor.com/blog/series-d/" },
            { name: "Mirendil", note: "$1B A轮", hot: true, url: "https://mirendil.com/news/series-a/" },
            { name: "LangChain", note: "$300M", hot: true, url: "https://blog.langchain.com/series-c/" },
            { name: "Noeri", note: "$110M", hot: true, url: "https://noeri.ai" },
            { name: "Scale AI" }
          ]
        },
        {
          name: "具身基座与 AI for Science",
          desc: "世界模型 · 科学基础模型",
          companies: [
            { name: "Physical Intelligence" },
            { name: "Skild AI" },
            { name: "Embo", note: "$110M", hot: true, url: "https://embo.com/introducing-embo" },
            { name: "World Labs", note: "AMD并购", hot: true },
            { name: "Isomorphic Labs", note: "$5B", hot: true, url: "https://www.isomorphiclabs.com/articles/isomorphic-labs-announces-series-c-investment-round" },
            { name: "Boltz", note: "$110M", hot: true, url: "https://boltz.com/series-a" }
          ]
        }
      ]
    },
    {
      num: "03",
      name: "AI 应用",
      tag: "编程 · 客服 · 安全",
      subsectors: [
        {
          name: "软件研发与生产运维",
          desc: "AI 编程 · AI SRE · 硬件测试",
          companies: [
            { name: "Claude Code / Codex" },
            { name: "Cognition (Devin)", note: "ARR>$1B", hot: true },
            { name: "Cursor" },
            { name: "Traversal", note: "$120M", hot: true, url: "https://www.traversal.com/blog/traversal-series-b-120-million-ai-sre" },
            { name: "Nominal", note: "$240M", hot: true, url: "https://nominal.io/blog/series-c" }
          ]
        },
        {
          name: "客户服务、法律与企业办公",
          desc: "按结果收费 · 专业知识工作流",
          companies: [
            { name: "Sierra", note: "$1.75B", hot: true, url: "https://sierra.ai/blog/series-f-30b" },
            { name: "Harvey" },
            { name: "Legora" },
            { name: "WPS AI / 飞书", cn: true },
            { name: "Microsoft Copilot" }
          ]
        },
        {
          name: "AI 安全与内容创意",
          desc: "防御基础模型 · 数据权限 · 语音视频",
          companies: [
            { name: "Cyera", note: "$800M", hot: true },
            { name: "Corma", note: "$125M", hot: true, url: "https://corma.ai/blog/three-months-in" },
            { name: "CrowdStrike / Zscaler", note: "拟$43.9B并购", hot: true },
            { name: "ElevenLabs", note: "洽谈$33B", hot: true },
            { name: "Runway / 可灵", cn: true }
          ]
        }
      ]
    }
  ],
  industries: [
    {
      name: "医药健康",
      tag: "增长最快垂直赛道",
      subsectors: [
        {
          name: "AI 制药与干湿实验自动化",
          companies: [
            { name: "Isomorphic Labs", note: "$5B", hot: true },
            { name: "Boltz", note: "$110M", hot: true },
            { name: "镁伽科技", note: "近$200M", hot: true, cn: true },
            { name: "青葵智造", note: "亿元A轮", hot: true, cn: true },
            { name: "英矽智能 / 晶泰科技", cn: true }
          ]
        },
        {
          name: "临床辅助与医疗支付",
          companies: [
            { name: "OpenEvidence" },
            { name: "Abridge" },
            { name: "Epic / Microsoft DAX" }
          ]
        }
      ]
    },
    {
      name: "工业制造与具身自主",
      tag: "资本分化最鲜明",
      subsectors: [
        {
          name: "人形、工业焊接与自主物流",
          companies: [
            { name: "Agility Robotics", note: "IPO AGLT", hot: true },
            { name: "Genesis AI", note: "$500M", hot: true },
            { name: "Path Robotics", note: "$300M", hot: true },
            { name: "Zipline", note: "$1.5B", hot: true },
            { name: "Shield AI", note: "$2.5B", hot: true }
          ]
        },
        {
          name: "中国本体与核心零部件",
          companies: [
            { name: "星尘智能", cn: true },
            { name: "宇树 / 智元 / 银河通用", cn: true },
            { name: "章鱼动力 / 傲意 / 英汉思", note: "各亿元级", hot: true, cn: true }
          ]
        }
      ]
    },
    {
      name: "消费零售与 B2A",
      tag: "代理结账新入口",
      subsectors: [
        {
          name: "海外 B2A 交易与支付协议",
          companies: [
            { name: "Meta Muse", note: "接沃尔玛", hot: true },
            { name: "ChatGPT Wallet", note: "11月上线", hot: true },
            { name: "Shopify / Shop Pay" },
            { name: "Walmart / Instacart" }
          ]
        },
        {
          name: "中国超级 App 代理生态",
          companies: [
            { name: "支付宝 AHA", cn: true },
            { name: "微信 A2A 通道", cn: true },
            { name: "字节豆包 × 抖音电商", cn: true },
            { name: "通义 × 淘宝", cn: true }
          ]
        }
      ]
    },
    {
      name: "能源基建、金融与前沿计算",
      tag: "硬约束与后硅基",
      subsectors: [
        {
          name: "算电协同与液冷供配电",
          companies: [
            { name: "Vertiv / Eaton" },
            { name: "GE Vernova / Bloom" },
            { name: "国家电网 / 广核", cn: true },
            { name: "英维克 / 麦格米特", cn: true }
          ]
        },
        {
          name: "企业金融智能体与量子计算",
          companies: [
            { name: "Databricks", note: "洽谈$225B", hot: true },
            { name: "向量奇点", note: "数亿元A轮", hot: true, cn: true },
            { name: "JPMorgan / 头部商保 AI" }
          ]
        }
      ]
    }
  ],
  sources: [
    { label: "AI 前沿动态追踪 (11 月全量投融资)", url: "https://ai-daily.ihainan.me/" },
    { label: "Menlo Ventures 企业与医疗 AI 图谱", url: "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/" },
    { label: "a16z B2A 代理商业图谱", url: "https://a16z.com/welcome-to-the-b2a-economy/" }
  ]
};
