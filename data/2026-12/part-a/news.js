window.MONTHLY_DATA = window.MONTHLY_DATA || {};

window.MONTHLY_DATA.news = [
  {
    id: "a1",
    code: "A1",
    firstDate: "2026-11-18",
    tags: ["网安并购潮", "资本重估"],
    title: "CrowdStrike 拟 439 亿美元收购 Zscaler",
    why: "AI 攻防让企业不再愿意同时维护几十家单品安全工具。传统网安超级平台正通过史上最大规模并购抢占全栈入口，而一级市场资金则集中涌向数据安全、自主攻防与反社工等 AI 新增量赛道。",
    visualSummary: {
      title: "2026 年三大百亿美元并购拼图对照",
      cols: 3,
      cards: [
        {
          kicker: "2026-11 · 拟全股收购",
          badge: "$43.9B",
          title: "CrowdStrike × Zscaler",
          accent: true,
          rows: [
            { label: "原有底盘", text: "终端防护（EDR）与安全运营平台" },
            { label: "补齐拼图", text: "零信任云网络接入，合并 ARR 突破 **100 亿美元**" }
          ]
        },
        {
          kicker: "2026-03 · 全现金交割",
          badge: "$32B",
          title: "Google × Wiz",
          rows: [
            { label: "原有底盘", text: "谷歌云底座与 Mandiant 威胁情报" },
            { label: "补齐拼图", text: "跨 AWS、Azure 与 GCP 的**多云原生防护**" }
          ]
        },
        {
          kicker: "2026-02 · 现金加股权",
          badge: "$21.1B",
          title: "Palo Alto × CyberArk",
          rows: [
            { label: "原有底盘", text: "企业防火墙与云边访问安全" },
            { label: "补齐拼图", text: "特权账号管理与**智能体非人类身份（NHI）**" }
          ]
        }
      ]
    },
    background: "2026 年全球网安一级与二级市场同步升温，超级平台百亿并购与 AI 原生独角兽高估值融资并行。",
    timeline: [
      { time: "2026-02", text: "Palo Alto Networks 以 **211 亿美元**收购特权身份龙头 CyberArk，打通边界防火墙与机器及智能体权限管控。", hot: false },
      { time: "2026-03", text: "Google 以 **320 亿美元**全现金完成收购多云安全独角兽 Wiz，成为唯一跨三大公有云提供原生防护的云巨头。", hot: false },
      { time: "2026-11", text: "CrowdStrike 宣布拟以 **439 亿美元**全股收购零信任云网络龙头 Zscaler，创网络安全行业史上最大并购纪录。", hot: true },
      { time: "2026-11", text: "防御专用基础模型新实验室 **Corma** 获 NEA 与红杉 **1.25 亿美元** A 轮跨入十亿美元独角兽，数据安全龙头 Cyera 估值冲向 **120 至 200 亿美元**。", hot: true }
    ],
    factSources: [
      { label: "SEC 并购披露文件", url: "https://www.sec.gov/" },
      { label: "Crunchbase 2026 网安融资记录", url: "https://www.crunchbase.com/" },
      { label: "SemiAnalysis 行业测算", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" }
    ],
    debateChain: {
      title: "超级并购与高估值初创并存的产业逻辑",
      dimensions: [
        {
          label: "存量市场向三强超级平台集中",
          points: [
            "分散的终端、防火墙与云访问单品已难对抗大型平台捆绑。",
            "CrowdStrike 合并 Zscaler 后，将与 Palo Alto、Microsoft Security 形成**百亿美元级三强格局**。"
          ]
        },
        {
          label: "增量预算催生 AI 原生高溢价独角兽",
          points: [
            "企业上线智能体前必须补齐**敏感数据盘点（Cyera）、零漏洞供应链（Chainguard）与反 AI 社工（Adaptive）**。",
            "这些传统厂商尚未做透的软件增量层正享有最高估值溢价。"
          ]
        },
        {
          label: "对国内网安盈利模式的启示",
          points: [
            "海外龙头靠高留存软件订阅（ARR）撑起千亿美元市值，国内仍偏重一次性硬件设备与驻场项目交付。",
            "借助 **AI 安全托管运营（MSS）**与纯软件产品转型是拉升毛利的关键。"
          ]
        }
      ]
    },
    commentaries: [
      {
        type: "report",
        author: "SemiAnalysis 产业测算",
        date: "2026-11-30",
        title: "网络安全正从合规成本升级为 AI 时代的生存刚需",
        url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment",
        stance: "bull",
        points: [
          "Gartner 预计 2026 年全球网安支出突破 **2,400 亿美元**（软件占过半），前沿实验室防御商业化有望在 2027 年额外创造 **500 亿美元以上**新增年化收入。",
          "AI 把漏洞挖掘与攻击成本压低一个数量级，倒逼企业把安全投入从应付审计重估为保障业务连续性的刚需。"
        ]
      },
      {
        type: "media",
        author: "硅谷一线基金动向（Sequoia / a16z / Cyberstarts）",
        date: "2026-11-24",
        title: "顶级资本避开传统硬件边界，集中押注人机权限与自主攻防",
        url: "https://www.crunchbase.com/",
        stance: "neutral",
        points: [
          "红杉同步加注防御基模 **Corma** 与人机权限图谱 **Cymphony**，OpenAI 基金与 a16z 联手重仓反社工培训 **Adaptive Security**。",
          "一线基金的筛选标准清晰一致：押注传统厂商不敢自我革命的自主替代，以及企业上线智能体必经的数据与身份入口。"
        ]
      }
    ]
  },
  {
    id: "a2",
    code: "A2",
    firstDate: "2026-11-22",
    tags: ["算力云隐私", "实验室白名单"],
    title: "推理云违背零留存承诺与实验室收紧白名单",
    why: "大模型安全正在从模型本身答不答错，转向算力基础设施是否可信、高阶防御能力给谁用两大现实门槛。公开发布加通用护栏已无法平衡防滥用与帮防御，受信任白名单与第三方隐私审计正成为行业新标配。",
    visualSummary: {
      title: "两条核心信任链的机制切换",
      cols: 2,
      cards: [
        {
          kicker: "算力云侧 · 数据隐私",
          badge: "第三方持续抽检",
          title: "零数据留存（ZDR）从合同承诺走向探针审计",
          rows: [
            { label: "旧模式", text: "企业只能依赖推理商合同中的口头不留存条款，缺乏事后核验手段" },
            { label: "新机制", text: "Dragos 用诱饵提示词揭穿违约后，路由平台转向**持续金丝雀探针抽检与违规清退**" }
          ]
        },
        {
          kicker: "模型侧 · 能力分发",
          badge: "双轨分级准入",
          title: "攻防能力从公开通用护栏转向受控白名单",
          accent: true,
          rows: [
            { label: "旧模式", text: "公开通用护栏难以区分黑客与防御者，常在应急排查时误伤企业安全团队" },
            { label: "新机制", text: "美欧三大闭源实验室全面转向**公开版严控 + 核验政企白名单放宽**双轨制" }
          ]
        }
      ]
    },
    background: "多租户推理云数据留存违约与通用护栏误伤防御者接连暴露，推动路由平台与三大闭源实验室同步收紧准入规则。",
    timeline: [
      { time: "2026-04", text: "Anthropic 推出 **Project Glasswing**（受限模型 Claude Mythos），随后 OpenAI 推出 **Daybreak**，均将高阶漏洞能力锁入核验白名单。", hot: false },
      { time: "2026-07", text: "Hugging Face 遭约 700 个 AI 智能体持续攻击 21 小时，事后调用商用前沿模型排查日志反遭通用护栏**接口拒答**。", hot: false },
      { time: "2026-11-22", text: "工控安全公司 **Dragos** 借 200 万条诱饵提示词实测多家推理商违背零留存承诺，OpenRouter 随即清退 **3 家服务商、125 个端点**并上线持续探针核验。", hot: true },
      { time: "2026-11", text: "Google DeepMind 推出定向邀请安全计划 **Fairwind**，叠加 Anthropic 收购机密计算初创 Opaque Systems，三大实验室全部完成专属防御布局。", hot: true }
    ],
    factSources: [
      { label: "OpenRouter ZDR 核验公告", url: "https://openrouter.ai/announcements" },
      { label: "SemiAnalysis 专题报道", url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment" },
      { label: "Anthropic / OpenAI / DeepMind 安全计划", url: "https://www.anthropic.com/" }
    ],
    debateChain: {
      title: "AI 基础设施采购规则的三大变化",
      dimensions: [
        {
          label: "多租户隔离成为企业选云硬门槛",
          points: [
            "低价第三方推理商若缺乏可审计的数据隔离与机密计算（TEE）能力，将加速失去金融与高敏企业客户。",
            "第三方零留存认证与探针审计正在演化为独立商业服务。"
          ]
        },
        {
          label: "前沿实验室借白名单直供大客户防御",
          points: [
            "专属白名单既规避了公开发布的滥用风险，也让模型实验室直接触达大型企业核心安全预算。",
            "传统网安厂商正面临模型实验室向上游切入高端防御的直接竞争。"
          ]
        },
        {
          label: "国内开源生态亟待补齐可信机制",
          points: [
            "中国开源模型在代码与攻防性价比上已居第一梯队，但面向本土关键企业的受信任防御白名单通道仍较欠缺。",
            "国产智算云同样需要建立公开透明的第三方零留存与隔离认证标准。"
          ]
        }
      ]
    },
    commentaries: [
      {
        type: "blog",
        author: "OpenRouter 官方安全声明",
        date: "2026-11-22",
        title: "零数据留存不能靠供应商自证，必须由第三方持续巡检",
        url: "https://openrouter.ai/announcements",
        stance: "bear",
        points: [
          "OpenRouter 将在主路由层长期运行**自动化金丝雀探针**，一旦发现推理商留存或复用用户提示词立即下架。",
          "这意味着第三方独立算力云的合规运维成本将明显抬升，粗放低价模式难以为继。"
        ]
      },
      {
        type: "report",
        author: "SemiAnalysis 深度分析",
        date: "2026-11-30",
        title: "专属白名单计划正把前沿实验室变成企业网安核心直供方",
        url: "https://semianalysis.com/p/cybersecurity-monday-the-covid-moment",
        stance: "bull",
        points: [
          "通过 Glasswing、Daybreak 与 Fairwind 等受信任计划，前沿实验室已开始直签大型企业**千万至上亿美元**的年度防御大单。",
          "受限前沿模型本身正在演化为企业级安全基础设施的新上游。"
        ]
      }
    ]
  },
  {
    id: "a3",
    code: "A3",
    firstDate: "2026-11-30",
    tags: ["抗量子加密", "基础设施升级"],
    title: "Anthropic 公布抗量子格密码理论研究",
    why: "这项研究并未让现行加密明天失效，却打破了换一套新算法就能一劳永逸的行业幻想。真正迎来产业红利的不是单一算法本身，而是帮银行、云平台与政府不停机热切换加密标准的软件编排与国产抗量子替代周期。",
    visualSummary: {
      title: "跳出数学细节：三点厘清概念与产业影响",
      cols: 3,
      cards: [
        {
          kicker: "概念厘清",
          badge: "PQC ≠ QKD",
          title: "研究对象是软件数学加密（PQC）",
          rows: [
            { label: "技术路线", text: "格密码属于纯软件可部署的**后量子密码（PQC）**主流数学路线" },
            { label: "不要混淆", text: "与依赖光纤/卫星链路的物理**量子密钥分发（QKD）**完全不同" }
          ]
        },
        {
          kicker: "现实风险",
          badge: "短期安全无虞",
          title: "现行网站证书与签名未受实用威胁",
          rows: [
            { label: "权威核验", text: "CIRG 与 Cloudflare 当日确认现有 RSA、椭圆曲线及 NIST 新标准均无近期破解风险" },
            { label: "研究性质", text: "属于需要天文级算力的远期理论探索，但印证 **AI 正在加速密码学分析节奏**" }
          ]
        },
        {
          kicker: "商业重心",
          badge: "密码敏捷性",
          title: "从买单一算法转向不停机热切换编排",
          accent: true,
          rows: [
            { label: "欧美机会", text: "企业加密升级动辄十年，**密码资产盘点与热切换编排软件**（SandboxAQ、QuSecure）成刚需" },
            { label: "中国窗口", text: "兼具商密信创替代与全球领先 QKD 骨干网，金融政务具备 **PQC + QKD 融合**先发优势" }
          ]
        }
      ]
    },
    background: "11 月 30 日 Anthropic 发布四篇借助 AI 推进抗量子格密码分析的理论论文，多家密码学与云安全权威机构当日评估澄清。",
    timeline: [
      { time: "2024–2026", text: "美国标准局（NIST）正式定标首批**后量子密码（PQC）**国际标准，要求美国政府关键系统在 2027 至 2035 年间分阶段淘汰老旧加密。", hot: false },
      { time: "2026-11-30", text: "Anthropic 公布四篇借助 AI 推进抗量子格密码量子算法分析的论文，首次展示 AI 在前沿密码理论探索中的实质贡献。", hot: true },
      { time: "2026-11-30", text: "密码学事件审查小组（CIRG）与 Cloudflare 当日发表评估，确认现行加密标准与 NIST 抗量子标准**均无近期实用破解威胁**。", hot: true }
    ],
    factSources: [
      { label: "CIRG 初步评估声明", url: "https://cirg.org/" },
      { label: "Cloudflare 后量子安全博客", url: "https://blog.cloudflare.com/" },
      { label: "NIST 后量子密码项目", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" }
    ],
    debateChain: {
      title: "这场研究真正改变的三个产业预期",
      dimensions: [
        {
          label: "AI 正在压缩密码标准的安全生命周期",
          points: [
            "过去一套主流加密算法可以安稳运行二三十年，AI 辅助理论分析让潜在弱点的暴露周期显著提前。",
            "企业不能再等标准出问题才临时花十年做底层硬改造。"
          ]
        },
        {
          label: "高毛利软件重心转向自动化盘点与热切换",
          points: [
            "绝大多数大型银行和企业连自身用了哪些加密协议都未完全摸清，**自动化盘点与证书轮换软件**成为未来五年刚性采购项。",
            "构建像升级插件一样随时切换算法的编排层，比押注某一套单一算法更具长期价值。"
          ]
        },
        {
          label: "国内商密信创与物理专网形成双轨支撑",
          points: [
            "国盾量子、三未信安与电科网安分别卡位量子专网、抗量子商密芯片与关基替代。",
            "相比欧美纯软件升级路线，中国在金融与政务核心专网具备软硬融合与双轨防护优势。"
          ]
        }
      ]
    },
    commentaries: [
      {
        type: "report",
        author: "密码学事件审查小组（CIRG）",
        date: "2026-11-30",
        title: "现行加密标准安全无虞，但须摆脱对单一算法的静态依赖",
        url: "https://cirg.org/",
        stance: "neutral",
        points: [
          "CIRG 明确指出 Anthropic 的成果**不波及现行网站加密与数字签名**，理论量子开销仍远超现实工程上限。",
          "行业真正需要警惕的是静态硬编码思维，应尽早为加密基础设施预留平滑升级接口。"
        ]
      },
      {
        type: "blog",
        author: "Cloudflare 安全团队",
        date: "2026-11-30",
        title: "全球边缘网络已验证混合升级可行，关键在于切换自动化",
        url: "https://blog.cloudflare.com/",
        stance: "bull",
        points: [
          "Cloudflare 全球边缘节点早已规模启用混合抗量子连接，证明只要架构具备**密码敏捷性**，升级可在用户无感知下完成。",
          "传统大企业推进全网加密盘点与自动化轮换，将成为下一阶段安全基建升级主线。"
        ]
      }
    ]
  },
  {
    id: "a4",
    code: "A4",
    firstDate: "2026-12-02",
    tags: ["OpenAI", "网安大模型", "云安生态"],
    title: "OpenAI 推出 GPT-6.2 Cyber 与 AISI 靶场实测",
    why: "前沿模型的网络攻防能力已在半年内跨过自主实战临界点。OpenAI 并未把高阶攻防能力做成公开通用模型，也非单一客户的私有定制，而是以标准化网安专用变体纳入 Daybreak 分级白名单，借顶级公有云通道与驻场工程切入大企业常态化防御体系。",
    visualSummary: {
      title: "厘清产品谱系：GPT-6.2 Cyber 是什么、与通用模型及 Daybreak 是什么关系？",
      cols: 3,
      cards: [
        {
          kicker: "01 · 通用旗舰线",
          badge: "公开发布 · 严控护栏",
          title: "GPT-6.2 Sol / Luna / Astra",
          rows: [
            { label: "模型定位", text: "面向全社会与开发者的**通用大模型**（Astra 为最高推理档）" },
            { label: "安全边界", text: "公开版内置严格护栏，遇漏洞利用与渗透请求会直接拒答" },
            { label: "靶场关系", text: "英国 AISI 实测通关的是**关闭护栏后**的 Astra，用于摸底能力红线" }
          ]
        },
        {
          kicker: "02 · 网安专用受控版",
          badge: "标准化专用 · 非私定",
          title: "GPT-6 / 6.2 Cyber",
          accent: true,
          rows: [
            { label: "模型定位", text: "**既非公开通用版，也非单一客户私定模型**，而是基于同期旗舰架构针对网安专门微调的标准化专用变体" },
            { label: "核心用途", text: "专注**授权渗透测试、漏洞复现与自动补丁**，大幅减少合法攻防中的误拒" },
            { label: "准入门槛", text: "不向公众开放，仅限核验企业与安全团队，强制 SSO、MFA 与 IP 白名单" }
          ]
        },
        {
          kicker: "03 · 专属交付壳",
          badge: "红蓝双轨 · 云端落地",
          title: "Project Daybreak 体系",
          rows: [
            { label: "蓝队防守", text: "**Daybreak Blue** 跑放宽防守拒答的**通用线模型**（Sol / Luna），用于日常代码审查与日志排查" },
            { label: "红队攻防", text: "**Daybreak Red** 跑受控专用版 **GPT-6 / 6.2 Cyber**，用于高阶授权渗透与红队演练" },
            { label: "云端交付", text: "双线登陆 **Amazon Bedrock**，打通 AWS Continuum 自动验洞补丁并配联合 FDE 驻场" }
          ]
        }
      ]
    },
    background: "12 月 2 日英国 AISI 发布两代 Astra 攻破最难企业靶场 Zero Energy 的独立测评，同日 OpenAI 在 AWS re:Invent 宣布升级 Daybreak 并推出新一代 GPT-6.2 Cyber。",
    timeline: [
      { time: "2026-04", text: "英国 AISI 早期网络靶场 The Last Ones 首次被 Claude Mythos Preview 攻破，此前所有公开模型均未通关。", hot: false },
      { time: "2026-07", text: "英国 AISI 联合 NCSC 建成无预设漏洞路径的仿真企业内网 Zero Energy，**GPT-5.6 Sol** 12 次测试全部失败（中位成本 251 美元）。", hot: false },
      { time: "2026-09", text: "OpenAI 发布 **GPT-6 Astra** 并首次自评触及「Critical」最高危网络阈值，AISI 评测 11 次全破（中位 **42.6 小时 / 429 美元**）。", hot: false },
      { time: "2026-11", text: "**GPT-6.2 Astra** 在关闭护栏下接受 AISI 实测，12 次 **100% 攻破**，中位降至 **15.4 小时 / 168 美元**，最快一局仅 **5 小时 18 分 / 50 美元**。", hot: true },
      { time: "2026-12-02", text: "英国 AISI 与 NCSC 正式发布报告，确认两代 Astra 可自主开展原创安全研究并现场编写攻击工具，警告漏洞修补窗口缩至按小时计。", hot: true },
      { time: "2026-12-02", text: "OpenAI 在 AWS re:Invent 将 **Daybreak 红/蓝双线**搬上 **Amazon Bedrock**（摩根大通率先落地），推出效率更高的 **GPT-6.2 Cyber**，并出资最高 **2,500 万美元**补贴七大关键行业（每家上限 5 万美元）。", hot: true }
    ],
    factSources: [
      { label: "OpenAI × AWS re:Invent 官方公告", url: "https://openai.com/index/openai-aws-reinvent-2026" },
      { label: "英国 AISI Zero Energy 测评报告", url: "https://www.aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date" },
      { label: "英国 NCSC 副 CTO 预警专栏", url: "https://www.ncsc.gov.uk/blogs/major-step-change-in-ais-offensive-cyber-capability-demands-response" },
      { label: "AI 前沿动态追踪（2026-12-02）", url: "https://ai-daily.ihainan.me/2026-12-02.html#s33" }
    ],
    debateChain: {
      title: "三个值得关注的产业信号",
      dimensions: [
        {
          label: "单代模型跨越实战红线，开源追赶留给防御的窗口极短",
          points: [
            "英国 AISI 明确指出本次单机断网测试仅代表模型**能力下限**，接入外部工具链后自动化威胁更高。",
            "开源模型通常仅落后闭源 **4 至 6 个月**，2027 年开放生态大概率出现同级攻防能力。"
          ]
        },
        {
          label: "借云通道与驻场工程，模型实验室直切 500 强核心防御预算",
          points: [
            "相比单卖 API，OpenAI 用 **Bedrock 合规云环境 + 2,500 万美元行业补贴 + 联合 FDE 驻场**直连金融、医疗、能源等七大关键行业。",
            "摩根大通率先落地表明，头部实验室正以云原生方式直接对标传统网安巨头的大客户盘。"
          ]
        },
        {
          label: "产品形态从告警提示升级为验洞与自动补丁闭环",
          points: [
            "**AWS Continuum** 先按真实云网络路径排出可被击穿的高危漏洞，再交由 Daybreak 与 Codex 自动改代码、测补丁。",
            "企业安全软件的付费重心正从买扫描报告转向买**端到端自动修补交付**。"
          ]
        }
      ]
    },
    commentaries: [
      {
        type: "report",
        author: "英国 AI 安全研究所（UK AISI）",
        date: "2026-12-02",
        title: "模型首次展现自主原创安全研究能力，须区分靶场极限测试与公开部署",
        url: "https://www.aisi.gov.uk/blog/gpt-6-astra-and-gpt-6-2-astra-solve-zero-energy-our-hardest-cyber-range-to-date",
        stance: "neutral",
        points: [
          "两代 Astra 面对无预设漏洞的隔离内网能自行提假设、做实验并编写工具，实证已触及 OpenAI 最高危能力阈值。",
          "报告同时提醒评测刻意关闭了护栏、靶场无实时值守且含配置暴露，**不代表普通公众调用公开 API 即可复现**。"
        ]
      },
      {
        type: "blog",
        author: "Peter Haigh（英国国家网络安全中心 NCSC 副 CTO）",
        date: "2026-12-02",
        title: "漏洞修补窗口被压缩至几小时内，关键行业须抢在开源追平前布防",
        url: "https://www.ncsc.gov.uk/blogs/major-step-change-in-ais-offensive-cyber-capability-demands-response",
        stance: "bear",
        points: [
          "对照现实企业的常规防护水位，前沿模型自主突破真实内网已具备高度可行性，**修补响应不能再按天拖延**。",
          "叠加开源模型仅滞后约半年，关键基础设施必须在低门槛自主攻击普及前引入 AI 自动化防御。"
        ]
      },
      {
        type: "report",
        author: "OpenAI × AWS 联合商业进展",
        date: "2026-12-02",
        title: "登陆 Bedrock 不足半年成增速最快提供方，以补贴加驻场压低采购门槛",
        url: "https://openai.com/index/openai-aws-reinvent-2026",
        stance: "bull",
        points: [
          "借 **Amazon Bedrock** 现有合规与计费通道，大企业无需另建推理基础设施即可直接调用 Daybreak 双线能力。",
          "双审工作坊加每家 5 万美元额度与联合 FDE 驻场，大幅降低了传统关键行业采用前沿 AI 防御的工程摩擦。"
        ]
      }
    ]
  }
];
