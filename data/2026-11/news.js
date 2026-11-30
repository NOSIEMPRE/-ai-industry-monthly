window.MONTHLY_DATA = window.MONTHLY_DATA || {};

window.MONTHLY_DATA.news = [
  {
    id: "a1",
    code: "A1",
    firstDate: "2026-11-06",
    tags: ["大额融资", "筹备上市"],
    title: "OpenAI 新一轮融资与筹备上市",
    why: "超大规模私人融资正逐步触及承接上限，头部大模型公司正从依赖私募融资向公开上市过渡，以匹配持续攀升的算力建设需求。",
    background: "OpenAI 今年 3 月刚完成 1,220 亿美元融资（投后估值 8,520 亿美元），高管近期多次释放 2027 年具备上市条件的信号，本轮融资更接近上市前的过渡安排。",
    chartType: "a2Round",
    timeline: [
      { time: "10-31", text: "媒体报道本轮融资目标从早先约 300 亿美元下调至至多 200 亿美元，部分投资方调低认购额度。", hot: false },
      { time: "11-05", text: "总裁 Greg Brockman 公开表示，公司可能在 2027 年具备上市条件。", hot: false },
      { time: "11-06", text: "彭博报道首笔约 110 亿美元资金到账，投后估值 1.25 万亿美元（低于最初寻求的约 1.4 万亿美元）。", hot: true },
      { time: "后续进展", text: "报道称 SoftBank、MGX、Coatue 等参与本轮，余下至多 90 亿美元拟在后续数周推进，截至月底尚未见交割确认。", hot: false }
    ],
    factSources: [
      { label: "OpenAI 3月官方公告", url: "https://openai.com/index/accelerating-the-next-phase-ai/" },
      { label: "CNBC (目标下调)", url: "https://www.cnbc.com/2026/10/31/openai-fundraising-20-billion-valuation.html" },
      { label: "Bloomberg (首笔到账)", url: "https://www.bloomberg.com/news/articles/2026-11-06/openai-completes-11-billion-portion-of-funding-at-1-25-trillion-value" },
      { label: "Reuters", url: "https://www.reuters.com/business/openai-secures-11-billion-funding-125-trillion-valuation-bloomberg-news-reports-2026-11-06/" },
      { label: "TechCrunch (2027上市)", url: "https://techcrunch.com/2026/11/05/openai-president-greg-brockman-says-company-could-be-ipo-ready-in-2027/" }
    ],
    debateChain: {
      title: "围绕本轮缩减规模与估值的两重参照系",
      dimensions: [
        { label: "对比今年 3 月", detail: "若以 3 月 8,520 亿美元投后估值为基准，本轮 1.25 万亿美元仍上涨近五成，且既有大股东与海湾资本继续接力。" },
        { label: "对比最初目标", detail: "相比最初寻求的 300 亿美元以上融资额与 1.4–1.5 万亿美元估值，本轮明显收缩，且余下额度尚未确认落袋。" },
        { label: "与公开市场次序", detail: "Anthropic 已率先接受公开市场定价检验，OpenAI 仍停留在私募估值口径，两者难以用同一把尺子直接对比。" }
      ]
    },
    commentaries: [
      {
        type: "media",
        author: "Financial Times & CNBC",
        date: "2026-10-31",
        title: "科技板块回调下部分投资方调低认购额度",
        url: "https://www.cnbc.com/2026/10/31/openai-fundraising-20-billion-valuation.html",
        stance: "关注私募承接力",
        points: [
          "融资缩减发生在科技股回调、投资者重新审视 AI 基础设施开支的背景下。",
          "公司为认购设定截止日后部分机构缩小出资额度，表明收缩先发生在询价阶段，而非撤销已完成轮次。"
        ]
      },
      {
        type: "media",
        author: "Bloomberg (Natasha Mascarenhas 等)",
        date: "2026-11-06",
        title: "110 亿美元为已交割的首笔部分，本轮尚未完全关闭",
        url: "https://www.bloomberg.com/news/articles/2026-11-06/openai-completes-11-billion-portion-of-funding-at-1-25-trillion-value",
        stance: "提示口径边界",
        points: [
          "明确区分已汇入的 110 亿美元首笔资金与尚在推进中的余下额度，避免把首笔到账误读为全轮结束。",
          "指出估值与规模调整直接受到投资者对 AI 基础设施高额开支担忧的影响。"
        ]
      },
      {
        type: "media",
        author: "Reuters 引述知情投资人",
        date: "2026-11-07",
        title: "SoftBank 与 MGX 继续参与，既有大股东仍在接力",
        url: "https://www.channelnewsasia.com/business/openai-gets-11-billion-funding-125-trillion-valuation-source-says-6532301",
        stance: "结构性支撑",
        points: [
          "大额资金仍由既有战略股东与海湾主权背景资本托底，并非私人市场完全停止承接。",
          "但单靠私募已越来越难覆盖下一代算力投入，加速倒逼 2027 年上市筹备。"
        ]
      },
      {
        type: "podcast",
        author: "Apoorv Agrawal / Altimeter",
        date: "2026-11-20",
        title: "Sourcery 访谈：将 OpenAI 与 Anthropic 放进资本开支大周期对照",
        url: "https://podcasters.spotify.com/pod/show/sourcery/episodes/Anthropics-2T-IPO-Altimeters-Apoorv-Agrawal-on-OpenAI--SpaceX--Google-e3sfj1o",
        stance: "长周期看多",
        points: [
          "认为当前仍处于先芯片、后基建、再应用的大周期前半段，头部实验室的资本门槛正在把行业收窄为极少数玩家。"
        ]
      }
    ]
  },
  {
    id: "a2",
    code: "A2",
    firstDate: "2026-11-06",
    tags: ["算力成本", "新云承压"],
    title: "CoreWeave 等新兴算力云承压",
    why: "AI 算力建设高度依赖借钱买卡，随着无担保借贷成本大幅攀升，新兴算力云的盈利空间被明显挤压，融资结构正被迫从高息无担保转向客户预付与资产抵押。",
    background: "美国银行估算 2027 年全球 AI 相关新发借贷规模将达 6,850 亿美元（同比增 31%），资金成本正成为算力扩张的重要约束。",
    chartType: "a3Cds",
    timeline: [
      { time: "11-06", text: "CoreWeave 部分长期无担保债券收益率升破 16%，市场对高负债算力云偿债能力的担忧显著升温。", hot: true },
      { time: "11-10", text: "发布 2026 年三季报：营收 36.61 亿美元，经营利润 2.07 亿美元，但净利息支出高达 8.46 亿美元，净亏损 7.09 亿美元。", hot: true },
      { time: "11-12", text: "管理层表示 2027 年剩余产能已超额预订 10 倍，将转向利率约 7%–7.5% 的资产层级债务与约 90 亿美元客户预付款；财报后股价大涨 24.7%。", hot: false }
    ],
    factSources: [
      { label: "CoreWeave 三季报公告", url: "https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx" },
      { label: "CNBC (借贷成本)", url: "https://www.cnbc.com/2026/11/06/coreweave-bond-yield-tops-16percent-as-ai-credit-stress-rises.html" },
      { label: "CNBC (新云债务)", url: "https://www.cnbc.com/2026/11/09/coreweave-debt-credit-risk-neoclouds.html" },
      { label: "CNBC (财报与预付)", url: "https://www.cnbc.com/2026/11/11/coreweave-crwv-outlook-earnings-ai.html" }
    ],
    debateChain: {
      title: "无担保市场喊停 vs 经营端超订：租金上涨究竟来自需求还是融资受阻？",
      camps: [
        {
          name: "融资约束与分化派",
          points: [
            "三季度利息支出已是经营利润的 4 倍，且预计四季度利息还将升至 10.5–11.5 亿美元，无担保借钱通道几近关闭。",
            "Silicon Data 期限曲线显示，高度依赖新融资投放的 B200 现货涨得比长约快，更符合新建项目融资变难导致的供给收缩特征。"
          ]
        },
        {
          name: "合同背书与分层过渡派",
          points: [
            "手握头部客户长期算力合约，2027 年产能超订 10 倍，短期内不会违约。",
            "只要用大客户长约担保或拿约 90 亿美元客户预付款，新云仍有机会把借贷成本从 16% 拉回 7%–7.5% 区间。"
          ]
        }
      ]
    },
    commentaries: [
      {
        type: "report",
        author: "Steve Hou / Silicon Data",
        date: "2026-11-26",
        title: "B200 与 H100 租金曲线更符合信贷紧缩特征",
        url: "https://www.cnbc.com/2026/11/09/coreweave-debt-credit-risk-neoclouds.html",
        stance: "供给侧融资约束",
        points: [
          "用 1 月至 11 月的 GPU 租金期限曲线检验发现：依赖新融资投放的 B200 前端现货涨得比 24 个月长约快，长端折扣从 7.9% 扩至 18.1%。",
          "此前指出 CoreWeave 约 30%–50% 的旧卡续约涨价属于一次性重置，而非单季持续大涨；同时也保留 B300 上市压低 B200 长端价格的另一种解释。"
        ]
      },
      {
        type: "blog",
        author: "Haircut",
        handle: "@nodiligence",
        date: "2026-10-27",
        title: "同样的 GPU，背后的客户信用决定借贷利率差出一倍以上",
        url: "https://www.cnbc.com/2026/11/06/coreweave-bond-yield-tops-16percent-as-ai-credit-stress-rises.html",
        stance: "信用分层框架",
        points: [
          "给算力债务定价的不是显卡本身，而是背后付费客户是谁：有博通或大云厂托底时芯片债成本可低至 5.75%–6.78%，新云无担保借钱则飙升至 16%。",
          "中期选举后，新兴算力云的信用风险溢价创纪录，而大型超大规模云厂商的融资保护成本反而变便宜。"
        ]
      },
      {
        type: "podcast",
        author: "Martin Casado / a16z",
        date: "2026-11-05",
        title: "可借债务接近用尽，非巨头玩家只能靠客户预付买卡",
        url: "https://ai-daily.ihainan.me/2026-11-05.html#s34",
        stance: "警惕杠杆见顶",
        points: [
          "指出大型云厂商当年已发行 2,480 亿美元高等级债券，传统债市额度正在见顶。",
          "没有高信用背书的新兴算力云若想继续扩产，只能转向客户预付款。"
        ]
      },
      {
        type: "media",
        author: "Paul Meeks / Freedom Capital & Luke Yang / Morningstar",
        date: "2026-11-09",
        title: "短期无破产之虞，但须防范高息负循环",
        url: "https://www.cnbc.com/2026/11/09/coreweave-debt-credit-risk-neoclouds.html",
        stance: "审慎观察",
        points: [
          "Paul Meeks 警告债权人越担心偿债、后续扩建借钱就越贵，可能形成自我强化的负循环。",
          "Luke Yang 认为现有合同有资金可交付、短期不至于违约，但未来五年扩张仍面临巨大的资本缺口考验。"
        ]
      }
    ]
  },
  {
    id: "a3",
    code: "A3",
    firstDate: "2026-11-08",
    tags: ["治理风波", "关键人物依赖"],
    title: "英伟达黄仁勋辞任与复职风波",
    why: "英伟达财报基本面依旧强劲，但黄仁勋短期辞任又迅速复职，暴露出公司对核心创始人的高度依赖与治理短板，也反映出整个 AI 算力链条存在一定的连锁传导风险。",
    background: "导火索源于美国国会及媒体对新加坡云商 Megaspeed 芯片转运与黄仁勋私人关系的审查，11 天内触发剧烈市场震荡。",
    chartType: "a3Nvidia",
    timeline: [
      { time: "11-05", text: "美国众议院相关委员会去信，要求黄仁勋就新加坡云商 Megaspeed 高管接触及公司安全制度出席闭门简报。", hot: false },
      { time: "11-08", text: "英伟达董事会宣布由独立董事启动独立调查，同时称暂无理由认为国家安全或公司机密泄露；黄仁勋致信员工致歉并配合调查。", hot: false },
      { time: "11-12", text: "公司公告黄仁勋辞去总裁、CEO 及董事职务，由 CFO Colette Kress 暂代并启动继任遴选。", hot: true },
      { time: "11-19", text: "加州司法部长送达调查传票，核查先进芯片或机密是否违规流入中国以及对外披露情况。", hot: true },
      { time: "11-23", text: "董事会一致表决立即恢复黄仁勋全部职务，股价单日大涨 31.5%；独立调查与加州调查仍继续，黄仁勋将于 12 月初赴参议院作证。", hot: true }
    ],
    factSources: [
      { label: "英伟达董事会声明", url: "https://nvidianews.nvidia.com/news/statement-from-nvidia-board-of-directors" },
      { label: "英伟达离任公告", url: "https://nvidianews.nvidia.com/news/nvidia-announces-ceo-transition" },
      { label: "英伟达复职公告", url: "https://nvidianews.nvidia.com/news/nvidia-board-reinstates-jensen-huang-as-president-ceo-and-board-director" },
      { label: "加州司法部公告", url: "https://oag.ca.gov/news/press-releases/attorney-general-bonta-serves-investigative-subpoena-nvidia" },
      { label: "众议院外委会新闻稿", url: "https://foreignaffairs.house.gov/news/press-releases/chairmen-mast-moolenaar-and-crawford-request-jensen-huang-brief-congress-on-link-to-chinese-intelligence-asset" }
    ],
    debateChain: {
      title: "创始人复职止血，但两道深层风险并未消失",
      dimensions: [
        { label: "下游算力融资托底风险", detail: "Ornn 估算英伟达已为下游客户与算力集群提供高达 1,180 亿美元的租约担保、产能托底与残值支持，一旦自身信用动摇会直接传导至全行业建集群成本。" },
        { label: "董事会独立性与治理分歧", detail: "调查未结束即匆忙复职引发评级机构罕见分裂：标普提示治理与关键人物风险，穆迪则认为复职降低了短期经营不确定性。" }
      ]
    },
    commentaries: [
      {
        type: "report",
        author: "SemiAnalysis (Dylan Patel 等)",
        date: "2026-11-12",
        title: "没有黄仁勋的世界：风波背后交织着大规模芯片流向审查",
        url: "https://www.reuters.com/3fec1b0a85a0/technology/nvidia-reinstates-jensen-huang-ceo-2026-11-23/",
        stance: "关注合规与供应链",
        points: [
          "认为辞任来得如此迅速不仅源于个人行为问题，更叠加了监管层对受限 GPU 流向的长期追查压力。",
          "作者模型估算有超过 1.5GW 受限英伟达算力流向中国（属独立模型测算，非监管结论），合规整改将长期伴随公司。"
        ]
      },
      {
        type: "report",
        author: "Ornn Research",
        date: "2026-11-18",
        title: "没有黄仁勋，英伟达 1,180 亿美元下游算力托底会怎样？",
        url: "https://www.cnbc.com/2026/11/08/nvidia-jensen-huang-email-board-of-directors-statement.html",
        stance: "揭示传导机制",
        points: [
          "梳理英伟达为下游集群提供的租赁担保、直接租约、残值支持与股权投资，最大名义敞口约 1,180 亿美元。",
          "即便黄仁勋复职，这一机制并未过时：下游许多算力集群能否借到钱，高度依赖英伟达的信用背书，融资条件可能在需求转弱前先收紧。"
        ]
      },
      {
        type: "media",
        author: "标普 (S&P) vs 穆迪 (Moody's)",
        date: "2026-11-26",
        title: "两大评级机构罕见公开分歧：治理隐忧 vs 短期企稳",
        url: "https://techcrunch.com/2026/11/25/sp-considers-nvidia-credit-downgrade-over-governance-and-key-man-risks/",
        stance: "观点分裂",
        points: [
          "标普认为短短 11 天内离任又复职暴露出严重的治理短板与关键人物依赖。",
          "穆迪则维持评级不变，认为黄仁勋回归显著降低了近期的经营与研发交付不确定性。"
        ]
      },
      {
        type: "media",
        author: "Reuters 治理观察",
        date: "2026-11-23",
        title: "调查未结即复职，大股东诉求压倒治理程序",
        url: "https://www.reuters.com/3fec1b0a85a0/technology/nvidia-reinstates-jensen-huang-ceo-2026-11-23/",
        stance: "质疑董事会独立性",
        points: [
          "Altimeter 与 Atreides 等大股东此前致信要求保留回任选项，复职亦伴随美国政府高层意见，公司新设国家安全与出口管制委员会并寻聘首席合规官。",
          "加州司法部与独立调查并未因复职结束，后续 12 月参议院作证仍是重要观察节点。"
        ]
      }
    ]
  },
  {
    id: "a4",
    code: "A4",
    firstDate: "2026-11-13",
    tags: ["中国市场", "产业协同"],
    title: "中国头部模型加速资源整合",
    why: "国内头部大模型公司已从单纯依赖创投，转向由互联网大厂、产业龙头与港股公开市场协同支撑，但账面充裕资金能否在管制下高效转化为稳定先进算力仍是关键考验。",
    background: "智谱、MiniMax 已于今年 1 月登陆港股；DeepSeek 千亿级第二轮融资落地与月之暗面拆除海外架构筹备赴港，标志着国内头部模型进入新一轮资本重组。",
    chartType: "a5ChinaCap",
    timeline: [
      { time: "10-23", text: "路透报道 DeepSeek 约 1,000 亿元人民币第二轮融资接近完成（原目标 500 亿元），腾讯、宁德时代等产业资本深度参与。", hot: false },
      { time: "11-03", text: "Crunchbase 将该轮统计为 159 亿美元、估值 900 亿美元（另有媒体报 920 亿美元），创中国未上市科技公司单轮私募纪录。", hot: true },
      { time: "11-13", text: "《华尔街日报》报道月之暗面正注销开曼控股架构、将投资人持股迁回境内主体，瞄准 2027 年初赴港上市（市场传闻估值约 500 亿美元）。", hot: true },
      { time: "11-19–20", text: "财新与国内媒体报道 DeepSeek 第二轮千亿级融资股权落定，工商变更显示新增 31 名股东，长鑫存储等硬件与产业链资本入列。", hot: true }
    ],
    factSources: [
      { label: "Crunchbase News", url: "https://news.crunchbase.com/venture/october-2026-global-startup-funding-strong-china-deepseek/" },
      { label: "财新英文", url: "https://www.caixinglobal.com/2026-11-20/deepseek-closes-100-billion-yuan-funding-round-102506825.html" },
      { label: "每经网", url: "https://www.nbd.com.cn/articles/2026-11-19/4653116.html" },
      { label: "海峡时报 (月之暗面)", url: "https://www.straitstimes.com/business/moonshot-said-to-eye-hong-kong-ipo-in-early-2027-after-value-hits-us50-billion" },
      { label: "Techmeme / WSJ 摘要", url: "https://www.techmeme.com/261113/p31" }
    ],
    debateChain: {
      title: "两条分化资本路径背后的共同考题：资金如何变成算力？",
      dimensions: [
        { label: "DeepSeek 路径", detail: "引入腾讯、宁德时代、长鑫存储等国内互联网与硬件产业龙头，更贴近产业与主权资本协同，媒体亦曾传出筹备境内上市。" },
        { label: "月之暗面路径", detail: "先拆除海外控股架构将股权迁回境内主体，瞄准 2027 年初港股上市，但在递表前夕即遭遇东南亚 B300 租约取消，算力披露成为招股必答题。" }
      ]
    },
    commentaries: [
      {
        type: "report",
        author: "Gené Teare / Crunchbase",
        date: "2026-11-03",
        title: "DeepSeek 创中国私募纪录，单笔抬升全球 AI 融资占比",
        url: "https://news.crunchbase.com/venture/october-2026-global-startup-funding-strong-china-deepseek/",
        stance: "资本体量锚点",
        points: [
          "按 Crunchbase 统计，DeepSeek 以 900 亿美元估值跻身全球未上市前沿实验室第三位（仅次于 Anthropic 与 OpenAI）。",
          "单月七笔十亿美元级大额融资占全球创投四成以上，头部集中度创历史新高。"
        ]
      },
      {
        type: "x",
        author: "Miles Brundage",
        date: "2026-10-23",
        title: "资金体量足以支撑前沿冲刺，但前提是算力获取条件",
        url: "https://ai-daily.ihainan.me/2026-10-23.html#s23",
        stance: "附条件判断",
        points: [
          "认为 DeepSeek 融资金额远超外界此前预期，虽仍少于美国两强，但体量已足够支撑前沿研发。",
          "特别强调其判断的前提是出口管制环境；随着 11 月中旬远程算力新规落地，这一前提本身已发生变化。"
        ]
      },
      {
        type: "x",
        author: "Teortaxes",
        handle: "@teortaxesTex",
        date: "2026-10-23",
        title: "硬件与产业资本成为主力股东，现金储备居国内首位",
        url: "https://ai-daily.ihainan.me/2026-10-23.html#s23",
        stance: "产业视角",
        points: [
          "估算 DeepSeek 短期内累计融资已成国内现金最充裕的独立 AI 实验室。",
          "指出股东名单以硬件制造与互联网产业方为主，体现出高度本土供应链协同特征。"
        ]
      },
      {
        type: "media",
        author: "CNBC & The Information 综合观察",
        date: "2026-11-20",
        title: "月之暗面回迁架构同期遭遇离岸算力受阻，赴港故事面临算力必答题",
        url: "https://www.cnbc.com/2026/11/05/moonshot-ai-nvidia-chips-europe-china.html",
        stance: "提示交付压力",
        points: [
          "11 月初还传出愿加付 30%–50% 预付款经欧洲租用 Blackwell，规则生效后印尼 1.5 亿美元 B300 租约即被报道取消。",
          "若 2027 年初推进港股上市，训练与推理算力的国产替代进度及国内集群占比将成为机构问询焦点。"
        ]
      }
    ]
  },
  {
    id: "a5",
    code: "A5",
    firstDate: "2026-11-16",
    tags: ["出口管制", "跨境算力"],
    title: "美收紧东南亚与远程算力管制",
    why: "美国将芯片管制从物理运输延伸至云端远程使用，实质性收紧东南亚离岸租卡网络与项目融资；短期制约中国前沿模型训练弹性，中长期加速国产芯片与本土智算替代。",
    background: "自 2024 年美商务部调查东南亚云商 Megaspeed、2025 年英伟达停供后，本月 BIS 正式落子云端远程访问许可与实体清单。",
    chartType: "a4Impact",
    timeline: [
      { time: "11-16", text: "美国商务部 BIS 发布临时最终规则，对印尼、马来西亚、新加坡、泰国、巴西增设先进芯片许可，并纳管海外云端远程使用。", hot: true },
      { time: "11-19", text: "规则正式生效；同日报道月之暗面取消一笔约 1.5 亿美元经印尼数据中心租用英伟达 B300 算力的合约。", hot: true },
      { time: "11-23–25", text: "BIS 将 Megaspeed 关联实体等 7 家东南亚企业列入实体清单，原则上拒绝许可；银行与基金开始撤出或重审相关机房贷款。", hot: true },
      { time: "11-26", text: "外媒报道英伟达要求戴尔、超微等合作伙伴暂停向东南亚四国发运服务器以开展合规排查。", hot: true }
    ],
    factSources: [
      { label: "U.S. BIS 官方新闻稿", url: "https://www.bis.gov/press-release/bis-issues-rule-addressing-remote-access-american-super-intelligence-technology" },
      { label: "美国联邦公报 (远程新规)", url: "https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors" },
      { label: "美国联邦公报 (实体清单)", url: "https://www.federalregister.gov/documents/full_text/html/2026/11/25/2026-23999.html" },
      { label: "The Information", url: "https://www.theinformation.com/articles/chinas-moonshot-ai-scraps-150-million-deal-access-nvidia-chips-indonesia" },
      { label: "TechCrunch (暂停发运)", url: "https://techcrunch.com/2026/11/26/nvidia-hits-pause-on-chip-shipments-to-southeast-asia/" }
    ],
    debateChain: {
      title: "三道闸门叠加后：通道被切断了多少？钱和卡往哪流？",
      camps: [
        {
          name: "短期实质冲击与融资停摆",
          points: [
            "智库 Institute for Progress 估算海外远程机房约占中国可用 AI 算力的 24%（属智库测算）；叠加反蒸馏限制，前沿模型追赶窗口短期承压。",
            "比芯片禁运更快的是资金撤离：东南亚机房项目层贷款出现银行退出、追加尽调与 IPO 暂停，土地与电力虽在，但客户准入权被华盛顿掌握。"
          ]
        },
        {
          name: "短期迂回试探 vs 中长期国产替代",
          points: [
            "短线上部分厂商仍在试探非中国第三方转租与第三国云通道，并非一夜之间全部切换完毕。",
            "中长期看，离岸租卡不确定性迫使国内预算流向华为昇腾、寒武纪、平头哥及本土超节点智算集群，推动国产软硬件生态从备选变为刚需。"
          ]
        }
      ]
    },
    commentaries: [
      {
        type: "x",
        author: "sleepy",
        handle: "@sleepy0x13",
        date: "2026-11-26",
        title: "钱先于芯片停止：东南亚数据中心融资与客户准入遭重击",
        url: "https://www.bloomberg.com/news/articles/2026-11-25/billions-in-data-center-deals-grind-to-halt-after-ai-chip-curbs",
        stance: "产业链金融视角",
        points: [
          "指出实体清单覆盖所有受美国出口条例管辖物项，且以转移风险即可定性，无需等查实定罪。",
          "即使东南亚机房有地有电，银行与基金已因合规风险退出涉中资大厂租户的机房贷款，项目融资先于硬件断供而停摆。"
        ]
      },
      {
        type: "x",
        author: "zerohedge 离岸算力对照表",
        date: "2026-11-27",
        title: "华盛顿刚切断的 8 条离岸算力租用网络逐一浮出水面",
        url: "https://www.cnbc.com/2026/11/24/us-adds-megaspeed-to-trade-blacklist-over-export-control-concerns-.html",
        stance: "事实映射",
        points: [
          "汇编彭博、FT 与招股书信息，点出 Nscale（挪威合同需许可）、DayOne（美股 IPO 暂停）、Megaspeed（进实体清单）、GMI Cloud（泰国项目基金撤出）及印尼未具名云商（1.5 亿美元 B300 取消）。",
          "表明本次打击的是可被精准定位的离岸算力网络，而非抽象的表态。"
        ]
      },
      {
        type: "media",
        author: "Bloomberg / WSJ / Institute for Progress",
        date: "2026-11-26",
        title: "离岸算力约占中国 24% 估算规模，短期规避方案正在接受测试",
        url: "https://ai-daily.ihainan.me/2026-11-28.html#s15",
        stance: "量化影响评估",
        points: [
          "进步研究所估算海外远程机房贡献约四分之一可用算力，若主要用于训练，短期缺口将明显放大。",
          "月底媒体曝光有厂商尝试将租约转给非中国第三方再回租，实际可行性与合规边界仍高度存疑。"
        ]
      }
    ]
  },
  {
    id: "a6",
    code: "A6",
    firstDate: "2026-11-18",
    tags: ["公开上市", "商业检验", "算力承诺"],
    title: "Anthropic 纳斯达克上市与破发",
    why: "头部大模型首次接受公开市场检验；上市首周先涨后破发，集中暴露出外界对其约 9,000 亿美元远期算力承诺与企业收入增速能否匹配的深层分歧。",
    background: "Anthropic 2026 年三季度收入已达约 170 亿美元（前九个月 332 亿美元），但同期因 50 亿美元高价短期算力与非现金费用录得 5.67 亿美元营业亏损。",
    chartType: "a1Valuation",
    timeline: [
      { time: "11-10", text: "启动纳斯达克上市路演（代码 ANT），初步指导价区间为每股 70–78 美元。", hot: false },
      { time: "11-18", text: "定价每股 83 美元高于指引，基础公开发行募资约 813 亿美元；另配约 260 亿美元战略私募（英伟达、谷歌、微软、博通、台积电等认购）。", hot: true },
      { time: "11-19", text: "挂牌首日开盘冲高，收盘较发行价上涨 17%；次日交割含超额配售公开发行总募资约 935 亿美元。", hot: false },
      { time: "11-24", text: "上市第四个交易日跌破 83 美元发行价，带动英伟达、AMD、美光等算力链股票同步走弱。", hot: true }
    ],
    factSources: [
      { label: "Anthropic 定价公告", url: "https://www.anthropic.com/news/anthropic-prices-initial-public-offering" },
      { label: "Anthropic 交割公告", url: "https://www.anthropic.com/news/ipo-close" },
      { label: "SEC 定价文件", url: "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074937/anthropicpbc-fwppricing.htm" },
      { label: "CNBC (首日行情)", url: "https://www.cnbc.com/2026/11/19/anthropic-ipo-ant-live-updates.html" },
      { label: "CNBC (跌破发行价)", url: "https://www.cnbc.com/2026/11/24/anthropic-stock-ipo-price.html" }
    ],
    debateChain: {
      title: "招股书摊开后的核心交锋：9,000 亿美元算力账单能否被收入增长撑住？",
      dimensions: [
        { label: "承诺规模与隐含收入", detail: "Ornn 梳理其总算力承诺约 8,954–9,009 亿美元，2027–2030 年年均到期约 1,160 亿美元；按当前算力产出比反推，需年收入跃升至约 2,000 亿美元才能撑住。" },
        { label: "硬合同 vs 软合同分层", detail: "博通、谷歌、亚马逊、微软四家约 4,374 亿美元为不可取消或照付不议硬合同；SpaceXAI、Nscale、Lambda 等较弱云商则为可取消或附条件软合同。" },
        { label: "单位利润 vs 训练黑箱", detail: "服务付费客户的算力成本已降至每 1 美元收入约 14.5 美分，但三季度 50 亿美元短期溢价租卡加上约 140 亿美元未拆开的训练研发算力，打断了连续六个季度的利润率改善。" },
        { label: "产品更新节奏决定生死", detail: "近半年发布的新模型贡献了三季度 80% 以上收入：唯有按时推出更强且单位任务成本更低的新模型，才能顶住老模型持续降价的压力。" }
      ]
    },
    commentaries: [
      {
        type: "report",
        author: "Ornn Research (Ansh Krishna & Charlie Sheiner)",
        date: "2026-11-09",
        title: "Anthropic 能长大到撑起它的算力账单吗？",
        url: "https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0002130357&type=S-1&dateb=&owner=include&count=40",
        stance: "量化底线测算",
        points: [
          "按 2026 年前九个月每 1 美元算力支撑 1.77 美元收入反推，2027–2030 年年均 1,160 亿美元算力承诺需要约 2,000 亿美元年收入（约为三季度年化收入的三倍）。",
          "既肯定当前增速已远快于隐含门槛（三季度收入同比增长超 12 倍），也警示若服务利润率下滑，公司将被迫压缩研发算力配比。"
        ]
      },
      {
        type: "blog",
        author: "Haircut",
        handle: "@nodiligence",
        date: "2026-11-19",
        title: "Anthropic 上市是 AI 基建从债务切换向股票的转折点",
        url: "https://www.wsj.com/finance/investing/anthropic-committed-to-spend-900-billion-wall-street-expects-its-debt-to-be-junk-5514d55d",
        stance: "警惕期限错配",
        points: [
          "测算供应商承诺金额约为客户已承诺积压订单的 65 倍，供应商账单长达十年，而企业客户可随时缩减用量。",
          "指出博通 420 亿美元可转债与云厂票据可用 ANT 股票结算，IPO 后的资产负债表也在为偏弱的数据中心开发商提供隐性托底。"
        ],
        quote: "买多了算力账单会逼近现金流底线，买少了又会掉队；长协交付若延期，高价短期租卡就会立刻吃掉利润。"
      },
      {
        type: "report",
        author: "Jon Ma / Artemis",
        handle: "@jonbma",
        date: "2026-11-16",
        title: "因算力资本开支假设下调，将 2030 年 ARR 预测调低 20% 至 8,000 亿美元",
        url: "https://www.cnbc.com/2026/11/24/anthropic-stock-ipo-price.html",
        stance: "中长期结构看多",
        points: [
          "基准情景预测 2027 年 ARR 跃升至 2,010 亿美元（同比 +149%），但当年自由现金流仍为 -620 亿美元，2030 年实现 13% 自由现金流利润率。",
          "认为全球企业级 Agent 渗透率仍极早期，且出口管制与算力门槛反而削弱了开源对手的威胁。"
        ]
      },
      {
        type: "podcast",
        author: "Apoorv Agrawal / Altimeter",
        date: "2026-11-20",
        title: "Sourcery 访谈：按 2027 年前瞻收入测算，估值约 11–14 倍",
        url: "https://podcasters.spotify.com/pod/show/sourcery/episodes/Anthropics-2T-IPO-Altimeters-Apoorv-Agrawal-on-OpenAI--SpaceX--Google-e3sfj1o",
        stance: "认可增长质量",
        points: [
          "把 Anthropic 视为研究过的最好企业软件与基础设施商业模式之一，认为高估值背后有真实的年度收入斜率支撑而非纯概念。",
          "同时提醒该测算基于投资人对 2027 年收入的独立估计，而非公司官方业绩指引。"
        ]
      },
      {
        type: "x",
        author: "Gavin Baker & Ben Schaechter",
        handle: "@GavinSBaker / @Bensign",
        date: "2026-10-26",
        title: "10 月收入运行速率陡峭拉升至 810 亿美元，近半数经由三大云市场分销",
        url: "https://www.cnbc.com/2026/11/19/anthropic-ipo-ant-live-updates.html",
        stance: "关注渠道与增速",
        points: [
          "Gavin Baker 指出降价后需求弹性爆发，10 月年化收入单月激增约 100 亿美元，呈现 GPU 租金上涨与 token 降价并存格局。",
          "Ben Schaechter 发现近半数收入（44%–48%）来自 AWS Bedrock、Vertex、Azure 云市场，既是已跑通的企业分发，也带来渠道分成与集中度依赖。"
        ]
      },
      {
        type: "media",
        author: "Canaccord / Oppenheimer / Axios",
        date: "2026-11-24",
        title: "破发后机构看法分化：卖方看多企业特许权，买方质疑定价与锁定期",
        url: "https://www.axios.com/2026/11/24/anthropic-stock-ipo-banks",
        stance: "多空交锋",
        points: [
          "Canaccord（目标价 135 美元）、Oppenheimer（150 美元）将破发视为配置窗口，看重其多芯片策略与企业高留存路线。",
          "Axios 与 Reuters 指出发行价上调过猛且超额配售权行使偏早导致稳价托盘变弱，叠加内部人早期售股安排加剧了破发波动。"
        ]
      }
    ]
  }
];
