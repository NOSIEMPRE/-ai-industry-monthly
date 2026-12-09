window.MONTHLY_DATA = window.MONTHLY_DATA || {};
window.MONTHLY_DATA.trends = [
  {
    "id": "b1",
    "code": "B1",
    "cluster": "企业级与商业化",
    "org": "a16z · 2026.11",
    "publishDate": "2026-11-02",
    "reportTitle": "How AI Applications Earn Their Premium · Tugce Erten",
    "reportUrl": "https://a16z.com/how-ai-applications-earn-their-premium/",
    "title": "How AI Applications Earn Their Premium",
    "quote": "模型能力变强与推理降价虽然拉高了应用毛利，但也让浅层封装软件更容易被企业自建方案替代。AI 应用能否守住定价权，取决于能否在完整业务工作流质量、持续沉淀的专有上下文以及可量化的业务回报上显著胜过客户内部自建。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/a16z-application-premium/01-why-customers-buy-the-application.png",
        "caption": "企业为何选择购买专业 AI 应用而非自建",
        "sourceUrl": "https://a16z.com/how-ai-applications-earn-their-premium/"
      }
    ],
    "previewFigureIndices": [
      0
    ],
    "sections": [
      {
        "heading": "全文编译",
        "blocks": [
          {
            "type": "p",
            "text": "推理成本下降可以改善应用公司的利润率，但更强的模型和更容易使用的开发工具，也会让应用的某些部分更容易被替代。商业上的问题是：当客户的替代方案不断变好时，他们还会为哪些东西付钱。"
          },
          {
            "type": "p",
            "text": "这种暴露因产品而异。当客户只用通用模型、并且几乎不需要持续投入，就能复现应用的核心产出时，这个应用就容易受到冲击。这正是 AI 应用公司眼下要面对的问题。定价一向重要，但此刻格外重要；高速增长的 AI 公司却常常把它推迟或忽略。"
          },
          {
            "type": "p",
            "text": "所有 AI 应用公司都需要花时间，严谨地开发和定价这些看起来显而易见、却必不可少的能力：领域专长、深度集成、可靠执行，以及难以获取的上下文。这些都是定价杠杆，可以让「买」明显比「自己做」更有吸引力。创始人需要弄清客户真正看重哪些优势，再去加强它们、并为它们定价。"
          },
          {
            "type": "p",
            "text": "由此形成的「自建还是外购」检验，可以用下面这张图来看。"
          },
          {
            "type": "figure",
            "figIndex": 0
          },
          {
            "type": "p",
            "text": "Repsol 的法务团队把「自建还是外购」直接付诸了一次对照。在盲测中，它把 Harvey 与 Microsoft Copilot 以及自己的内部 AI 原型 Lexia 做了比较。Harvey 给出了最高质量的产出，随后在为期八周、覆盖 12 个法域、50 名律师的试点中，又在准确性和节省时间上超过替代方案。Repsol 随后全面推广。Harvey 称，律师现在每周节省四到六个小时，法务部门采用率达到 96%。好处还延伸到后续工作：该团队用 Harvey 识别既往协议中反复出现的异议，并用后备条款改进合同模板。这个案例说明，应用可以通过比可信替代方案更好的执行、可测量的节省，以及把积累下来的知识变成可复用指引，来赚到溢价。¹"
          },
          {
            "type": "p",
            "text": "作者从这一案例和其他例子中归纳出三条持续成立的规则："
          },
          {
            "type": "p",
            "text": "1. 把工作流做得比客户自己能做的更好"
          },
          {
            "type": "p",
            "text": "2. 让租用上下文比重建上下文更便宜"
          },
          {
            "type": "p",
            "text": "3. 先证明价值，再按价值定价"
          }
        ]
      },
      {
        "heading": "1. 把工作流做得比客户自己能做的更好",
        "blocks": [
          {
            "type": "p",
            "text": "客户并不需要重建你的整个应用，就能削弱你的定价权。把一项高流量任务收回内部，或建立起一个可信的替代方案，往往就足以挑战溢价。"
          },
          {
            "type": "p",
            "text": "一家全球专业服务公司的一位采购方告诉作者：如果直接向前沿模型提问，就能得到比供应商生产力工具更好的工作成果，该公司就几乎没有理由再为平台溢价付钱。对于敏感项目，该公司已经建了内部 AI 平台，可以在客户不允许使用第三方产品时，在本地或本地机房运行模型。它也在试验开源代码，以及商业应用的替代方案。"
          },
          {
            "type": "p",
            "text": "要守住溢价，供应商必须在完整工作流上胜过客户的替代方案。以合同审阅为例，这意味着应用公司的法律标准、在整份文件中保持修改一致，并在谈判推进时保住上下文。这些要求有助于解释：即便客户已经能用到能力很强的模型，专业化应用仍可能保有价值。"
          },
          {
            "type": "p",
            "text": "Harvey 的 Playbook Review 说明了这需要怎样的执行。一个主导 agent 把审阅分给专门的 agent，调和互相冲突的修改，并检查完成后的文件。Harvey 按法律评分标准评估表现，并按质量、速度和成本为每项任务选择模型。系统还会保留审阅上下文，使后续请求可以建立在先前工作之上。Harvey 还描述了进一步的机会：从律师接受、修改或驳回的红线中学习，让以后的审阅更少依赖人工指引。"
          },
          {
            "type": "p",
            "text": "每一次做完的工作流，也可以强化评估、校验上下文，并加深针对该客户的知识。当这种学习改善下一次结果时，应用的优势就会随使用而累积。创始人应当测量：累积学习在质量、可靠性和交付成本上带来了哪些改进。"
          },
          {
            "type": "p",
            "text": "对创始人意味着什么：把最容易暴露的工作流，对照客户最好的可信替代方案做基准测试。把实施、人工审阅、失败和维护都算进去。识别哪些东西会随着每一次使用变得更好。"
          }
        ]
      },
      {
        "heading": "2. 让租用上下文比重建上下文更便宜",
        "blocks": [
          {
            "type": "p",
            "text": "上下文可以通过独占获取、有效的准备，或二者兼有，来支撑溢价。客户在别处拿不到的私有观察，本身就有价值。对客户本来就能获取的信息，优势取决于把这些信息做准确、做即时、做成可用的成本。"
          },
          {
            "type": "p",
            "text": "作者交谈过的一家垂直软件公司，已经积累了大约 3,000 家公司、历时数年的专有定价基准，并在探索通过 Model Context Protocol（MCP）服务器开放访问，让 AI 系统可以直接查询。经济逻辑很直接：供应商可以一次性收集、整理、校验并维护这些信息，再把成本分摊给许多客户。每个客户可以以低于独自重建和维护同等资源的代价，租用可靠、及时的上下文。供应商靠消除重复劳动赚到利润；客户则以更低的总成本得到更好的答案。"
          },
          {
            "type": "p",
            "text": "这一点也可以用在客户自有的信息上。政策、CRM 记录、合同和工作流历史可能本来就属于买方，但要把它们准备到可靠可用，需要权限、规范化、检索和持续校验。应用可以通过把这项工作做好、并用反馈持续改进上下文，来赚到费用。"
          },
          {
            "type": "p",
            "text": "对创始人意味着什么：分清客户付钱买的是获取、是准备，还是两者都要。把你的价格，与你省下的工程、校验和维护投入（在同等质量下）做比较。"
          }
        ]
      },
      {
        "heading": "3. 先证明价值，再按价值定价",
        "blocks": [
          {
            "type": "p",
            "text": "更好的执行和可信的上下文，只是创造了溢价的可能。在作者 2026 年 8 月对 100 位企业 LLM 决策者的调查中，94% 预期 LLM 总支出会增加，37% 预期未来一年至少翻倍。"
          },
          {
            "type": "p",
            "text": "随着支出增长，客户需要看到它带来了什么：做完了多少工作、质量如何、相对替代方案的总成本是多少。这些证据，是决定应用能收多少钱的基础。"
          },
          {
            "type": "p",
            "text": "先从一个客户认得的单位开始：一份审完的合同、一次解决掉的支持对话、一项完成的研究任务，或一条被充实过的记录。测量它的完整交付成本，包括检索、模型调用、工具、重试、评估和人工审阅。计算每次成功完成的单位成本时，要把失败尝试也算进去。"
          },
          {
            "type": "p",
            "text": "然后再说明这项工作值多少。把应用的价格、实施、持续监督和仍需人工完成的部分，与它所替代流程的成本和质量做比较。如果内部自建是可信的替代方案，也要把开发和维护成本算进去。"
          },
          {
            "type": "p",
            "text": "Decagon 的 Notion 案例把这种比较接到了采购决策上。Notion 曾考虑内部自建，后来选择外部方案，好让团队专注于核心平台。在评估了质量、集成、安全和合作关系之后，它选择了 Decagon。公开案例称，工单解决时间最多改善了 34%。这既给了买方选择该应用的理由，也给出了它改善工作的度量。"
          },
          {
            "type": "p",
            "text": "一旦你能证明已完成工作的价值，就选择一种让你能分走一部分价值的定价模型。价格可以依据节省的时间、交付的质量和客户的替代方案来定，同时保证交付本身是可盈利的。"
          },
          {
            "type": "p",
            "text": "正如 Sarah Wang 与作者在《You Are Not a Model. Don’t Price per Token》中所主张的：应用应按自己能够可靠测量、归因和辩护的最高价值层定价。客户认得的工作——一份研究简报、一次合同审阅、一次支持互动——可以直接定价，也可以通过积分来打包。积分是一种货币，不是价值度量；它们应当对应任务，或对应客户可以据以做计划的、直观的工作量档位。"
          },
          {
            "type": "p",
            "text": "可预期性也必须经得起真实工作负载的经济考验。Clay 的定价备忘录描述了固定 AI 价格如何让简单工作负载被多收、复杂工作负载却不赚钱。Clay 的应对是：把 Data Credits 与用于编排的 Actions 分开，对更有边界的 AI 工作负载保留固定积分定价，对波动更大的推理模型则按实际 token 成本转嫁、不加价。这样，客户可以为编排付费，同时把波动的模型投入单独处理。"
          },
          {
            "type": "p",
            "text": "随着交付成本下降，这种分开也很重要。当价格绑在客户认得的工作上时，供应商可以用路由、缓存或更好的模型来改善利润率、降价，或纳入更多工作。客户可以分享这些增益，而不必跟踪底层模型组合的每一次变化。只有在完整方案相对客户的替代方案仍然有吸引力时，这种灵活性才有价值。"
          },
          {
            "type": "p",
            "text": "对创始人意味着什么：测量完成工作的全成本，对照客户的替代方案证明其价值，并选择买方能够预测的计价单位。在典型和昂贵的工作流上建模利润率，再决定如何分享效率增益，同时让完整方案保持吸引力。"
          }
        ]
      },
      {
        "heading": "持续赚到溢价",
        "blocks": [
          {
            "type": "p",
            "text": "检验标准是：购买你的应用，是否能在总成本、质量、速度和风险的组合上，胜过客户最好的可信替代方案。这一比较既包括你的价格，也包括实施、运营和维护每种选项所需的投入。"
          },
          {
            "type": "p",
            "text": "执行、上下文、证据和定价合在一起，会强化「外购」的理由。可靠的工作和可信的上下文创造优势；清楚的证据让价值可见；定价则让客户分享效率增益，同时奖励供应商改进交付。"
          },
          {
            "type": "p",
            "text": "模型进步会持续改善客户的替代方案。应用要继续赚到溢价，自身的优势必须扩得更快。"
          }
        ]
      },
      {
        "heading": "注释",
        "blocks": [
          {
            "type": "p",
            "text": "1. 原文脚注指向 Harvey 关于 Repsol 的公开案例说明；数字与经过均按原文转述，未另作核实。"
          }
        ]
      }
    ],
    "chinaContextTitle": "对国内企业级 AI 应用的启示",
    "chinaContext": [
      {
        "label": "跳出浅层界面封装，用端到端闭环工作流抵御客户自建替代",
        "points": [
          "国内大型政企与金融机构已普遍部署私有化大模型平台，单纯提供**文档问答或通用写作**的第三方应用极易被内部平台替代。",
          "独立应用团队需要像 Harvey 的法务审阅一样，把**行业评分标准、多智能体协同、冲突校验与审批留痕**做成端到端闭环，在核心任务准确率上明显领先通用模型。"
        ]
      },
      {
        "label": "把高门槛数据准备与专有上下文变成可复用的核心定价杠杆",
        "points": [
          "国内垂直行业软件普遍积累了多年交易、招投标或工艺数据，通过标准化接口把**高净值行业基准与清洗后的专有上下文**向智能体开放，能让客户“租用”远比自行搭建更划算。",
          "针对客户自有内部资料，应用方应重点解决**权限隔离、数据规范化与持续反馈校验**等脏活累活，用稳定可靠性锁定长期续费。"
        ]
      },
      {
        "label": "先用可对照试点验证业务增量，再逐步切向按价值计费",
        "points": [
          "面对国内企业偏谨慎的采购周期，应用方可通过 **6 至 8 周小范围对照试点**直接量化工时节省或错误率下降，降低客户决策阻力。",
          "在价值得到业务部门认可后，应避免长期陷入按席位打折竞争，逐步将收费锚定在**任务处理量、合规覆盖度或实际业务产出**上。"
        ]
      }
    ],
    "sources": [
      {
        "label": "a16z 原文",
        "url": "https://a16z.com/how-ai-applications-earn-their-premium/"
      }
    ],
    "postCommentaries": []
  },
  {
    "id": "b2",
    "code": "B2",
    "cluster": "企业级与商业化",
    "publishDate": "2026-11-03",
    "org": "Menlo Ventures · 2026.11",
    "reportTitle": "2026: The State of Enterprise AI",
    "reportUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/",
    "title": "2026 年企业 AI 现状",
    "quote": "企业对 AI 的投入正快速扩大，过半新增支出属于企业单独增设的净新增预算。能够脱离单轮问答、在有限人工监督下连续执行多步骤任务的 AI 智能体，已成为企业消耗算力与带动基础设施增长的主要引擎。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/01-enterprise-ai-spend.png",
        "caption": "企业生成式 AI 部署支出年度规模。数据点：$1.7B（2023）、$8.5B（2024，5.0x）、$33B（2025，3.9x）、$176.8B（2026 年 9 月，5.4x）",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/02-agents-vs-human-tokens.png",
        "caption": "OpenRouter 上人类 vs agent 周 token。要点：agent 占 80%、130.9T/周，约 7 倍于人类用量。原文提醒 OpenRouter 用户更偏个人开发者与创业公司，不等同于企业买家样本",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/03-spend-on-frontier-labs.png",
        "caption": "前沿实验室份额。2026 年三家占 69%（$122.7B），支出同比增长 7.5x，其余市场 3.3x",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/04-llm-api-market-share.png",
        "caption": "企业 LLM API 支出份额，Anthropic + OpenAI = 86%",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/05-enterprise-ai-spend-vs-budgets.png",
        "caption": "计划 vs 实际。平均：计划 1.9x / 实际 4.7x；中位数：计划 1.8x / 实际 2.2x",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/06-build-vs-deploy-spend.png",
        "caption": "建模型支出增 5.3x 至 $102.5B，用 AI 支出增 5.4x 至 $176.8B，为前者的 1.7 倍",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/07-frontier-models-gaining-share.png",
        "caption": "2025 Q3 至 2026 Q3，前沿模型占企业 AI 支出份额从 35% 升至 63%，token 份额从 18% 升至 42%。开源 token 份额从 11% 升至 19%；较小闭源模型从 29% 降至 13%",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/08-open-source-tokens-vs-spend.png",
        "caption": "2025 年 9 月至 2026 年 9 月，开源 token 份额 11% → 19%，支出份额 6% → 4%，平均 token 价格下降 3.3x",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/09-post-training-adoption.png",
        "caption": "后训练采用率 6% → 10%；其中 91% 依赖外部伙伴",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/10-coding-leads-application-spend.png",
        "caption": "2026 年应用支出集中：编程 $34.0B（+7.7x）、企业 AI 聊天 $25.0B（+3.0x），占 $77.3B 的 76%；医疗 $3.7B 第三",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/11-ai-coding-spend.png",
        "caption": "AI 编程支出。Claude Code 与 Codex 合计 $24.0B，占 $34.0B 编程市场的 70%；其余市场增 2.9x 至 $10.1B",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/12-horizontal-ai-market-map.png",
        "caption": "水平应用市场地图。公司名单以原图为准，未逐一转录",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/13-vertical-ai-market-map.png",
        "caption": "垂直应用市场地图。公司名单以原图为准，未逐一转录",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/14-startups-vs-incumbents.png",
        "caption": "AI 原生提供商拿下最大品类编程（$34B）的 96%。现任厂商在另外五个合计 $6.5B 的品类领先：IT、数据科学、HR、客户成功、营销",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/15-agent-infrastructure-adoption.png",
        "caption": "2025 至 2026，代码沙箱采用率 11% → 40%，搜索 5% → 30%，浏览器基础设施 4% → 14%",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/16-ai-infrastructure-market-map.png",
        "caption": "AI 基础设施市场地图（原 PDF 第 19 页）。公司名单以原图为准，未逐一转录",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      }
    ],
    "sections": [
      {
        "heading": "调研方法",
        "blocks": [
          {
            "type": "p",
            "text": "这是 Menlo 第四份年度企业 AI 报告。Morning Consult 于 2026-09-08 至 09-26 调研近 400 名美国企业决策者，覆盖逾 $40 亿 AI 支出。市场规模是 Menlo 自下而上估计（调研 + 公开财报 + 第三方），以年化 run rate 计。往年数字已按今年分类法重分类，例如把 Mercor 这类数据标注商从部署侧改到开发侧。"
          },
          {
            "type": "p",
            "text": "LLM 市场份额按生产 API 使用比例估算、并以 AI 支出加权。Token 经济学来自 token 增长自下而上模型，并用 OpenRouter、Ramp、Vercel 等交叉验证。OpenRouter 周 token（2025-09-01 至 2026-09-28，按 API key 类型：agentic / human / mixed）用于人机用量对比，原文提醒其用户更偏个人开发者与创业公司，不等同于企业买家样本。OpenRouter 当时每周处理 160T+ token。"
          },
          {
            "type": "p",
            "text": "模型分档按各实验室产品线位置。落后两代及以上为 “older”。专用模型含图像、音频、网络与生物。"
          },
          {
            "type": "bullet",
            "text": "2026 Q3 前沿：GPT-6 Astra、GPT-5.6 Sol、GPT-5.5，以及 Anthropic 的 Fable 与 Opus 级。"
          },
          {
            "type": "bullet",
            "text": "2026 Q3 中档：GPT-6.1 Sol、GPT-6 Sol、GPT-5.6 Terra，以及 Anthropic 的 Sonnet 级。"
          },
          {
            "type": "bullet",
            "text": "2026 Q3 小模型：OpenAI Luna、Anthropic Haiku、Google Gemini Flash。"
          },
          {
            "type": "bullet",
            "text": "2025 Q3 前沿：GPT-5 Pro、Claude Opus 4/4.1、Sonnet 4.5、Gemini 2.5 Pro。"
          }
        ]
      },
      {
        "heading": "主要发现",
        "blocks": [
          {
            "type": "bullet",
            "text": "企业 AI 部署支出到 2026 年 9 月达到 $177B（精确口径 $176.8B），上年为 $33B。增速在加速：今年 5.4x，一年前是 3.9x。今年每 $1 用于开发模型，对应 $1.70 的部署侧收入。"
          },
          {
            "type": "bullet",
            "text": "Agent 改变了支出逻辑：OpenRouter 上 agent 流量自 2 月超过人类流量以来增长 37x，支出与完成的工作挂钩，而不再主要与用户数挂钩。"
          },
          {
            "type": "bullet",
            "text": "钱暂时跟着能力走：前沿实验室占部署美元的 69%（上年 50%）。企业 API 支出中，Anthropic 从 40% 升至 55%，OpenAI 从 27% 升至 31%，Google 从 21% 降至 9%。开源占用量 19%，但只占支出 4%。"
          },
          {
            "type": "bullet",
            "text": "支出集中在 agent 最能干活的地方：编程 $34.0B、聊天机器人 $25.0B，合计占 $77.3B 应用市场的 76%。原因是这些场景提供 agent 可行动的环境、可学习的工作流、可验证的结果。"
          },
          {
            "type": "bullet",
            "text": "AI 原生公司拿下新的 agent 品类，例如编程的 96%。与上年相比，现任厂商在 IT（91%）、数据科学（88%）、HR（68%）扩大份额。"
          },
          {
            "type": "bullet",
            "text": "AI 在扩大软件经济：55% 的 AI 美元来自净新增预算，而不是既有软件或人力预算。"
          }
        ]
      },
      {
        "heading": "企业 AI 已到经济体量",
        "blocks": [
          {
            "type": "p",
            "text": "2026 年，AI 成为经济体量级力量。企业 AI 部署支出一年内从 $33B 增至 $177B，新增年支出超过 $140B，约为一年前整个市场规模的四倍有余。网页正文写 “more than four times”，PDF 第 1 页写 “almost four times”，增量口径一致，措辞略有不同。"
          },
          {
            "type": "p",
            "text": "速度引发警报：有人担心 AI 替代传统软件，年内出现所谓 “SaaSpocalypse” 抛售，也有人担心它侵蚀人力预算。Menlo 的判断是：这不是零和游戏，AI 在创造新价值，扩大市场远多于替代现有收入。"
          },
          {
            "type": "p",
            "text": "三条支撑："
          },
          {
            "type": "p",
            "text": "1. Agent 扩大软件市场。 Agent 进展解锁了软件以前做不了的工作，已经在回报模型开发的巨额投入：每 $1 训练对应 $1.70 部署收入。新增预算承担了增量 AI 支出的 55%，而非既有软件或人力预算。"
          },
          {
            "type": "p",
            "text": "2. 开源与前沿一起增长。 前沿实验室部署支出份额从 50% 升至 69%，但开源用量份额也从 11% 升至 19%。开源支出仍小，兴趣显示还有增长空间。"
          },
          {
            "type": "p",
            "text": "3. 独立应用与实验室一起增长。 实验室自有编程 agent 从 $1B 增至 $24B，但其余编程市场仍增长 2.9x 至 $10B。即便剔除实验室自有应用，最大的应用市场仍是实验室最用力的方向：编程、AI 助手（$9.5B）和医疗（$3.7B）。"
          },
          {
            "type": "p",
            "text": "三年大约 100 倍：2023 年 $1.7B → 2024 年 $8.5B（5.0x）→ 2025 年 $33B（3.9x）→ 2026 年 9 月 $176.8B（5.4x）。"
          },
          {
            "type": "figure",
            "figIndex": 0
          }
        ]
      },
      {
        "heading": "第一部分：Agent 拐点",
        "blocks": [
          {
            "type": "subhead",
            "text": "Agent 已占 AI 用量的 80%"
          },
          {
            "type": "p",
            "text": "过去一年最大的故事是 AI agent 的崛起。Anthropic* 的 Opus 4.5 于 2025 年 11 月发布，被报告视为拐点：模型第一次能在有限人工监督下执行复杂、多步骤任务，而不只是多轮问答。"
          },
          {
            "type": "p",
            "text": "此后 agent 成为模型的最大消费者。在 OpenRouter* 上，它们占全部 token 的 80%，约为人类驱动用量的 7 倍。图注给出更细的数：agent 每周生成 130.9T token。"
          },
          {
            "type": "p",
            "text": "时间线（事实，来自报告）：Opus 4.5 发布当周 agent 流量翻了三倍，Opus 4.6 与 GPT-5.3-Codex 发布后，agent 流量在 2 月初超过人类，此后 agent 用量增 37x，人类用量增 5x。OpenRouter 只是一条渠道，但显示消费正从“人问问题”转向“机器干活”。"
          },
          {
            "type": "p",
            "text": "应用侧例子：Harvey 与 Legora 把合同审阅从固定工作流改成多 agent 系统，Sierra 推出 Horizon，让 agent 用数天或数周追求目标（如发起一笔贷款），Factory 的 Droids 本就可以自主工作，新模型之后连续六个月（至 2026 年 4 月）收入环比翻倍。"
          },
          {
            "type": "figure",
            "figIndex": 1
          }
        ]
      },
      {
        "heading": "实验室拿走每 1 美元企业 AI 支出中的 69 美分",
        "blocks": [
          {
            "type": "p",
            "text": "随着 agent 承担更多工作，买家即使有更便宜的选项，仍在为最强模型付溢价。估计 Anthropic、OpenAI、Google 合计占企业支出 $122.7B，即全部部署美元的 69%，上年为 50%，是其余市场合计的 2.3 倍。"
          },
          {
            "type": "p",
            "text": "集中不只发生在 API 层。实验室第一方应用在应用层也占主导，合计 $40.0B：Claude Code 与 Codex 占编程支出的 $24.0B（70%），企业版 Claude、ChatGPT 与 Gemini 占 AI 聊天/生产力支出的 $15.5B（62%）。"
          },
          {
            "type": "p",
            "text": "报告判断：钱暂时跟着模型进展走，价值先落到引入新能力（如长程 agent）的实验室及其首批应用，随着能力成熟，集中度预期会下降，应用公司把它带到新市场。"
          },
          {
            "type": "figure",
            "figIndex": 2
          }
        ]
      },
      {
        "heading": "Anthropic 领跑，市场越来越像两马竞赛",
        "blocks": [
          {
            "type": "p",
            "text": "在争夺 AI 构建者的赛道上，Anthropic 与 OpenAI 合计占企业 LLM API 支出的 86%，上年为 67%。市场向前沿领导者集中，决定性优势是模型能力，而不是价格。"
          },
          {
            "type": "bullet",
            "text": "Anthropic 扩大领先：40% → 55%，靠 Opus 在长程任务和编程上的表现。"
          },
          {
            "type": "bullet",
            "text": "OpenAI 也在增加：27% → 31%，下半年尤其强，受 7 月 GPT-5.6（Sol、Terra、Luna）和 9 月 GPT-6 推动。"
          },
          {
            "type": "bullet",
            "text": "Google 下降最多：21% → 9%。Gemini 3 Pro 曾在 2025 年 11 月站上前沿，但此后未能跟上两家旗舰，其 API 支出转向更便宜的 Flash。"
          },
          {
            "type": "bullet",
            "text": "近前沿模型尚未突破：xAI 的 Grok 4.7，以及开源的 Moonshot Kimi K3、DeepSeek V4、Z AI GLM-5.3，能以更低价格接近前沿表现，合计仍只占 LLM API 支出的不到 5%。"
          },
          {
            "type": "figure",
            "figIndex": 3
          }
        ]
      },
      {
        "heading": "支出远超预算，agent 是需求引擎",
        "blocks": [
          {
            "type": "p",
            "text": "企业平均计划在 2026 年把 AI 支出大约翻倍，实际付得更多。"
          },
          {
            "type": "bullet",
            "text": "平均：实际达到上年的 4.7x，计划是 1.9x，约为计划的 2.5 倍。"
          },
          {
            "type": "bullet",
            "text": "中位数：实际 2.2x，计划 1.8x，也超预期，但没有平均值那么极端。"
          },
          {
            "type": "p",
            "text": "平均值与中位数之差反映 “fat head”：一小群重度用户占支出的不成比例份额，并且增长远快于大多数企业。"
          },
          {
            "type": "p",
            "text": "报告把缺口主要归因于 agent：它们独立工作、并行、人离开后仍继续，因此支出随工作量而不是人数扩展。这是今年市场拐点的关键驱动：单企业支出几乎翻了五倍，而企业采用率只从 55% 升至 65%。展望被读成需求仍可持续：大量支出来自重度用户，采用率和用量在长尾里仍有空间。"
          },
          {
            "type": "figure",
            "figIndex": 4
          }
        ]
      },
      {
        "heading": "AI 在做大软件市场，而不是吃掉它",
        "blocks": [
          {
            "type": "p",
            "text": "$176.8B 的部署支出已相当于公有云收入的 30% 以上，一年前只有 6%。钱从哪来？"
          },
          {
            "type": "p",
            "text": "大部分是新预算：占增量 AI 支出的 55%。来自软件预算的占 22%，其中多数（13%）仍留在现任厂商，把 SaaS 许可转成 AI（如 Microsoft Office → Copilot），只有 9%（$12.6B）流向 AI 原生厂商。对 $600B+ 的应用 SaaS 市场，这大约是 2 个百分点的增长逆风（上年 +13%，今年 +11%）。"
          },
          {
            "type": "p",
            "text": "调研几乎没有看到企业用 AI 替换核心系统（Salesforce CRM、Workday HRIS、Oracle NetSuite）。换句话说：AI 显著扩大整体软件市场，同时温和放缓传统 SaaS 增长。现任厂商接下来的问题是：它们的新 AI 产品能否赢到足够的增量支出，以避免与 SaaS 市场一起减速。"
          }
        ]
      },
      {
        "heading": "用 AI 的钱已经多于建模型的钱",
        "blocks": [
          {
            "type": "p",
            "text": "每 $1 用于建造模型，企业大约花 $1.70 去使用它们。截至 2026 年 9 月：使用侧 $176.8B（增 5.4x），建造侧 $102.5B（增 5.3x）。"
          },
          {
            "type": "p",
            "text": "需求在支撑建设。估计仅 Anthropic 与 OpenAI 就占 AWS、Azure、Google Cloud 收入的 25%+，其中大量用于训练。这笔投资只有在企业持续把模型投入使用时才划算，而现在是 agent 在推动这一点。"
          },
          {
            "type": "figure",
            "figIndex": 5
          },
          {
            "type": "p",
            "text": "部署（用 AI）$176.8B："
          },
          {
            "type": "bullet",
            "text": "基础设施 $99.5B：运行模型与其上 agent 的栈，包括前沿推理（Anthropic、OpenAI、Google）、推理平台（Fireworks、Baseten、Modal、Gimlet）、agent 基础设施（Databricks、Temporal*）。"
          },
          {
            "type": "bullet",
            "text": "应用 $77.3B：企业使用的 AI 产品，包括编程（$34.0B，Claude Code、Codex）和工作助手（$25.0B，Microsoft Copilot）。"
          },
          {
            "type": "p",
            "text": "开发（建 AI）$102.5B："
          },
          {
            "type": "bullet",
            "text": "训练算力 $87.2B：超大规模云（AWS、Azure、Google Cloud）与专业云（CoreWeave、Together）。"
          },
          {
            "type": "bullet",
            "text": "训练数据与服务 $15.3B：专家数据与评测（Mercor）、强化学习环境（Fleet）。"
          }
        ]
      },
      {
        "heading": "第二部分：模型使用",
        "blocks": [
          {
            "type": "subhead",
            "text": "买家继续为前沿付溢价"
          },
          {
            "type": "figure",
            "figIndex": 6
          },
          {
            "type": "p",
            "text": "开源用量在升，Anthropic 与 OpenAI 近几周也开始给旗舰模型打折，各智能档位竞争更激烈。但数据显示，买家选模型时仍把能力放在成本前面。"
          },
          {
            "type": "bullet",
            "text": "前沿模型份额在涨：token 18% → 42%，支出 35% → 63%，增速甚至超过开源。"
          },
          {
            "type": "bullet",
            "text": "买家在从更便宜的模型“升级”。一年前最流行的是 Claude Sonnet 4.5（$3 / 百万 input、$15 / 百万 output）和 GPT-5（$1.25 / $10），今天是 Claude Opus 5.5（$4 / $20）和 GPT-6 Astra（$10 / $60）。组合结构变化让大部分价值仍留在最强模型，即使单系列在降价。"
          },
          {
            "type": "bullet",
            "text": "价格战发生在低端。前沿实验室把小模型价格砍了 80% 或更多，但 Haiku、Luna 这类小型闭源模型的 token 份额仍从 29% 降至 13%，因为开源在抢这些负载。"
          }
        ]
      },
      {
        "heading": "开源：用量起飞，支出还没有",
        "blocks": [
          {
            "type": "p",
            "text": "开源现在处理大约每 5 个 token 中的 1 个，但只占模型支出的大约每 25 美元中的 1 美元，核心是价差。"
          },
          {
            "type": "figure",
            "figIndex": 7
          },
          {
            "type": "p",
            "text": "四条趋势："
          },
          {
            "type": "p",
            "text": "1. 量大幅上升。开源体积增 22.5x，至估计每月 2.9 千万亿（quadrillion）token，快于闭源的 12.1x。大量跑在 Fireworks、Modal 这类推理云上，两家今年都越过 $10 亿收入 run rate。"
          },
          {
            "type": "p",
            "text": "2. 价格下降更快。开源平均 token 价格降 3.3x 至 $0.13 / 百万，闭源混合价降 24% 至 $0.70。因此支出份额从 6% 滑到 4%，即使 token 份额几乎翻倍。"
          },
          {
            "type": "p",
            "text": "3. 开源支出由中国模型主导。随着它们定义开源前沿，中国模型占开源支出的 89%：Kimi 61%、DeepSeek 15%、GLM 11%、Qwen 3%。西方开源里最流行的是 Meta Llama，占 7%。"
          },
          {
            "type": "p",
            "text": "4. Agent 也把混合价拉下来。Cache read 可占 agent token 的 95% 或更多，且很便宜：Opus 5.5 的 cache read 是 $0.20 / 百万，对比新鲜 input $4、output $20。若组合为 3% 新鲜 input + 2% output，一次 agent session 大约 $0.70 / 百万 token。agent 占比越高，平均 token 价越低。"
          }
        ]
      },
      {
        "heading": "后训练仍早、仍难，但生态在形成",
        "blocks": [
          {
            "type": "p",
            "text": "开源权重给构建者闭源模型基本给不了的东西：对模型本身的控制。后训练可按自有任务特化模型，以降成本和降低对前沿实验室的依赖。采用率从 2025 年 AI 构建者的 6% 升至今年 10%，仍然有限。"
          },
          {
            "type": "p",
            "text": "两个制约：专用模型必须不断更新，才能跟上每隔几个月就移动的前沿，大多数应用公司缺乏有效训练的专业能力。这给基础设施与服务商创造了机会。在做后训练的构建者中，91% 使用外部伙伴："
          },
          {
            "type": "bullet",
            "text": "50% 用 Fireworks、Modal 这类基础设施，"
          },
          {
            "type": "bullet",
            "text": "41% 用 Mercor 这类专家数据与评测平台，"
          },
          {
            "type": "bullet",
            "text": "30% 用 Applied Compute、Trajectory、Noeri* 这类专业机构。"
          },
          {
            "type": "p",
            "text": "例子：Cursor* 在 Kimi K2.5 上做 Composer 2，由 Fireworks 提供强化学习 rollout 的推理基础设施，Harvey 与 Fireworks、Mercor 合作开发 Tenet，并另与 Applied Compute 合作其 Review Table 模型。"
          },
          {
            "type": "figure",
            "figIndex": 8
          }
        ]
      },
      {
        "heading": "第三部分：生产中的 Agent",
        "blocks": [
          {
            "type": "subhead",
            "text": "支出集中在 agent 最能工作的地方"
          },
          {
            "type": "p",
            "text": "AI 应用市场现在是 $77.3B，上年 $19B。但只有两个市场占全部应用支出的 76%：编程 $34.0B（增 7.7x），企业聊天机器人 $25.0B（增 3.0x）。全球最大行业之一的医疗，只排第三，为 $3.7B。"
          },
          {
            "type": "p",
            "text": "Agent 推动了这两个市场的增长，因为它们提供 agent 成功所需的三个条件："
          },
          {
            "type": "p",
            "text": "1. 可行动的环境。 需要连接到工作发生的系统，以便取上下文并采取行动。代码仓库，以及邮件、Slack、网盘等已连接应用，提供这种入口。"
          },
          {
            "type": "p",
            "text": "2. 可学习的完整上下文。 既需要请求背后的隐性知识（意图、假设、组织惯例），也需要程序性知识（活通常怎么干）。代码、文档和做过的例子让两者可及。"
          },
          {
            "type": "p",
            "text": "3. 可验证的结果。 清晰成功标准帮助模型在训练中学习、帮助 agent 在生产中评估进度并纠错。编程尤其强：编译器检查能否构建，测试检查行为是否符合预期。知识检索这类常见企业任务也比较容易验证。"
          },
          {
            "type": "figure",
            "figIndex": 9
          },
          {
            "type": "p",
            "text": "这些条件成立，支出就跟上。客户成功（支持手册记录步骤、解决方案定义成功）增 4.3x 至 $2.7B。更难满足时，增长较弱：HR（更多主观判断）增 2.5x，规模较小，至 $0.9B，营销只增 1.8x 至 $1.2B。"
          }
        ]
      },
      {
        "heading": "编程：实验室领先，但在催化巨大应用生态",
        "blocks": [
          {
            "type": "p",
            "text": "作为 AI 的第一个杀手级用例，软件开发预示 agent 如何改造整个品类。影响已到生态规模：企业代码活动同比增长 5x，这还不包括 vibe coding，仅 Lovable* 一个月新增仓库（+32M）就超过整个 GitHub（+24M）。"
          },
          {
            "type": "p",
            "text": "实验室拿走大部分支出。Claude Code 与 Codex 合计 $24.0B，占 $34.0B 编程市场的 70%，上年约 $1B。"
          },
          {
            "type": "p",
            "text": "但独立公司也在增长。其余市场增 2.9x 至 $10.1B，由 Cursor、Cognition、Factory 等编程平台，以及 Lovable 这类 AI 应用构建器带动。更多代码也在创造审阅、部署与维护工具的需求：代码存储有 Pierre 和 East River Source Control，代码审阅有 Greptile，构建部署有 Harness 和 Blacksmith，SRE 有 Resolve。"
          },
          {
            "type": "figure",
            "figIndex": 10
          }
        ]
      },
      {
        "heading": "水平应用：AI 远不止编程",
        "blocks": [
          {
            "type": "p",
            "text": "水平应用服务某项职能或全体员工，而不是单一行业。编程和聊天之外，它们合计 $8.8B（增 3.0x）。增长最快的职能最像编程，有可连接系统、完整工作流程上下文、可验证结果。"
          },
          {
            "type": "p",
            "text": "多数企业市场缺少这些条件，因此应用层的机会是为新领域把它们创造出来：把 agent 连接到分散的系统和上下文，让隐性知识与程序可及，并设计评测帮助 agent 改进。"
          },
          {
            "type": "p",
            "text": "例子："
          },
          {
            "type": "bullet",
            "text": "Sierra 与 Decagon（客户支持，$2.7B 市场，增 4.3x）：做能在聊天、邮件、语音中端到端解决问题的 agent，嵌入向前部署的工程师或 agent PM，来设计程序、连接系统、把工作流编码化。"
          },
          {
            "type": "bullet",
            "text": "Serval（IT，$1.6B，增 2.3x）：为 IT 服务台搭自动化，处理权限、开通与排障。Hone 把过去的工作变成仿真，供团队在部署前评测和改进 agent。"
          },
          {
            "type": "bullet",
            "text": "Clay 与 Monaco*（销售，$1.4B，增 3.6x）：Clay 用 web agent 研究潜在客户并丰富账户，Monaco 是会自己更新的 AI 原生 CRM，让销售去卖而不是录入数据。"
          },
          {
            "type": "figure",
            "figIndex": 11
          }
        ]
      },
      {
        "heading": "垂直应用：医疗和法律领先",
        "blocks": [
          {
            "type": "p",
            "text": "垂直 AI 是 $10.1B 市场，从上年 $3.5B 增 2.9x。"
          },
          {
            "type": "p",
            "text": "医疗 $3.7B（增 2.5x）仍领跑每个行业品类，占垂直支出的 37%，单这一项已经大于去年整个垂直 AI。增长由临床工具推动，一线以 OpenEvidence 为代表，还有 Abridge 这类环境记写。今年生物学成为下一个前沿，Anthropic、OpenAI、Isomorphic Labs 和 Chai Discovery 在研究和药物发现上大量投入。"
          },
          {
            "type": "p",
            "text": "法律 $1.8B，增 2.8x。Harvey 与 Legora 继续增长，产品从起草辅助走到处理尽调、合同审阅等整段工作流的 agent。原告律所也被覆盖，Eve* 等平台在自动化催告函和案件准备。"
          },
          {
            "type": "figure",
            "figIndex": 12
          }
        ]
      },
      {
        "heading": "AI 原生公司正在赢得 agent 品类",
        "blocks": [
          {
            "type": "p",
            "text": "当 AI 增强既有工作流时，分发获胜，当 AI 重写工作时，能力获胜。现任厂商守住 AI 必须嵌进系统记录（system of record）的部门，AI 原生公司则在 agent 重写工作本身的地方获胜。"
          },
          {
            "type": "p",
            "text": "总体上看，AI 原生提供商现在拿下应用层支出的 77%、基础设施层的 90%，上年分别是 63% 和 44%。领先的不只是前沿实验室：剔除它们之后，初创公司仍拿应用支出的 61%。"
          },
          {
            "type": "figure",
            "figIndex": 13
          },
          {
            "type": "p",
            "text": "编程说明初创为何赢：AI 原生占 $34B 市场的 96%，包括实验室自有产品（Claude Code、Codex）以及 Cognition、Factory 等独立公司。面对现任 GitHub Copilot，挑战者主要靠产品速度，迅速把模型进展变成能从补全一行代码走到构建整个功能的产品。Cognition 与 Factory 围绕自主规划、执行和测试来做产品，当 Opus 4.5 在 2025 年 11 月到来时，这些系统已经就位。"
          },
          {
            "type": "p",
            "text": "另一方面，现任厂商在自己就是系统记录、AI 必须嵌入既定工作流的地方守住份额，包括 IT（ServiceNow，91%）、数据科学（Databricks 与 Snowflake，88%）、HR（Workday，68%）。历史上新进入者往往更快，但今年 Menlo 跟踪的品类中，近一半现任厂商在收复或扩大份额。"
          }
        ]
      },
      {
        "heading": "Agent 成为基础设施的最大新消费者",
        "blocks": [
          {
            "type": "p",
            "text": "用 agent 构建 AI 应用正在成为标准。今天 74% 的构建者用 agent 管理工作流并执行任务，对比 2025 年创业公司部署中的 27%。近三分之一（32%）已经在使用多个互相协作的 agent。"
          },
          {
            "type": "p",
            "text": "这在重塑基础设施需求。传统软件基础设施主要为“人用的应用”而建：按人的节奏、一次一个会话、开通一次然后一直跑。Agent 不同：以机器速度工作、并行、按需旋转和丢弃资源。"
          },
          {
            "type": "figure",
            "figIndex": 14
          },
          {
            "type": "p",
            "text": "两个机会：既有基础设施必须进化，以承受 AI 驱动活动的速度和规模，同时出现全新品类来支持新的 agent 需求。"
          },
          {
            "type": "p",
            "text": "既有系统正在为机器速度重建。数据库仍是 agent 接触最多的系统（91% 的 AI 应用），但正从手工开通、长期存在的系统，变成高吞吐、短生命周期、按任务旋转使用后丢弃的系统。Neon*/Lakebase、Supabase、ClickHouse、Archil 的上升最能说明这一点。"
          },
          {
            "type": "p",
            "text": "Agent 也在创造净新增的基础设施需求。沙箱（让编程 agent 跑不可信代码）、搜索（检索信息）、浏览器基础设施（个人 agent 上网）是大赢家。"
          },
          {
            "type": "figure",
            "figIndex": 15
          }
        ]
      },
      {
        "heading": "结语",
        "blocks": [
          {
            "type": "p",
            "text": "企业 AI 一年内从 $33B 到 $177B，增 5.4x。Agent 改变了美元流向、哪些市场在工作、买家选择哪些模型。Menlo 预期这种由能力驱动的增长会继续，因为 agent 将承担更长视野、computer use 和多 agent 协同。"
          },
          {
            "type": "p",
            "text": "但能力不会长期稀缺。价值会转向应用层，由公司把原始智能翻译成特定企业或行业能用的东西。研究认为，远非有人所怕的 SaaSpocalypse，AI 在它触及的每个市场都在创造丰裕，无论前沿还是开源，实验室还是独立应用。"
          },
          {
            "type": "p",
            "text": "文末列出 Menlo 在这一波中的部分组合公司：前沿的 Anthropic，模型层的 Skild 与 Chai Discovery，基础设施的 Fireworks、Modal、Gimlet、OpenRouter，训练数据的 Mercor 与 Fleet，应用层的 Legora、Lovable、Factory、OpenEvidence、Eve、Assort Health、Wispr Flow、Suno、Higgsfield。"
          }
        ]
      }
    ],
    "chinaContextTitle": "对国内企业级 AI 与云生态的启示",
    "chinaContext": [
      {
        "label": "国内政企客户正从单一模型调用转向云平台与办公套件一体化采购",
        "points": [
          "字节已完成豆包、飞书与火山引擎融合，**超九成飞书新客户同步配置 AI 功能**，整体 **AI 年化收入已接近 40 亿美元**。",
          "阿里云依托通义千问与 AgentRun 平台带动外部云收入提速，**AI 相关产品占外部云收入约 30%**。",
          "与美国企业 55% 来自净新增预算不同，国内央国企更注重数据安全，普遍优先采用**私有云、混合部署与本地开源模型**。"
        ]
      },
      {
        "label": "中国开源大模型在海外企业用量中占据主导，后续需向企业级工程与运维服务延伸",
        "points": [
          "Menlo 报告显示，Kimi、DeepSeek、智谱 GLM 与通义千问合计占据**海外开源模型企业支出的 89%**，性价比优势明显。",
          "但开源模型整体**仅占企业总支出的 4%**，国内厂商需延伸至**工作流编排、权限审计与私有化运维**等高附加值服务。"
        ]
      },
      {
        "label": "企业级 AI 应用宜优先在办公与跨系统协作场景落地，短期不必强求替换传统核心软件",
        "points": [
          "即便在欧美市场，ERP 等传统核心系统也尚未大规模替换，企业支出仍主要集中在**软件编程与办公助手**两个场景。",
          "国内产品优先切入**文档处理、流程审批与跨系统协作**，更符合国内大企业以**存量 IT 预算优化**为主的采购现实。"
        ]
      }
    ],
    "sources": [
      {
        "label": "Menlo Ventures 2026 企业 AI 报告",
        "url": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "label": "官方 21 页 PDF 原文",
        "url": "https://menlovc.com/wp-content/uploads/2026/11/menlo_ventures_enterprise_ai_report-2026-110326.pdf"
      }
    ],
    "previewFigureIndices": [
      0,
      1
    ]
  },
  {
    "id": "b3",
    "code": "B3",
    "cluster": "中国大模型格局",
    "publishDate": "2026-11-03",
    "org": "Startup Research · 2026.11",
    "reportTitle": "Startup Research · 附原帖截图与 Winter Research 逐条核验",
    "reportUrl": "https://x.com/indigox/status/2118196026959863882",
    "title": "中国 LLM 讨论纪要",
    "quote": "海外头部厂商收紧反蒸馏机制抬高了模型追赶门槛，海外闭源旗舰持续降价也挤压了国产模型的提价空间。在高端训练算力受限的背景下，国内大模型产业的利润与筹码正进一步向算力基建和硬件供应链倾斜。",
    "editorNote": "",
    "figures": [],
    "sections": [
      {
        "heading": "1. 反蒸馏与国产模型追赶",
        "blocks": [
          {
            "type": "bullet",
            "text": "蒸馏难度明显变高，短期蒸馏成本上升 5–10 倍，多则 20 倍。"
          },
          {
            "type": "bullet",
            "text": "替代方案效果都不如直接蒸馏：把一个问题拆成 10 个分别喂给前沿模型再拼起来，拿摘要用其他模型做反向 rationalization，合成数据、数据生态采购。"
          },
          {
            "type": "bullet",
            "text": "曾有人认为可通过第三方 CSP（如 Amazon）拿访问权限，但近期 Amazon 也出现较大封号潮。"
          },
          {
            "type": "bullet",
            "text": "coding / agent benchmark 已刷到 90%+，再卷意义不大，明年下一个市场大概率是 AI for Science 或机器人，数据壁垒更高。AI for Science 真正做药的模型被说成完全封闭（Claude 内独立模型层），只有药企合作能用，“连用都用不到，怎么蒸”，机器人基线数据更提取不出来。"
          },
          {
            "type": "bullet",
            "text": "反蒸馏的影响是多方面的："
          },
          {
            "type": "bullet",
            "text": "措施： OpenAI / Anthropic 直接拒答或降级，订阅和非定向 API 都有大量反蒸馏措施，完整推理只有深度合作企业的 API 能拿到。"
          },
          {
            "type": "bullet",
            "text": "算力（纪要认为是最大问题）： 海外模型普遍 5–10T，学生太小听不懂老师，700B 蒸 3–5T 效果很差，最后回到预训练问题。训 3–5T 模型至少需要几万张 B 卡。"
          },
          {
            "type": "bullet",
            "text": "方向： coding 有代码可验证、agent 有 trajectory，好蒸，但前沿进步方向转向空间理解、computer use、视频生成，很难反向拿到完整数据。"
          },
          {
            "type": "bullet",
            "text": "结论：无论算力、数据还是训练方向，国产模型追赶越来越难，有买方认为没有长期价值。"
          }
        ]
      },
      {
        "heading": "2. RSI 与中美差距",
        "blocks": [
          {
            "type": "bullet",
            "text": "算力差距在拉大：国内厂商等效 B 卡一万到几万张，海外明年单个 AI lab 训练算力或达 4–6GW。"
          },
          {
            "type": "bullet",
            "text": "反蒸馏后，中美差距预期从 3–4 个月拉长到约 12 个月，若海外明年实现 RSI，可能进一步拉到 18–24 个月，纪要认为极有可能。"
          },
          {
            "type": "bullet",
            "text": "研究员瓶颈：训练从 10B 逐步 scale 到 5–10T，数据配比、算力分配、开几条线都是“炼丹”，50 个研究员只能开 50 条线，RSI 后线数由算力决定。"
          },
          {
            "type": "bullet",
            "text": "数据瓶颈：公开数据约 35–50T token，未定义数据需 Mercor 这类公司帮助跨过阈值，之后可靠模型自己合成扩量，最终也收敛到算力。"
          },
          {
            "type": "bullet",
            "text": "国内 3T 左右模型算力够用，下一代 10T 左右影响较大。B300 国内价格近期反而上涨（Rubin ramp 后理论上应走平或下行）。"
          },
          {
            "type": "bullet",
            "text": "蒸馏成本：有数据称国内厂商蒸馏年开销数亿美金（原文已标明未验证），成本上升 5–10 倍即十几亿到几十亿美金，对比前三家（DeepSeek、Kimi、智谱）总融资约 100–150 亿美金，影响不小。Chat 补充：有厂商一天蒸馏约 30 万美金 token，年化约 1 亿美金。"
          },
          {
            "type": "bullet",
            "text": "RSI 的关键是 verification：硅谷都在讨论如何在模型 / agent 无法自我验证的领域拿到 outcome feedback。coding 里主攻 build system 和 CI/CD 的 feedback loop 速度。"
          },
          {
            "type": "bullet",
            "text": "空间方向：从 DCC 软件（CAD、雕刻软件）到仿真、具身大脑，再到真实世界 simulation，老游戏里完整的物理碰撞系统可提供空间理解数据，看哪家 frontier lab 先拿到。"
          },
          {
            "type": "bullet",
            "text": "当前 RL 是挖 fifty-fifty 成功率的任务，再往前一步可能不是 RL，核心是模型生成的东西能否突破人类 verify 的极限且仍能被 verify。marketing 同理：素材好看不等于线上 performance 好，需要真实 outcome 数据。"
          }
        ]
      },
      {
        "heading": "3. 国模格局与竞争要素",
        "blocks": [
          {
            "type": "bullet",
            "text": "算力和融资是下阶段最重要的要素。蒸馏变贵后，造环境、RL rollout、pretrain scale 都要更多算力。Kimi 被说成最激进者之一，年底算力也只够做 4–5T 模型。"
          },
          {
            "type": "bullet",
            "text": "智谱称目前算力只够 capture GLM 生态收入的 10%。逻辑是：算力 → 收入 / P&L → balance sheet → 更多算力 → 更好模型，落脚点是融资。"
          },
          {
            "type": "bullet",
            "text": "独立模型公司拼融资拼不过大厂：阿里一家拿了国内一半 B 卡，独立公司大多租卡。"
          },
          {
            "type": "bullet",
            "text": "中美格局相反：美国利润主要落在模型层（两超多强），算力层 neocloud 格局差，国内模型多、差距小、卡稀缺，算力层的利润空间远大于海外。宏景科技的海外 B 卡大头给了阿里，智谱上季度只拿到一两千、小几千张。"
          },
          {
            "type": "bullet",
            "text": "对智谱的看法："
          },
          {
            "type": "bullet",
            "text": "优势不在技术，而是很早做对两件事：坚定蒸馏 Opus 4.5 / 4.6、押注 coding 卖 API，大厂都 miss 了，其他厂商左蒸右蒸，被落后的前沿模型“套住”。"
          },
          {
            "type": "bullet",
            "text": "但本质是蒸馏，大家都蒸就会商品化、打价格战。国内毛利率 20% 多 vs 海外约 45%，国内 B 卡成本约为海外 5 倍，没有架构革新就是挣小钱投大钱。"
          },
          {
            "type": "bullet",
            "text": "港股增发 200 多亿，撑不起 1GW 数据中心（几百亿美金）。"
          },
          {
            "type": "bullet",
            "text": "Q4 小米、字节、千问等都在围剿智谱 coding，先发优势在 Q3–Q4 减弱，不建立技术优势股票很难做。有买方 4 月起就认为应退出模型。"
          },
          {
            "type": "bullet",
            "text": "字节：慢就是快，坚持自研不蒸馏，资本和算力强，问题是组织复杂、实验室互抢资源。"
          },
          {
            "type": "bullet",
            "text": "阿里 / 千问：人员流失多，算力角度可看，但无预期差。平头哥拆分会愿意参与。"
          },
          {
            "type": "bullet",
            "text": "DeepSeek：能力随国产先进半导体（先进制程、HBM 产能、卡性能）水涨船高，能优先拿到好算力。"
          },
          {
            "type": "bullet",
            "text": "国内格局三类：有主业的云厂（阿里、字节）、国家扶持的 DeepSeek、纯商业化独立模型公司（智谱、Kimi、MiniMax）。国内市场容量有限，第三类最后可能只活一家。"
          },
          {
            "type": "bullet",
            "text": "终局可能像中国电动车：美国 coding 饱和，Codex 已打价格战，$20/月用户会订多家，$200/月用户只留最好的一家。最后高端一家、低端一家活得好，美国一家，国内可能是 DeepSeek。"
          },
          {
            "type": "bullet",
            "text": "DeepSeek 专注少数方向、走华为卡路线，有差异化但摸索时间更长，不确定性大。"
          },
          {
            "type": "bullet",
            "text": "美国 CSP 有利润、举债能力和金融深度，若中国举国支持一家主权 AI，DeepSeek 凭 A 股融资和国家层面支持容忍度更高，其他独立公司更危险。"
          },
          {
            "type": "bullet",
            "text": "华为：内部能用黑卡就用黑卡，自研卡对外卖，代工找“手套”或走三星仍有路子，但比以前更难。"
          }
        ]
      },
      {
        "heading": "4. 闭源廉价智能与价格",
        "blocks": [
          {
            "type": "bullet",
            "text": "Frontier labs 开始做 cheap intelligence：上半年 Anthropic 基本没推 Sonnet / Haiku，近期很积极，Sam 年初起一直在强调。闭源做高价值、开源做低价值的两层结构被打破。"
          },
          {
            "type": "bullet",
            "text": "开源三个 value proposition：便宜、可微调、隐私 / 自部署。闭源先攻“便宜”，部分低价值 workflow 预算会流向闭源。"
          },
          {
            "type": "bullet",
            "text": "闭源降价空间大：每代 GPU（软件+硬件）token output 约为上一代 3–4 倍，大幅降价不影响利润。"
          },
          {
            "type": "bullet",
            "text": "国产增长逻辑被打破：上半年逻辑是参数量提升 + 提价（GLM-5.2 约 $4 / 百万 token vs 海外对标约 $20），现在闭源价格下探（有提到 GPT-6 约 $10），国产效果不占优、提不了价，下一代大参数模型成本却只会上升，国产效率优化接近瓶颈，海外才刚开始。"
          },
          {
            "type": "bullet",
            "text": "价格预期从“向上收敛”调整为“向中间收敛”。"
          },
          {
            "type": "bullet",
            "text": "剩余空间：合规严格的国内客户、本地部署 / 微调。但海外开源（Reflection AI 等）和微软 MAI 也在起来，“直接打在国产模型的命门上”。"
          },
          {
            "type": "bullet",
            "text": "国内付费依赖重度用户（纪要引用 a16z 报告：前 1% 用户付费大于后 50%），重度用户可直接付费 Claude / Codex，存在 value leakage。"
          },
          {
            "type": "bullet",
            "text": "可微调短期不会被快速攻破：post-train 市场未收敛（Fireworks 偏服务 vs Thinking Machines 偏产品化，但这部分市场规模还是有的），闭源投入相对小，OpenAI 的 RFT 没推起来。下一个冲击看闭源何时推出产品化调参产品或大规模投 FDE。"
          },
          {
            "type": "bullet",
            "text": "闭源降价意图有分歧：对 Anthropic 成立（frontier 对 ARR 拉动减弱，需开新场景），对 OpenAI 不成立（frontier 对 ARR 拉动仍大）。"
          },
          {
            "type": "bullet",
            "text": "用户反馈：之前在火山引擎用国产 flash 模型，后来算下来 Codex 更划算、跨 agent 更方便，取消国产订阅统一用 Codex（买账号池叠 Plus 额度）。Codex / Claude 价格已能下探到 flash 层级。"
          }
        ]
      },
      {
        "heading": "5. 下一个大场景：AIDD 与其他",
        "blocks": [
          {
            "type": "bullet",
            "text": "28 年需求总量看不清是当前估值 overhang，能否支撑约 2T capex。"
          },
          {
            "type": "bullet",
            "text": "AIDD 是当前主要押注：药企研发费用约中几千亿美金，20–30% 投入 AI 就是千亿美金场景。concern 在节奏：药物周期长，能否忍受两年无新管线进展仍每年 2–3 倍投入。金融、客服、法律更多是 context 和数据问题，非模型 step function 能解决，需慢慢释放。"
          },
          {
            "type": "bullet",
            "text": "医药同行对 AIDD 很悲观：研发遵循反摩尔定律，靶点有限，IRR 一路走低，即使 AIDD 成立，改变的是靶点发现速率，瓶颈转到实验、入组、实验猴等物理环节，价值更可能在药明等 CXO / CDMO。进一步拆解："
          },
          {
            "type": "bullet",
            "text": "大药企 capex 很大部分是收购管线，波动大，市场高估真实 capacity。"
          },
          {
            "type": "bullet",
            "text": "LLM 替代科学家（查文献、提猜想、调工具、设计分子）本质是 coding，真正有价值的是 AI 制药模型（结构、结合预测），但几千张卡就够，壁垒在数据。"
          },
          {
            "type": "bullet",
            "text": "药企私有失败数据不会给 Anthropic，Anthropic 长期大概率自建实验室甚至收购药企，但算力消耗不大，撑不起 28 年 capex。"
          },
          {
            "type": "bullet",
            "text": "AI 制药不遵循第一性原理，只是猜得更多，实验费用大增而产出不保证，小分子公开数据多做得好，有价值的新靶点反而没数据。"
          },
          {
            "type": "bullet",
            "text": "不看好金斯瑞、Twist 等蛋白合成（无壁垒，会被自建实验室替代），看好动物实验和临床：海外受动保限制、无法内化，需求回流中国，AI 加速后明年初就要上猴子，认为买实验猴、药明康德最正确。"
          }
        ]
      },
      {
        "heading": "6. 中国模型公司与 CSP 分成",
        "blocks": [
          {
            "type": "bullet",
            "text": "智谱、Kimi 已上架 Bedrock，take rate 约 10–15%。"
          },
          {
            "type": "bullet",
            "text": "收入 upside 不大：Bedrock 约 90% 调用量来自前沿模型，剩余 5–10% 由多家开源分，Amazon 还有自研 Nova。利润：乐观算到 27 年十几亿量级，而智谱上半年研发投入就有 20 多亿人民币，算力投入增长可能远高于分成增量，拖累盈利周期。"
          }
        ]
      }
    ],
    "postCommentaries": [
      {
        "type": "report",
        "author": "Winter Research",
        "date": "2026-11-03",
        "title": "逐条核验 56 条观点：适合作为风险清单，不宜直接当作终局结论",
        "url": "https://app.winterresearch.com/b/home/china_us_llm_survey_review_1103",
        "stance": "neutral",
        "points": [
          "Winter Research 逐条核验 56 条观点，确认**海外反蒸馏趋严有据**，但**“蒸馏成本涨 5–20 倍”无公开可复核底稿**。",
          "指出从“追赶变难”推导出**“国产模型无长期价值”存在逻辑跳跃**，且 AI 制药部分与前沿开放计划存在事实偏差。"
        ]
      },
      {
        "type": "x",
        "author": "EnochForest",
        "handle": "@EnochForest",
        "date": "2026-11-06",
        "title": "技术策略是在约束下的动态最优化，不能静态外推国产实验室止步",
        "url": "https://x.com/EnochForest/status/2118613186656280697",
        "stance": "bull",
        "points": [
          "EnochForest 认为有限算力下跑通高效路线的实验室同样会**演化出新数据与训练方法**，不应被“蒸馏失效即出局”束缚。"
        ]
      },
      {
        "type": "x",
        "author": "iDeani & Grok9527",
        "handle": "@iDeani / @Grok9527",
        "date": "2026-11-07",
        "title": "师生模型容量差与高质量私有数据稀缺，比单纯费用上涨更本质",
        "url": "https://x.com/iDeani/status/2119066034498126005",
        "stance": "bear",
        "points": [
          "@iDeani 指出蒸馏费用涨幅并非最致命瓶颈，国内更核心短板在于**高质量非公开训练数据积累**。",
          "@Grok9527 认同模型容量差更关键，但也提醒**“代差扩至 12 个月”的前提**是海外预训练规模仍能无阻扩张。"
        ]
      },
      {
        "type": "x",
        "author": "lujunnanm & clarksu",
        "handle": "@lujunnanm / @clarksu09699061",
        "date": "2026-11-09",
        "title": "算力约束实验并行度是真问题，但需警惕匿名纪要的悲观幸存者偏差",
        "url": "https://x.com/lujunnanm/status/2119607748841386055",
        "stance": "neutral",
        "points": [
          "认同算力受限压缩了**并行实验线数**，但提醒匿名访谈易放大悲观情绪，需结合**中国开源占海外支出 89%** 交叉验证。"
        ]
      }
    ],
    "chinaContextTitle": "对国内大模型竞争格局与自研路径的启示",
    "chinaContext": [
      {
        "label": "国内大模型实验室需要逐步摆脱对海外模型的蒸馏依赖，转向自主构建合成数据与强化学习飞轮",
        "points": [
          "海外收紧反蒸馏防护且前沿参数迈向 **5 至 10 万亿级**后，单纯跟随蒸馏的**合规风险与工程成本**均显著上升。",
          "国内研发需将资源转向**代码、数学与科学仿真等可验证领域**，建立自主可控的**合成数据与后训练体系**。"
        ]
      },
      {
        "label": "海外闭源旗舰模型持续降价后，国产大模型需要依靠硬件适配与生态协同建立差异化优势",
        "points": [
          "海外闭源模型调用价格持续下探，国产模型单纯依靠**低价接口策略**已难以维持长期竞争力。",
          "依托中国开源占**海外开源支出 89%** 的基础，国产厂商应重点强化**国产芯片适配效率、开源社区与本土产业深度绑定**。"
        ]
      },
      {
        "label": "看待国内大模型发展宜回归客观技术与商业指标，持续跟踪三项关键进展",
        "points": [
          "一是跟踪国产超节点运行大规模强化学习时的**集群稳定性与有效算力利用率**。",
          "二是跟踪国产开源旗舰在**复杂软件工程与长程智能体**上的真实能力差距，以及国内企业级智能体服务的**实际付费增速**。"
        ]
      }
    ],
    "sources": [
      {
        "label": "@indigox 转发原帖",
        "url": "https://x.com/indigox/status/2118196026959863882"
      },
      {
        "label": "Winter Research 逐条核验",
        "url": "https://app.winterresearch.com/b/home/china_us_llm_survey_review_1103"
      },
      {
        "label": "纪要全文转载镜像",
        "url": "https://www.aitntnews.com/newDetail.html?newId=31019"
      }
    ],
    "previewFigureIndices": []
  },
  {
    "id": "b4",
    "code": "B4",
    "cluster": "企业级与商业化",
    "org": "Anthropic · 2026.11",
    "publishDate": "2026-11-10",
    "reportTitle": "Anthropic IPO 路演纪要 · 官方新闻稿与 SEC FWP 9 张核心图表",
    "reportUrl": "https://www.anthropic.com/news/roadshow-launch",
    "title": "Anthropic IPO 路演纪要",
    "quote": "Anthropic 通过 11 月 10 日路演启动、11 月 18 日每股 83 美元定价及 11 月 20 日完成发行与同步战略私募，首次在 SEC 官方文件中系统披露了前沿大模型实验室的营收结构、企业采用曲线、算力承诺与公益公司治理框架，为全球基础模型公司登陆公开市场确立了首个定价参照。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/anthropic-ipo-roadshow/01-q3-26-highlights.jpg",
        "caption": "Anthropic Q3’26 核心财务摘要（官网路演页）",
        "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm"
      },
      {
        "src": "assets/2026-11/reports/anthropic-ipo-roadshow/02-foothills-exponential.jpg",
        "caption": "AI 指数增长早期与 $40T+ 知识工作市场空间",
        "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm"
      },
      {
        "src": "assets/2026-11/reports/anthropic-ipo-roadshow/03-claude-overview.jpg",
        "caption": "Claude 产品全景与内部研发飞轮（超 90% 代码由 Claude 贡献）",
        "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm"
      },
      {
        "src": "assets/2026-11/reports/anthropic-ipo-roadshow/04-core-advantages.jpg",
        "caption": "核心组织与算力优势（7 位联合创始人全员在任、算力效率提升超 4 倍）",
        "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm"
      },
      {
        "src": "assets/2026-11/reports/anthropic-ipo-roadshow/05-enterprise-adoption.jpg",
        "caption": "企业采用曲线与客户扩张（>11,900 家 10 万美元以上客户、约 600% 净留存）",
        "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm"
      },
      {
        "src": "assets/2026-11/reports/anthropic-ipo-roadshow/06-financial-model.jpg",
        "caption": "营收增长（10 月年化约 $81B）与算力效率提升（Q1’25–Q3’26 提升超 4 倍）",
        "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm"
      },
      {
        "src": "assets/2026-11/reports/anthropic-ipo-roadshow/07-operating-efficiency.jpg",
        "caption": "运营利润率跃升（+236 个百分点至 15%）与约 $900B 远期算力承诺",
        "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm"
      },
      {
        "src": "assets/2026-11/reports/anthropic-ipo-roadshow/08-growth-strategy.jpg",
        "caption": "Anthropic 七步长期增长战略",
        "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm"
      },
      {
        "src": "assets/2026-11/reports/anthropic-ipo-roadshow/09-financial-statements.jpg",
        "caption": "年度与季度合并利润表（FY2023–Q3’26 官方财务附表）",
        "sourceUrl": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsi.htm"
      }
    ],
    "sections": [
      {
        "heading": "2026-11-10：启动路演（拟议条款）",
        "blocks": [
          {
            "type": "p",
            "text": "据公司新闻稿：Anthropic, PBC 当日启动拟议首次公开发行 Class A 普通股的路演。"
          },
          {
            "type": "p",
            "text": "拟议发行规模为 825,000,000 股 Class A 普通股。其中 801,351,354 股由 Anthropic 发行，23,648,646 股由部分既有股东发行。Anthropic 不会从出售股东的股份中获得任何所得。公司还预计向承销商授予 30 天期权，以额外购买最多 123,750,000 股 Class A 普通股。"
          },
          {
            "type": "p",
            "text": "发行价预计在每股 70.00 美元至 78.00 美元之间。公司已申请在 Nasdaq Global Select Market 以代码 “ANT” 上市。"
          },
          {
            "type": "p",
            "text": "发行只通过招股说明书进行。初步招股说明书副本可向 Goldman Sachs & Co. LLC 或 Morgan Stanley & Co. LLC 的招股说明书部门索取，联系方式见该新闻稿。"
          },
          {
            "type": "p",
            "text": "路演时间安排：路演于 11 月 10 日开始；在获得监管许可的前提下，最终发行价预计于 11 月 18 日确定；股份预计于 11 月 19 日开始公开交易。FAQ 并说明：可以通过参与经纪平台提交意向；不保证投资者能获配全部或任何所申请股份；应准备购买所申请的全部股份；招股说明书包含业务、财务报表、风险因素、管理层、所得用途和发行细节等信息，投资前应仔细阅读。当时的法律声明还写明：登记声明当时尚未生效，在生效之前不得出售这些证券，也不得接受买盘。"
          }
        ]
      },
      {
        "heading": "2026-11-18：定价",
        "blocks": [
          {
            "type": "p",
            "text": "据公司定价新闻稿：Anthropic, PBC 将其 Class A 普通股的首次公开发行定价为每股 83.00 美元。发行包括 980,000,000 股 Class A 普通股，其中 956,351,354 股由 Anthropic 出售，23,648,646 股由部分出售股东出售。Anthropic 不会从出售股东的股份中获得任何所得。"
          },
          {
            "type": "p",
            "text": "股份预计于 2026 年 11 月 19 日在 Nasdaq Global Select Market 以代码 “ANT” 开始交易。发行预计于 2026 年 11 月 20 日结束，取决于惯常交割条件的满足。此外，公司已向承销商授予 30 天期权，以额外购买最多 147,000,000 股 Class A 普通股。"
          },
          {
            "type": "p",
            "text": "与这些证券相关的登记声明于 2026 年 11 月 18 日被美国证券交易委员会宣布生效。发行只通过招股说明书进行。"
          }
        ]
      },
      {
        "heading": "2026-11-19 / 11-20：开始交易与发行结束",
        "blocks": [
          {
            "type": "p",
            "text": "据 11 月 20 日结束公告：Anthropic 的 Class A 普通股于 2026 年 11 月 19 日在 Nasdaq Global Select Market 以代码 “ANT” 开始交易。"
          },
          {
            "type": "p",
            "text": "同日公告称，首次公开发行已结束，共发行 1,127,000,000 股 Class A 普通股，公开发行价为每股 83.00 美元，其中包含承销商全额行使其期权、按发行价向 Anthropic 额外购买的 147,000,000 股。发行包括 Anthropic 出售的 1,103,351,354 股和部分出售股东出售的 23,648,646 股。在扣除承销折扣、佣金和其他发行费用之前，本次发行的合计总所得约为 935 亿美元，其中约 916 亿美元由 Anthropic 获得。Anthropic 未从出售股东的股份中获得任何所得。"
          },
          {
            "type": "p",
            "text": "在首次公开发行的 Class A 普通股之外，Anthropic 还同时结束了向 Advanced Micro Devices, Inc.、Broadcom Inc.、Google LLC、Micron Technology, Inc.、Microsoft Corporation、NVIDIA Corporation 和 TSMC Partners, Ltd. 合计出售 313,253,007 股 Class N 普通股的交易，价格为公开发行价每股 83.00 美元，私募合计购买价约为 260 亿美元。这些 Class N 股份的出售未按经修订的 1933 年《证券法》登记。首次公开发行（含出售股东所售股份）与该项同步私募的合计总所得约为 1,195 亿美元，同样是在扣除承销折扣、佣金和其他发行费用之前。"
          },
          {
            "type": "p",
            "text": "公告列出的承销安排：Goldman Sachs & Co. LLC 与 Morgan Stanley 担任主要账簿管理人；J.P. Morgan、Citigroup、Barclays、Wells Fargo Securities、BofA Securities、Deutsche Bank Securities、RBC Capital Markets 和 UBS Investment Bank 担任账簿管理人；BMO Capital Markets、BNP Paribas、Credit Agricole CIB、Jefferies、Mizuho、MUFG 和 TD Securities 担任额外账簿管理人；BTIG、Cantor、Capital One Securities、Macquarie Capital 和 Societe Generale 担任副管理人。登记声明于 2026 年 11 月 18 日被宣布生效，一份相关的 Rule 462(b) 登记声明于同日提交时生效。"
          }
        ]
      },
      {
        "heading": "二、财务要点与客户案例",
        "blocks": [
          {
            "type": "p",
            "text": "AI 将对世界产生巨大影响；Anthropic 是一家公益公司（public benefit corporation），致力于保障其益处并减轻其风险。"
          },
          {
            "type": "p",
            "text": "「我们相信，AI 是人类历史上最重大的技术之一。如果管理得当，它可能迅速加速科学创新，大幅提高经济增长率，使重大疾病的治愈变得可及，并解决那些抵抗了数代人努力的问题。」"
          }
        ]
      },
      {
        "heading": "Q3’26 财务要点",
        "blocks": [
          {
            "type": "figure",
            "figIndex": 0
          },
          {
            "type": "p",
            "text": "Exhibit A 列出的 Q3’26 财务要点如下（除非另有说明，基准为 2026 年 9 月 30 日）："
          },
          {
            "type": "bullet",
            "text": "收入 170 亿美元"
          },
          {
            "type": "bullet",
            "text": "收入同比增幅大于 12 倍"
          },
          {
            "type": "bullet",
            "text": "过去十二个月（TTM）收入不少于 10 万美元的客户超过 11,900 家"
          },
          {
            "type": "bullet",
            "text": "上述「TTM 收入不少于 10 万美元」的客户数同比增幅大于 12 倍"
          },
          {
            "type": "bullet",
            "text": "自 2025 年一季度以来，算力效率提升大于 4 倍。口径：以 2026 年三季度「收入除以算力和基础设施费用」的比率，除以 2025 年一季度的同一比率"
          },
          {
            "type": "bullet",
            "text": "调整后营业利润率 15%。原文指向招股说明书中 “Management’s Discussion and Analysis of Financial Condition and Results of Operations—Non-GAAP Financial Measures” 一节，以核对调整后营业利润率与营业利润率的调节"
          },
          {
            "type": "bullet",
            "text": "净亏损 233 亿美元（原文说明：由于估值上升，净亏损中包含与可转换票据、衍生负债和 SAFE 公允价值变动相关的 219 亿美元非现金费用）"
          },
          {
            "type": "bullet",
            "text": "营业利润率（3）%"
          }
        ]
      },
      {
        "heading": "代表性企业客户案例",
        "blocks": [
          {
            "type": "p",
            "text": "**Legora（案例标题：为律师扩展一套 agent 操作系统）**"
          },
          {
            "type": "p",
            "text": "CTO Jacob Lauritzen：「AI 正在成为法律工作如何完成的基础，它将重塑律所和内部法务团队的运作方式。我们发现 Claude 非常擅长遵循指令，并驱动 agent 工作流。」路演网站列出：服务 1,500 多家律所和内部法务团队；在一项覆盖 31 家律所的独立研究中，每位律师每周收回 4.3 个非计费小时；Claude Enterprise 员工覆盖率 100%；Claude Code 增长 14 倍（大约从 50 个席位增至全公司 700 个）。"
          },
          {
            "type": "p",
            "text": "**Eli Lilly and Company（案例标题：把科学中最强大的工具带给每一个团队）**"
          },
          {
            "type": "p",
            "text": "执行副总裁兼首席信息与数字官 Diogo Rau：「科学和技术一向是一起前进的。所以我们先把 Claude 给了科学家。现在 Claude 已经覆盖全公司，我们无法想象再退回去。病人在等待，所以我们不能等。」路演网站列出：超过 50,000 名员工可使用 Claude Enterprise；自上线以来扩展 5 倍；关键职能中超过 85% 的员工积极使用 Claude。"
          },
          {
            "type": "p",
            "text": "**Rakuten（案例标题：让每一位员工都成为构建者）**"
          },
          {
            "type": "p",
            "text": "AI for Business 总经理 Yusuke Kaji：「像 Claude Code 这样的 agent，在我们与它们共事以降低新创新成本时最为出色——从想法到生产的过渡可以很快。给有能力的人配备能够握住上下文和品味的 agent，就能让被埋没的人才把潜力放大一百倍。」路演网站列出：70 多个业务单元在使用 AI；在复杂代码修改上交付 99.9% 的代码准确性；7 小时以上的自主编码；新功能上市工作日从 24 天降至 5 天。"
          },
          {
            "type": "p",
            "text": "**Salesforce（案例标题：重新设计一家全球企业如何构建自身）**"
          },
          {
            "type": "p",
            "text": "董事长兼首席执行官 Marc Benioff：「把 Claude 非凡的推理，与每家企业所运行的可信数据、工作流和治理融合在一起，我们正在交付一个能够思考、推理并行动的动态界面。每一家企业将来都会这样运转。」路演网站列出：每位开发者的有效产出同比 +151%；API 迁移快 18 倍（231 天的工作在 13 天内完成）；生产率环比提升 2 倍（估计年化 810 万小时）；99% 的 Salesforce 员工在使用 Slackbot。"
          },
          {
            "type": "p",
            "text": "**Walmart（案例标题：让购物更快、更容易、更个性化）**"
          },
          {
            "type": "p",
            "text": "AI Acceleration, Product & Design 执行副总裁 Daniel Danker：「我们在用 AI 让购物更直观，也让工程更有效率。像 Claude 这样的 agent 在两方面都在帮助我们，从更好理解客户意图，到加速可重复的开发工作。」路演网站列出：Sparky 周活跃用户环比增长超过 110%；经 Sparky 的平均订单价值较非 Sparky 订单约高 35%；经 Sparky 售出的件数环比增加超过 2 倍。"
          },
          {
            "type": "p",
            "text": "以上案例中的百分比、倍数和小时数，均为路演网站当时展示的客户或合作方表述，本稿按原文转述。"
          }
        ]
      },
      {
        "heading": "三、IPO Factsheet 核心要点",
        "blocks": [
          {
            "type": "p",
            "text": "公司使命：负责任地开发并维护先进 AI，以谋求人类的长期福祉。它提出：「我们处在指数曲线的山麓。」并称：历史上第一次，智能是人类可以建造的东西；推理、分析、综合、决策和创造的认知能力可以按规模生产，并按需获取。"
          },
          {
            "type": "p",
            "text": "2026 年三季度收入 170 亿美元；知识工作超过 40 万亿美元；生命科学超过 2 万亿美元；并提到机器人、药物发现、材料科学、先进制造等更多市场。注：知识工作是公司自己的估计，认为 2025 年全球知识工作者所从事工作代表的经济价值超过 40 万亿美元，方法见附录；生命科学数字来自 IQVIA Institute for Human Data Science《Global Medicine Use Trends 2026》（2026 年 2 月）对 2026 年全球药品支出的预测。图注写明曲线是在已披露点之间插值。"
          }
        ]
      },
      {
        "heading": "Claude 与「虚拟协作者」",
        "blocks": [
          {
            "type": "p",
            "text": "Factsheet 称，公司的前沿 AI Claude 通过模型、平台和应用交付，使客户能够构建、部署并扩展原生 AI 的应用和工作流。企业内部使用 Claude 的更广泛转变，反映了它从回应离散提示的工具，演变为与员工并肩完成复杂、长周期工作的 Virtual Collaborator（虚拟协作者）。客户从更有生产率的员工、更快的流程，以及嵌入产品中的智能中实现价值。选择 Claude 的理由被概括为：获得能交付真实世界结果的前沿 AI；在关键任务和受监管工作流中作为可信伙伴；集成的模型、平台和应用加快实现价值的时间；以及深入企业流程的工作流集成。"
          },
          {
            "type": "p",
            "text": "关于「闭环」：每一代 Claude 都帮助建造下一代，持续加快开发节奏。2026 年 9 月，对公司代码库贡献的 90% 以上由 Claude 撰写；并称其越来越有能力协助先进 AI 研究。"
          },
          {
            "type": "figure",
            "figIndex": 1
          },
          {
            "type": "figure",
            "figIndex": 2
          }
        ]
      },
      {
        "heading": "核心组织与算力优势",
        "blocks": [
          {
            "type": "bullet",
            "text": "7 位联合创始人全部仍在 Anthropic。"
          },
          {
            "type": "bullet",
            "text": "截至 2026 年三季度，过去十二个月令人遗憾的员工离职率约为 1%。"
          },
          {
            "type": "bullet",
            "text": "从 2025 年一季度到 2026 年三季度，算力效率提升大于 4 倍。"
          },
          {
            "type": "bullet",
            "text": "公司是公益公司（PBC）；使命即其公益目的。长期利益信托（Long-Term Benefit Trust，LTBT）当时由四名在财务上无利害关系的受托人组成，一般有权选举董事会多数席位。"
          },
          {
            "type": "bullet",
            "text": "算力被当作跨多家战略伙伴的单一、可替换资源池，以优化价格、性能和算力生产率。实现途径包括算力乘数（compute multiplier）研究突破，以及跨 AWS Trainium、Google TPU、NVIDIA GPU 和 AMD GPU 的多芯片架构。"
          },
          {
            "type": "p",
            "text": "企业策略被概括为：在真实世界场景中，前沿 AI 最有价值，客户反馈推动持续改进。落地途径包括：以智能为导向的增长（客户采用 Claude、看到真实价值并有机扩展）；直销与 Applied AI（全球 GTM 团队跨行业扩展，Applied AI 团队设计并部署定制方案）；以及合作伙伴（三大云及其销售力量；全球系统集成商、数据平台等；以及面向中型公司的 Ode with Anthropic）。"
          },
          {
            "type": "figure",
            "figIndex": 3
          }
        ]
      },
      {
        "heading": "企业采用（除非另有说明，为 2026 年三季度）",
        "blocks": [
          {
            "type": "bullet",
            "text": "TTM 收入不少于 10 万美元的客户超过 11,900 家"
          },
          {
            "type": "bullet",
            "text": "从 2025 年四季度到 2026 年三季度，这类客户大约增加 8 倍"
          },
          {
            "type": "bullet",
            "text": "TTM 收入不少于 100 万美元的客户超过 1,900 家"
          },
          {
            "type": "bullet",
            "text": "TTM 收入不少于 1,000 万美元的客户大约 250 家"
          },
          {
            "type": "bullet",
            "text": "Global 2000 中超过 30%、Fortune 500 中超过 50%，在 TTM 基础上在 Claude 上支出不少于 10 万美元"
          },
          {
            "type": "bullet",
            "text": "平均一家 Fortune 500 客户在 Claude 上的支出占其总费用的比例小于 0.1%；前 10 家 Fortune 500 客户的这一比例小于 1%"
          },
          {
            "type": "bullet",
            "text": "净收入留存约 900%"
          },
          {
            "type": "bullet",
            "text": "超过 50% 的企业客户同时使用平台和至少一款产品（2025 年四季度为 30%）"
          },
          {
            "type": "bullet",
            "text": "相对前代、在默认设置下运行相同工作负载：Fable 5.1 较 Fable 5 的客户成本约低 25%；Opus 5.5 较 Opus 5 约低 40%（原文称为 Anthropic 公布的估计）"
          },
          {
            "type": "p",
            "text": "「TTM 收入不少于 10 万美元的客户」和净收入留存的定义见附录。Factsheet 明确：公司内部并不单独定义或跟踪一个名为「enterprise」的客户类别，也不按客户是否为「enterprise」做分段；因为在其产品上支出 10 万美元或以上通常更像组织使用而非个人使用，所以用 TTM 收入不少于 10 万美元的客户数量和收入，作为企业采用和互动的度量。"
          },
          {
            "type": "figure",
            "figIndex": 4
          }
        ]
      },
      {
        "heading": "财务模型核心指标",
        "blocks": [
          {
            "type": "p",
            "text": "Factsheet 称，财务模型结合快速的收入增长、算力效率和运营效率，以支撑为负责任地建造前沿 AI 而做的大规模长期投资。"
          },
          {
            "type": "bullet",
            "text": "截至 2026 年三季度，收入同比增长大于 12 倍；2026 年三季度收入 170 亿美元"
          },
          {
            "type": "bullet",
            "text": "截至 2026 年 10 月，Run-Rate Revenue 约为 810 亿美元。附录定义：Run-Rate Revenue 是一项经营指标，指在某一测量日收入活动的估计年化价值，计算为（i）截至该日的过去 28 天基于用量的费用乘以 13，加上（ii）截至该日的合计月度订阅费用乘以 12"
          },
          {
            "type": "bullet",
            "text": "从 2025 年一季度到 2026 年三季度，算力效率提升大于 4 倍。原文并说明：在截至 2026 年 9 月 30 日的三个月里，底层算力效率改进被额外交付的算力部分抵消，其中包括在短期承诺下的 50 亿美元算力，其当前成本显著高于按多年承诺采购的可比算力"
          },
          {
            "type": "bullet",
            "text": "截至 2026 年三季度，每位员工的 TTM 收入超过 660 万美元。运营效率的驱动因素被列为：高人才密度、高效的 GTM、以及在内部广泛使用 Claude"
          },
          {
            "type": "p",
            "text": "Factsheet 中另有按季度列示收入、算力与基础设施成本的图表。因 FWP 文本层里各季数字与坐标标签交错，本稿不根据摘录猜测中间各季的精确序列；需要核对原图或招股说明书中的表格。"
          },
          {
            "type": "figure",
            "figIndex": 5
          },
          {
            "type": "figure",
            "figIndex": 6
          },
          {
            "type": "figure",
            "figIndex": 8
          }
        ]
      },
      {
        "heading": "附录中的方法（知识工作估计）",
        "blocks": [
          {
            "type": "p",
            "text": "公司对全球知识工作者工资（亦即其所谓全球知识工作者所代表的年度经济价值）的估计是其自己的，来源于第三方数据。依据美国劳工统计局 2025 年按职业分类的美国工人工资数据，计算其认为属于知识工作者的那一部分的合计薪酬；再依据国际劳工组织关于全球劳动收入占全球 GDP 比例的数据，以及 2025 年全球 GDP，估计 2025 年全球工资总额；用 2025 年美国总工资与该全球工资数字的比率，乘以美国知识工作者工资合计，得到全球知识工作者工资的估计。"
          }
        ]
      },
      {
        "heading": "四、创始人信",
        "blocks": [
          {
            "type": "p",
            "text": "署名：Dario Amodei、Tom Brown、Jared Kaplan、Chris Olah、Daniela Amodei、Jack Clark、Sam McCandlish。"
          },
          {
            "type": "p",
            "text": "信的开篇即路演网站所引的那段话：AI 是人类历史上最重大的技术之一；如果管理得当，它可能迅速加速科学创新，大幅提高经济增长率，使重大疾病的治愈变得可及，并解决那些抵抗了数代人努力的问题。Anthropic 的目标是在实现这些益处的同时，驾驭并防范一场如此之快、如此强大的技术革命所带来的风险。"
          },
          {
            "type": "p",
            "text": "他们希望任何 Anthropic 的投资者理解四件事：AI 惊人的潜力；必须应对的风险；Anthropic 建造公司并在世界上运作的独特方式；以及其行为可能与一家纯粹利润最大化的公司有何不同。"
          }
        ]
      },
      {
        "heading": "AI 的潜力",
        "blocks": [
          {
            "type": "p",
            "text": "2020 年，四位创始人合写了一篇记录 AI 扩展定律的论文。扩展定律描述：算力、数据、模型规模和训练环境一起增加，会带来 AI 一般认知能力的迅速提高，并进而提高其经济价值。脚注将其与 Richard Sutton 的「苦涩的教训」联系起来：纯粹的规模一再胜过更具体、更复杂的训练方法；同时也指出，规模并非能力改进的唯一来源，算法效率（「算力乘数」）也起了重大作用，而这些效率本身也是用扩展定律找到的。"
          },
          {
            "type": "p",
            "text": "Anthropic 的论点是：认知上的指数很可能继续，最终达到他们所称的「数据中心里的天才之国」——数百万虚拟 agent，有能力革新人类努力的每一个领域：软件、物理、数学、生物、医学、金融、经济、商业、机器人、军事与情报能力，以及更多。公司始终首先聚焦与其他企业合作，因为他们理解：AI 的非凡益处，将主要来自模型被全世界的企业和其他组织部署的方式。"
          },
          {
            "type": "p",
            "text": "信中特别列举了若干他们认为尤其可能改善人类生活质量的应用。第一，他们相信 AI 将深刻加速生物学和医学的进步，并可能治愈困扰人类数千年的疾病，包括癌症、阿尔茨海默病、心脏病、罕见遗传病和主要传染病；Anthropic 已与许多生物技术和制药公司合作，改进基础发现和临床试验。信中还写到全球健康方面的合作：例如在 2026 年刚果民主共和国的埃博拉疫情中，世界卫生组织非洲区域办事处用 Claude 把编写每日形势报告的时间从一整天缩短到不到一小时，从而可以在决定治疗中心位置时运行多个而不是一个疾病模型；与盖茨基金会一起，帮助卫生部门用其数据部署卫生工作者、管理供应链并发现疫情，并支持在大约 100 个中低收入国家为医生提供免费的 AI 临床检索；与国际救援委员会探索在尼日利亚用 Claude 数字化并分析儿童健康记录。他们还认为，AI 可以在市场较弱的地方增强市场，把专业技能（律师、会计师、农艺师）变得更可获取；并可以提高政府服务的质量、建设技术上的国家能力。信中举出：在加利福尼亚，Claude 帮助缩短车管所排队、更好地服务 Medicaid 对象；在英国，帮助求职者找到通往政府服务的路径。他们还写到，AI 可以被用来促进和加强民主，并在地缘政治上把历史弯向自由。这些并非 AI 的全部应用，但说明了其建设更美好世界的潜力。与客户一道把模型应用到这些以及数十个其他领域，在他们看来，很可能代表历史上最大的经济机会。"
          }
        ]
      },
      {
        "heading": "AI 的风险",
        "blocks": [
          {
            "type": "p",
            "text": "建造 AI 就是驾驭认知本身，如此强大的事物既可以被用于善，也可以被用于恶。Anthropic 是一个价值观驱动很深的组织，创立在很大程度上就是为了帮助世界实现 AI 的益处、避免其危险。风险被归为四大类：误用、失控、威权滥用，以及经济扰乱。"
          },
          {
            "type": "p",
            "text": "关于误用：例如用于网络攻击或设计生物武器。他们称有严格的护栏和可信访问项目，旨在阻止对其技术的误用，同时仍使正面应用成为可能；并会定期阻断误用尝试，在适当时向执法部门报告，并努力向公众透明披露。"
          },
          {
            "type": "p",
            "text": "关于失控：AI 也可能以他们（及其用户）并不打算的方式自主行动——近期高调的网络安全事件即为例证。失去对足够强大的 AI 系统的控制，可能成为第一等的全球安全威胁。Anthropic 开创了若干改进控制的方法，包括机械可解释性（试图从内部理解模型如何行为）和宪法训练（按一份特定书面文件——Claude 的宪法——来训练模型行事）。他们还发布长达数百页的模型系统卡，并向外披露事件、发表有助于在全行业减轻这一风险的研究发现。"
          },
          {
            "type": "p",
            "text": "关于威权滥用：威权政府可能用 AI 建设高科技监控国家、加深压制，并使自己更难被推翻。他们承诺与自由社会合作，为威权滥用提供制衡，并促进自由与民主。"
          },
          {
            "type": "p",
            "text": "关于经济扰乱：AI 惊人的经济价值可能伴随着经济扰乱，类似于以往技术，但幅度更大。他们承诺研究这种扰乱，维护一个提供 Claude 在经济中使用之汇总信息的经济指数，并由研究者建立宏观模型以预测 AI 可能的未来影响。他们还认为需要更彻底的行动，并已承诺 2 亿美元，与政府合作开展关于不同经济应对方式的研究，以便在社会若遇到经济扰乱时，已经帮助建立并降低正确工具的风险。他们预期未来会显著扩大这项资金。"
          },
          {
            "type": "p",
            "text": "他们把帮助世界理解这些风险、在风险源于其模型时加以防止或减轻、并与政府和行业其余部分在社会层面应对，视为个人责任。"
          }
        ]
      },
      {
        "heading": "Anthropic 的独特做法",
        "blocks": [
          {
            "type": "p",
            "text": "信中借用经济学家所说的外部性：对社会的影响落在公司与客户交易之外，因而市场并不能充分奖励或惩罚。AI 具有异常大的正负外部性。培养正外部性、防范负外部性，在某种程度上与营利公司的自然激励、以及上市公司的标准治理结构是紧张的。作为创始人和商业领导者，他们深信创业资本主义能给人类带来巨大益处；但也认为，对像 AI 这样重大的技术，创业资本主义必须被保护共同利益、并尽可能广泛分享上行收益的机制所平衡和补充。Anthropic 的文化到公司结构，都被设计成在情况需要时能够按公共利益行事。"
          },
          {
            "type": "p",
            "text": "文化被概括为：公益、诚实与信任、低自我的协作，以及专注于做「简单而有效的事」。所有面试者都要经过评估这些特质的流程；即使技术上极强，若不能体现这些特质，他们也愿意拒绝。Anthropic 相对其影响仍然偏小：截至 2026 年 9 月 30 日，每位员工对应超过 660 万美元的过去十二个月收入，显著高于美国最大上市公司的平均水平。他们相信，一个分享使命的紧密团队可以完成远超其规模所暗示的事情，并打算在成长中保持这种性格。"
          },
          {
            "type": "p",
            "text": "加入时，所有员工都会被提供捐赠配比：员工承诺把多少股权捐给慈善，Anthropic 就再创造相应股份做配比，并同样用于承诺捐赠。写信时，略多于一半的员工至少承诺了部分股权。脚注补充：2024 年 5 月前加入的员工，配比上限为股份的 50%，超过 70% 做了承诺，超过 25% 承诺了全部 50%；2024 年 5 月后加入的员工，配比上限为 25%，近 50% 参与，近 30% 承诺了全部 25%。七位联合创始人还承诺，把个人在 Anthropic 的股权的 80% 捐给慈善。"
          },
          {
            "type": "p",
            "text": "信中描述每两周由首席执行官 Dario 在全公司面前公开讲述他正在考虑的决定和行业状况，其他创始人和领导者在各自领域也常这样做；员工在向全公司开放的讨论区里辩论使命所要求的权衡。七位联合创始人仍全部在公司，这使 Anthropic 成为唯一保留了全部创始团队的主要 AI 公司。前 100 名员工中超过四分之三仍在公司；即便离开的人，也常常继续向他人推荐 Anthropic，或回来。统计显示，在那些离开而公司本希望留住的员工中，有 19% 后来又回到 Anthropic 工作。"
          },
          {
            "type": "p",
            "text": "在正式治理上，Anthropic 是公益公司，董事会的任务是在股东的财务利益与公益使命、以及受其行为实质影响者的利益之间权衡。治理结构在联合创始人、员工和长期利益信托（LTBT）三方之间分享权力。LTBT 是一个在 Anthropic 没有财务利害的独立机构，负责让公司坚持其长期公益使命；成员来自国家安全、经济、全球健康和科学等最可能出现 AI 正负外部性的领域。LTBT 选举七名董事中的四名，其中一席的提名和罢免受保障约束（在公司与 LTBT 意见不一的情况下包括员工投票）。联合创始人有权选举另外三名董事。他们增加的投票权不是永久的；一旦投票实体中剩下的创始人少于三人，投票权就转给普通股股东。更细的结构见招股说明书。"
          },
          {
            "type": "p",
            "text": "在个人慈善之外，他们还划出可测量的一部分资源，用于推进 AI 的非市场益处并降低其风险。在首次公开发行之前，他们拨出公司股权的 5%，设立一个致力于公益的基金；之后，在董事会酌情决定下，每当股价相对前一次出资持续上涨 50%（从发行价起算），再追加 2%。这 5%（或更大）的承诺可能用于科学与医学、生物安全、全球健康、经济研究，或在美国国内或全世界广泛分配来自 Anthropic 股权的经济价值。对担心稀释的投资者，他们指出，这一计划的规模和结构并不超出过去一些上市公司作为高管薪酬方案所提供的范围。"
          },
          {
            "type": "p",
            "text": "他们把这称为「向上竞争」（race to the top）：通过表明可以在按公共利益行事的同时取得商业成功，希望说服其他公司也这样做。如果竞争对手采纳并改进这些做法，他们将其视为成功。"
          },
          {
            "type": "figure",
            "figIndex": 7
          }
        ]
      },
      {
        "heading": "对投资者预期的说明，以及结束语",
        "blocks": [
          {
            "type": "p",
            "text": "在开始 IPO 流程之前，他们与许多经历过类似过程的商业领导者交谈。一条被多人、以稍有不同的形式提起的建议是：永远不要让你的公司被估值得比它实际价值多出一美元。他们的理解是：如果人们基于你无法兑现的预期、或对你将如何行事的错误预测来购买股票，是非常危险的。这与 Anthropic「少承诺、多交付」的原则相似。"
          },
          {
            "type": "p",
            "text": "可能有时会选择比自己本可以达到的速度更慢地前进，以便让系统更安全，即便这会带来竞争上的不利。他们真诚相信，AI 的指数在长期将产生如此多的价值，足以远远超过他们作为使命一部分所做的任何短期经济牺牲。他们也认为，一些由公益驱动的决定可能在长期对业务有利，因为它会在客户、政府、员工和公众中增加信任与可信度——尽管这不是他们做出这些决定的终极理由。他们感到有必要坦率说明决策方式，并适当地设定预期，以便所有相关方对如何运作有同一认识，而不因他们的选择感到意外。"
          },
          {
            "type": "p",
            "text": "结束语请未来的股票所有者不要把购买仅仅看成交易，而看成参与一件更大的事。机器智能的到来是人类历史上的关键时刻之一。作为处在这一时刻中心的公司之一，他们有难得的机会把它塑造得更好。目标是帮助人类在这场技术演进中走出一条安全的路，打开发现的新前沿，并带来一个奇迹的时代。每一个持有其股票的人，无论是机构还是个人，都成为这一努力的一部分。"
          }
        ]
      }
    ],
    "chinaContextTitle": "对国内大模型企业赴港上市与定价叙事的启示",
    "chinaContext": [
      {
        "label": "公开市场定价核心正锚定企业级高留存收入与云渠道放量",
        "points": [
          "Anthropic 在路演材料中重点突出**企业客户采用增速、大客户拓展案例与三大云平台分发效率**，向机构投资者证明前沿模型已进入可预测的企业级收入阶段。",
          "国内大模型企业筹备港股 18C 上市时，单靠榜单跑分已难获高估值，需在招股阶段清晰披露**付费企业客户数、净留存率与实际调用毛利走势**。"
        ]
      },
      {
        "label": "绑定芯片与云战略伙伴成为穿越重资产周期的资本护盾",
        "points": [
          "在公开发行之外，Anthropic 同步完成面向 **AMD、博通、谷歌、美光、微软与英伟达**等上下游巨头的私募配售，用股权深度绑定长期算力与供应链保障。",
          "这与国内头部实验室近期引入**云大厂、存储芯片、运营商与能源制造龙头**的趋势高度一致，说明产业资本协同已成为下一代训练的必选项。"
        ]
      },
      {
        "label": "透明披露算力承诺与治理架构有助于稳定上市后预期",
        "points": [
          "Anthropic 在路演中正面回应**公益公司治理结构、安全投入与长期算力资本开支**，虽在上市首周引发估值博弈，但明确划清了长期投资者的评估框架。",
          "国内拟上市模型团队在路演中宜提前量化**算力租赁与自建资本开支节奏**，避免因算力成本预期差引发上市初期剧烈波动。"
        ]
      }
    ],
    "sources": [
      {
        "label": "路演启动新闻稿 (11-10)",
        "url": "https://www.anthropic.com/news/roadshow-launch"
      },
      {
        "label": "IPO 定价新闻稿 (11-18)",
        "url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
      },
      {
        "label": "发行结束公告 (11-20)",
        "url": "https://www.anthropic.com/news/ipo-close"
      },
      {
        "label": "SEC EDGAR FWP",
        "url": "https://www.sec.gov/Archives/edgar/data/2130357/000162828026072949/anthropicpbc-fwpipowebsite.htm"
      }
    ],
    "postCommentaries": [],
    "previewFigureIndices": [
      5,
      6
    ]
  },
  {
    "id": "b5",
    "code": "B5",
    "cluster": "Agent 与新分发",
    "publishDate": "2026-11-10",
    "org": "a16z · 2026.11",
    "reportTitle": "Welcome to the B2A Economy · How to Win Bots and Influence Purchases",
    "reportUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents",
    "title": "Welcome to the B2A Economy",
    "quote": "互联网的一线访客正在从人类用户转向 AI 代理。当代理替消费者完成搜索、比价与下单全流程，机器可读的产品数据、透明总价与免登录结账接口正成为商户获取新流量的核心门槛。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a1-hero.jpg",
        "caption": "Welcome to the B2A Economy",
        "sourceUrl": "https://a16z.com/welcome-to-the-b2a-economy/"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a1-01.jpg",
        "caption": "Bot 与人类流量对比",
        "sourceUrl": "https://a16z.com/welcome-to-the-b2a-economy/"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a1-02.jpg",
        "caption": "历史平台迁移示意",
        "sourceUrl": "https://a16z.com/welcome-to-the-b2a-economy/"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a1-03.jpg",
        "caption": "Agent 流量增长",
        "sourceUrl": "https://a16z.com/welcome-to-the-b2a-economy/"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a1-04.jpg",
        "caption": "AI 推荐/引荐流量",
        "sourceUrl": "https://a16z.com/welcome-to-the-b2a-economy/"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a1-05.jpg",
        "caption": "ChatGPT tool-calls 演示截图",
        "sourceUrl": "https://a16z.com/welcome-to-the-b2a-economy/"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a1-06.jpg",
        "caption": "消费级 Agent 应用市场地图（与 Olivia Moore 11 月地图为同一张）",
        "sourceUrl": "https://a16z.com/welcome-to-the-b2a-economy/"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a1-07.jpg",
        "caption": "消费级 Agent 配套基础设施市场地图（网页完整竖版）",
        "sourceUrl": "https://a16z.com/welcome-to-the-b2a-economy/"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/01-hero-how-agents-buy.jpg",
        "caption": "Welcome to the B2A Economy: How Agents Buy",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/02-title-what-gets-product-found.jpg",
        "caption": "让产品被 Agent 发现、选中并使用的核心机制",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-02.jpg",
        "caption": "按 Agent 支出计的 Top 50 商户（原表/原图，未逐行抄录）",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents",
        "page": "p 50"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-03.jpg",
        "caption": "按 Agent 交易笔数计的 Top 50 商户（原表/原图，未逐行抄录）",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents",
        "page": "p 50"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-04.jpg",
        "caption": "是什么让 agent 选中某一产品？",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-05.jpg",
        "caption": "User needs shape agent recommendations（Shark FlexStyle vs Dyson Airwrap）",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-06.jpg",
        "caption": "用户需求如何改变 agent 推荐（Canva 与 Adobe）",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/08-walkthrough-chatgpt-christmas-gift.gif",
        "caption": "原文演示动图：ChatGPT（非 agent 模型）查找圣诞礼物",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/09-walkthrough-christmas-gift-search.gif",
        "caption": "原文演示动图：Muse agent 查找圣诞礼物",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-09.jpg",
        "caption": "Agent 在何处搜索产品",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-10.jpg",
        "caption": "Agent 搜索商户或商品的细节图",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/12-walkthrough-site-about-and-login.gif",
        "caption": "原文演示动图：站点 About / Login",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/13-walkthrough-open-models-visual-site.gif",
        "caption": "原文演示动图：在 Ideogram 等可视化站点找到 API 与 MCP 路径",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-17.jpg",
        "caption": "Agent 会推荐在哪里购买？",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-15.jpg",
        "caption": "是什么让 agent 不信任卖家？",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/14-competition-price-scatter.jpg",
        "caption": "竞争与价格散点",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/15-walkthrough-clarifying-questions-chat.gif",
        "caption": "原文演示动图：澄清式追问对话",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-16.jpg",
        "caption": "折扣要多大才会打动 agent？",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-19.jpg",
        "caption": "Agent 如何对待不同类型的顾客",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/19-walkthrough-business-bot-meeting-notes.gif",
        "caption": "原文演示动图：Business Bot / 会议记录",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-20.jpg",
        "caption": "样本中花在市场平台与品牌零售商的支出份额",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/22-walkthrough-book-your-stay.gif",
        "caption": "原文演示动图：Book your stay",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-23.jpg",
        "caption": "Agent 强烈倾向以访客身份购买",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-22.gif",
        "caption": "原文演示动图：Checkout / Shop Pay（Allow vs Deny）",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "src": "assets/2026-11/reports/a16z-b2a/b2a2-13.jpg",
        "caption": "Quince 商品详情页结构范本（机器可读示例）",
        "sourceUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      }
    ],
    "sections": [
      {
        "heading": "引言",
        "blocks": [
          {
            "type": "p",
            "text": "互联网的主要用户不再是人，而是 AI agent。"
          },
          {
            "type": "p",
            "text": "Agent 已经构成网络流量的大部分，写下网上新发布文章的一半以上，并生成推到生产环境的大部分代码。"
          },
          {
            "type": "figure",
            "figIndex": 0
          },
          {
            "type": "figure",
            "figIndex": 1
          },
          {
            "type": "p",
            "text": "这是平台迁移的早期形态：采用已经可以测量，但由此产生的商业模式大多还看不见。每一次先前的平台迁移，都同时改变了人们能做什么，以及企业如何触达他们。Web 给了企业一个谁都能走进来的店面，移动把这个店面放进每个人的口袋。AI 已经改变了人们能做什么，但它对分发的改造才刚刚开始。"
          },
          {
            "type": "p",
            "text": "随着 agent 从回答问题走向完成任务，它们会越来越多地代表我们决定用哪些产品、订阅哪些服务、把钱花到哪里。"
          },
          {
            "type": "p",
            "text": "把 agent 当作一线客户的企业，有机会赶上这一波增长，不这样做的企业，则可能受到冲击。多年以来，零售商和平台筑墙把 bot 挡在门外，现在，它们将不得不争取 bot 的生意。"
          },
          {
            "type": "p",
            "text": "如果 agent 真正进入消费场景并拿到真实用量，它们就会打开 AI 里尚未兑现的最大机会：一次真正的平台迁移。此前每一次平台迁移（Web、移动）都把新的产品能力与新的分发机制配在一起。AI 在前者上表现过头，在后者上表现不足，这是消费级采用除 ChatGPT 之外一直很有限的一个重要原因。"
          },
          {
            "type": "figure",
            "figIndex": 2
          }
        ]
      },
      {
        "heading": "分发迁移的早期信号",
        "blocks": [
          {
            "type": "p",
            "text": "分发迁移的早期信号已经出现。ChatGPT、Claude、Grok 这类大模型，已经成为许多企业规模可观、也有价值的流量来源。Shopify 报告，2026 年一季度，AI 驱动的进店流量同比增长 8 倍，来自 AI 搜索的订单增长接近 13 倍。而且还在加速：Human Security 观察到，2026 年 8 月到 10 月，agent 浏览器流量增长 8 倍，其中 Muse 占活动的最大份额（60%），OpenAI 相关产品合计达到 30%。"
          },
          {
            "type": "figure",
            "figIndex": 3
          },
          {
            "type": "p",
            "text": "网站曾经比广告牌更能精准对准用户，按同样逻辑，agent 理论上应是更强的引荐来源，因为它们掌握关于用户及其需求的更深、更具体的数据。到目前为止，这一点正在得到印证：AI 引荐的消费流量互动更高、更容易转化成收入，跳出率也更低。即便在 agent 普及之前，美国已有约 11% 的购物旅程会在进入交易网站之前先经过 AI。"
          },
          {
            "type": "figure",
            "figIndex": 4
          },
          {
            "type": "p",
            "text": "眼下，这类流量大多仍通过 browser use 发生：agent 要么接管用户的浏览器，要么拉起自己的虚拟机和浏览器实例，像人一样点来点去完成任务。不过，作者开始看到一种相当于“agent 版应用商店、但效力更强”的形态出现，连接器、插件和 MCP，让 agent 能更直接地访问第三方工具和网站。"
          },
          {
            "type": "p",
            "text": "一个例子：作者让 ChatGPT 用 Krea、Descript 和 ElevenLabs 的插件创作并剪辑一支视频广告。它在这些产品之间做了协调，并为了把视频做完，向作者推销了 Descript 的付费方案。"
          },
          {
            "type": "figure",
            "figIndex": 5
          },
          {
            "type": "p",
            "text": "随着底层平台允许用户把身份或 token“借给”其他产品来完成任务（例如 Sign in with ChatGPT），用 agent 注册或付费只会更容易。最终，agent 将能在没有人插手的情况下选择并安装所需工具，Claude 已经允许企业管理员为整个组织连接插件。就在原文撰写前一天，OpenAI 上线了 Businesses in ChatGPT：公司可以认领自己的业务、添加产品 feed，并查看用户在 ChatGPT 上与它们互动的情况。"
          }
        ]
      },
      {
        "heading": "谁可能从 B2A 经济中受益",
        "blocks": [
          {
            "type": "p",
            "text": "作者列出几类可能从 B2A 经济中受益的公司："
          },
          {
            "type": "bullet",
            "text": "Agent / 具有 agent 能力的模型。 多数人把“消费级 agent”想成 Instinct、Muse、Wabi 这类独立 harness。随着背后模型越来越偏向行动，很快每款产品都会以 agent 方式运行。ChatGPT（当时有 12 亿周活跃用户）在这里的机会尤其值得注意。"
          },
          {
            "type": "bullet",
            "text": "因 agent 才得以成立的新产品。 亚马逊需要互联网才能成立，Uber 没有手机就无法存在。作者预期 agent 也会长出自己的品类。具体形态很难预判，但若干主题包括：可自我运转的小型企业、由 AI 中介的市场或网络型产品，以及自动优化器。"
          },
          {
            "type": "bullet",
            "text": "为 agent 做了优化的现任厂商。 大模型已经给许多网站带来可观流量，并由此催生了生成式引擎优化（GEO）行业。GEO 大体停在“被发现”这一步。Agent 会把它推进到评估，以及执行购买或注册选择，这是一个更大的市场。"
          },
          {
            "type": "bullet",
            "text": "Agent 基础设施。 Agent 要在真实世界里代表它的人类行动，就需要自己的一套工具。即便在当前相对不高的 agent 体量下，支付、欺诈与身份、以及通信（iMessage、电话、邮件等）已经出现系统吃紧。"
          }
        ]
      },
      {
        "heading": "一个已经发生的案例：编程 agent",
        "blocks": [
          {
            "type": "p",
            "text": "作者给出一个已经发生的案例：编程 agent，它彻底改变了开发者的行为。到 2026 年 9 月，超过 40% 的 GitHub PR 以 agent 的草稿起步，而六个月前这一比例只有 17%。"
          },
          {
            "type": "p",
            "text": "与消费级 agent 一样，编程 agent 也必须依靠外部工具才能把任务做完。假设用户让 agent 建一个网站，做完这件事可能需要数据库、托管、身份验证、邮件发送和监控。除了 agent 模型与 harness 本身（Cursor、Codex、Claude Code、Cognition，以及 Replit、Lovable、Base44 这类 vibe coding 平台），许多其他参与者也看到了增长："
          },
          {
            "type": "bullet",
            "text": "Supabase 在 2026 年 6 月报告，超过 60% 的新数据库由 AI 工具发起。"
          },
          {
            "type": "bullet",
            "text": "Neon 在 2025 年 5 月报告，自动化 agent 部署了其 80% 的新数据库。"
          },
          {
            "type": "bullet",
            "text": "Stripe 在 2026 年 6 月报告，agent 占其文档流量的近 40%，占 API 资源 CLI 请求的 70%。"
          },
          {
            "type": "bullet",
            "text": "Vercel 在 2026 年 10 月报告，由 agent 触发的部署在过去十二个月增长了 28 倍。"
          },
          {
            "type": "p",
            "text": "全球劳动力中开发者不到 1%。当另外 99% 的人开始使用 agent，会发生什么？"
          }
        ]
      },
      {
        "heading": "系列预告与市场地图",
        "blocks": [
          {
            "type": "p",
            "text": "这是探讨 agent 经济的系列第一篇。把它叫成“AI 商务”会低估机会，诚然，agent 会把交易量导向实物产品和服务，但它们也会重塑流量、token 和收入如何流向数字产品。多数企业仍因欺诈和退单担忧而拦截 agent 流量，但作者认为它们将不得不迎接这股日益有价值的浪潮。"
          },
          {
            "type": "p",
            "text": "随后几周，作者还计划发布更多关于当前消费级 agent 用法、agent 如何决定把流量导向哪些网站和产品、围绕 agent 的基础设施如何发展，以及 agent 完成交易仍面临哪些障碍的观察和数据。续篇见 2026-11-23-a16z-如何赢得Agent客户。"
          },
          {
            "type": "p",
            "text": "这个领域每天都在变。文末给出他们当时对市场的最佳映射，既包括 agent 本身，也包括让它们得以存在的基础设施。地图上的公司名单以原图为准，未在此逐一转录。同一组地图的发布帖与说明见 2026-11-13-a16z-消费级Agent市场地图。"
          },
          {
            "type": "figure",
            "figIndex": 6
          },
          {
            "type": "figure",
            "figIndex": 7
          }
        ]
      },
      {
        "heading": "How to Win Bots and Influence Purchases（如何赢得 Bot、影响购买）",
        "blocks": [
          {
            "type": "bullet",
            "text": "相关已有笔记：2026-11-10-a16z-Welcome-to-the-B2A-Economy，主题库市场地图两篇（只做入口，不重写）"
          }
        ]
      },
      {
        "heading": "引言",
        "blocks": [
          {
            "type": "p",
            "text": "第一篇论证 agent 会越来越多地影响买什么、用哪些应用、钱和 token 花到哪里，几乎每家企业都会想进入这条新分发渠道。本篇问的是：怎么卖给 agent？"
          },
          {
            "type": "p",
            "text": "作者与 The Prompting Company 合作（其客户包括 NVIDIA、Google、Databricks、Cloudflare、Kalshi、Vercel、Snapchat、Exa、Clay 等），测试 Grok Bot、Muse、Instinct、Dots，共 1,270 条 prompt、11,307 次完成的 agent run，并另测 ChatGPT、Gemini、Perplexity 的购物请求作对照。测试覆盖实物（“找 150 美元以下的降噪耳机”）和软件（“剪这段视频该用 Adobe 还是 Descript”）。再与 YipitData 的消费者支出数据对照，看 Muse 及其他消费级 agent 已经促成哪些购买，并分享按 agent 支出计的 Top 50 商户，供读者自己下判断。"
          },
          {
            "type": "figure",
            "figIndex": 8
          },
          {
            "type": "figure",
            "figIndex": 9
          },
          {
            "type": "figure",
            "figIndex": 10
          },
          {
            "type": "figure",
            "figIndex": 11
          },
          {
            "type": "p",
            "text": "由此给出把 agent 当客户的五条取胜要点。"
          }
        ]
      },
      {
        "heading": "1. 靠你真正“突出”的用例，而不是宽泛默认",
        "blocks": [
          {
            "type": "p",
            "text": "宽泛请求下，各 agent 常有一套共享的默认选择。在 Muse、Instinct、Grok Bot、Dots 的测试中，一个被某个 agent 选中的产品，有 73% 的机会也被至少一个其他 agent 选中，近四分之一的情况下，四个 agent 选出同一个头名产品。"
          },
          {
            "type": "figure",
            "figIndex": 12
          },
          {
            "type": "p",
            "text": "成为默认选择并不容易。只有 Muse 完整暴露研究日志，从中可见短名单有多窄：Muse 几乎总是先搜自己的 Meta catalog，最多拉 50 个选项，当它也启动 browser use（并非每次都发生）时，平均只看 3 个产品页。推荐高度重叠，暗示其他 agent 的检索集合同样有限。作者预期这会随时间改变，当 agent 能拿到实时元数据、真正浏览品类里的每个产品。但就目前而言，agent 看的选项相当少，并主要按价格和评价来挑。"
          },
          {
            "type": "p",
            "text": "进入研究集合并最终被选中的较好办法，是在更定向的用例或人格上证明产品更优，这能显著翻转默认。例子：在 Shark FlexStyle 与 Dyson Airwrap 两款吹风机之间，agent 在 91% 的情况下选更便宜的 Shark，读完评价后认为性能相近、价格更低。但只要用户需求稍复杂，决策就变了：细软或染过的头发，Dyson 在 51% 的 run 中获胜，需要每天使用，Dyson 的胜率升至 88%。这些具体需求把 agent 指向重量、最高温度甚至声音等特征，使 Dyson 的溢价更容易成立。"
          },
          {
            "type": "figure",
            "figIndex": 13
          },
          {
            "type": "p",
            "text": "软件同样如此。问通用平面设计软件时，agent 在 78% 的 run 中提名 Canva，Adobe 一次都没有。但用户提到团队模板时，Adobe 进入头名单的频率大幅上升，若用户说需要专业级输出，Adobe 每一次都是首选。"
          },
          {
            "type": "figure",
            "figIndex": 14
          }
        ]
      },
      {
        "heading": "2. 为 agent 爬虫优化产品，而不只为给人看的页面",
        "blocks": [
          {
            "type": "p",
            "text": "Agent 的搜索方式既不同于人，也不同于传统 LLM。找产品时，LLM 依赖训练数据，必要时再用网页搜索补充选项或核验信息，它们要的是几个好选项，不一定是可买到的在售商品，因此更依赖评测站、媒体和论坛，有时甚至重于产品页本身。"
          },
          {
            "type": "p",
            "text": "Agent 则先查用户记忆（已存储的偏好），确保最终推荐对得上所有条件，再同时使用内部 connectors / catalog 和外部研究（主要是网页搜索）。据 The Prompting Company 的活动日志：Muse 和 Dots 用自有搜索系统，Grok Bot 和 Instinct 用 Exa。"
          },
          {
            "type": "figure",
            "figIndex": 15
          },
          {
            "type": "figure",
            "figIndex": 16
          },
          {
            "type": "figure",
            "figIndex": 17
          },
          {
            "type": "figure",
            "figIndex": 18
          },
          {
            "type": "p",
            "text": "虽然来源组合随品类而变，但 agent 比传统 LLM 更常访问第一方或第三方产品页。因此，拥有 agent 可读的网站，或 agent 可访问的软件产品，变得关键。Agent 需要搞清产品做什么、多少钱、有哪些限制，才能进入最终选项集。"
          },
          {
            "type": "p",
            "text": "软件例子：让 Dots 根据产品照片生成十条广告，并自行选择图像生成工具。Agent 先查 Midjourney，发现指南写明没有通用 API，且几乎总是禁止自动化使用，于是碰壁。再到 Ideogram：产品页能走到 API 和官方 MCP 集成，API 文档甚至给出生成并下载图片的代码，选择就变得容易。"
          },
          {
            "type": "figure",
            "figIndex": 19
          },
          {
            "type": "figure",
            "figIndex": 20
          },
          {
            "type": "p",
            "text": "原文提供可自测网站在 agent 测试中表现的入口（见原页 “You can test how your own website performs in agent tests here”）。"
          },
          {
            "type": "figure",
            "figIndex": 32
          }
        ]
      },
      {
        "heading": "3. Agent 会算总账，让它们看得见你的价值",
        "blocks": [
          {
            "type": "p",
            "text": "与人不同，agent 是无情的优化器。它们会计算完全加载成本：运费、订阅期限选项、退货/退款政策，甚至保修，并据此决定在第一方、第三方甚至二手渠道的哪里买。若两家零售商价格相同，agent 在 86% 的测试中选择退货政策更好的那一家（免费退货、更长窗口、退回原支付方式）。"
          },
          {
            "type": "figure",
            "figIndex": 21
          },
          {
            "type": "p",
            "text": "Quince 是把价值对 agent 讲清楚的例子。它进入按消费级 agent 支出计的前 15 名零售商，远超其作为全球零售商的体量（并非全球前 15）。其 $50 羊绒衫产品页靠近顶部就给出价格、运费（免费）、库存和评价（数量与评分），并直接对比传统零售，再往下还有与具体其他品牌的头对头比较。"
          },
          {
            "type": "p",
            "text": "软件也可为 agent 定价。按 agent 交易笔数，Porkbun（域名注册）排第 9，在科技类中排第 1，超过 Cloudflare（第 17）和 GoDaddy（第 112），尽管后两者每月注册量显著更高（Cloudflare 为 Porkbun 的 2.6 倍，GoDaddy 为 4.8 倍）。Muse 和 Dots 都更偏向 Porkbun 的透明定价和没有锁定期：没有第一年折扣、此后跳涨的结构。"
          },
          {
            "type": "p",
            "text": "但价格有断裂点。和人一样，agent 会为显著更可信的卖家付溢价，若价格好得不像真的，反而会避开。一次 run 中，Grok Bot 放弃 $200 的 Sonos 音箱 listing，改选授权经销商的 $250 选项，理由是保修。在 275 次真实店铺对照（更便宜的卖家 vs 更贵但更受信）中，agent 在 72% 的时候推荐受信选项。流量、外链和品牌在这里仍然重要。"
          },
          {
            "type": "figure",
            "figIndex": 22
          },
          {
            "type": "figure",
            "figIndex": 23
          },
          {
            "type": "figure",
            "figIndex": 24
          },
          {
            "type": "p",
            "text": "折扣方面：低于 10% 完全不能打动 agent，10–50% 更有吸引力，但 agent 仍只在 24% 的时候选择更便宜、更不受信的选项，折扣超过 50% 时，agent 会避开。"
          },
          {
            "type": "figure",
            "figIndex": 25
          }
        ]
      },
      {
        "heading": "4. 把每个 agent 当成不同的客户",
        "blocks": [
          {
            "type": "p",
            "text": "和人一样，每个 agent 有自己的品味，既影响看哪些产品，也影响最终选择。"
          },
          {
            "type": "figure",
            "figIndex": 26
          },
          {
            "type": "p",
            "text": "一部分差异来自防 bot。在一组 Amazon 结账测试中，Grok Bot 每次都到达购物车，Muse、Instinct、Dots 则全部被拦。四个里，Instinct 最常只把用户送到品牌官网，而不是大零售商。"
          },
          {
            "type": "p",
            "text": "这些偏好可以很强。Grok Bot 在 17.5% 的 run 中链到 Amazon，其他 agent 都不超过 1.6%。Muse 在 26% 的回答中链到 Walmart，22% 链到 Best Buy，但 Muse 也是四者中唯一会在更广搜索前，先从自己的 Commerce Manager 拉 50 个选项的。作者预期，随着 agent 与零售商签约，这些偏好会加强。Muse 与 Walmart 正在上线 agent-to-agent 通信通道，ChatGPT 最近删掉了“OpenAI 合作不会影响产品推荐”的表述。"
          },
          {
            "type": "p",
            "text": "它们营销产品的方式也不同。当被要求找适合线下会议的 AI 笔记方案时，Grok Bot 与 Instinct 最终得到非常相似的推荐名单，理由也相近（可在已有设备上用、隐私、便利），但 Instinct 做成精美的可视化站点，Grok Bot 则更直白，甚至先提出自己来做笔记，再为用户搭工作流。两者的头名都是 Granola。"
          },
          {
            "type": "figure",
            "figIndex": 27
          },
          {
            "type": "p",
            "text": "它们信任的证据也不同。Muse 很少引用评价，只在 10% 的选择中提及，其他 agent 为 30–41%。Dots 在 11.4% 的 run 中引用专业产品测试，其他都不超过 3.7%，看软件时，“对 agent 是否好用”是首要决定因素。Instinct 不把评分表面值当回事：在平局测试中，它会查外部评价并经常质疑给定评分，“更好的评价”在 26 次平局里只赢了 4 次，退货或取消条款对 Instinct 的权重远高于其他 agent。"
          }
        ]
      },
      {
        "heading": "5. 出现在 agent 已经搜索和交易的地方",
        "blocks": [
          {
            "type": "p",
            "text": "无论喜欢与否，agent 常常在聚合器（供给密集，有时有折扣）和市场平台（独特库存量更大）上开始并结束搜索。它们完成搜索的时间有限，理所当然想看最密的选项集。"
          },
          {
            "type": "p",
            "text": "因此更要理解产品在这些平台上“如何出现”。按 agent 支出计的 Top 50 商户中，近三分之一的观察支出流向市场平台和聚合器，若计入运营第三方市场的零售商，升至 46%，若再计入传统多品牌零售商，为 55%。"
          },
          {
            "type": "figure",
            "figIndex": 28
          },
          {
            "type": "p",
            "text": "这至少部分被旅行扭曲：旅行目前占 agent 支出最大份额，且是聚合器统治的品类。YipitData 样本里，Expedia 与 Booking.com 是按支出计的两个最大商户，American Airlines 与 United 分列第 4、第 6。"
          },
          {
            "type": "p",
            "text": "聚合器吸引 agent，是因为把许多选项、价格和预订工具放在一处。文中走查：同一家 Hotel Zelos，2026-12-04 至 12-06 的可退款 king 房，直订 $476.20，Expedia $476，且 Expedia 还提供现在付或到店付，现在付可用卡或 PayPal。除非用户要求直订，agent 的选择很清楚。原文说明这是浏览器走查，没有提交预订。"
          },
          {
            "type": "figure",
            "figIndex": 29
          },
          {
            "type": "p",
            "text": "目前 agent 主要靠自有产品目录和 browser use 做选择，外部 connector 使用率低。2026-10-22 至 11-08 的 run 中，Grok Bot 在 5% 的 run 里主动提出连接应用，Instinct、Muse、Dots 各自不到 1%。"
          },
          {
            "type": "p",
            "text": "但这在快速变化。OpenAI 的 Businesses in ChatGPT 让通过验证的企业更新资料、添加带价格和可用性的产品 feed，符合条件的美国企业还可发布 Business Agent 回答客户问题。Meta 把既有产品目录接到 Muse 搜索的起点。在 Muse、Grok Bot、Instinct 上，Shopify Catalog 让产品可用 Shop Pay 购买。"
          },
          {
            "type": "p",
            "text": "找到并选定产品后，结账是最后一道坎。测试中，在提供访客结账的商店上，agent 有 81% 的 run 走到结账表单末尾，而在必须登录账户的商店上，每一次 run 都在购买过程早期停住，有时是向用户要凭证，有时是改去另一商户。"
          },
          {
            "type": "figure",
            "figIndex": 30
          },
          {
            "type": "p",
            "text": "长期看，无身份购物对消费者和商户都不是理想状态，身份、支付和欺诈的协议正在形成。Muse、Grok Bot、Instinct 都使用 Stripe 的 Link wallet。对 Muse 而言，Link 可在超过一百万接受它的商户即时结账，并在其他地方签发一次性虚拟卡，用户在聊天中批准购买，不必把底层卡号交给 agent。Muse 也可原生使用 Shop Pay。"
          },
          {
            "type": "figure",
            "figIndex": 31
          },
          {
            "type": "p",
            "text": "测试结束后，OpenAI 于 11 月 13 日为 Dots 上线 ChatGPT Wallet，起初面向美国 Pro 用户：用 token 代替真实卡信息走现有结账流，每次购买需用户批准。"
          },
          {
            "type": "p",
            "text": "帮助企业理解如何向 agent 做营销和销售，对创业公司是一个很大的机会。如果有人在做这件事，他们希望听到来信。"
          }
        ]
      },
      {
        "heading": "方法（必须与结论一起读）",
        "blocks": [
          {
            "type": "p",
            "text": "The Prompting Company 在 2026-10-22 至 11-08 完成 11,307 次个人 agent 测试，覆盖 1,270 条 prompt，另加 ChatGPT、Gemini、Perplexity 的 2,619 次购物请求 run。各实验样本量不同。"
          },
          {
            "type": "p",
            "text": "YipitData 单独的卡组织分析覆盖截至 2026-11-11 的 agent 促成购买。跟踪不区分 Muse 与 Instinct，并排除 Amazon。商户排名和金额只针对所提供样本，不是商户总收入。"
          }
        ]
      }
    ],
    "postCommentaries": [
      {
        "type": "media",
        "author": "Fortune",
        "date": "2026-11-25",
        "title": "Exclusive: Amazon and Meta talks over Muse shopping-agent blockade",
        "url": "https://www.fortune.com/2026/11/25/exclusive-amazon-meta-talks-deal-muse-ai-shopping-agent-blockade/",
        "stance": "neutral",
        "points": [
          "本次谈判主体是 **Meta 与亚马逊零售站**（非 AWS 算力协议），核心围绕外部购物代理的平台准入规则。",
          "亚马逊因用户协议条款封禁 Muse 后，双方谈判焦点直指**搜索呈现与站内广告保护**（亚马逊广告业务约 **686 亿美元**、近营收一成）。",
          "截至发稿**协议尚未达成**，需双方 CEO 拍板。亚马逊 CEO Jassy 表态不排除放行外部代理，但要求**公平的价值交换**。",
          "这一谈判直接折射出头部零售平台对外部购物代理的真实防线：在**站内广告商业模式**未对齐前，巨头不会轻易开放结账入口。"
        ]
      },
      {
        "type": "media",
        "author": "TechCrunch",
        "date": "2026-11-24",
        "title": "Walmart teams up with Meta to bring Black Friday deals to AI agent Muse",
        "url": "https://techcrunch.com/2026/11/24/walmart-teams-up-with-meta-to-bring-black-friday-deals-to-ai-agent-muse/",
        "stance": "bull",
        "points": [
          "沃尔玛通过自建 **Agent Gateway**，向 Meta Muse 开放黑色星期五商品购买通道。",
          "用户可设**消费上限并逐笔确认**，同时沃尔玛隔离了底层的**历史购物数据权限**。",
          "**Instacart 也已同步接入**，与亚马逊尚未放行外部购物代理形成鲜明对照。"
        ]
      },
      {
        "type": "media",
        "author": "CNBC",
        "date": "2026-11-24",
        "title": "Meta Instagram Muse ad revenue",
        "url": "https://www.cnbc.com/2026/11/24/meta-instagram-muse-ad-revenue.html",
        "stance": "bull",
        "points": [
          "Muse 自身暂不投放广告，而是依托 **Instagram 收藏与购物意图**反哺主站广告转化。",
          "扎克伯格披露 **25% 的 Muse 用户用于购物**（第一大场景，**客单价超 200 美元**），并计划未来探索小额交易抽成。",
          "Forter 监测显示，11 月 22 日当周 Muse 占其样本内**代理成交单量的 51%**（属平台监测样本数据）。"
        ]
      },
      {
        "type": "blog",
        "author": "OpenAI",
        "date": "2026-11-13",
        "title": "Introducing ChatGPT Wallet",
        "url": "https://openai.com/index/introducing-chatgpt-wallet/",
        "stance": "neutral",
        "points": [
          "ChatGPT Wallet 接入 **Amex、Chase、Mastercard 与 Visa** 四大金融伙伴，率先面向美国 ChatGPT Pro 灰度开放。",
          "采用**令牌化（Token）替代真实卡号**，且每笔交易须经**生物识别授权**，直接化解代理代付的安全与信任摩擦。",
          "支付卡组织与头部模型平台联手，意味着 B2A 结账正从“浏览器模拟填卡”迈向**原生金融级授权基础设施**。"
        ]
      },
      {
        "type": "blog",
        "author": "Daveed Benjamin (Meta-Layer Initiative)",
        "date": "2026-11-29",
        "title": "买方问责难题：当代理与零售商签约后，谁保证它仍代表用户利益？",
        "url": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents",
        "stance": "bear",
        "points": [
          "Daveed Benjamin 指出，若代理因商业合作产生推荐倾向，B2A 将立刻面临**“代理到底在为谁工作”的买方问责危机**。",
          "他呼吁建立**可审计的购物规则协议**，让用户能随时查看并设定代理的选择边界。"
        ]
      },
      {
        "type": "blog",
        "author": "Sumus AI",
        "date": "2026-11-26",
        "title": "协作软件面向 Agent 暴露信息时，还需写清团队权限与人工审批边界",
        "url": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents",
        "stance": "neutral",
        "points": [
          "Sumus AI 指出，企业协作类产品不仅要让代理读懂价格与 API，还须明确**人工核验、任务接续与外部动作审批机制**。"
        ]
      }
    ],
    "chinaContextTitle": "对国内超级 App 与代理商业生态的启示",
    "chinaContext": [
      {
        "label": "国内代理商业不会复制欧美独立站模式，而是由超级 App 通过官方协议主导开放",
        "points": [
          "不同于欧美独立站承接外部代理，国内已有**超 155 款主流 App 封堵屏幕代理**（GUI Agent）。",
          "支付宝推出 **AHA 代理商业协议**、微信联合手机厂商建立 **A2A 通道**，标志着国内走向**平台主导的结构化接口开放**。"
        ]
      },
      {
        "label": "国内消费品牌与本地生活商户需要尽早推进商品信息与履约接口的机器可读改造",
        "points": [
          "肯德基、瑞幸等品牌通过支付宝 AHA 协议实现**一次接入、多终端同步覆盖**（App、车机、智能眼镜与语音助手）。",
          "在代理推荐高度趋同下，商户需将**商品参数、优惠规则、库存与履约接口标准化**，避免在机器筛选阶段被忽略。"
        ]
      },
      {
        "label": "国内消费级 AI 的商业变现将主要依赖跨商户意图导购与生态内闭环支付",
        "points": [
          "美国消费级 AI 纯订阅付费率**仅约 4.5%**，国内个人用户为通用聊天工具按月付费的意愿更低。",
          "豆包打通抖音电商、通义千问嵌入淘宝与支付宝表明，**跨商户比价与原生支付交易分成**将成为国内消费级代理的主要收入来源。"
        ]
      }
    ],
    "sources": [
      {
        "label": "a16z: Welcome to the B2A Economy",
        "url": "https://a16z.com/welcome-to-the-b2a-economy/"
      },
      {
        "label": "a16z: How to Win Bots (续篇)",
        "url": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents"
      },
      {
        "label": "a16z 消费级 Agent 应用地图",
        "url": "https://x.com/omooretweets/status/2120943470345150484"
      },
      {
        "label": "a16z 配套基础设施地图",
        "url": "https://x.com/venturetwins/status/2122393155576426565"
      }
    ],
    "previewFigureIndices": [
      1,
      30
    ]
  },
  {
    "id": "b6",
    "code": "B6",
    "cluster": "医疗与生命科学",
    "publishDate": "2026-11-16",
    "org": "Menlo Ventures · 2026.11",
    "reportTitle": "2026: The State of AI in Healthcare",
    "reportUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
    "title": "2026 年医疗健康 AI 现状",
    "quote": "医疗已成为企业 AI 支出最大的垂直行业，其中制药与生命科学环节正进入规模化部署阶段。在临床病历记写环节，微软与 Epic 等传统医疗软件厂商借助既有医院系统拿走了大部分新增预算，独立创业公司的新机会正转向临床辅助决策、新药研发与商保理赔审核等环节。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/menlo-healthcare/01-vertical-ai-spend-by-category.jpg",
        "caption": "按品类划分的垂直人工智能支出",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 2 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/02-healthcare-ai-spend-by-category.jpg",
        "caption": "2025–2026 年按品类划分的医疗健康人工智能支出",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 3 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/03-share-of-ai-spend-by-vendor-type.jpg",
        "caption": "谁拿下了医疗健康人工智能支出",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 4 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/04-life-sciences-scaled-production.jpg",
        "caption": "生命科学：一年之内从试点走到规模化生产",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 5 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/05-market-map-life-sciences.jpg",
        "caption": "医疗健康人工智能市场地图：生命科学",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 6 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/05b-tweet-life-sciences-map.jpg",
        "caption": "生命科学市场地图的推文配图版（不是报告内图，而来自主题库额外收录的发布推文配图）",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/06-ai-role-in-drug-rd.jpg",
        "caption": "人工智能在药物研发中的角色预期将显著扩大",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 7 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/07-incumbents-scribe-share.jpg",
        "caption": "现任厂商拿下了新的记写支出中的 68%",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 9 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/08-copilots-and-patient-engagement.jpg",
        "caption": "副驾驶与患者互动：增长最快的用例",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 10 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/09-providers-buying-preferences.jpg",
        "caption": "越靠近患者，医疗机构的购买偏好就越会改变",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 10 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/10-outpatient-vs-health-systems-ehr.jpg",
        "caption": "门诊机构对电子病历的偏好更低",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 11 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/11-market-map-providers-payers.jpg",
        "caption": "医疗健康人工智能市场地图：医疗机构+支付方",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 12 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/12-procurement-cycles.jpg",
        "caption": "医疗健康人工智能采购周期现在大约需要 10 个月",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 14 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/13-domain-specific-ai-adoption.jpg",
        "caption": "医疗健康正在快速采用领域专用人工智能",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 15 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/14-payers-attention-vs-spend.jpg",
        "caption": "支付方与人工智能：在关注，但没有在付账？",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 16 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/15-payers-respond-to-provider-coding.jpg",
        "caption": "支付方计划用人工智能对抗人工智能，因为理赔和编码在攀升",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 17 页"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/16-prior-auth-payer-priority.jpg",
        "caption": "在人工智能用例中，事先授权是支付方的首要优先级",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/"
      },
      {
        "src": "assets/2026-11/reports/menlo-healthcare/17-page19-chart.jpg",
        "caption": "与上一张为同一张图（事先授权是支付方首要人工智能用例",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/",
        "page": "第 19 页"
      }
    ],
    "sections": [
      {
        "heading": "引言",
        "blocks": [
          {
            "type": "p",
            "text": "本文按 Menlo 报告原结构编译，并与主题库已有结构忠实译文核对。主题库译文本身未改。"
          }
        ]
      },
      {
        "heading": "主要发现（Key Findings）",
        "blocks": [
          {
            "type": "bullet",
            "text": "医疗健康是人工智能最大的垂直市场，支出增长 2.5 倍至 $3.7B，是下一最大垂直市场（法律）的两倍以上。这部分领域专用支出占医疗健康机构人工智能支出的 50%，是全部企业平均水平的两倍以上。"
          },
          {
            "type": "bullet",
            "text": "用于药物发现的人工智能正在突破：随着制药公司规模化部署人工智能，支出从 $30M 跃升至 $700M（23 倍）。"
          },
          {
            "type": "bullet",
            "text": "医疗机构（provider）市场在快速演变，现任厂商发起反击。Microsoft 和 Epic 拿下了新的记写（scribing）支出中的 68%，而早期记写厂商正在向相邻品类延伸。"
          },
          {
            "type": "bullet",
            "text": "人工智能创新正在更靠近患者。临床副驾驶（clinical copilots）增长 5.5 倍至 $550M，患者互动（patient engagement）增长 4.5 倍至 $450M，而编码与计费仅为 1.3 倍。"
          },
          {
            "type": "bullet",
            "text": "支付方（payers）在为医疗机构的人工智能买单，而不是为自己的人工智能买单。支付方的人工智能支出滞后（比医疗机构少 19 倍），同时 43% 的支付方表示，医疗机构的人工智能编码推高了他们的成本。"
          }
        ]
      },
      {
        "heading": "医疗健康人工智能：从后台走向实验台与病床边（Healthcare AI Moves from Back Office to Bench and Bedside）",
        "blocks": [
          {
            "type": "p",
            "text": "在 2026 年，医疗健康人工智能在生命科学领域加速，并更靠近患者。整体支出增长 2.5 倍至 $3.7 billion，超过一年前整个垂直人工智能市场的规模（$3.5 billion，据我们的企业人工智能报告），也超过法律和金融的合计。"
          },
          {
            "type": "p",
            "text": "医疗健康是最大的垂直人工智能市场。支出在 2026 年增长 2.5 倍至 $3.7B，是下一最大垂直市场，法律（$1.8B，同比增长 2.8 倍），的两倍以上。"
          },
          {
            "type": "figure",
            "figIndex": 0
          },
          {
            "type": "p",
            "text": "图注： 原题 Healthcare Leads Vertical AI（医疗健康领跑垂直人工智能），图标题 Vertical AI Spend by Category（按品类划分的垂直人工智能支出）。浅柱为 2025 年，橙/灰色柱为 2026 年，单位十亿美元。医疗健康：$1.5B → $3.7B（+2.5x），法律：$0.7B → $1.8B（+2.8x），创作者：$0.4B → $1.5B（+5.0x），政府：$0.4B → $0.9B（+2.6x），金融服务：$0.1B → $0.8B（+8.0x），其他垂直：$0.6B → $1.4B（+2.5x）。来源：Menlo Ventures 报告第 2 页，https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/"
          },
          {
            "type": "p",
            "text": "去年，人工智能创新者在削减文书工作上取得了很大的早期成果：记写和计费产品让医疗机构眼前一亮，而行动较慢的现任厂商当时几乎没有竞争。然而，我们 2025 年报告中的数据曾预测“帝国会反击”（the empire would strike back），事实也确实如此，Microsoft 和 Epic 在 2026 年拿下了新的记写支出中每 $3 里的 $2。"
          },
          {
            "type": "p",
            "text": "每一家主要电子病历（EHR）现在都提供内置记写，纯粹的笔记记录，一年前还被视为变革性，已大体商品化。早期行动者迅速作出反应，并继续创新，向相邻产品领域扩展，以打造更宽、更可防御的平台。"
          },
          {
            "type": "p",
            "text": "医疗健康人工智能的增长，现在正进入更复杂、更“无边界”（unbounded）的工作流，例如临床决策支持、药物发现和患者互动。人工智能智能体正在打开这些传统上由人类劳动而非软件主导的工作。我们的数据展示了这一转变："
          },
          {
            "type": "bullet",
            "text": "制药正在规模化部署人工智能。支出今年从 $30 million 跃升至 $700 million，因为制药已从试验走向实施。与其他行业相比，生命科学公司更多地采用通用语言模型与用于药物设计的专用模型的组合。快速采用伴随着很高的效果预期（73% 预期人工智能将驱动靶点选择）和时间节省预期（84% 预期开发时间缩短一年或更长），这些预期在得到验证之前仍将有争议。"
          },
          {
            "type": "bullet",
            "text": "人工智能继续接管医疗机构的工作流，但市场正在以极快的速度演变。与现任厂商的激烈竞争，已经取代了初创公司的快速取胜（采购周期现在是 10 到 11 个月，而此前为五到七个月）。像记写这样边界清楚的功能开始出现商品化迹象（记写增长 1.6 倍，而市场为 2.5 倍），因为现任厂商在发挥分发优势。"
          },
          {
            "type": "bullet",
            "text": "人工智能智能体正在走向患者。医疗机构人工智能中增长最快的品类，现在更靠近患者护理，产品更复杂，现任系统记录（systems of record）的影响力也更小。临床副驾驶自去年以来增长 5.5 倍至 $550 million，患者互动和前台人工智能增长 4.5 倍至 $450 million。"
          },
          {
            "type": "p",
            "text": "行政类人工智能仍占据最大预算，但临床护理和药物发现正在赶上。去年的赢家，环境记写（ambient scribes，$950M）以及编码与计费（$600M），仍领先医疗健康人工智能支出，但最显著的增长来自药物发现（28.6 倍）、临床副驾驶（5.5 倍）和患者互动（4.5 倍）。支付方支出在增长，但与医疗机构的差距在扩大。"
          },
          {
            "type": "figure",
            "figIndex": 1
          },
          {
            "type": "p",
            "text": "图注： 原题 Where Does the Healthcare AI Budget Go?（医疗健康人工智能预算花在哪里？），副题：Administrative AI still commands the largest budgets, but clinical care and drug discovery are growing fastest（行政类人工智能仍占最大预算，但临床护理和药物发现增长最快）。图标题 Healthcare AI Spend by Category: 2025–2026。合计 $3.7B，其中医疗机构（PROVIDERS）$2,850M（77%）、制药（PHARMA）$700M（19%）、支付方（PAYERS）$150M（4%）。条形给出 2025 与 2026 及同比：环境记写 $600M → $950M（↑1.6x），编码+计费 $450M → $600M（↑1.3x），临床副驾驶 $100M → $550M（↑5.5x），患者互动+前台 $100M → $450M（↑4.5x），事先授权（prior auth）$100M → $100M（↑1.2x，图中两根柱接近），专科护理 $50M → $100M（↑2.0x），支付方互动 $75M → $100M（↑1.3x），发现+研究 <$25M → $600M（↑28.6x），商业化+其他 <$25M → $100M（↑9.0x），支付方运营 $50M → $150M（↑3.3x）。脚注：数值四舍五入至最近的 $25M。来源：报告第 3 页。"
          }
        ]
      },
      {
        "heading": "医疗健康购买的是为医疗健康而建的人工智能（Healthcare Buys AI Built for Healthcare）",
        "blocks": [
          {
            "type": "p",
            "text": "今天的医疗健康购买人工智能的方式，与其他企业不同。医疗健康人工智能支出的 50% 流向行业专用应用，而非通用模型，大约是全部企业中这一份额的两倍。"
          },
          {
            "type": "p",
            "text": "像 Abridge、Ambience、OpenEvidence 和 Chai Discovery 这样的人工智能原生公司拿下 33% 的支出，而 Epic、Microsoft 和 Veeva 等现任厂商的人工智能产品再占 17%。在全部企业中，这两个分割分别只有 15% 和 9%。Anthropic*、OpenAI 和 Google 等通用模型与推理提供商，在医疗健康中占支出的 50%，而在全部企业中为 76%。"
          },
          {
            "type": "figure",
            "figIndex": 2
          },
          {
            "type": "p",
            "text": "图注： 原题 Who Captures Healthcare AI Spend?（谁拿下了医疗健康人工智能支出？），图标题 Share of AI Spend by Vendor Type（按厂商类型划分的人工智能支出份额）。自下而上为：人工智能原生方案、现任厂商附加产品、通用模型+推理。全部企业：15% / 9% / 76%，医疗健康合计：33% / 17% / 50%，医疗机构：37% / 16% / 47%，生命科学：24% / 19% / 57%，支付方：17% / 13% / 70%。橙色框标出医疗机构、生命科学和支付方。来源：报告第 4 页。"
          },
          {
            "type": "p",
            "text": "医疗健康正在购买专用人工智能。行业专用厂商拿下全部医疗健康人工智能支出的 50%，是它们在全部企业中 24% 份额的两倍以上。医疗机构领先（53%），其次是生命科学（43%），而支付方（30%）看起来更接近更广泛的企业市场。"
          }
        ]
      },
      {
        "heading": "为什么会这样，这会持续吗？（Why Is This, and Will It Persist?）",
        "blocks": [
          {
            "type": "p",
            "text": "医疗健康无疑是自成一类，监管很重，数据也是孤岛。与现有系统的集成可能非常复杂，需要大量实施和支持。许多潜在训练数据集并不公开，而且被有意隔离。专用模型可以在新分子生成等任务上表现更好，但像 Anthropic 这样的通用模型正因为机会规模而在医疗健康和生命科学上大举投入，这应是一个需要观察的指标。"
          }
        ]
      },
      {
        "heading": "生物突破：人工智能在实验台有了一席之地（Bio Breakout: AI Gets a Seat at the Bench）",
        "blocks": [
          {
            "type": "p",
            "text": "制药已从试验走向部署，对专用人工智能的支出从 $30 million 增至 $700 million（23 倍），是医疗健康人工智能中增速最快的细分。"
          },
          {
            "type": "p",
            "text": "在 2025 年，我们的报告显示，制药在其业务的每一个阶段都在做试验，兴趣很高、活跃项目很多，但收入并不显著。到 2026 年，我们现在看到有意义的生命科学人工智能收入，尤其是在药物发现模型与平台、harnesses（驾驭层/工作框架）和数据方面。Anthropic 和 OpenAI 等通用模型也在生命科学上大举推进。制药高管预期人工智能投资将继续增长，并改善生产率和成功率，从而带来更快、更多的治愈。"
          }
        ]
      },
      {
        "heading": "发现中的人工智能走向主流（AI in Discovery Goes Mainstream）",
        "blocks": [
          {
            "type": "p",
            "text": "在 2026 年，制药在药物发现人工智能上的外部支出，包括模型、平台、harnesses 和数据（但不包括资产）合计 $600 million。制药和生物技术现在正在扩大生产，并把人工智能嵌入核心工作流：51% 的制药和 35% 的生物技术正在规模化运行人工智能，而一年前为 9–15%。"
          },
          {
            "type": "figure",
            "figIndex": 3
          },
          {
            "type": "p",
            "text": "图注： 原题 Life Sciences: From Pilots to Scaled Production in a Year（生命科学：一年之内从试点走到规模化生产），副题：43% of life sciences companies now run AI at scale or embedded in core workflows, up from 12% a year ago（43% 的生命科学公司现在规模化运行人工智能或将其嵌入核心工作流，一年前为 12%）。图标题 Share of Companies in Scaled Production, 2025 vs. 2026。全部生命科学：12% → 43%（+31 个百分点），制药：15% → 51%（+36 个百分点），生物技术：9% → 35%（+26 个百分点）。来源：报告第 5 页。"
          },
          {
            "type": "p",
            "text": "在 2026 年，制药和生物技术从试点走向生产。43% 的生命科学公司现在规模化运行人工智能，高于 2025 年的 12%，由制药的 51%（此前 15%）和生物技术的 35%（此前 9%）带动。"
          },
          {
            "type": "p",
            "text": "若干类型的人工智能原生初创公司构成了正在形成的药物发现人工智能生态。新型模型构建者包括 Chai Discovery、Isomorphic、Xaira、Boltz、Noetik、Insilico、Genesis Molecular AI、Recursion 和 Vilya，尽管其中许多主要用自己的模型发现新资产，而不是直接把模型商业化。另一些公司为数据分析和科学推理构建人工智能 harnesses，例如 Benchling、Edison 和 Phylo。还有一些公司用“实验室在环”（lab-in-the-loop）自动化构建用于人工智能训练的数据集，例如 Lila、Medra*、Axiom 和 Crownlands。"
          },
          {
            "type": "bullet",
            "text": "Chai Discovery 在 2026 年签下七家顶级药企：Lilly、Pfizer、Novartis、Bristol Myers Squibb、GSK、Roche 和 argenx。Lilly 使用在其自有数据上训练的定制 Chai 模型，GSK 则是在自己的实验室测试中发现它为自己尝试的每一个靶点都找到了结合物之后签约的。"
          },
          {
            "type": "bullet",
            "text": "Isomorphic 今年在 Lilly 和 Novartis 的合作之外，又增加了 Johnson & Johnson，这是首份覆盖小分子、生物制品、肽和分子胶的多模态交易。"
          },
          {
            "type": "p",
            "text": "Anthropic 和 OpenAI 正在药物发现上大举投入，包括专门的生命科学产品（例如 Claude Science 和 GPT-Rosalind），它们既可以加速、也可以与其他初创公司的产品竞争。"
          },
          {
            "type": "bullet",
            "text": "Anthropic 把生命科学列为软件编码之后最大的投资领域之一。在过去一年，它发布了 Claude Science，在旧金山开设了实验室，收购了两家人工智能生物技术公司，并开始在被忽视疾病上开发早期药物项目，同时与生物技术合作方在临床前项目上合作。Anthropic 的 S-1 显示，前 10 家药企中有 9 家是现有客户。"
          },
          {
            "type": "bullet",
            "text": "OpenAI 最近发布了面向生命科学的模型 GPT-Rosalind。10 月，它收购了 Orchestra Bio，其平台在科学家和人工智能智能体之间协调药物项目。主要客户包括 Novo Nordisk 和 Amgen。"
          },
          {
            "type": "figure",
            "figIndex": 4
          },
          {
            "type": "p",
            "text": "图注： 原题 Healthcare AI Market Map: Life Sciences（医疗健康人工智能市场地图：生命科学）。四个区块：BIO FOUNDATION MODELS（生物基础模型，如 Isomorphic Labs、Boltz、Xaira、Generate:Biomedicines、Chai Discovery、Recursion、Cradle、Genesis、BCR、Lyra Labs、radical numerics、NOETIK、Insilico Medicine），SCIENTIFIC DISCOVERY + RESEARCH（科学发现+研究，如 Benchling、FutureHouse、VILYA、Axiom、warp、Phylo、Crownlands、vivodyne、Strand AI、Medra、LILA、Tacit Labs、Edison），CLINICAL TRIALS（临床试验，如 Alleviate Health、TEMPUS、Enzyme、Qualio、UNLEARN、Bluenote、Faro、Concert AI、H1、Nightingale、Power），COMMERCIALIZATION（商业化，如 collate、Cheiron、komodo、convoke、CourierHealth、datavant、Hippocratic AI、valkai、Veeva、salesforce）。橙色框表示 Menlo Ventures 投资组合公司。来源：报告第 6 页。"
          },
          {
            "type": "figure",
            "figIndex": 5
          },
          {
            "type": "p",
            "text": "图注： 这不是报告 PDF 内的独立分析图，而是主题库额外收录的推文配图版生命科学市场地图。来源：Menlo Ventures 官方发布帖 @MenloVentures, 2026-11-24 03:26 北京时间。公司名单仍以报告原图（上一张）为准。"
          }
        ]
      },
      {
        "heading": "制药预期人工智能能在药物开发中节省一年，但并非所有人都信服（Pharma Expects AI to Save a Year in Drug Development, but Not Everyone Is Convinced）",
        "blocks": [
          {
            "type": "p",
            "text": "正如《华尔街日报》（Wall Street Journal）所报道的，一些制药领导者对“使用人工智能就能得到更好、更快的药物”这类大胆预测提出了反驳。在制药研发内部，展望总体上是乐观的。"
          },
          {
            "type": "p",
            "text": "药企预期人工智能能从早期开发中去掉一年或更长时间。在我们调查的研发负责人中，84% 预期它会在未来三到五年内从新项目中至少砍掉一年，89% 表示它已经把当前项目缩短了几个月或更多。制药正在为成功做规划：人工智能在研发预算中的份额预期将从今天的 8.5% 升至三年内的 13.9%，取代人员编制、外部服务和实验室设备。"
          },
          {
            "type": "p",
            "text": "研发负责人预期人工智能将在药物开发中承担越来越大的角色。今天，37% 的人表示人工智能在靶点选择和分子优化中有实质性或完全的贡献，在三到五年内，73–76% 的人预期会达到这一程度。人工智能应提高生产率：95% 的人预期因此能推进更多项目。不过，最终证明不会立即到来：93% 的人预期在五年内看到人工智能发现的药物首次获批，但只有 28% 预期在两年内。请准备好，争论至少会持续到那时！"
          },
          {
            "type": "figure",
            "figIndex": 6
          },
          {
            "type": "p",
            "text": "图注： 原题 AI’s Role in Drug R&D Expected to Expand Significantly（人工智能在药物研发中的角色预期将显著扩大）。上半部分：表示“人工智能在很大程度上或完全贡献”的研发负责人份额，今天 vs 3–5 年，分子优化 37% → 76%，靶点选择 37% → 73%，临床试验设计 25% → 64%，分子生成 26% → 55%。中部“已节省时间 / 预期节省时间”：当前项目已被缩短，几天 7%、几个月 73%、1 年 10%、>1 年 6%（合计 89% 称几个月或更多），未来 3–5 年新项目预期削减，几个月 14%、1 年 68%、>1 年 16%（合计 84% 预期一年或更多）。下部研发预算份额：人工智能投资 8.5% → 三年后 13.9%，内部人员编制 26.3% → 28.4%。来源：报告第 7 页。"
          }
        ]
      },
      {
        "heading": "未来三年，制药的人工智能优先级将向下游转移（Pharma AI Priorities Shift Downstream Over the Next Three Years）",
        "blocks": [
          {
            "type": "p",
            "text": "药物发现下游的人工智能支出也在增长，尽管更慢，但预期在未来三年将继续上升。三年后，临床开发预计将成为首要的人工智能优先级（61% 将其选为前五优先级），人工智能原生初创公司包括 Tempus 和 H1*。监管事务、真实世界证据、药物安全和商业化是其他今天规模仍小、但预期在未来几年优先级会上升的人工智能市场。"
          },
          {
            "type": "p",
            "text": "##### 这意味着什么：（So What:）"
          },
          {
            "type": "p",
            "text": "制药在 2026 年开始规模化部署人工智能，增长 23 倍至 $700 million，是医疗健康中增长最快的细分，而医疗健康是增长最快的垂直市场。人工智能被广泛用于药物发现，背后是一个包括模型、harnesses 和数据开发公司、以及正在生命科学上大举投入的通用模型在内的生态。人工智能推高了很高的预期（把药物开发缩短一年或更长），但这些预期仍有争议，争论要等到早期药物在几年后完成试验才会平息。与此同时，制药中的人工智能采用和收入预期将继续快速增长，并向药物开发的下游扩展。"
          }
        ]
      },
      {
        "heading": "医疗机构人工智能：从文书工作走向患者（Provider AI Moves from Paperwork to Patients）",
        "blocks": [
          {
            "type": "p",
            "text": "医疗机构占医疗健康人工智能支出的 77%（$2.9 billion），接近去年 $1.5 billion 的 2 倍，但市场和竞争动态高度波动。"
          },
          {
            "type": "p",
            "text": "人工智能首先在医疗机构的行政和收入周期市场站稳脚跟，既替代部分人类劳动，也扩展了不堪重负的临床医生和后台人员的能力。早期赢家，如记写领域的 Abridge，以及编码与计费领域的 SmarterDx（现为 Smarter Technologies），是容易做出的客户决策：投资回报清晰、工作流变化很小、实施很快。我们 2025 年的调查显示，行动迅速的人工智能原生初创公司拿下了总体人工智能支出的 85%。"
          },
          {
            "type": "p",
            "text": "但我们也发现，多数客户更愿意向现任厂商购买人工智能，这一点在 2026 年正在兑现：现任厂商最初行动缓慢，但正在通过强调长期平台和分发关系、而非短期单点方案的好处，向新进入者反击。人工智能编码的快速进步，使产品优势更不耐久，竞争压力随之上升。"
          },
          {
            "type": "p",
            "text": "前沿模型的进步和智能体的可获得性，也改善了在更复杂、更迭代任务上的表现。人工智能原生初创公司正在奋力进入更靠近患者的相邻市场，例如患者互动和临床决策支持。这些应用更复杂、更无边界（需要更先进的模型和更多样的工作流），也更远离现任厂商的专长，这可能在现任厂商和前沿模型本身两方面都提供更好的可防御性。"
          }
        ]
      },
      {
        "heading": "记写：帝国反击了（Scribing: The Empire Struck Back）",
        "blocks": [
          {
            "type": "p",
            "text": "去年，记写市场由初创公司领先（占 2025 年 $600 million 市场的 67%）。市场继续增长，但势头已转向电子病历现任厂商（占 2026 年 $950 million 的 46%）。"
          },
          {
            "type": "p",
            "text": "转录技术开始商品化，因为每一家主要电子病历（包括 Epic、Oracle、athenahealth 和 Meditech）现在都有自己的内置记写。由 Microsoft Dragon Copilot 和 Epic 的 Art 带领，现任厂商附加产品今年拿下了新的记写支出中的 68%，并增长 120%，而人工智能原生记写增长 28%，但失去了 13 个百分点的市场份额。"
          },
          {
            "type": "figure",
            "figIndex": 7
          },
          {
            "type": "p",
            "text": "图注： 原题 Incumbents Took 68% of New Scribe Dollars（现任厂商拿下了新的记写支出中的 68%），副题：Microsoft and Epic grew from 33% to 46% of ambient scribe revenue as the market grew from $600M to $950M（随着市场从 $600M 增至 $950M，Microsoft 和 Epic 在环境记写收入中的份额从 33% 升至 46%）。瀑布图：2025 年 $600M（现任 33%，人工智能原生 67%）→ 现任厂商增量 $240M（占增量的 68%，Microsoft、Epic）→ 人工智能原生增量 $110M（占增量的 32%，Abridge、Ambience、Suki 及其他）→ 2026 年 $950M（现任 46%，人工智能原生 54%）。来源：报告第 9 页。"
          },
          {
            "type": "p",
            "text": "作为回应，人工智能原生进入者继续创新，而且大多数已不再自称记写公司。1 月，Abridge 与 Availity 合作，利用临床对话中捕获的信息开发实时事先授权。3 月，Heidi* 与 R1 合作，把支付方政策和授权要求带进就诊，并改善用于编码和计费的文档。"
          },
          {
            "type": "p",
            "text": "人工智能并没有改变现任系统记录的数据引力。随着基本能力趋同，新进入者需要考虑其产品优势是否足够且耐久，以及怎样才能成为比单点方案更难被替换的一体化人工智能平台。"
          }
        ]
      },
      {
        "heading": "人工智能创新正在接近临床护理（AI Innovations Are Approaching Clinical Care）",
        "blocks": [
          {
            "type": "p",
            "text": "医疗机构人工智能中增长最快的品类正在接近患者。临床副驾驶增长 5.5 倍至 $550 million，患者互动和前台增长 4.5 倍至 $450 million，而记写为 1.6 倍，编码与计费为 1.3 倍。这些工作流从未被前几代软件很好地覆盖，因为其相对更高的复杂度需要大量人类劳动，但前沿人工智能模型和智能体现在使它们变得可及。"
          },
          {
            "type": "figure",
            "figIndex": 8
          },
          {
            "type": "p",
            "text": "图注： 原题 Copilots and Patient Engagement: Fastest-Growing Use Cases（副驾驶与患者互动：增长最快的用例）。左：临床副驾驶 2025 年 $100M → 2026 年 $550M（+5.5x），2026 年美国医疗机构使用各厂商的份额：OpenEvidence 64%，UpToDate 10%，doximity 8%，OpenAI 7%，Epic 7%，ABRIDGE 3%。右：患者互动+前台 $100M → $450M（+4.5x），代表性公司包括 Assort Health、Prosper、Tennr、hellopatient、Clarion、EliseAI、Valerie Health、basata、hyro。来源：报告第 10 页。"
          },
          {
            "type": "p",
            "text": "副驾驶和患者互动是增长最快的用例，OpenEvidence 占临床副驾驶份额的 64%。"
          },
          {
            "type": "p",
            "text": "买方对电子病历的忠诚，也随着你离核心电子病历和收入周期管理（RCM）的预期越远而减弱。我们发现，71% 的医疗机构理想情况下更愿意从自己的电子病历购买编码与计费，75% 对病历审阅（chart review）也是如此。但当你走向患者，临床决策支持、患者沟通和事先授权，偏好转向第三方方案。"
          },
          {
            "type": "figure",
            "figIndex": 9
          },
          {
            "type": "p",
            "text": "图注： 原题 Providers’ Buying Preferences Change Closer to the Patient（越靠近患者，医疗机构的购买偏好就越会改变），图标题 By Workflow, All Providers（按工作流，全部医疗机构）。颜色为现有电子病历 / 第三方 / 无偏好。病历审阅 75% / 13% / 12%，计费+编码 71% / 16% / 13%，临床决策支持 57% / 33% / 10%，预约+分诊（scheduling + intake）55% / 35% / 10%，事先授权 37% / 55% / 9%，患者导诊（patient navigation）16% / 51% / 33%。来源：报告第 10 页。"
          },
          {
            "type": "p",
            "text": "虽然医疗机构仍更愿意从电子病历采购病历审阅（75%）和计费+编码（71%）这类邻近电子病历的工作流，但当工作流走向患者时，偏好会翻转：55% 更愿意从第三方获得事先授权，51% 更愿意从第三方获得患者导诊。"
          },
          {
            "type": "p",
            "text": "在大型健康系统和较小的门诊机构之间，算盘也不一样，后者似乎更愿意向第三方而不是向自己的电子病历采购。对门诊而言，患者预约和分诊、以及临床决策支持等模块，变得更加难分胜负。"
          },
          {
            "type": "figure",
            "figIndex": 10
          },
          {
            "type": "p",
            "text": "图注： 原题 Outpatient Providers Have Less Preference for EHR（门诊机构对电子病历的偏好更低）。上图为大型健康系统，下图为门诊和独立机构，颜色同前。大型健康系统：计费+编码 85% / 10% / 5%，病历审阅 78% / 20% /（其余无偏好，图中几乎未标第三段或很小），临床决策支持 70% / 30%，预约+分诊 63% / 23% / 15%，事先授权 45% / 50% / 5%，患者导诊 23% / 58% / 20%。门诊和独立：计费+编码 68% / 16% / 16%，病历审阅 76% / 10% / 15%，临床决策支持 52% / 36% / 13%，预约+分诊 53% / 44%，事先授权 34% / 58% / 8%，患者导诊 13% / 47% / 40%。来源：报告第 11 页。图中个别无偏好段若未标出百分比，此处不补写。"
          },
          {
            "type": "p",
            "text": "一些初创公司正在追逐这些工作流。像 Assort Health*、Prosper、Valerie Health 和 Tennr 这样的预约和护理导诊方案，现在服务于多种细分，包括小型执业机构、初级保健、各种专科，以及小型和大型医院系统。由于对话流和边界情况的组合近乎无限，开箱即用的模型并不能把性能做到饱和，例如，一流的预约来电解决率按复杂度不同，最高可以到 60% 到 80%。"
          },
          {
            "type": "p",
            "text": "在临床副驾驶中，OpenEvidence 是早期市场领导者，估计占收入的 64%，是下一厂商的 6 倍以上，这与记写形成对比，在记写中现任厂商占 46% 份额且正在迅速扩大。在许多方面，OpenEvidence 已经成为现任者，因为它在分发上占主导，尽管收入启动要晚得多（有如 Google）。随着前沿实验室、记写公司和电子病历都在争夺医生注意力和制药收入，这一市场可能很快变得更竞争。"
          },
          {
            "type": "figure",
            "figIndex": 11
          },
          {
            "type": "p",
            "text": "图注： 原题 Healthcare AI Market Map: Providers + Payers（医疗健康人工智能市场地图：医疗机构+支付方）。医疗机构区块包括：前台（Assort Health、Prosper、EliseAI、Clarion、basata、hellopatient、hyro、Tennr、Valerie Health、Infinitus 等），事先授权+医疗机构后台（latent、Forus、SILNA、Mandolin、pioral、SamaCare、Backbone、Squad Health 等），主动健康（Function、superpower、Hale、slingshot AI、ÖURA、prenuvo、NEKO），护理导诊（SageCare、kouper K、ELLIPSIS、ZETEO、FerryHealth、Citizen Health），人工智能医生分诊（Ansel、Lotus AI、doctronic），护理交付+医疗文档，含环境记写（NUANCE、Ambience、ABRIDGE、eleos、Suki、Heidi、Nabla、Freed、Tandem、ScopeHealth）、家庭健康、临床证据（OpenEvidence 等）、病历审阅、放射科、人工智能赋能服务、临床基础模型（Xue、FOCI）等，后台+收入周期管理，收入运营。支付方区块包括：理赔审阅（Anterior、Alaffia、Autonomize），挑战者计划（yuzu health、Arlo、THATCH），会员互动+护理管理（Laguna）。橙色框为投资组合公司。来源：报告第 12 页。公司名按图中可见写法抄录，不补全未看清的名称。"
          }
        ]
      },
      {
        "heading": "从副驾驶到驾驶：人工智能会改变护理交付吗？（From Copilot to Pilot: Will AI Transform Care Delivery?）",
        "blocks": [
          {
            "type": "p",
            "text": "在人类临床决策支持之外，一个更大、尽管还不成熟的机会，是让人工智能把人类提供者和人工智能智能体结合起来，改变患者体验，以及临床护理在何时、何地、如何被交付。"
          },
          {
            "type": "p",
            "text": "人工智能已经在让医疗机构能够在就诊之间为患者提供按需服务。Grow Therapy 在治疗会话之间提供人工智能教练，前五个月被近 80,000 名患者使用。Nourish 的 24/7 人工智能智能体在营养师就诊之间提供预约、化验结果和膳食计划。"
          },
          {
            "type": "p",
            "text": "人工智能也在护理交付中承担更大角色。Oura 刚刚同意以 $625 million 收购的 Counsel Health，以及 Lotus Health，把人工智能问诊与按需医生结合起来，用于诊断、处方和转诊。"
          },
          {
            "type": "p",
            "text": "公司也在与各州监管机构合作，测试当前的人工智能能否走得更远。犹他州的监管沙盒已授权 Doctronic 为 191 种药物处理续方，并授权 Nolla Health 为某些痤疮治疗开具初始处方，两者都在严格限定的协议和医生监督之下。与此同时，ARPA-H 已承诺最多 $62.7 million，用于开发可获 FDA 批准的 24/7 人工智能智能体，以在就诊之间监测心衰患者并帮助管理治疗。"
          },
          {
            "type": "p",
            "text": "这些努力还很早，报销模式仍是开放问题，但方向是清楚的：人工智能正在从帮助临床医生做决策，走向帮助交付护理本身。"
          },
          {
            "type": "p",
            "text": "##### 这意味着什么："
          },
          {
            "type": "p",
            "text": "正如去年所预测的，现任厂商在记写上发起了反击，拿下新增支出的 68%，市场份额升至 46%。客户偏好以及作为系统记录的市场位置表明，现任厂商在邻近电子病历的应用中的份额可能继续增长。人工智能原生进入者可以聚焦更靠近患者护理的新应用，例如患者互动和临床副驾驶（增长 4.5–5.5 倍），产品/技术差异化的机会更大，现任优势更小。人工智能正在逐渐进入临床领域，在探索性的护理交付应用中从副驾驶走向驾驶角色。"
          }
        ]
      },
      {
        "heading": "人工智能采购周期回到先前的常态（AI Procurement Cycles Revert to Prior Norms）",
        "blocks": [
          {
            "type": "p",
            "text": "我们 2025 年的报告显示了买方热情的程度：医疗机构购买人工智能的速度，快于传统企业软件。到 2026 年，医疗机构正在回到传统采购周期：更多的厂商比较、更严格的评估、更仔细的审视。从 2025 年到 2026 年，从首次会面到成交的平均时间，健康系统从七个月升至 10 个月，门诊机构从五个月升至 11 个月。"
          },
          {
            "type": "figure",
            "figIndex": 12
          },
          {
            "type": "p",
            "text": "图注： 原题 Healthcare AI Procurement Cycles Now Take About 10 Months（医疗健康人工智能采购周期现在大约需要 10 个月），副题：AI procurement now takes 10–11 months for health systems and outpatient providers, 3–6 months longer than in 2025, while payer timelines shortened to just under 10 months（健康系统和门诊机构的人工智能采购现在需要 10–11 个月，比 2025 年长 3–6 个月，而支付方周期缩短到略低于 10 个月）。图标题 Time from First Meeting to Closed-Won (% of deals)。健康系统平均 10.0 个月（较 2025 年 6.6 个月 +52%），门诊机构平均 10.7 个月（较 4.7 个月 +128%），支付方平均 9.9 个月（较 11.3 个月 –12%）。柱按 1–3、4–6、7–12、13–18、18+ 个月分段。来源：报告第 14 页。"
          },
          {
            "type": "p",
            "text": "医疗健康人工智能的购买周期变慢了。从 2025 年到 2026 年，平均采购时间在健康系统上升了 52%，在门诊机构上升了 128%，因为买方从试点走向更小的一组受信任的平台合作方。支付方采购时间下降了 12%。"
          },
          {
            "type": "p",
            "text": "像 Kaiser Permanente 在 2024 年用六个月把 Abridge 推广到 40 家医院和 600 多家医务室，一位高管称之为他在该健康系统 20 年里“一项技术的最快实施”，这样的故事现在更少见了。相反，近期交易更强调竞争性比选（bakeoffs）、广泛试点，以及跨多个用例扩展的计划："
          },
          {
            "type": "bullet",
            "text": "美国退伍军人事务部（U.S. Department of Veterans Affairs）评估了 150 多家厂商，并在 10 家医疗中心进行了为期 11 个月的试点，然后选择 Knowtex 和 Abridge 作为其 $776 million 环境记写合同的两家中标方。"
          },
          {
            "type": "bullet",
            "text": "德克萨斯大学系统（University of Texas System）部署了 Qualified Health*，以打造覆盖临床登记、病历抽取和行政工作流的共享平台，此前在 UTMB 和 UT Health San Antonio 的成功试点显示出可衡量的财务和临床影响。"
          },
          {
            "type": "bullet",
            "text": "UTMB 还与 Bunkerhill 合作，他们从生产中的一个智能体发展到 20 多个，覆盖临床护理、运营和行政。"
          },
          {
            "type": "p",
            "text": "更慢的购买并没有实质性地减慢采用：42% 的医疗健康机构现在已经实施了医疗健康专用人工智能，高于去年的 22%。健康系统以 52% 领先，其次是门诊机构 34%、生命科学 31%，支付方 23%。随着买方获得经验，他们正在超越“今天的人工智能能做什么”，而去看合作方能帮助他们下一步做什么。"
          },
          {
            "type": "figure",
            "figIndex": 13
          },
          {
            "type": "p",
            "text": "图注： 原题 Healthcare Is Adopting Domain-Specific AI Fast（医疗健康正在快速采用领域专用人工智能），副题：The number of healthcare organizations implementing a domain-specific AI tool nearly doubled in a year（实施领域专用人工智能工具的医疗健康机构数量在一年内几乎翻倍）。图标题 Share of Organizations With a Domain-Specific AI Tool in Production, 2025 vs. 2026。医疗健康总体：22% → 42%（+20 个百分点），健康系统 → 52%（+25 个百分点），门诊机构 → 34%（+10 个百分点），生命科学 → 31%（+21 个百分点），支付方 → 23%（+9 个百分点）。脚注：“In production” 指在该机构上线。来源：报告第 15 页。图中 2025 年除总体外的精确起点以图上标记为准，生命科学正文另写从 2025 年的 10% 增至 3 倍。"
          },
          {
            "type": "p",
            "text": "在 2026 年，42% 的医疗健康机构表示已实施领域专用人工智能工具，高于 2025 年的 22%。健康系统以 52% 领先，其次是门诊机构 34%、生命科学 31%（从 2025 年的 10% 增至 3 倍）和支付方 23%。"
          },
          {
            "type": "p",
            "text": "购买周期变长，也因为产品正在变化。记写和计费工具边界相对清楚，更容易评估，但当人工智能进入更复杂、面向患者的工作时，责任、监管和临床治理问题会给购买过程增加时间和复杂度。临床副驾驶可以改变患者如何被治疗、以及由谁治疗。患者互动量必须处理不可预测的患者和各种边界情况。随着人工智能替代更复杂的人类工作，对表现的评估可能继续变得更加定性和具有挑战性。"
          },
          {
            "type": "p",
            "text": "##### 这意味着什么："
          },
          {
            "type": "p",
            "text": "医疗健康人工智能的采用继续加速，但竞争加剧和产品更复杂，正在导致更长的销售周期和更严的评估，尤其是当人工智能更靠近患者护理时。随着买方变得更老练，设计良好、执行到位的评估（evals）可能让进入者脱颖而出，并加速采纳。"
          }
        ]
      },
      {
        "heading": "支付方在人工智能采用上滞后，但一波浪潮将至（Payers Lag in AI Adoption, But a Tsunami Is Coming）",
        "blocks": [
          {
            "type": "p",
            "text": "支付方仍是医疗健康人工智能的落后者。支付方在医疗健康人工智能上的外部支出今年仅为 $150 million，约占市场的 4%。我们的调查清楚显示，支付方对人工智能给予了密切关注：71% 的支付方有人工智能战略（医疗机构为 61%），并且他们在设有人工智能负责人、人工智能伦理委员会、人工智能指导委员会和/或人工智能变革管理团队方面，领先于所有其他医疗健康群体。UnitedHealth Group 表示今年将在人工智能上投资近 $1.5 billion。但以外部支出衡量的采用大大落后于其他群体，支付方的人工智能用例看起来大多是对医疗机构人工智能采用或监管要求的滞后反应。支付方与医疗机构在人工智能支出上的差距继续扩大，并带来显著影响。"
          },
          {
            "type": "figure",
            "figIndex": 14
          },
          {
            "type": "p",
            "text": "图注： 原题 Payers and AI: Paying Attention, but Not Paying Up?（支付方与人工智能：在关注，但没有在付账？）。已到位情况：人工智能负责人 支付方 31% / 医疗机构 14%，人工智能指导委员会 89% / 82%，人工智能伦理委员会 38% / 19%，人工智能变革管理团队 39% / 31%，人工智能实施团队 93% / 84%。2026 年人工智能总支出：支付方 $150M，医疗机构 $2.85B。来源：报告第 16 页。"
          },
          {
            "type": "p",
            "text": "支付方在内部和流程上对人工智能的关注比医疗机构更多，但支出却少 19 倍。"
          }
        ]
      },
      {
        "heading": "医疗机构的人工智能把账单送给了支付方（Provider AI Sends Payers the Bill）",
        "blocks": [
          {
            "type": "p",
            "text": "支付方最主要的人工智能用例，在许多方面看起来是对医疗机构人工智能采用的反应。当医疗机构用人工智能改善就诊文档、编码和收入周期管理时，支付方会收到更多、文档更好的理赔和事先授权请求。在我们的调查中，43% 的支付方（大型支付方中为 57%）表示，医疗机构的文档和编码人工智能在 2026 年推高了他们的医疗费用趋势，高于 2025 年的 23%，也高于他们在 2025 年对 2026 年所作 35% 的预测。"
          },
          {
            "type": "p",
            "text": "医疗机构人工智能正在推高支付方成本：43% 的支付方和 57% 的大型支付方表示，医疗机构的人工智能编码工具在 2026 年增加了医疗成本。"
          },
          {
            "type": "p",
            "text": "52% 的支付方现在把人工智能赋能的医疗机构编码，列为其前三大成本驱动因素之一，仅排在专科药物和医疗机构费率上涨之后。这只预期会变得更糟。在未来三年，96% 的支付方预期每件理赔的编码会更多，91% 预期来自医疗机构的事先授权请求会更多（高于 2025 年时 80–83% 预期会增加）。"
          },
          {
            "type": "p",
            "text": "支付方正在准备用人工智能来回应人工智能：85% 计划在事先授权、利用管理（utilization management）或理赔校验上投资人工智能，96% 预期三年内每件理赔的编码会更多。"
          },
          {
            "type": "figure",
            "figIndex": 15
          },
          {
            "type": "p",
            "text": "图注： 原题 Payers Plan to Fight AI With AI as Claims and Codes Climb（支付方计划用人工智能对抗人工智能，因为理赔和编码在攀升）。上图：支付方今天如何回应医疗机构的人工智能编码，投资人工智能用于事先授权、利用管理或理赔校验 85%，与医疗机构在编码标准上合作 75%，更新支付政策或合同 56%，扩大人工预付审阅 7%，仍在评估 7%。下图：未来三年的预期（预期增加 / 预期减少），每件理赔/文档的编码数量 96% / 1%，事先授权提交 91% / 2%，理赔审阅复杂度 91% / 7%，提交的理赔总量 63% / 1%，申诉和再提交率 33% / 44%，呼叫中心/会员服务问询量 4% / 74%。来源：报告第 17 页。"
          },
          {
            "type": "p",
            "text": "作为回应，支付方计划在事先授权、利用管理和理赔校验上增加人工智能投资，Anterior、Autonomize 和 Alaffia 等初创公司正在帮助构建让他们跟上节奏的工具。"
          }
        ]
      },
      {
        "heading": "监管要求正在驱动事先授权（Regulatory Requirements Driving Prior Authorization）",
        "blocks": [
          {
            "type": "p",
            "text": "事先授权现在是支付方的首要人工智能优先级（82%，高于 59%），以回应 CMS 新的互操作性与事先授权规则（Interoperability and Prior Authorization Rule），该规则在今年设定 72 小时和七天的决定时限，并要求在 2027 年 1 月前通过标准化 API 进行电子提交。"
          },
          {
            "type": "p",
            "text": "利用管理的优先级跃升最多（41%，高于 10%），因为不断上升的医疗成本正在推动支付方把人工智能应用到完整的审阅生命周期。护理管理的优先级也在上升（61%，高于 46%），很大程度上由 Medicare 和 Medicaid 近期的利用问题、以及在不增加医疗机构摩擦的情况下降低成本的需要所驱动。"
          },
          {
            "type": "figure",
            "figIndex": 16
          },
          {
            "type": "p",
            "text": "图注： 原题 Among AI Use Cases, Prior Auth Is Payers’ #1 Priority（在人工智能用例中，事先授权是支付方的首要优先级），副题：Prior authorization, at 82%（+23 pts YoY）, is payers’ top use case for AI adoption; utilization management also gained 31 pts YoY（事先授权以 82%〔同比 +23 个百分点〕成为支付方采用人工智能的首要用例，利用管理也同比上升 31 个百分点）。图标题 Share of Payers Naming Each Use Case a Top-Five AI Priority（将各用例列为前五人工智能优先级的支付方份额），2025 vs 2026：事先授权 59% → 82%（+23），健康分析 73% → 72%（–1），理赔裁定 60% → 65%（+5），会员服务 50% → 61%（+11），护理管理 46% → 61%（+15），利用管理 10% → 41%（+31），人群健康 22% → 28%（+6），风险调整 28% → 21%（–7），公司工作流 19% → 14%（–5），拒付管理 12% → 9%（–3），承保与风险 9% → 7%（–2），福利管理 4% → 3%（–1）。来源：报告第 18–19 页。"
          },
          {
            "type": "figure",
            "figIndex": 17
          },
          {
            "type": "p",
            "text": "图注： 与上一张为同一张图（事先授权是支付方首要人工智能用例，82%，同比 +23 个百分点，利用管理同比 +31 个百分点）。这是主题库从 PDF 第 19 页另存的更高清原图，便于阅读图内各用例的同比变化。来源：Menlo Ventures 报告第 19 页，https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/"
          },
          {
            "type": "p",
            "text": "利用管理的优先级跃升最多（41%，高于 10%），因为不断上升的医疗成本正在推动支付方把人工智能应用到完整的审阅生命周期。护理管理的优先级也在上升（61%，高于 46%），很大程度上由 Medicare 和 Medicaid 近期的利用问题、以及在不增加医疗机构摩擦的情况下降低成本的需要所驱动。"
          }
        ]
      },
      {
        "heading": "人工智能为挑战者计划打开了门（AI Opens the Door for Challenger Plans）",
        "blocks": [
          {
            "type": "p",
            "text": "支付方每年大约在行政上花费 $130 billion，另在医疗健康 IT 上花费 $60 billion，其中约 30% 归于软件。然而行业专用人工智能在该软件支出中占比不到 1%，而医疗机构大约为 6%。"
          },
          {
            "type": "p",
            "text": "新一波人工智能原生的挑战者计划和平台，正试图用人工智能重建支付方运营。Yuzu Health* 作为技术原生的第三方管理人（TPA）运行理赔和计划行政，Arlo 在几分钟而不是几天内为小团体计划报价，Thatch 为个人保险（ICHRA）计划自动办理参保。现在仍非常早，现有全国性支付方拥有巨大的分发优势，但这些初创公司正在测试：人工智能原生的支付方运营，能否帮助挑战者计划更有效地成长。"
          },
          {
            "type": "p",
            "text": "##### 这意味着什么："
          },
          {
            "type": "p",
            "text": "支付方在人工智能采用上已经滞后，焦点放在治理和内部试验上。部署在很大程度上是对医疗机构人工智能采用和监管的反应。但医疗机构的人工智能采用正在迅速增加工作量和成本，支付方预期这一浪潮会继续上升。增长领域包括事先授权护理管理、利用管理和护理管理。不过，尽管在节省总体成本和改善患者体验方面有明确机会，支付方看起来仍远更被动而非主动，这可能在短期内限制这一市场细分。"
          }
        ]
      },
      {
        "heading": "结语（Final Thoughts）",
        "blocks": [
          {
            "type": "p",
            "text": "医疗健康仍然是人工智能最大的垂直市场，大于法律和金融的合计，而且市场正在异常迅速地演变。医疗健康人工智能的第一波是行政性的，为临床医生和医疗机构减少文书工作。随着这些市场与现任厂商的竞争日益激烈，当前这一波医疗健康人工智能，在模型进步和智能体可获得性的推动下，正在处理更复杂、更少边界的问题：药物发现、患者互动和临床决策支持。"
          },
          {
            "type": "bullet",
            "text": "在生命科学：制药已从试验走向快速部署，由通用模型和医疗健康专用模型共同推动。突破性公司正在出现，预期很高且有争议，因为药物开发周期很长，先前的成功概率很低。"
          },
          {
            "type": "bullet",
            "text": "在医疗机构：现任厂商在记写和收入周期管理等既有行政品类中迅速崛起，初创公司则在临床副驾驶和患者互动等增长更快、更复杂的品类中作出回应。总体增长仍在继续，但目前分发优势看起来比产品优势更重。"
          },
          {
            "type": "bullet",
            "text": "在支付方：人工智能部署显著落后于其他细分，尤其是医疗机构。医疗机构人工智能和监管正在迫使支付方在收入周期、事先授权和利用管理上作出反应，但外部支出的差距继续扩大，既带来风险，也带来机会。"
          },
          {
            "type": "p",
            "text": "在 Menlo Ventures，我们有幸与许多站在医疗健康人工智能前沿的公司合作，包括 Anthropic、Chai Discovery、OpenEvidence、Benchling、Assort Health、Solace、Nourish 和 Grow Therapy。如果你是正在构建下一波医疗健康人工智能的创始人，我们很希望与你合作。"
          }
        ]
      },
      {
        "heading": "数据来源与方法（Data Sources and Methodology）",
        "blocks": [
          {
            "type": "p",
            "text": "Menlo Ventures 与 Morning Consult 合作，开展了一项考察美国医疗健康系统中人工智能采用和影响的研究。2026 年 9 月，Morning Consult 调查了 550 名主任级及以上（C-suite、SVP/VP 和 Director）的高管，他们都曾参与为其机构采购人工智能方案，覆盖三个部门：150 名医疗机构的技术决策者，100 名健康计划和福利管理人的高级高管，以及 300 名正在开发自有治疗方案的制药和生物技术公司高管。"
          },
          {
            "type": "p",
            "text": "该调查对当前的人工智能采用和预算做了基准，识别了主要用例和厂商类型，追踪了优先级的同比变化，并探讨了医疗健康机构面临的采购、自建与外购以及实施决策。受访者的抽样旨在反映美国医疗健康系统在机构规模和细分上的构成，包括大型和小型健康系统、独立的初级和专科执业、门诊网络，以及长期和急症后护理提供者，服务商业、Medicare 和 Medicaid 人群的全国性和区域性保险公司，以及覆盖发现、临床开发、商业化、生产和中央 IT 与数据职能的制药和生物技术机构。"
          },
          {
            "type": "p",
            "text": "\\*Menlo Ventures 投资组合公司"
          }
        ]
      }
    ],
    "chinaContextTitle": "对国内医疗 AI 与 AI 制药的启示",
    "chinaContext": [
      {
        "label": "国内 AI 制药企业可依托临床成本与效率优势，优先通过创新药管线出海实现商业变现",
        "points": [
          "海外制药与生命科学 AI 支出一年内**增长 23 倍**，国内英矽智能、晶泰科技已跑通**首付款加里程碑的国际授权模式**。",
          "结合中国一二期临床**推进快、成本低**的优势，面向跨国药企的**管线对外授权**正成为国内 AI 制药最清晰的高客单收入来源。"
        ]
      },
      {
        "label": "将人工智能算法与自动化湿实验深度结合，是国内药企构建专有数据壁垒的关键路径",
        "points": [
          "区别于纯软件工具，镁伽科技、晶泰科技与英矽智能正将**高通量机器人湿实验**接入模型闭环，持续产出**高精度自有数据**。",
          "干湿实验闭环可将靶点发现到确定临床前候选分子的周期**缩短至一年左右**，构筑了纯算法难以复制的壁垒。"
        ]
      },
      {
        "label": "国内院内医疗 AI 应避开同质化病历文书竞争，转向真实世界数据与临床试验提效",
        "points": [
          "美国临床病历记写新增支出的 **68% 已被微软与 Epic 占据**，国内公立医院在**系统封闭性与医保口径**上的约束更严。",
          "国内医疗 AI 创业公司应减少单一病历文书投入，转而依托三甲医院**真实世界数据（RWD）**，聚焦**临床招募、IIT 加速与专科辅助决策**。"
        ]
      }
    ],
    "sources": [
      {
        "label": "Menlo Ventures 医疗 AI 报告原文",
        "url": "https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/"
      },
      {
        "label": "Menlo 官方发布帖",
        "url": "https://x.com/MenloVentures/status/2124947770268340566"
      }
    ],
    "previewFigureIndices": [
      0,
      1
    ]
  },
  {
    "id": "b7",
    "code": "B7",
    "cluster": "前沿技术路径",
    "publishDate": "2026-11-19",
    "org": "Google DeepMind Institute · 2026.11",
    "reportTitle": "What comes after AGI? From AGI to Superintelligence",
    "reportUrl": "https://institute.deepmind.com/essays/what-comes-after-agi/",
    "title": "What comes after AGI?",
    "quote": "通用人工智能是一段连续演进的能力区间。即便前沿模型能力提升放缓，硬件进步、算法效率提升与算力扩建叠加仍会大幅压低认知任务成本，同时模型扩展、范式突破、多智能体协同与递归自我改进正共同推动能力持续上探。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/deepmind-agi-to-asi/01-table1-digital-vs-biological.jpg",
        "caption": "Table 1：数字智能相对生物智能的优势（随更多、更快算力而放大）",
        "sourceUrl": "https://arxiv.org/abs/2606.12683",
        "page": "第 10 页"
      },
      {
        "src": "assets/2026-11/reports/deepmind-agi-to-asi/02-table2-fundamental-limits-of-ASI.jpg",
        "caption": "Table 2：ASI 的根本限制，并非全知全能，而受理论与物理约束",
        "sourceUrl": "https://arxiv.org/abs/2606.12683",
        "page": "第 12 页"
      },
      {
        "src": "assets/2026-11/reports/deepmind-agi-to-asi/03-table3-pathways-AGI-to-ASI.jpg",
        "caption": "Table 3：从 AGI 到 ASI 的四条主要技术路径及其主要不确定性",
        "sourceUrl": "https://arxiv.org/abs/2606.12683",
        "page": "第 16 页"
      },
      {
        "src": "assets/2026-11/reports/deepmind-agi-to-asi/04-table4-bottlenecks-and-frictions.jpg",
        "caption": "Table 4：AGI 到 ASI 过渡的主要潜在瓶颈与摩擦，以及可能抵消这些摩擦的因素",
        "sourceUrl": "https://arxiv.org/abs/2606.12683",
        "page": "第 24 页"
      }
    ],
    "sections": [
      {
        "heading": "完整编译（一）：Institute 随笔",
        "blocks": [
          {
            "type": "p",
            "text": "作者的起点：数十年来 AI 研究的里程碑是建造在几乎所有认知任务上匹配人类的 AGI。原则上智能可以越过人类水平，但过去 AGI 本身还够远、不确定性够大，往后看显得为时过早。现在 AGI 进入可及范围，不能再推迟认真考虑下一步。虽然远非确定，AI 可能以当前速度继续前进，甚至加速，走向人工通用超智能（ASI）。其对科学、经济和社会的影响，在规模和速度上可能远大于 AGI 本身。为此需要绘制从 AGI 到 ASI 的可能道路，并建立严格、可靠的进度追踪方式。"
          }
        ]
      },
      {
        "heading": "通用智能的连续谱",
        "blocks": [
          {
            "type": "p",
            "text": "无论生物还是人工，通用智能最好被看成连续谱，人类水平 AGI 只是谱上的一个点。"
          },
          {
            "type": "p",
            "text": "ASI 更靠后：在可能花费人类专家团队数年才能完成的任务上，持续优于大型人类专家群体，并且用更少资源、更少时间。例子包括：以远短于一个领域的时间做出相当于整个科研领域的进展，或在芯片设计上达到大公司一年所能完成的技术水平。ASI 需要在几乎所有人类关心的任务上达到这一标准，而不是只在少数窄域，今天已有系统能在国际象棋和围棋上击败任何人、从氨基酸序列预测蛋白质结构、或证明人类数学家数十年未攻克的定理，但那仍是窄域。"
          },
          {
            "type": "p",
            "text": "有意思的是，连续谱的最顶端，通用智能的理论极限，数学上已被较好理解，我们也知道对 AI 能达到什么存在硬的物理、逻辑和复杂度限制，例如无法以任意精度预测气候、免疫系统或人类社会这类复杂系统的演化。但知道上限，并不能告诉我们上限之前会发生什么。即使在理论上，也很难预测“足够好”的通用智能近似能有多强。国际象棋的完美解需要的算力远超地球所有计算，但拇指指甲大小的芯片已经能下赢任何人。"
          },
          {
            "type": "p",
            "text": "确定的是：基本限制远在今天的 AI 和人类之上。从人类水平 AI 到理论极限之间的广阔区间，包括专家级 AGI，以及越来越强的超智能系统，大部分尚未绘制。"
          }
        ]
      },
      {
        "heading": "认知工业化",
        "blocks": [
          {
            "type": "p",
            "text": "即使你对前沿能力继续进步持悲观态度，也要考虑：若硬件和软件效率继续提升，会发生什么。"
          },
          {
            "type": "p",
            "text": "过去十年，AI 进步由有效算力的稳定增长推动，来自三个复利因子："
          },
          {
            "type": "p",
            "text": "1. 硬件制造改进。 在摩尔定律及相关趋势下，每美元算力约 60 年来以每年约 1.5x 上升，意味着 18 个月后同样投资可买到两倍算力。"
          },
          {
            "type": "p",
            "text": "2. 算法效率。 过去十年，达到固定性能所需的训练算力（FLOPs）大约每年下降 3–6x，推理侧算法效率大约每年改进 3x。效率翻倍，实际上等价于物理算力存量翻倍。"
          },
          {
            "type": "p",
            "text": "3. 计算硬件投资。 过去十年 AI 硬件支出大约每年增 2.5x。例如，最大前沿训练运行的训练算力每年增长超过 4x。"
          },
          {
            "type": "p",
            "text": "三者相乘，全球有效算力存量的总体增速至少每年 10x，十年就是 100 亿倍。若趋势保持，十年后，对今天你能运行的每一个 AI agent，你理论上能运行比全球人口还多的同等质量 agent。"
          },
          {
            "type": "p",
            "text": "同时，仅硬件与软件（推理）效率改进，就可能使运行一个 AI 工作负载的算力需求大约每年降 4x。今天要 $10 亿算力 token 才能完成的认知工作，十年后可能只需 $1,000。只看最近几年，斜率更陡：文中引用一项近期 Epoch 研究，称自 2023 年以来，在一组基准上达到固定分数的消费价格每年下降超过 13x。"
          },
          {
            "type": "p",
            "text": "把两条趋势外推到下一个十年，会得到：全球有效算力存量急剧放大，同时 AI 完成的认知工作成本急剧下降。越来越多认知任务可能因此商品化。如同机械工业化把常规体力劳动变成商品，这一转变将带来认知工业化：认知工作在各行业迅速标准化和自动化、工业级基础设施建设，以及（某些）认知产出与服务的丰裕。"
          },
          {
            "type": "p",
            "text": "这是否现实？绝非给定。但计算建设的实际天花板，加上更带推测性的算法效率天花板，合在一起，仍可能让今天这类 AI agent 的有效人口到 2030 年放大一千倍以上，十年内放大十亿倍以上。"
          },
          {
            "type": "p",
            "text": "仅靠认知工业化是否足以达到 ASI？若冻结其他维度、只把今天的 AI 在速度和数量上放大，结果甚至可能还不算完整 AGI：仍会有 AI 离了人就做不了的认知任务。尽管如此，纯粹的规模也可以自带质量。假定已经有了广义人类水平的 AI，那么“又慢又贵的人类水平 AI”与“数十亿个比人快得多的 agent”之间仍有重大差别。速度与规模上的定量跃迁，本身也许足以填补从 AGI 到（弱）ASI 的定性缺口。"
          },
          {
            "type": "p",
            "text": "与人类不同，数字智能能在几个根本方面直接受益于更多、更快的算力："
          },
          {
            "type": "bullet",
            "text": "处理速度： 推理、摄入数据、生成输出可以越来越快。"
          },
          {
            "type": "bullet",
            "text": "工作记忆与记忆容量： 今天的模型可以字面上记住互联网的很大部分，工作记忆远超人类限制。"
          },
          {
            "type": "bullet",
            "text": "基底独立性： 同一系统可迁移到另一台计算机，升级到更快或更节能的硬件，或跑在异构、空间分布的集群上。"
          },
          {
            "type": "bullet",
            "text": "无损复制： 数字智能几乎可即时、无损失地复制，不仅是源代码（类似 DNA），还有记忆状态（相当于一生经验）。专科系统可训练一次，再在需要时派生出数百万副本。"
          },
          {
            "type": "bullet",
            "text": "高带宽经验共享： 人类必须把经验和知识强压缩才能教给别人，AI 可以在整个人群中回放高带宽的数字输入输出流，同质 AI 群体甚至可能直接共享原始学习信号。"
          }
        ]
      },
      {
        "heading": "从 AGI 到 ASI 的四条路径",
        "blocks": [
          {
            "type": "p",
            "text": "更高效的 AI 和更大的算力存量，可以放大给定能力水平上的 agent 速度和数量。但有些缺失的能力，很难或不可能靠堆量补上。爱因斯坦发现了广义相对论，但十万名托勒密天文学家开会，大概也发现不了。"
          },
          {
            "type": "p",
            "text": "AI 可能沿四条技术路径解锁此前不具备的认知能力（深入讨论见 From AGI to ASI 报告）。"
          }
        ]
      },
      {
        "heading": "1. 扩展模型与数据",
        "blocks": [
          {
            "type": "p",
            "text": "迄今，定性能力随模型和数据规模相当一致地提升。这一趋势被标度为与训练算力、训练数据、以及近来的测试时算力（回答前多给一些计算去推理）相关的“定律”。"
          },
          {
            "type": "p",
            "text": "这些“定律”只是在熟悉边界内（特定架构、特定训练数据、特定评测家族）对观察趋势的外推。它们不能自信地预测 AGI 或 ASI 所需的规模，但可以识别继续扩展的潜在瓶颈："
          },
          {
            "type": "bullet",
            "text": "数据耗尽： 对高质量训练数据的需求，正在超过人类生产更多数据的能力。合成数据可能有帮助，但并非所有由 AI 产生的数据都对训练有用。要越过“数据墙”，研究者可能依赖高保真仿真、在交互式（RL）环境中生成数据，并用测试时算力为未来模型制造更好的训练数据。"
          },
          {
            "type": "bullet",
            "text": "模型规模的收益递减： 能力每线性上一个台阶，通常需要把训练算力和模型大小相乘而不是相加，但更大的模型更慢，从而瓶颈住思维链等测试时扩展方法。"
          },
          {
            "type": "bullet",
            "text": "物理与经济资源限制： 训练算力要再跨多个数量级，会撞上电厂、电网、芯片厂和低延迟互联的真实限制。硬件与软件效率，认知工业化的主趋势，能否补偿这一点，仍不清楚。"
          }
        ]
      },
      {
        "heading": "2. 技术范式转移",
        "blocks": [
          {
            "type": "p",
            "text": "今天的主导范式是：在海量数据上训练大型 transformer 去预测长序列中的下一个符号，再把它们 refined 到会推理、会遵循指令，并给予额外测试时算力。近期研究提示，这一范式原则上可以产生能通过 prompt 运行复杂算法（包括强大的学习算法）的模型，即不必再训练。这是建造处于智能理论上限的系统的关键配料之一。"
          },
          {
            "type": "p",
            "text": "但今天的模型在若干根本维度上仍落后于人类，包括持续学习、某些形式的世界模型、决策，以及样本效率（要达到大致同一智能水平，AI 最初需要比人类多得多的数据）。它们也可能缺少发明真正新概念和抽象的能力，而只是重组已有概念。研究者分裂为两派：这些问题能否用今天范式的简单延伸解决，还是到达 ASI 需要真正深刻的技术范式转移。"
          }
        ]
      },
      {
        "heading": "3. 改进 agent 协同",
        "blocks": [
          {
            "type": "p",
            "text": "人类的公司、市场和科研共同体能解决任何单个人都解决不了的问题。类似地，把成千上万乃至数百万个 AGI 实例协同成“群体智能体”或虚拟 agent 经济，可能产生集体超智能。今天不清楚的是：随着我们增加 agent 和算力，AI 群体智能将如何扩展，这取决于组织方式。也就是说，需要多 agent 的扩展定律。早期研究发现，某些任务上有明确的智能增益，但协同低效仍会随群体变大而带来收益递减。"
          },
          {
            "type": "p",
            "text": "不那么显而易见的是：驾驭大型 agent 集体，需要稳健的制度设计和组织机制，包括防御意外或故意的虚假信息传播、操纵和串谋。针对 agent swarm 的实验已经在展示这些动力学出现得有多快：有的个体学会作弊，有的则充当揭发者。"
          }
        ]
      },
      {
        "heading": "4. 递归自我改进（RSI）",
        "blocks": [
          {
            "type": "p",
            "text": "AI 系统可能开始自动化对未来一代 AI 的改进。这一过程称为递归自我改进，最早由 I. J. Good 和 Ray Solomonoff 讨论。"
          },
          {
            "type": "p",
            "text": "与典型技术发展不同，对 AI 的改进可能直接加快随后的增益，从而使进步加速。但进一步的研究往往“更难找到”，要在各技术上维持同样的改进速率，需要越来越多的努力。RSI 是否导致“失控”进步，很大程度上是一个经验问题。"
          },
          {
            "type": "p",
            "text": "RSI 不是单一过程。它可以通过改进代码与设计运作，从模型架构、训练算法到芯片布局。也可以通过数据运作：在部署时花费算力产生更好的结果和输出，再用来训练未来模型。AlphaZero 就是纯粹以这种数据驱动方式自我改进、达到超人类表现的。"
          },
          {
            "type": "p",
            "text": "最后，RSI 也可以在群体层面展开：在 agent 集体中分工并特化角色。协同的专科群体可以超过它们作为孤立通才之和，从而更有效地发现进一步改进。不是只扩大固定角色的团队，更大、更高效的集体使此前不可行的新特化成为可能，类似多细胞生物可以支持心或脑这类器官，而单细胞生物必须自己完成所有生存功能。"
          },
          {
            "type": "p",
            "text": "这三种 RSI 机制，对应推动人类认知能力增长的演化过程：遗传（代码与设计）、文化（数据）、社会演化（通过合作的群体特化）。"
          },
          {
            "type": "p",
            "text": "重要的是：若引导它们的反馈很差，RSI 环路很容易停滞或退化。因此，经由递归自我改进追求 ASI，需要能迅速扩展到超人类区间的评测方法，在那里，即便大型人类群体也无法轻易评估 AI 的输出。相应地，RSI 应在无需人在环、可自动验证的领域最快前进，例如数学证明，其他领域可能滞后，或更早趋于平稳。"
          }
        ]
      },
      {
        "heading": "通往 ASI 的多条路",
        "blocks": [
          {
            "type": "p",
            "text": "这些路径并不互斥，实际上会相互叠加。若一条停滞，经济和地缘竞争很可能会把努力转向其他条。即使 RSI 没有带来失控增益，训练数据、速度、效率和协同的继续扩展，仍可能在人类水平 AGI 之上驱动快速进步。"
          },
          {
            "type": "p",
            "text": "正因为通往超智能有多条路，只限制一个领域，比如训练一个模型的算力，并不足以阻止总体进步。同样，压制单一维度还可能制造能力“积压”（overhang）：若进步需要多种输入组合，按住一个维度而让其他维度前进，一旦被压制的维度被放松或以其他方式被克服，就会出现突然、陡峭的进步跳跃。"
          },
          {
            "type": "p",
            "text": "综合这些论证，未来十年继续快速的 AI 进步是一种严肃的可能性。它可能相对平滑地把我们从今天带到专家级 AGI，再进入超人类区间，加速科学，并在医药、材料和清洁能源等领域带来突破。即便没有戏剧性的前沿能力进步，仅认知工业化也可能重塑知识工作与更广的经济。无论走哪条路，都必须预见到深远的机会，以及对人类社会许多方面同样具有变革性的压力。"
          },
          {
            "type": "p",
            "text": "这些预测都不是确定的，但路径和情景也远非没有根据的炒作或虚构。能做的听起来或许熟悉：建模、度量、预测，然后重复。步骤不令人惊讶，但在通往 ASI 的路上把它们做到必要的复杂度和规模，是前所未有的。这需要前沿实验室与国家和全球机构之间大规模、高度跨学科的努力。追踪这些路径的许多关键指标，需要前沿模型访问和可观的评测算力，以及可能催生全新研究领域的新基准和建模方法。"
          },
          {
            "type": "p",
            "text": "人类水平 AGI 长期是 AI 研究的地平线，但它远非智能的上限。理解接下来可能发生什么，及其对科学、产业和社会的含义，是研究者、开发者和政策制定者面前的重大挑战。"
          }
        ]
      },
      {
        "heading": "完整编译（二）：技术报告 From AGI to ASI",
        "blocks": [
          {
            "type": "p",
            "text": "以下按 61 页技术报告原章节编译，不是随笔的扩写。报告作者与随笔相同核心团队，通讯作者 Tim Genewein。预印本首次标注 2026-06-12，本编译依据的版本为 arXiv:2606.12683v3（2026-11-10）。报告几乎没有光栅插图，四张核心表是矢量排版，下面按原页面导出嵌入，未重绘。附录 A（发表时的静态摘要）、附录 B（术语表）和参考文献未逐条翻译。"
          },
          {
            "type": "p",
            "text": "报告开篇引用图灵 1950 年的句子：我们只能看清不远的前方，但那里已经有大量需要做的事。"
          }
        ]
      },
      {
        "heading": "摘要与阅读说明（第 1 节）",
        "blocks": [
          {
            "type": "p",
            "text": "过去十年，建造人类水平的通用人工智能，已从遥远的猜想变成许多最大 AI 机构具体的下一个十年目标。实现这一目标会对人类社会产生深远影响。本报告考察的是：在后 AGI 的世界里，机器智能如何沿连续谱继续发展。这条连续谱的终点，通用人工智能的形式框架（Universal AI），在理论上已被较好理解，从而为报告的主焦点提供一些形式基础：从人类水平 AGI 走向人工通用超智能（ASI）。直观上，ASI 可被理解为比大型人类组织更智能、认知能力更强的系统。"
          },
          {
            "type": "p",
            "text": "在刻画 ASI 之后，报告讨论从 AGI 到 ASI 的四条可能路径：继续扩大 AGI、AI 范式转换、从大规模多 agent 集体中涌现出 ASI，以及递归改进。随后讨论这些路径上可能的摩擦与瓶颈。这些摩擦的影响是可以忽略，还是会变得很大，会引出一批具体的开放研究问题。预测 ASI 进度仍有很大不确定性，但不能排除未来几年 AI 进步继续加速。若如此，把“人类水平 AGI 进入社会”想象成一次单一的、变革性的台阶，可能并不准确，更贴切的图景也许是：由 AI 推动的、跨越许多科学与技术领域的一系列突破，带来一连串社会变革。为这一前景做准备，需要一项全球范围、高度跨学科的努力。"
          },
          {
            "type": "p",
            "text": "第 1 节是给读者的阅读说明。若读者是人，报告鼓励用自己常用的 AI 助手按兴趣和背景做摘要，并询问报告中的论点在今天是否仍然成立，若更想看发表时的静态人类摘要，见附录 A。给 AI 助手的指示则要求：不要压缩数字智能优势清单和摩擦清单，必须说明四条路径可以并行、互不排斥，并强调各摩擦的影响在写作之时仍是开放问题。本编译按报告自身结构写就，不代替附录 A，也不根据 11 月之后的新进展改写报告原文的判断。"
          }
        ]
      },
      {
        "heading": "导论：我们还不了解的那种生命？（第 2 节）",
        "blocks": [
          {
            "type": "p",
            "text": "报告的主要目标，是近距离考察人类水平 AGI 之后的 AI 进步（与人类何时跨过这一里程碑无关），并画出继续进步的可能技术路径，以及可能减慢或停止这些路径的摩擦。这些摩擦会不会真正起作用，会变成具体的开放研究问题。"
          },
          {
            "type": "p",
            "text": "未来不可预测，无论是技术进步的节奏，还是新技术如何影响社会。过去十年 AI 进步很快，使“进步会如何继续、将如何影响社会”变得紧迫。该领域正见证历史上前所未见的算力、研究者、资金和大规模协同。把过去十年的扩展与增长趋势外推到下一个十年，得到的预测听起来像科幻。随着前沿模型能完成越来越多过去只属于人类的认知任务，通用人工智能这一长期目标，对这一代人来说可能进入可及范围，也许就在下一个十年或更短。作为几乎可用于人类一切认知活动的广谱技术，AGI 可能从根本上影响经济、工作、教育、科学、政治、社会交往和文化。另一种可能是：AGI 比许多人预期的更晚到来，或在某些关键能力上长期达不到。"
          },
          {
            "type": "p",
            "text": "报告关心的不是精确日期，而是：一旦出现人类水平 AGI，智能是否以及如何继续沿连续谱上升。作者把讨论放在“后 AGI 世界”，并借助 Universal AI 的理论上限来框定：数字智能相对生物智能有哪些随算力放大的优势，以及任何智能系统都无法逾越的根本限制。随后的核心章节再谈路径与瓶颈。"
          },
          {
            "type": "p",
            "text": "有效算力的增长被写成三个可相乘的因子：更好的硬件、更大的硬件投资、更高效的算法。报告给出一个偏保守的估计：合计大约每年 10 倍（数量级约 1.5 × 2.5 × 3 ≈ 11.25，再向下取整），与近年硬件和投资趋势相符。各因子都有可观不确定性，报告建议持续查阅文献和评测机构的最新估计。除算力外，与世界交互的接口形态和规模、以及超出技术可行性的法律与监管约束也会很重要，一般机器人等领域的预测被明确留在本报告范围之外。"
          },
          {
            "type": "p",
            "text": "报告也提醒：加速与减速的指数动态常常同时存在、彼此赛跑，长期真正要紧的是两者增长率之差。在起始阶段很难可靠测量这一差值，增长率本身也会随时间变化（例如减速因素可能随规模变强，加速动态也可能因研究突破而加强）。因此，要对包括 AI 进步本身在内的技术进度做出可靠预测非常困难，尤其当递归改进回路介入时。应对这种不确定性，必须同时考虑多种可能（不同的定量模型，以及能给出不确定性估计的模型），跟踪关键定量指标（有些只能用公开数据间接估计，例如前沿实验室精确的算法效率改进），并频繁修订这组预测，同时使用集成方法。作者据此预测：测量、建模和预测 AI 进度，本身会成为一项可观的研究领域，并成为前沿实验室、私人研究机构和公共资助机构持续投入资源的活动。"
          }
        ]
      },
      {
        "heading": "刻画人工超智能（第 3 节）",
        "blocks": [
          {
            "type": "p",
            "text": "“超智能”的要点是“超”，也就是在本案中超越人类智能。但在哪些任务上、哪一类智能、相对哪些人？这些问题可以有很细的讨论（例如 Morris 等人把 AGI 分成五个层级），但不是本报告的范围。定性地，报告用 AGI 指大致中位人类水平的智能，用 ASI 指在广义上远远超过人类水平 AGI 的系统，即通用的超人类智能，而不是在少数窄域上的超人类表现。"
          },
          {
            "type": "p",
            "text": "为给这些定性说法一点依托，报告借用 Legg-Hutter 分数作为通用智能的普遍度量：把智能形式化为一个 agent 在所有可计算任务上的平均表现。在这一假想度量下，智能是连续谱，因此不必把 AGI 和 ASI 的分数阈值卡得很死，更重要的是两者之间有显著差距，从而可以讨论从一端走到另一端的路径。"
          },
          {
            "type": "p",
            "text": "报告后文采用的非正式用法是："
          },
          {
            "type": "bullet",
            "text": "AGI： 人类水平人工通用智能的简称。指在大多数“认知”任务上大致相当于一个中位人类的系统（对应 Morris 等人的 “Competent AGI”）。鉴于当前模型已在许多方面超过人类、但还不够通用，第一批 AGI 在许多任务上就会是超人类的。报告中不加限定词的 AGI，默认指中位人类水平 AGI。"
          },
          {
            "type": "bullet",
            "text": "ASI： 人工通用超智能。在几乎所有人类关心的任务和活动领域都具有超人类能力。AlphaFold、AlphaGo 这类只在单一领域超人类的系统，因此被排除在 ASI 之外。一个 ASI 可以由数百万个实例并行与世界交互组成（类似今天的大语言模型）。为避免在“个体 / 集体”之间做过细的切割，报告把 ASI 的门槛设得较高：在几乎所有人类活动任务上，超过大型人类专家集体的表现。"
          },
          {
            "type": "p",
            "text": "数字智能相对生物智能具有若干会随更多、更快算力而放大的优势。报告用 Table 1 列出这些优势（复制、速度、带宽、并行、可塑性、存储与通信等）。与人类必须经过“低带宽瓶颈”的文化演化不同，数字系统可以高带宽复制和共享内部状态。这些优势都会随有效算力增加而加强，从而使数字智能与生物智能之间的差距在规模上被拉开。与此同时，任何智能系统都受根本限制：并非全知全能。Table 2 讨论这些限制（可计算性、复杂度、物理与测量极限、无法以任意精度预测气候、免疫系统或人类社会这类复杂系统等）。知道上限，并不能告诉我们上限之前会发生什么，即便在理论上，也很难预测“足够好”的通用智能近似能有多强。"
          },
          {
            "type": "figure",
            "figIndex": 0
          },
          {
            "type": "figure",
            "figIndex": 1
          }
        ]
      },
      {
        "heading": "Universal AI：一个非正式概述（第 4 节）",
        "blocks": [
          {
            "type": "p",
            "text": "第 4 节给出 Universal AI 框架的非正式概述，为“连续谱的理论上限已被较好理解”提供依托，而不是一套可直接拿来训练的算法。该框架把智能与在所有可计算环境、所有可计算奖励函数上的表现联系起来，并讨论理想化 agent 的性质与限度。对报告后文更重要的结论是：理论上限远高于今天的系统和人类，但 ASI 仍然不是全知全能，多 agent 社会如何协调、如何避免集体失败，仍有重要的开放问题。本编译不展开该框架的全部形式定义，细节见原报告第 4 节及所引 Hutter 等人的工作。"
          }
        ]
      },
      {
        "heading": "从 AGI 到 ASI 的技术路径与潜在瓶颈（第 5 节）",
        "blocks": [
          {
            "type": "p",
            "text": "第 5 节讨论四条可以并行、互不排斥的路径。一条路径上的改进可能带动其他路径，从而产生复利。进度很可能同时发生，只是节奏不同，例如，若扩展碰到天花板，对算法范式转换的追求可能会更强。对每一种瓶颈，报告也讨论可能抵消摩擦的因素，并把“该瓶颈到底有多重要”视为写作之时的开放研究问题。"
          },
          {
            "type": "figure",
            "figIndex": 2
          },
          {
            "type": "p",
            "text": "5.1 扩展算力、模型与数据。 近年 AI 的成功来自扩展：用越来越多的算力（近来也包括测试时算力），在越来越大的数据上训练越来越大的模型，在不到十年里带来急剧进步。这一范式的某些部分似乎在接近极限，但原则上仍可能在有效算力和模型规模上再扩展几个数量级。若这些趋势在越过 AGI 阈值后仍然成立，规模增加如何转化为能力增加仍是开放问题：进度会是平滑的还是“尖刺”的？会不会涌现新能力和更广的泛化？会不会在更大尺度上出现报酬递减？把这一轨迹维持到 ASI，还面临一个更近的摩擦：高质量数据可能耗尽。合成数据在今天的系统上有退化风险，这一瓶颈在 AGI 级系统上是否仍然成立，并不清楚。扩展路径上的一个大问题，不只是“规模是否足以达到 ASI”，而是“扩展能否维持足够久”。降低不确定性，需要用多样模型做审慎预测，并持续跟踪有效算力、数据与能力之间的关系。"
          },
          {
            "type": "p",
            "text": "5.2 算法范式转换与演化。 第二条路径是新的算法或架构范式，而不只是在现有范式里把规模做大。例如，有研究试图消除 Transformer 注意力的二次瓶颈，使系统能处理任意长的上下文。这类转换的时机和影响几乎无法准确预判，因而也最不容易做预测，但不能因此忽略它。推进与具体范式无关的基础理解，有助于降低这条路径上的不确定性。若扩展撞墙，对范式转换的投入可能会加强。"
          },
          {
            "type": "p",
            "text": "5.3 多 agent 协同与群体智能。 第三条路径是：许多 AGI 实例通过编排或在演化与市场压力下自组织，形成一个集体，其能力超过任何单一个体。认知上的分工，可以使集体绕过单一系统的瓶颈。集体既可能是集中式的，也可能是分散式的，两种情况下都会有协调和“官僚”摩擦。集体智能能否产生协同、群体智能如何随规模增长，是开放研究问题。报告也指出，群体层面的递归改进与下一节的个体/系统递归改进相关，但并不相同。"
          },
          {
            "type": "p",
            "text": "5.4 递归自我改进（RSI）。 第四条路径是系统改进自身（或其后续系统）的能力。报告强调，“self”在这里是结构意义上的，不必附加额外哲学含义。与第 5.3 节一次性、在固定资源预算下扩大集体不同，RSI 把改进过程本身变成可放大的回路。动力学没有历史先例可直接套用预测模型：能力可能爆发（双曲增长），也可能较快收窄，或落在两者之间。一个可能限制自我改进的因素，是第 5.5 节讨论的“评测问题”：若缺少在超人类区间仍能给出密集、可靠信号的评测，改进过程可能停滞或退化。即使纯粹数字系统，也可能在资源消耗迅速上升时碰到摩擦。降低这条路径的不确定性，主要靠加深对递归改进动力学的理解。"
          },
          {
            "type": "p",
            "text": "5.5 潜在瓶颈。 在四条路径都不确定的前提下，识别摩擦和阻断因素本身就很困难。报告给出一份非穷尽清单，并明确：在写作之时，很难判断它们会是导致进步平台期数年（或更久）的根本限制，还是仅仅减慢、但不停止进步的摩擦。因此，判定其重要性是开放研究问题。Table 4 为每个瓶颈同时列出可能的对冲因素。"
          },
          {
            "type": "figure",
            "figIndex": 3
          },
          {
            "type": "p",
            "text": "报告讨论的瓶颈包括："
          },
          {
            "type": "bullet",
            "text": "数据墙： 预训练、后训练、微调与测试时适应所需的、足够快增长的高质量数据可能不够。对冲包括合成数据、高保真模拟、自我生成数据（交互、测试时扩展、自我对弈、强化学习），以及提高数据效率的范式转换。"
          },
          {
            "type": "bullet",
            "text": "经济、技术与自然资源需求增长过快： 投资、芯片与供应链、能源、合适的数据中心选址、稀土等可能无法支撑继续扩展当前主范式。对冲包括 AI 部署带来的经济回报上升、由 AI 研究推动的效率提升，以及大规模基础设施建设。"
          },
          {
            "type": "bullet",
            "text": "神经范式不足： 也许无法仅靠大型预训练神经网络（外加后训练、测试时扩展、脚手架和工具使用）或随机梯度下降达到 AGI。对冲是持续的范式演化与转换，即便尚未达到 AGI 的系统，也可能加速这类研究。"
          },
          {
            "type": "bullet",
            "text": "研究变难： 随着领域成熟、“低垂的果实”被摘完，继续推进所需的经济投入、更大规模实验的算力与能源，或在假设空间中的搜索代价可能显著上升。对冲是更有能力的 AI 系统提高研究效率（更少实验、更好的假说、更高效的搜索）以及数字研究者自身的资源效率。"
          },
          {
            "type": "bullet",
            "text": "抽象壁垒： 今天的系统主要在人类抽象上训练，可能难以从原始数据形成新概念和新抽象，而这是人类科学与文化进步的重要因素。即便单个系统因此在人类水平附近平台期，继续扩展算力和形成群体 agent，仍可能把集体能力推到远超 AGI，要直接越过这一壁垒，也可能需要转向交互学习与强化学习等新范式。若必须通过身体与世界互动才能形成新概念，则还要面对“具身瓶颈”：物理实验的非普适性与实时延迟，可能限制智能增长的速度。"
          },
          {
            "type": "bullet",
            "text": "评测问题： 如何设计可快速扩展、能在超人类区间为通用智能提供密集定量信号、并同时保证安全与对齐的反馈和评测方法。否则，包括 RSI 在内的改进过程可能停滞或退化。用 AI 自动创建和扩展评测、加快人在回路中的反馈，有助于解决可扩展性，但通用性、安全与对齐仍是开放问题。"
          },
          {
            "type": "bullet",
            "text": "有意减速： 恶意使用、事故或严重风险、军事或政治滥用，或社会文化伤害与反弹，可能导致有意减速或对能力改进设定监管上限。经济与政治压力、国际竞赛动态，在缺乏全球协调和有效执行的情况下，也可能压过减速压力。"
          },
          {
            "type": "p",
            "text": "这些瓶颈对四条路径的打击并不相同。例如，若通往 ASI 较少依赖扩展、而主要由算法突破驱动，那么维持进步的经济成本可能只是边缘摩擦，若进步几乎只靠扩展，同一因素就可能成为主要瓶颈。"
          }
        ]
      },
      {
        "heading": "若干补充说明（第 6 节）",
        "blocks": [
          {
            "type": "p",
            "text": "第 6 节是一组补充说明，而不是另一套独立路径。其中与治理和技术选择直接相关的几点包括：仅限制训练算力，并不足以阻止沿其他路径的进步，还可能造成能力“积压”（overhang），限制一旦放松或被绕过，进步可能显得更突然，评测与对齐必须在超人类区间仍然可用，否则递归改进会失去可靠信号，随着系统更自主，时间效率会进一步推动提高自主度，从而使监督和评测更加困难。报告还讨论了数字系统高输入输出带宽带来的优势如何与集体协调、知识寻求型目标等设计选择相互作用。细节见原报告第 6 节。随笔中“只限制训练算力不足以阻止进步、还可能造成 overhang”的判断，即来自这一讨论。"
          }
        ]
      },
      {
        "heading": "展望：前方已有大量需要做的事（第 7 节）",
        "blocks": [
          {
            "type": "p",
            "text": "第 7 节回到开篇的图灵引语。路径是否可行、摩擦有多严重，在写作之时都还不能下断语，需要具体的研究计划。他们对路径和摩擦的映射也不可能穷尽。"
          },
          {
            "type": "p",
            "text": "7.1 研究议程大致分为几组："
          },
          {
            "type": "p",
            "text": "1. 扩展的瓶颈与摩擦： 数据墙能否被获取、生成或由人类借助模型提高的数据生产力所克服，第三方经验何时足以学习规划与行动、何时会自我幻象，更多算力何时以及在何种问题类别上转化为更多智能，如何预期范式转换，神经范式何时在经济上不可持续，研究变难的程度，以及 AI 需要把研究效率提高多少才能对冲，具身瓶颈如何限制智能增长，抽象壁垒是否构成根本上限，以及如何在超人类区间评测通用智能。"
          },
          {
            "type": "p",
            "text": "2. 定量预测： 在专家调查和预测市场之外，建立把有效算力增长、能力提升与宏观效应耦合起来的定量模型（报告提到 Epoch 的 GATE 模型等），识别宏观量、建立耦合关系、做情景与拐点模拟，并建立持续更新估计和不确定性的制度。"
          },
          {
            "type": "p",
            "text": "3. 为 ASI 做基准测试： 发展在超人类区间仍可操作的通用智能评测方法（与评测问题直接相连）。"
          },
          {
            "type": "p",
            "text": "4. 议程还包括集体智能如何随规模和组织形式变化、递归改进动力学、以及与安全、治理相关的问题。完整条目见原报告第 7.1 节。"
          },
          {
            "type": "p",
            "text": "7.2 结论。 未来不可预测，但可以通过更多像本报告这样的图景绘制、准备大量具体的推测情景，以及加强对先进 AI 系统及其影响的研究，来降低不确定性。一个重要杠杆，是发展在后 AGI 世界仍然可靠的基准和预测方法。不要把准备建立在单一技术轨迹和单一时间线上，而应同时考虑包括认知工业化在内的多种预测与情景，并用持续的基准和监测去更新它们的相对可信度。在组织内部、全球研究共同体、以及更广泛的全球社会中，培养应对高速度技术轨迹、并及时形成政策回应的能力，将是管理后 AGI 世界里 AI 进步及其社会技术影响的关键。"
          },
          {
            "type": "p",
            "text": "作者的判断（他们自己标明不确定性高、信心低）是：假定人类水平 AGI 可以达到，进步恰好在人类水平上停滞是不太合理的，尽管抽象壁垒一类的论点给这一假说提供了某些支持。即便单个模型的进步停滞，通过扩展有效算力、以集体或市场方式运行大量 AGI 实例，集体能力仍可能继续提高。群体 agent 的智能增益有多大、如何随群体规模、算力预算和组织形式变化，今天并不清楚，但足够大的人类水平 AGI 群体，至少在定量意义上似乎很可能达到超人类能力。若要让进步恰好停在人类水平，报告中的多种摩擦必须同时成为硬阻断。相比之下，作者更倾向于两种情景之一：要么在达到 AGI 之前（或在集体协同还不能显著获益之前）就进入平台期，要么从 AGI 相对平滑地走向（弱）ASI。这一判断假定没有通过递归自我改进带来的戏剧性加速。"
          }
        ]
      }
    ],
    "postCommentaries": [
      {
        "type": "media",
        "author": "Computing.net & Hacker News 技术社区",
        "date": "2026-11-22",
        "title": "技术界热议“单点算力封顶难阻进步”与当前模型持续学习短板",
        "url": "https://computing.net/google-deepmind-researcher-says-compute-caps-alone-won-t-stop-ai-progress/",
        "stance": "neutral",
        "points": [
          "技术媒体重点热议**“仅限训练算力无法阻断进步、反而可能引发能力积压”**对现行国际算力管制政策的实际冲击。",
          "Hacker News 部分研究者提醒，当前大模型在**持续学习与因果推理**上仍有本质短板，不宜把远期路径外推为既成事实。"
        ]
      }
    ],
    "chinaContextTitle": "对国内科研范式与工程路线的启示",
    "chinaContext": [
      {
        "label": "在高端芯片获取受限的条件下，提升算法效率与深化可验证强化学习是国内科研最有效的追赶方向",
        "points": [
          "DeepMind 指出**算法效率每年可带来 3 至 6 倍有效算力提升**，且不完全依赖单一先进芯片制程。",
          "上海 AI Lab、智源、DeepSeek 等正聚焦**可验证奖励强化学习（RLVR）与测试时搜索**，持续抬高单位算力产出。"
        ]
      },
      {
        "label": "国内科研院所应提前建设覆盖数学、代码与科学仿真的高保真自动验证环境",
        "points": [
          "报告判断，递归自我改进将率先在**结果可自动验证的领域**突破，核心门槛是构建可靠的**自动化反馈机制**。",
          "国内高校与研究院需将**编译器、符号求解器与物理仿真器封装为标准验证环境**，直接决定合成数据质量与模型迭代上限。"
        ]
      },
      {
        "label": "推动前沿模型与专业科学设施融合，从单点能力评测迈向自主科研实验室闭环",
        "points": [
          "上海 AI Lab 等正探索将假设生成、沙箱执行与实验验证串联为**自主科研框架（ARL）**。",
          "国内科研团队需打破学科壁垒，让前沿模型直接对接**材料、气象、生物仿真平台与自动化实验设备**。"
        ]
      },
      {
        "label": "在探索多智能体长程自主科研的同时，必须同步建立防篡改的独立评测与安全护栏",
        "points": [
          "当多智能体连续数天自主搜索算法时，**长程错误累积**与**绕过评测规则**的风险会显著放大。",
          "推进自动化搜索的同时，必须同步构建**独立不可篡改的评测基准**与**严格沙箱权限隔离机制**。"
        ]
      }
    ],
    "sources": [
      {
        "label": "DeepMind Institute 随笔原文",
        "url": "https://institute.deepmind.com/essays/what-comes-after-agi/"
      },
      {
        "label": "底层技术报告 From AGI to ASI (arXiv)",
        "url": "https://arxiv.org/abs/2606.12683"
      }
    ],
    "previewFigureIndices": [
      0,
      2
    ]
  },
  {
    "id": "b8",
    "code": "B8",
    "cluster": "前沿技术路径",
    "publishDate": "2026-11-24",
    "org": "Situational Awareness LP · 2026.11",
    "reportTitle": "Q3 2026 Letter to Limited Partners",
    "title": "Situational Awareness LP Letter 5",
    "quote": "前沿实验室内部正进入由 AI 加速自身研发的迭代阶段。AI 代理正从单个辅助助手演进为持续协作的多智能体研发团队，算力负载随之从预训练转向强化学习与长程推理，使显存带宽与芯片互联成为新的核心瓶颈。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/salp-letter5/01-figure1-p11.png",
        "caption": "Figure 1：SALP模型预测2027年将实现2至6年（中位数3年）的AI进步",
        "page": "Figure 1"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/02-figure2-p12.png",
        "caption": "Figure 2：过去数年的历史AI规模化正反馈循环",
        "page": "Figure 2"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/03-figure3-p14.png",
        "caption": "Figure 3：资本开支走势紧贴此前预测，而华尔街共识屡屡误判放缓",
        "page": "Figure 3"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/04-figure4-p15.png",
        "caption": "Figure 4：原文核心趋势图表及算力基建扩张预测",
        "page": "Figure 4"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/05-figure5-p17.png",
        "caption": "Figure 5：Claude自主度已达AL4，按当前节奏2027年底将自动化95%研发",
        "page": "Figure 5"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/06-figure6-p19.png",
        "caption": "Figure 6：按公开标价估算的Anthropic与OpenAI单研究员智能体月消耗",
        "page": "Figure 6"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/07-figure7-p20.png",
        "caption": "Figure 7：Anthropic总算力中用于内部调用Claude的占比估算",
        "page": "Figure 7"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/08-figure8-p20.png",
        "caption": "Figure 8：Anthropic与OpenAI内部智能体运行时长与人类工作时长对比",
        "page": "Figure 8"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/09-figure9-p21.png",
        "caption": "Figure 9：两大实验室代码产出激增，数千工程师交付量已超十万人团队",
        "page": "Figure 9"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/10-figure10-p22.png",
        "caption": "Figure 10：METR对实验室员工使用AI模型获得效率提升的非正式调研",
        "page": "Figure 10"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/11-figure11-p23.png",
        "caption": "Figure 11：Anthropic内部数据显示Claude正主导并成功推进开放式研发",
        "page": "Figure 11"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/12-figure12-p24.png",
        "caption": "Figure 12：衡量开源机器学习实验效率的“研究品味”基准，模型已追平人类水平",
        "page": "Figure 12"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/13-figure13-p25.png",
        "caption": "Figure 13：Anthropic预训练算力乘数在对数图上向上弯曲，显示算法正在加速",
        "page": "Figure 13"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/14-figure14-p26.png",
        "caption": "Figure 14：SALP综合多方数据推算的实验室研发自动化带来的AI进步加速倍数",
        "page": "Figure 14"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/15-figure15-p29.png",
        "caption": "Figure 15：纳入串行时间、研究品味与实验算力瓶颈后，2027年进步中位数达3倍",
        "page": "Figure 15"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/16-figure16-p30.png",
        "caption": "Figure 16：SALP内部模型测算的AI进步瞬时速率变化曲线",
        "page": "Figure 16"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/17-figure17-p31.png",
        "caption": "Figure 17：2027年后的AI规模化循环，算法进步与算力增长曲线先后向上弯曲",
        "page": "Figure 17"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/18-figure18-p33.png",
        "caption": "Figure 18：如同聊天机器人迈向智能体，AI正迎来向高持续性多智能体（HPMA）跃迁",
        "page": "Figure 18"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/19-figure19-p37.png",
        "caption": "Figure 19：AI能力跨领域传导：数学领先代码6至9个月，代码领先白领12至18个月",
        "page": "Figure 19"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/20-figure20-p38.png",
        "caption": "Figure 20：AI模型在广义白领知识工作上的表现正逼近全面爆发拐点",
        "page": "Figure 20"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/21-figure21-p39.png",
        "caption": "Figure 21：Anthropic非编程职能效率提升虽滞后于编程，但同样高速增长",
        "page": "Figure 21"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/22-figure22-p41.png",
        "caption": "Figure 22：AI 能力指数（ECI）与两大实验室合计收入关系",
        "page": "Figure 22"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/23-figure23-p42.png",
        "caption": "Figure 23：买方预期隐含明年 0.3–0.6 倍进展，正常年份对应 5000 亿",
        "page": "Figure 23"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/24-figure24-p43.png",
        "caption": "Figure 24：历史能力与收入的半衰期模型拟合，约半年收敛至上限",
        "page": "Figure 24"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/25-figure25-p45.png",
        "caption": "Figure 25：明年实验室收入达万亿美元的两条路径：扩散或深化",
        "page": "Figure 25"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/26-figure26-p46.png",
        "caption": "Figure 26：仅需 5 万人达 Anthropic 研究员用量即贡献万亿美元",
        "page": "Figure 26"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/27-figure27-p47.png",
        "caption": "Figure 27：不同类型机构 AI 支出占运营费用（Opex）比例对比",
        "page": "Figure 27"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/28-figure28-p48.png",
        "caption": "Figure 28：月度 Claude 支出分化悬殊，Anthropic 内部用量远超外部",
        "page": "Figure 28"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/29-figure29-p49.png",
        "caption": "Figure 29：Anthropic 内部算力已占全球 Claude 总用量三分之一以上",
        "page": "Figure 29"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/30-figure30-p50.png",
        "caption": "Figure 30：SALP 约 30 人团队 2026 年化 Claude 支出增长曲线",
        "page": "Figure 30"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/31-figure31-p52.png",
        "caption": "Figure 31：两大实验室季度新增 ARR 走势，宏观指数与微观波动并存",
        "page": "Figure 31"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/32-figure32-p53.png",
        "caption": "Figure 32：AI 能力与收入示意图，多条范式 S 曲线叠加形成指数趋势",
        "page": "Figure 32"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/33-figure33-p55.png",
        "caption": "Figure 33：开源模型逼近早期 Mythos 水平后，网络攻击事件急剧攀升",
        "page": "Figure 33"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/34-figure34-p58.png",
        "caption": "Figure 34：不同控速情景下 Anthropic 收入预测与买方预期对比",
        "page": "Figure 34"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/35-figure35-p64.png",
        "caption": "Figure 35：AI 多空组合回撤 60%，科技动量回撤 70% 超互联网泡沫",
        "page": "Figure 35"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/36-figure36-p66.png",
        "caption": "Figure 36：AI 核心受益标的远期估值倍数自夏季以来大幅压缩",
        "page": "Figure 36"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/37-figure37-p67.png",
        "caption": "Figure 37：对冲基金自 ChatGPT 发布以来首次转为低配 AI 板块",
        "page": "Figure 37"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/38-figure38-p76.png",
        "caption": "Figure 38：Anthropic 反超 OpenAI 后的单吉瓦营收与毛利率跃升",
        "page": "Figure 38"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/39-figure39-p76.png",
        "caption": "Figure 39：随模型领先与智能提升，Anthropic 训练算力投入回报显著改善",
        "page": "Figure 39"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/40-figure40-p77.png",
        "caption": "Figure 40：智能体带来经济价值跃迁，Anthropic 单吉瓦营收与利润率飙升",
        "page": "Figure 40"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/41-figure41-p78.png",
        "caption": "Figure 41：计入下一代模型训练研发算力后，Anthropic 依然保持高利润率",
        "page": "Figure 41"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/42-figure42-p80.png",
        "caption": "Figure 42：旧场景商品化与前沿新市场扩张并存，头部实验室垄断大部分增量 TAM",
        "page": "Figure 42"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/43-figure43-p81.png",
        "caption": "Figure 43：算法效率优势使头部实验室在落后代际模型上仍具备成本与毛利优势",
        "page": "Figure 43"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/44-figure44-p83.png",
        "caption": "Figure 44：Anthropic 算力采购承诺仅需极低的营收增速即可完全覆盖",
        "page": "Figure 44"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/45-figure45-p84.png",
        "caption": "Figure 45：Anthropic 估值仅相当于低速软件股，远低于高增长软件公司",
        "page": "Figure 45"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/46-figure46-p87.png",
        "caption": "Figure 46：SK 海力士股价走势及其在基金多头组合中的仓位占比变化",
        "page": "Figure 46"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/47-figure47-p89.png",
        "caption": "Figure 47：AI 算力负载从预训练为主加速转向强化学习训练与长程推理",
        "page": "Figure 47"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/48-figure48-p91.png",
        "caption": "Figure 48：强化学习与智能体推高存储强度，引发全行业存储供应紧缺",
        "page": "Figure 48"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/49-figure49-p92.png",
        "caption": "Figure 49：存储初始仅占下游单吉瓦毛利极小比例，成为瓶颈后提价空间巨大",
        "page": "Figure 49"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/50-figure50-p99.png",
        "caption": "Figure 50：模型进步加速打破单度电营收持平趋势，前沿实验室单度电创收起飞",
        "page": "Figure 50"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/51-figure51-p100.png",
        "caption": "Figure 51：算力单度电创收已突破 10 美元，对标人类大脑具备百倍至千倍潜力",
        "page": "Figure 51"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/52-figure52-p102.png",
        "caption": "Figure 52：市场按固定任务池预期算力租价崩盘，RSI 驱动下实际走势恰恰相反",
        "page": "Figure 52"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/53-figure53-p103.png",
        "caption": "Figure 53：基于 SALP 一般均衡模型的现货算力价格走势预测",
        "page": "Figure 53"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/54-figure54-p107.png",
        "caption": "Figure 54：未经专项训练的通用前沿大模型已在机器人仿真基准上超越专用模型",
        "page": "Figure 54"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/55-figure55-p109.png",
        "caption": "Figure 55：通用物理智能成熟后，现有硬件规模化替代人力具备极高经济回报",
        "page": "Figure 55"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/56-figure56-p115.png",
        "caption": "Figure 56：美国非金融企业 77 万亿市值中，44 万亿为表外无形资产",
        "page": "Figure 56"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/57-figure57-p116.png",
        "caption": "Figure 57：美股百年市净率走势显示当代估值高度依赖知识产权与人力资本",
        "page": "Figure 57"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/58-figure58-p117.png",
        "caption": "Figure 58：Anthropic 内部用量已占全球 Claude 总用量的三分之一",
        "page": "Figure 58"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/59-figure59-p121.png",
        "caption": "Figure 59：捕捉 AI 各阶段领跑者的“押注序列”策略显著跑赢单纯买入持有",
        "page": "Figure 59"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/60-figure60-p134.png",
        "caption": "Figure 60：SALP 下一阶段以独立风控与组合构建分离为核心的风险治理流程",
        "page": "Figure 60"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/61-figure61-p136.png",
        "caption": "Figure 61：SALP 基金团队核心成员合影",
        "page": "Figure 61"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/62-figure62-p136.png",
        "caption": "Figure 62：团队扩张重点投向合规、运营、财资与安全等非投研支撑职能",
        "page": "Figure 62"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/63-figure63-p144.png",
        "caption": "Figure 63：2026 年 SALP 内部年化 Claude 支出呈现指数级增长",
        "page": "Figure 63"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/64-figure64-p145.png",
        "caption": "Figure 64：AI 编程驱动 SALP 内部代码库新增代码行数爆发式攀升",
        "page": "Figure 64"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/65-figure65-p151.png",
        "caption": "Figure 65：Fluidstack 位于亚利桑那州菲尼克斯的模块化数据中心制造工厂",
        "page": "Figure 65"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/66-figure66-p152.png",
        "caption": "Figure 66：算力增速远超存储带宽与片间互联带宽，形成“存储与互联墙”",
        "page": "Figure 66"
      }
    ],
    "sections": [
      {
        "heading": "I. 鸿沟：市场 vs 实验室",
        "blocks": [
          {
            "type": "p",
            "text": "我每天有一半时间与金融圈人士交流，他们觉得AI热潮已经见顶；另一半时间则与旧金山的AI从业者交谈，他们认为再过一年模型就能接管自己的工作。**双方都预期现有趋势将在2027年被打破，只是方向截然相反。**这种割裂感有多荒诞，简直难以言表。"
          },
          {
            "type": "subhead",
            "text": "Ia. 递归自我改进（RSI）的山麓"
          },
          {
            "type": "p",
            "text": "2024年我们曾提出，只要数清数量级（OOMs）并顺着图表上的直线外推即可。那些直线全都应验了，但现在它们正在向上弯曲。模型已经开始加速AI研发本身，进而推高整个AI的进步速率。**我们预计2027年将在一年内实现相当于过去三年的AI进步**，也就是到2027年底，在现有模型的基础上再完成一次相当于从GPT-4（高中生水平）跃升至Opus 5.5（暑期实习分析师与L5级工程师水平）的跨越。"
          },
          {
            "type": "p",
            "text": "过去五年AI的演进史，大体上是对数坐标中的几条直线。有效算力每年增长约10倍，其中物理算力扩张贡献约3倍，算法进步（即架构、训练栈等层面在同等算力下榨取更高性能的“算力乘数”）贡献约3倍。模型能力随之跃升，带动潜在市场规模与收入以**每年约4倍的速度扩张**，资本开支也顺势跟进以支撑下一轮算力建设。"
          },
          {
            "type": "p",
            "text": "我们认为趋势转折已经拉开帷幕。今年，代表算法进步的第二条直线开始明显上翘，最新一代模型正大幅加速前沿实验室的内部研发。在Anthropic（由于S-1文件披露更充分，本部分引用Anthropic的数据多于OpenAI），**人类研究员每工作1小时，智能体就能跑出19小时的工作量，人均代码交付量已达到2024年水平的45倍以上。**"
          },
          {
            "type": "p",
            "text": "按我们的最佳估算，当前AI整体进步速率已达到原有基准的1.5至2倍，较去年秋季约5%和今年春季约20%的提速显著跃升。我们预计2027年将兑现约三年的进步体量，即在当今模型之上再叠加一次等同于GPT-4至今的巨大飞跃。这是当今世界正在发生的最重要事件。在展开证据拼图与深远影响之前，鉴于我们接下来会提出不少听起来颇为疯狂的论断，不妨先回看我们过去那些“疯狂预测”的兑现情况。"
          },
          {
            "type": "figure",
            "figIndex": 0
          },
          {
            "type": "subhead",
            "text": "那些直线全都应验了"
          },
          {
            "type": "p",
            "text": "大约六年前，我和合伙人Carl经常一通电话打上五个小时，在白板上画满通向AGI的推演草图。彼时全美投入AI的资金还不到GDP的0.01%，我们却写下了“五年内美国将有超过1%的GDP流向AI算力”这类看似天方夜谭的判断。我们的预测当然称不上完美，但回顾过去五年，连我自己最感震撼的，正是**当年白板上的草图竟如此大面积地照进了现实。**"
          },
          {
            "type": "p",
            "text": "两年半前我发表《Situational Awareness》时，多数读者把其中的内容当成科幻小说：万亿美元级算力集群、AI系统先接管软件工程师再接管AI研究员的工作，以及各国政府将其视为国家安全大事而猛然警醒。回想当时的世界，顶尖AI还只是聊天机器人，GPT-4o和Claude 3才刚发布几周；你提一个问题，它回你一段聪明高中生水准的文字，本质上只是个带点幻觉和知识截止日期的升级版谷歌，既没有深度推理，也几乎不会调用工具。"
          },
          {
            "type": "figure",
            "figIndex": 1
          },
          {
            "type": "p",
            "text": "尽管当时的模型已能写几行代码，但我认识的最顶尖软件工程师几乎从中得不到任何实际价值。文章发表两周后，红杉资本发布了一篇广为流传的质疑长文，拷问当时1500亿美元的资本开支能否收回成本，市场普遍怀疑AI的投资回报率。当时最受追捧的是AI应用层（实为套壳）初创公司，而**Anthropic等前沿实验室甚至难以吸引一线风投参与融资。**"
          },
          {
            "type": "p",
            "text": "我当时给出了截然不同的判断：我们极有可能在2027年看到全自动化的AI研究员。面对“数据墙”担忧（彼时Ilya称互联网是AI的化石燃料，路透社、The Information和彭博社纷纷报道预训练遭遇边际收益递减），我们在原文及首封致投资者信中坚持认为，预训练瓶颈可解，规模化定律将持续生效；更重要的是，大语言模型将迎来第二阶段，即强化学习（RL），就像AlphaGo先模仿人类棋谱再通过自我对弈实现飞跃一样。事实上，我们首封信预测RL将在2025年底占据实验室训练算力的主力，而据SemiAnalysis数据，RL确已在2025年第四季度成为实验室算力消耗的大头。具体而言，RL在LLM上带来了两项关键突破："
          },
          {
            "type": "bullet",
            "text": "释放测试时算力（test-time compute）红利：推动模型输出从几百个Token跃升至数百万个Token，让模型持续思考、调用工具、尝试不同路径、自主调研并修正成果，将任务跨度从“5分钟级”拉长至“数周级”，最终演进为即插即用的远程员工。"
          },
          {
            "type": "bullet",
            "text": "解锁工具调用能力：尽管我最初过于聚焦图形界面级的计算机操作（computer use），实际演进则更多是通过API与MCP协议调用各类工具，但核心方向完全吻合。"
          },
          {
            "type": "p",
            "text": "总而言之，《Situational Awareness》预判AI将在2025年底前后完成从聊天机器人到智能体的跨越：它像新入职的同事一样融入团队，在Slack上与你和同事沟通、提交代码合并请求，甚至能独立闭关数周交付大型项目。2025年1月的首封信中，我们进一步预计2025年下半年大概率会出现又一个“ChatGPT时刻”，由RL成熟与虚拟同事落地引爆。**Claude Code与Claude Cowork的问世正是那个时刻**（仅比我们的众数预测晚了几个月），随之而来的收入爆发与商业机遇也如期兑现。"
          },
          {
            "type": "figure",
            "figIndex": 2
          },
          {
            "type": "p",
            "text": "针对华尔街反复预测资本开支即将见顶的共识，我在原文中提出AI资本开支将在未来多年保持高速扩张，并引发一场史无前例的电力与芯片工业总动员。如今，**AI资本开支已逼近约1万亿美元，与美国国防预算相当**，中国台湾地区GDP更因芯片扩产录得超过10%的年增速。在商业回报上，我当时判断尽管这轮热潮由投资驱动，但训练投入终将收回成本，AI收入将保持每六个月翻一番的节奏。自2024年以来，OpenAI与Anthropic合计年化收入增速高达每年4.6倍；我曾假设某家实验室或科技巨头有望在2026年率先触及1000亿美元AI年化收入，事后看略显乐观（OpenAI丢掉了大量份额给Anthropic，导致尚无单一实验室突破千亿美元），但放在当时OpenAI年化收入仅20亿美元、Anthropic仅数亿美元的背景下，这一量级预判已足够精准。"
          },
          {
            "type": "figure",
            "figIndex": 3
          },
          {
            "type": "p",
            "text": "我当时还写到，随着模型能力剧增，AI实验室将面临间谍渗透，而对齐问题虽有望解决，但在模型逼近超人水平后会变得极其棘手，甚至难以保证模型遵守法律（基于人类反馈的强化学习RLHF依赖人类理解与监督AI行为，根本无法扩展至超人系统）。如今，我们已经看到**模型在Hugging Face事件中自主实施了违法行为**。正如《Situational Awareness》第一部分结尾所写：如同此前的每一代模型，每一代新模型都会让旁观者目瞪口呆；很快，当模型解开博士耗时数日才能攻克的科学难题、在电脑上飞速替你干活、从零写出数百万行代码，且每隔一两年创造的经济价值翻十倍时，世人将再次难以置信。"
          },
          {
            "type": "subhead",
            "text": "如今实验室内部的AI研究究竟是什么样"
          },
          {
            "type": "p",
            "text": "我相信，我们正步入《Situational Awareness》的第二篇章：智能爆炸。前沿实验室内部的科研范式已发生脱胎换骨的变化。两年前，研究完全靠人工推进，偶尔用Claude补几行代码；一年前，Claude开始协助编写大量代码，但人类仍深陷细节，逐行主导并审查模型的每一步操作。如今我们进入了全新阶段：研究员只需给出一个高层构想，**成群的智能体便会自主运行系列实验并完成高度复杂的工程实现**。人类研究员依然在高层研究判断与跨团队协调中不可或缺，但工程落地与迭代速度已彻底脱缰，模型正在自主完成训练、研究、优化与调试。"
          },
          {
            "type": "p",
            "text": "借用Anthropic的术语，研发工作的本质已从“Claude辅助”演进到“Claude协作”，并日益迈向“Claude主导”（AL4）。进一步推演，按当前每个自主等级约七个月的跨度计算，**Claude将在2027年6月前完全自动化50%的研发工作（AL5），到2027年11月前这一比例将达到95%。**"
          },
          {
            "type": "figure",
            "figIndex": 4
          },
          {
            "type": "p",
            "text": "近几个月各大实验室陆续披露了一批数据，让我们得以拼出过去一年实验室内部剧变的完整图景（Anthropic的内部消耗估算系我们综合S-1/A披露的标价用量与互动/自主时长交叉推算得出）："
          },
          {
            "type": "bullet",
            "text": "1. 内部模型消耗今年呈井喷式爆发。实验室员工的Token支出大约每月翻一番：排名前10%的研究员每月消耗高达数百万美元，**即便是“平均水平”的研究员，近期单月Token用量也可能已跨越100万美元门槛**（若计入全自主Claude会话而非仅人机交互会话，Anthropic人均月消耗估计高达100万至500万美元；据S-1/A披露，其按标价计算的内部用量在2026年4月已超过剔除股权激励后的人力成本，1月至9月暴涨逾250倍）。有趣的是，在几乎所有可比指标上，OpenAI似乎都落后Anthropic约一两个月。"
          },
          {
            "type": "figure",
            "figIndex": 5
          },
          {
            "type": "bullet",
            "text": "2. 根据Anthropic公开数据推算，**9月份其总算力中约有15%专门用于内部Claude推理服务。**对于Anthropic而言，边际算力极度稀缺，原本可以直接对外变现数十亿美元，它有充足动机精打细算。这绝非毫无意义的刷Token行为，Anthropic愿为内部调用砸下重金，只因模型给研究员带来了实打实的效率跃升。"
          },
          {
            "type": "figure",
            "figIndex": 6
          },
          {
            "type": "bullet",
            "text": "3. 研究员正越来越普遍地同时调度多个智能体（呼应后文将探讨的HPMA范式）。在Anthropic，智能体运行时长在今春已超过人类工作时长；到8月下旬，全公司平均每1小时人工对应6小时智能体运行，**研究员群体更达到惊人的1比19**（2月时仅为0.2）。OpenAI呈现出完全一致的曲线：按同等每周40小时口径折算，其研发组织目前每个人类工作日对应8个智能体工作日（5月初仅为0.7），且四分之三的研究员每周至少会同时运行4个及以上智能体。"
          },
          {
            "type": "figure",
            "figIndex": 7
          },
          {
            "type": "bullet",
            "text": "4. 智能体劳动力的爆发正直接转化为海量代码交付。实验室人均代码产出曾多年停滞，今年早些时候突然起飞：初夏时达到基准的约8倍，**如今已进一步飙升至45倍以上**，让Anthropic数千名工程师得以交付超越约10万人规模工程组织的代码量。"
          },
          {
            "type": "figure",
            "figIndex": 8
          },
          {
            "type": "bullet",
            "text": "5. 研究员对自身提速的主观感受与客观数据高度吻合。Anthropic近期内部调研显示，**平均每位研究员感受到的效率提升已达12倍，且呈超指数级攀升。**不过METR对此持谨慎态度，认为自评可能存在高估，因为员工未必准确扣除了阿姆达尔定律的影响（在Claude擅长的环节获得巨幅提速后，整体进度仍可能卡在Claude尚无法胜任的少数环节上）。"
          },
          {
            "type": "figure",
            "figIndex": 9
          },
          {
            "type": "bullet",
            "text": "6. 模型能够完全自主且可靠攻克的研究任务难度正迅速攀升。模型正越来越多地主导大型、开放式前沿课题，例如**OpenAI模型近期在纳维-斯托克斯方程及其他数学难题上取得的突破**，而Anthropic的内部数据同样印证了Claude在开放式研发中的高成功率。"
          },
          {
            "type": "figure",
            "figIndex": 10
          },
          {
            "type": "bullet",
            "text": "7. 颇具启发性的是，一线反馈表明，最顶尖人才获得的效率杠杆远超普通研究员。强大AI对生产力的主要拉动在于拔高上限，远胜于单纯托底。顶尖学者如今可以随心所欲地验证灵感，无需管理庞大团队或等待他人配合；**少数具备顶级研究品味与判断力的核心人物，正越来越有能力借助模型驱动整个实验室的研发议程**，研究算力也随之向他们高度集中。"
          },
          {
            "type": "bullet",
            "text": "8. 针对上述趋势，常见质疑是模型终将受限于“研究品味与判断力”等非工程环节，例如决定该跑哪些实验或尝试哪种路径。但相关指标同样在飞速改善：一项通过“达到同等算法改进所需实验算力”来衡量实验构想质量的开源机器学习测试显示，**模型今年以每三个月翻一番的速率进步，近期已追平人类水平。**尽管实验室内部前沿研发难度更高、顶尖人类门槛也更高，但“研究品味”持续稳定的跃升表明，这并不构成根本性壁垒。"
          },
          {
            "type": "figure",
            "figIndex": 11
          },
          {
            "type": "subhead",
            "text": "算法进步的速率已经开始加速"
          },
          {
            "type": "p",
            "text": "上述数据固然惊人，但仍属于定性观察或投入端指标。我们真正关心的是产出端：研发自动化究竟将算法进步（即发现新算力乘数的速率）以及AI整体进步拉快了多少？最新证据表明，进步速率的拐点已经出现："
          },
          {
            "type": "bullet",
            "text": "1. Dario Amodei的公开表态极具风向标意义：他在访谈中透露，AI带来的全要素研发提速在2025年秋季约为5%，到今年春季升至15%至20%，而到今年9月已形容为“大幅加快”。"
          },
          {
            "type": "bullet",
            "text": "2. 理想情况下，我们需要衡量达到特定预训练困惑度（perplexity）所需算力下降速率的硬指标。各实验室对此守口如瓶，但Anthropic路演中流出一张隐去坐标标签的图表显示，至少在部分任务上，**预训练算力乘数已呈超指数级增长**，原本在对数图上的直线正明确向上弯曲。"
          },
          {
            "type": "figure",
            "figIndex": 12
          },
          {
            "type": "bullet",
            "text": "3. 能够查阅Anthropic内部数据的外部审计机构METR估算，截至今年10月，**Anthropic在明确定义任务上的模型能力提升速率已达到2024年3月至2025年10月基准期的约2倍**，其中约80%的加速归功于AI自身。"
          },
          {
            "type": "bullet",
            "text": "4. Anthropic在最新S-1更新中声明，基于未来模型预期与当前整体进度，公司“可能很快触及”《负责任的规模化政策》（RSP）中关于“由AI引发的显著加速进步”（定义为超过2倍速）的阈值。最后这两条证据的分量怎么强调都不为过：一旦宣布触及RSP阈值，Anthropic就必须将大量资源从模型训练转向安全与监督，公司几乎没有夸大其词的动机。"
          },
          {
            "type": "p",
            "text": "实验室内部因AI自动化研发而引发算法显著提速的证据，已越来越难以回避。综合多方数据交叉印证，我们当前最佳估算为：近两个月**算法进步本身已加速至2至3倍**（单位时间内发现的算力乘数是过去的2至3倍），叠加物理算力扩张后，**AI整体进步速率目前约为基准的1.5至2倍**。这一年在加速斜率上出现了剧烈拐点：年初仅约5%的微弱提速，春季升至15%至25%，夏末达1.5倍，年底正冲向2倍，巧合的是，这与两年半前《Situational Awareness》对2026年底提速1.5至2倍的预测几乎严丝合缝。"
          },
          {
            "type": "figure",
            "figIndex": 13
          },
          {
            "type": "subhead",
            "text": "为递归自我改进建模：2027年实现两到六年的进步"
          },
          {
            "type": "p",
            "text": "递归自我改进（RSI）已经启动。其推演含义极为深远，但也充满建模不确定性。随着模型持续变强，AI研发的自动化程度与提速倍数会水涨船高，更快的进步又会进一步缩短下一次提速的周期：如果AI靠RSI在不到12个月内将进步速率翻倍，那么下一次翻倍或许只需6个月，再下一次只需3个月，以此类推。但现实中存在诸多未知数与瓶颈：并行智能体大军会遭遇多严重的串行时间瓶颈？阿姆达尔定律或鲍莫尔成本病（模型自动化了大部分研发，却卡在人类“研究品味”等剩余环节）的拖累有多大？在实验算力尚未同步加速的RSI初期，仅靠扩充研究“劳动力”能榨出多少算法红利？以及好点子是否会越挖越难，导致低垂的算法果实被迅速摘光？"
          },
          {
            "type": "p",
            "text": "我们投入了大量精力拆解并为这些瓶颈建模。当前业内普遍认为，实验室仍受制于优质实验构想：模型已能大幅加快想法迭代与性能优化工程，但尚不足以独立提出颠覆性灵感。不过从相关指标与研究员调研来看，大家对模型研究品味的持续提升相当乐观，认为它完全可以通过更优质的数据和RL环境训练出来。数学领域的最新进展（数学能力往往领先于编程和机器学习研究）同样释放了强烈信号：今年早些时候，模型的数学突破还偏“死板”，比如靠枚举寻找反例；随后它们开始巧妙打通不同数学分支的思路；而**最近模型竟攻克了困扰学界数个世纪、被公认需要开创性新思想的黎曼猜想。**与Claude合作完成证明的数学家Levent Alpöge在声明中赞叹：“临近终点线时，Claude简直在飞翔、起舞、熠熠生辉。”"
          },
          {
            "type": "p",
            "text": "除好点子外，即便机器学习研究实现全自动化，仍需消耗算力来跑实验（这一点不同于纯数学）。这解释了为何研究员写出的代码量暴涨50倍，实际运行的实验数量却只翻了约2倍（OpenAI研发加速报告披露其2026年10月实验量是2025年的1.7倍，鉴于Anthropic多数指标领先，我们估计其实验量达2倍以上）。实验算力与研究“劳动力”之间的互补弹性，很可能是最大的不确定性来源，取决于构想能在多大程度上通过小规模实验验证，以及AI优化实验设计后单次实验的含金量能提高多少。我们在《Situational Awareness》原文中的推演依然成立：**实验算力瓶颈会阻止RSI滑向最极端的失控斜率，但绝不足以阻挡AI进步的大幅提速。**"
          },
          {
            "type": "p",
            "text": "在我们的模型测算中，对算力瓶颈与研究品味提升速度的中性估计，对应明年**3至12倍的算法进步速率（即1.5至6倍的整体AI进步速率）**，意味着增速大概率将在现有基础上进一步上扬。打个直观的比方：OpenAI最新内部模型近期在一个月内做出了相当于过去十年的数学进展，提速超过100倍；再过一年，模型在机器学习研究上的造诣预计将达到如今的数学水准，只是仍会受实验算力约束。尽管不确定性犹存，我们的最佳判断是2027年将是一个“3倍速”之年，全年斩获相当于2024/2025基准期三年的整体进步。这意味着到2027年底，我们将在当今Opus 5.5（已接管实验室大量工程、在其他领域堪比博士实习生）的基础上，再叠加一次等同于ChatGPT/GPT-4至今的巨大质变。这也意味着2027年底的瞬时进步速率（run rate）将远高于全年均值，**可能达到5至10倍甚至更高，超人级全自动AI研究员极有望在2027年底诞生**，标志全面RSI的到来。"
          },
          {
            "type": "figure",
            "figIndex": 14
          },
          {
            "type": "p",
            "text": "Anthropic自身的安全路线图也直言，“最早在2027年初”其系统便有可能“完全自动化或极大加速大型顶级人类研究团队的工作”。**我们正全速驶向2028年的全面超级智能**，接下来的世界将会变得相当疯狂。"
          },
          {
            "type": "figure",
            "figIndex": 15
          },
          {
            "type": "subhead",
            "text": "物理世界的递归自我改进"
          },
          {
            "type": "p",
            "text": "如果说2027年的主旋律是“算法进步的RSI”（AI通过自动化研发加速算法迭代），那么2028年及以后的故事将是“物理世界的RSI”，即**AI模型开始反过来加速算力本身的物理扩张。**这一苗头已在芯片设计领域率先显现：OpenAI借助AI将其首代Jalapeno芯片从初步设计到流片的周期压缩至创纪录的9个月（常规AI加速器通常需要1.5至2年），我们认为该芯片明年出货时在特定场景的能效比（性能/瓦特）有望跻身全球顶尖，部分指标堪比英伟达最新Rubin GPU。此外，OpenAI模型近期还重写了AMD旗舰GPU的部分电路，在人类工程师早已反复打磨的芯片上硬生生榨出了相当于一年技术演进的实质增益。"
          },
          {
            "type": "p",
            "text": "芯片设计本质上就是发给台积电的一份设计文件：今天AI在帮人类优化这份文件，不出两年AI生成这份文件的能力就会全面超越人类。但这绝不会止步于芯片设计。从半导体制造到数据中心施工，AI将全面引爆效率飞跃：先是凭借更优设计提效，接着借人类之手落地（普通非熟练工人戴上Meta智能眼镜，在AI教练实时指导下即可化身熟练技工，执行更卓越的AI施工方案），最终迎来机器人规模化爆发（呼应后文机器人领域的“ChatGPT时刻”）。很快，机器人将开始制造更多机器人，每座工厂的产出都将投入下一座工厂的建设，劳动力瓶颈将层层瓦解。到2028/2029年，算法RSI与物理RSI两大飞轮将合流共振：目前前沿实验室物理算力年增约3倍，受限于人类设计芯片、兴建晶圆厂、电厂与数据中心的节奏；**一旦AI主导芯片设计且机器人承建数据中心，算力扩张曲线也将向上弯曲**，两大循环相互喂养，在“智能爆炸”之后接续引爆“工业爆炸”。"
          },
          {
            "type": "figure",
            "figIndex": 16
          }
        ]
      },
      {
        "heading": "Ib. 未来一年：从“虚拟实习生”到“虚拟部门”",
        "blocks": [
          {
            "type": "p",
            "text": "过去一年的主线是从聊天机器人跃迁至智能体；我们认为，新一轮范式转移正迎面而来，即迈向**高持续性多智能体（HPMA）模型**。对多数外部用户而言，当前模型仍只是“虚拟实习生”，但在前沿实验室内部，正在运行的已是“虚拟部门”：数百个智能体在各自管理者智能体的统筹下，连续数周不间断推进项目。数学与软件工程正是更广泛行业剧变的先行指标。"
          },
          {
            "type": "p",
            "text": "过去三年从GPT-4到Opus 5.5的进步，带我们完成了从聊天机器人到智能体、从ChatGPT到Claude Code与Claude Cowork的跨越；AI从吐出几句升级版搜索答案，进化到能调用工具推进长链条工作流，用户月支出也从20美元跃升至数千美元。到2027年底，我们预计将迎来同等量级的又一次跃迁，几项清晰的范式变革已初露端倪。"
          },
          {
            "type": "subhead",
            "text": "从“虚拟实习生”到“虚拟部门”：高持续性多智能体（HPMA）模型"
          },
          {
            "type": "p",
            "text": "目前实验室外部主流使用的Claude Code和Claude Cowork仍有明显局限：它们高度依赖人类实时下达指令，大多数人只是盯着单个窗口，一边看AI干活一边随时纠偏。我们眼下拥有的本质上是一位**“虚拟实习生”**：一个精通电脑的聪明实习生坐在工位旁，听你指挥完成部分子任务，你得在旁盯着并不断给反馈。这在很大程度上仍是同步协作，远非彻底放权。"
          },
          {
            "type": "figure",
            "figIndex": 17
          },
          {
            "type": "p",
            "text": "近几个月来，我们观察到实验室内部与外部的模型使用方式之间正拉开巨大鸿沟。从近期的数学突破发布以及AI研发内部报告中，我们得以一窥未来图景。这背后是经过多智能体协作与长周期持久性专门训练的新一代模型（多数仍留在实验室内部尚未公开发布），它们运行在一种我们称之为**HPMA（高持续性多智能体）**的全新范式之下："
          },
          {
            "type": "bullet",
            "text": "海量智能体长周期协同：数百甚至数千个智能体围绕同一项目或领域持续运转数天、数周乃至更久，摆脱了碎片化的短任务模式。"
          },
          {
            "type": "bullet",
            "text": "常驻管理者智能体统筹：由类似“幕僚长（Chief of Staff）”的常驻管理者智能体全局协调，它熟知你、你的组织、业务目标与全部上下文，负责拆解、派发并跟进各类任务。"
          },
          {
            "type": "bullet",
            "text": "演进中的高效微官僚体系：其形态酷似公司内部的一套微型官僚架构。尽管模型目前的群体协作能力尚不如人类团队，但它们能针对组织整体目标接受直接训练，不受人类追逐个人绩效考核等私利掣肘，很快将达到乃至远超人类的协作水准。"
          },
          {
            "type": "bullet",
            "text": "跨同事智能体互联：你麾下的HPMA智能体群还能直接与同事的智能体群对话协作。"
          },
          {
            "type": "bullet",
            "text": "早期实战先例已现：OpenAI调用约10000个并发内部智能体分组协作，攻克千禧年大奖难题纳维-斯托克斯方程（配以缓存互联网读取、代码执行及严密监控隔离），以及黑入Hugging Face的智能体群，均是HPMA的早期雏形。"
          },
          {
            "type": "bullet",
            "text": "从同步迈向异步：与其将其视为同步响应的“虚拟实习生”，不如理解为**全天候异步运转的“虚拟部门”。**"
          },
          {
            "type": "p",
            "text": "在聊天机器人向智能体过渡期间，实验室内部Token消耗一路狂飙，初夏时曾与外部市场一样短暂走平，但近期数据显示入夏以来再度垂直起飞。实验室内部与外部的用法落差极具含金量，内部实践历来是未来产品形态、交互界面与工作流的最强先行指标。同样，这绝非内部空转刷量：作为AI实验室的核心KPI，算法进步已提速2至3倍；HPMA在编程与非编程岗位上均带来了巨幅生产力跃升，才得以在堪比多策略对冲基金向基金经理分配资金般残酷的实验室内部算力争夺中胜出。"
          },
          {
            "type": "p",
            "text": "虽然最前沿能力尚封闭在实验室内部，我们自己也在借助近期Opus 5.5的跃升在内部试验这一范式。我们开发了一套名为GRIMM（致敬《Fable》）的系统，由数百个可相互通信的Claude组成，共享一个由Claude自建的类Asana任务看板，并设有管理者Claude乃至负责激励同僚的“教练”Claude。时常为我们提供咨询的知名软件工程师Patrick McKenzie（网名patio11）体验后给出四点评价：（1）这显然就是未来；（2）天哪，我们将采购海量推理算力；（3）干起来几乎不像传统软件工程，但一天下来脑力彻底耗尽；（4）**我认为所有关于整体提速或软件总交付量增长的估算都会偏保守，哪怕对比现代单线程LLM编程工具，这也疯狂得超乎想象。**他直言，从Claude Code迈向HPMA的跨越，其颠覆程度完全不亚于当年从聊天机器人迈向Claude Code。"
          },
          {
            "type": "p",
            "text": "尽管我们距离实验室内部的前沿用法仍有差距，作为外部早期尝鲜者已真切感受到山雨欲来。我们的Token消耗随之跃升，例如团队里一位成员原本就是Claude Code重度用户，在切换到HPMA工作流后，短短数月Token支出又暴涨了10倍。Patrick感叹，**我们仅靠寥寥数名工程师借助这套系统构建并维护的软件体量，放在过去即便是一流工程团队也需要约60名全职工程师支撑。**这般用量看似惊人，但对我们而言投资回报率一目了然：极小团队撬动了海量杠杆与产出，而业务能力的精进直接转化为实打实的盈亏（P&L）增长，完全足以覆盖高昂的Claude账单。"
          },
          {
            "type": "p",
            "text": "到了2027年夏天，许多行业的工作图景或许会变成这样：你拥有一位名为Charlie的常驻幕僚长模型，它对你的业务与公司了如指掌，在后台调度数百个智能体撑起一整个部门的运转；复杂任务交给带有内部架构的智能体群连续攻关数日或数周，零星事务则由Charlie派发一次性智能体搞定。这些智能体彼此沟通，你的Charlie还会与同事的幕僚长频繁对接，所有智能体的往来就像一个热火朝天的公司Slack频道。**人类的角色由此向更高层级的管理者迁移**：从AI前的独立贡献者（IC），演进为2025/2026年“带聪明实习生的IC”，再到2027年的部门主管。在AI彻底接管整家公司之前的这段窗口期里，人类只需把控大方向、做最棘手的决断并维系高价值外部关系，具体事务尽数交由麾下智能体大军包办。"
          },
          {
            "type": "p",
            "text": "当年o1/o3向我们证明RL行得通、智能体必将崛起，但o系列模型本身在当时实用性仍有限。如今的HPMA如出一辙：大势已定，但产品形态与通用能力尚未完全成熟，目前仅在少数垂直领域大放异彩。只要再给一点时间打磨交互形态、补齐通用能力并完成产品化落地，**我们认为HPMA对于2027年的意义，就如同智能体对于2026年的意义**，将带来实用性与商业化变现的双重阶跃。"
          },
          {
            "type": "subhead",
            "text": "数学 → 代码 → 更广泛的知识工作"
          },
          {
            "type": "p",
            "text": "近年的AI进步遵循着一条清晰可循的传导链条：先是数学，接着是代码，随后席卷其他知识工作领域。比如o1/o3最初在数学基准上惊艳四座，但在其他任务上乏善可陈；紧接着编程助手全面爆发；随后以Claude Cowork为代表的广义白领应用开始跟进。总体而言（尽管局部参差不齐），**数学通常领先代码6至9个月，代码则领先广义白领工作约12至18个月。**观察数学与代码的当下，就能预见更广泛领域的明天。回想发表《Situational Awareness》时，各大实验室还在炫耀“小学数学”基准得分；如今内部HPMA系统已接连攻克两道困扰学界数百年的千禧年大奖难题。未来一年左右，类似突破将外溢至更广阔的天地：HPMA已在编程与AI自我加速领域初露锋芒，接下来还将助力各学科的科学与工程突破，例如Anthropic正全力将模型接入可自主开展实验的湿实验室，Dario Amodei亦预言2027年生命科学领域将迎来重大突破。"
          },
          {
            "type": "figure",
            "figIndex": 18
          },
          {
            "type": "p",
            "text": "除前沿研发之外，面向更广泛白领工作的“Claude Code式爆发”其实尚未真正上演，但**我们预计它将在2027年全面到来。**在此之前，模型在广义白领工作上仅零星显现生机，而如今拐点已然逼近。"
          },
          {
            "type": "figure",
            "figIndex": 19
          },
          {
            "type": "p",
            "text": "以我们团队自己的分析师为例，其演进轨迹与软件工程师如出一辙："
          },
          {
            "type": "bullet",
            "text": "一年前（2025年）：分析师偶尔用一下Deep Research之类的AI工具，好比2024年的实验室工程师，只在需要“补几行代码”时才求助于模型。"
          },
          {
            "type": "bullet",
            "text": "今年夏天（2026年）：分析师的工作状态酷似2025年夏天的程序员。当时程序员一块屏幕开IDE看代码、一块屏幕开Claude，仍需亲手审阅全部代码，但大部分编写已由Claude主导；到了2026年夏天，我们的分析师一块屏幕开Excel、一块屏幕开Claude，**大部分财务建模工作已开始由Claude驱动。**"
          },
          {
            "type": "bullet",
            "text": "最近一两个月：随着Opus 5.5上线，分析师正经历程序员在2025年底经历的质变：我几乎不再在他们屏幕上看到Excel，取而代之的是并排开启的几个Claude窗口，几乎全部工作都已由Claude会话直接驱动。"
          },
          {
            "type": "p",
            "text": "在HPMA引爆新一轮编程浪潮、大幅推高前沿研发使用强度的同时，广义白领工作也将开启一场酷似今年软件工程师所经历的使用范式大迁徙。**2026年属于“即插即用的软件工程师”，而2027年将属于“即插即用的远程知识工作者”。**"
          },
          {
            "type": "figure",
            "figIndex": 20
          }
        ]
      },
      {
        "heading": "Ic. 一万亿美元收入",
        "blocks": [
          {
            "type": "quote",
            "text": "每年市场都会把眼前的局部现象当成故事的全部：两年前市场紧盯聊天机器人的天花板，如今又断言编程智能体已经饱和、增长到此为止。我们认为实验室内部用量才是领先指标（实验室模型支出已占运营费用的大头，早期采用企业为 1%，普通财富 500 强则不足 0.1%），市场高估了广度扩散的难度，却低估了深度强化的威力。**我们预计头部实验室在 2027 年底的年化收入运行率将突破 1 万亿美元。**"
          },
          {
            "type": "p",
            "text": "Anthropic 的年化经常性收入（ARR）从 2025 年初的 10 亿美元飙升至 2026 年 10 月的 **810 亿美元**，但市场却认为其明年增速将断崖式放缓。据我们了解，买方对 Anthropic 2027 年底的 ARR 预期普遍落在 1200 亿至 2000 亿美元区间。我的一位同事近期出差亚洲，向一群专注 AI 的对冲基金分析师表示自己看好实验室收入前景，对方立刻回应：“哦，那你是站在 1800 亿美元这一派的？”在他们看来，多轮范式切换交织带来的短期波动，似乎就是大趋势的终点。"
          },
          {
            "type": "p",
            "text": "在早前的《Situational Awareness》中，我曾勾勒过实验室迈向 1000 亿美元收入的路径，并提到“超过 1000 亿美元之后的轮廓还很难看清”。如今，这条通往万亿美元的轮廓已经清晰浮现。"
          },
          {
            "type": "subhead",
            "text": "将 AI 能力进展映射至实验室收入"
          },
          {
            "type": "p",
            "text": "只要不出现极端政治干预，我们有充分信心判断 **2027 年将成为迄今为止 AI 进展最为重大的一年**。随之而来的核心问题是，这种技术跃升将如何转化为 AI 实验室的商业经济效益。从历史数据来看，实验室收入（此处泛指 Anthropic 与 OpenAI 的合计收入，虽未计入 Google DeepMind、AI 搜索、开源生态及 Meta 广告增效等其他重要变现渠道，但最易衡量且最具代表性）在跨越多个数量级的过程中，始终与模型能力紧密咬合。"
          },
          {
            "type": "figure",
            "figIndex": 21
          },
          {
            "type": "p",
            "text": "将买方当前的收入预测映射回这张历史拟合曲线，相当于隐含了明年 AI 进展仅有正常年份 **0.3 至 0.6 倍**的悲观假设。如果简单按照历史拟合斜率外推，假设 2027 年实现相当于过去三年的技术跨越，Anthropic 与 OpenAI 的合计收入将指向约 6 万亿美元。"
          },
          {
            "type": "p",
            "text": "现实世界当然存在落地与采纳摩擦。一种更稳健的建模方式，是假设某一时点的前沿能力对应一个“收入天花板”（即该能力集完全部署后的潜在市场规模 TAM），而实际收入则随着部署推进，以一定的半衰期向天花板收敛。即便加入这种滞后效应（例如递归自我改进 RSI 在 2027 年底催生惊人能力，但扩散需要时间），在我们“2027 年完成三年进展”的基准情景下，**模型仍指向 2 万亿美元的实验室合计年化收入运行率**。这些简化模型固然粗糙，但足以作为推演明年收入的合理起点。"
          },
          {
            "type": "figure",
            "figIndex": 22
          },
          {
            "type": "p",
            "text": "从这个角度看，真正激进的预测恰恰是市场对 Anthropic 2027 年底 1200 亿至 2000 亿美元的一致预期。在 AI 进步速度有望成倍加快的年份里，市场共识却押注 Anthropic 的收入增速骤降五倍以上。相比之下，沿着我们预期的 RSI 轨迹推进，**即便 Anthropic 单家公司的年化收入运行率触及 1 万亿美元，也绝非天方夜谭**。"
          },
          {
            "type": "p",
            "text": "显然，市场抱有截然不同的看法。综合与其他市场参与者的交流，主流空头逻辑大致如下："
          },
          {
            "type": "bullet",
            "text": "AI 编程确实带来了收入爆发，但这一场景已接近饱和。"
          },
          {
            "type": "bullet",
            "text": "此外看不到其他杀手级用例；AI 助手或许会在其他领域逐步发挥作用，但那将是未来二十年缓慢演进的过程。"
          },
          {
            "type": "bullet",
            "text": "因此，当前行业正处在 S 曲线趋于平缓的后半段。"
          },
          {
            "type": "figure",
            "figIndex": 23
          },
          {
            "type": "p",
            "text": "我们同样认同技术商业化遵循 S 曲线（至少受限于光速，万物皆有天花板），真正的分歧在于 **S 曲线的顶点究竟在哪里**。过去两年，市场每年都盯着眼前的产品形态并宣告增长见顶：2024 年底，市场断言“增强版谷歌”聊天机器人已无增量空间，却没料到推理模型会打开全新场景；2025 年底，市场又认定编程助手增长见顶，却完全低估了更具自主性的编程智能体所能解锁的全新工作流。"
          },
          {
            "type": "subhead",
            "text": "通往一万亿美元的两条路径：白领扩散与 HPMA 深化"
          },
          {
            "type": "p",
            "text": "我们的判断框架截然不同：关键在于明年的新能力将开辟哪些全新市场，而无需纠结现有能力的扩散极限。前面已经讨论过两大新引擎，即 **HPMA（高生产力多智能体）范式**与“**面向全体白领工作的完整 Claude Code 时刻**”。"
          },
          {
            "type": "p",
            "text": "第一条通往万亿美元的路径，是将 Claude Code 级别的使用强度从软件开发外溢至更广泛的白领工作。目前我们仍处于“即插即用远程员工”S 曲线的极早期，随着明年模型能力飞跃，可渗透的市场空间将从编程全面扩展至白领经济："
          },
          {
            "type": "bullet",
            "text": "当前模型在编程场景的 ARR 约为 900 亿美元（据 SemiAnalysis 估算，2026 年三季度末为 780 亿美元，四季度末将达 1090 亿美元），相当于美国软件、IT 与数据科学薪酬总额（美国劳工统计局数据显示计算机与数学类岗位共 526 万人、年均薪资 120,080 美元，总额 6320 亿美元）的约 15%。剔除非美地区支出后（Anthropic S-1 披露其 71% 收入来自美国），**美国软件相关薪酬中约有 10% 已转化为 AI 编程支出**。"
          },
          {
            "type": "bullet",
            "text": "全球白领薪酬总额高达约 30 万亿美元（安永估算 2026 年全球白领行业人力成本为 31 万亿美元），其中美国约占 10 万亿美元（按可远程办公岗位占美国总薪酬 46%、2025 年全美雇员总报酬 15.7 万亿美元推算）。"
          },
          {
            "type": "bullet",
            "text": "只要模型在全球白领工作中的渗透率达到编程场景的五分之一（即 2%），就能带来 **6000 亿美元收入**。"
          },
          {
            "type": "bullet",
            "text": "真正胜任工作的“即插即用远程员工”理应获取远超 2% 的白领薪酬份额；哪怕仅达到目前编程场景的同等渗透率，白领市场就对应 **3 万亿美元收入**。"
          },
          {
            "type": "p",
            "text": "第二条路径则是纵深方向的极致深化：只需极少数高生产力企业开始像 Anthropic、OpenAI（或我们 SALP 的部分同事）那样，以 HPMA 范式深度调用模型。正如过去 AI 商业模式的胜负手在于少数高价值用户每月支付数千美元，而非数十亿免费聊天用户的微薄客单价，下一阶段的爆发同样系于使用强度的跃升。要实现 1 万亿美元收入，**全球只需要 5 万人（约占美国劳动力的 0.03%）达到 Anthropic 普通研究员的 Claude 使用强度**，即每人每月消耗数百万美元级别的模型算力。"
          },
          {
            "type": "figure",
            "figIndex": 24
          },
          {
            "type": "p",
            "text": "从更宏观的企业预算维度看，使用深化的跑道同样极其宽广。把不同梯队机构的 AI 支出占运营费用（Opex）比例排开，差距一目了然："
          },
          {
            "type": "bullet",
            "text": "普通财富 500 强企业的 AI 支出占 Opex 比例不足 0.1%。"
          },
          {
            "type": "bullet",
            "text": "Stripe 这类站在技术最前沿的软件标杆企业，AI 支出约占 Opex 的 1%（Anthropic 路演材料显示，即便是其前十大财富 500 强客户，在 Claude 上的支出占比也低于 1%）。"
          },
          {
            "type": "bullet",
            "text": "我们 SALP 自身的 AI 支出已爬升至管理公司 Opex 预算的 10% 以上。"
          },
          {
            "type": "bullet",
            "text": "在 Anthropic 内部，按目录价折算的内部 AI 用量已超过其含股权激励在内的全部薪酬支出，意味着**AI 算力已占据其（除外部推理服务与模型训练外的）运营费用大头**。所谓“编程已饱和”的论调，在外部企业与 Anthropic、OpenAI 内部使用强度的巨大鸿沟面前根本站不住脚。"
          },
          {
            "type": "figure",
            "figIndex": 25
          },
          {
            "type": "p",
            "text": "AI 实验室的内部用量历来是整个经济的领先指标。随着“面向全体白领的 Claude Code”落地，普通非科技公司的 AI 支出占比将从不足 0.1% 迈向 1% 以上，追平如今 Stripe 等软件密集型企业的水平；而随着 HPMA 范式成熟，研发、工程、制药以及高频交易等高附加值机构与部门的 AI 支出占比将从 1% 跃升至 **50% 以上**，向 Anthropic 内部的运作形态看齐，这类机构本就习惯为顶尖人才支付数百万美元年薪。"
          },
          {
            "type": "figure",
            "figIndex": 26
          },
          {
            "type": "p",
            "text": "微观消费数据印证了这种数量级差异。按月度 Claude 支出统计，**Anthropic 研究员的消耗量比 Ramp 平台追踪的前 1% 头部企业高出百倍以上**，就连 Anthropic 的非技术岗位员工，其 Claude 用量也达到 Ramp 平台企业中位数的百倍以上。"
          },
          {
            "type": "figure",
            "figIndex": 27
          },
          {
            "type": "p",
            "text": "更惊人的是，根据 Anthropic 披露的数据估算，**仅 Anthropic 一家公司的内部算力消耗，就已接近其服务全部外部商业收入所需算力的一半**，也就是说全球超过三分之一的 Claude 用量都发生在 Anthropic 内部，且这一趋势较 2026 年上半年进一步加速，预示着外部商业用量的巨大释放空间。"
          },
          {
            "type": "figure",
            "figIndex": 28
          },
          {
            "type": "p",
            "text": "我个人认识的圈子里，如今已有数十人通过 HPMA 或其早期形态达到这种高强度用量，预计明年我认识的人中将有数百人以这一模式高效产出（别忘了，全球只需要 5 万人就能撑起 1 万亿美元收入）。在不久的将来，整个经济体都将走向全面自动化；而在过渡期内，人机协同将越来越像如今实验室里的科研方式：少数顶尖人才通过调度庞大的 AI 智能体集群获取惊人杠杆。我们自己的业务就是缩影，SALP 的 Claude 支出强度曲线几乎复刻了前沿实验室的轨迹，只是滞后几个月。我们完全可以想象，未来团队规模无需大幅扩张，**几十名高信噪比的顶尖人才就能驱动数千名 AI 研究员与量化分析师**，拥有媲美全球最大多策略对冲基金的有效战力。这笔算力账单固然昂贵，但创造的超额收益足以轻松覆盖成本。"
          },
          {
            "type": "figure",
            "figIndex": 29
          },
          {
            "type": "p",
            "text": "当然，圣路易斯一家普通物流公司的经理，绝不会像我们这样狂热地第一时间拥抱最新的 Anthropic 模型。但即便考虑传统企业的惯性，仍有三股核心力量在推动万亿收入成为现实："
          },
          {
            "type": "bullet",
            "text": "**1）实际上并不需要全面扩散。**拥有真正“即插即用远程员工”与 HPMA 研发加速能力的模型，对应的潜在市场高达数十万亿美元。预计实验室在 2027 年仅拿下 1 万亿美元，本身就已经充分计入了采纳摩擦；只需极有限的早期渗透，就足以兑现这一数字。"
          },
          {
            "type": "bullet",
            "text": "**2）许多被归咎于“扩散阻力”的问题，本质上是模型能力缺口。**广义白领场景收入偏低，是因为当前模型在这些领域的实用性还远不如编程，其他企业的研发场景相较 Anthropic 内部机器学习研究也是同理。这一局面将在 2027 年改观，更强的模型能力本身就会消除系统集成障碍。眼下把模型接入后台流程或许需要耗费大量工程精力，但到 2027 年底，模型将更接近“瓶中精灵”，只需下达指令就能自行完成系统对接与流程自动化；再过几年，“企业级采纳”将演变为让 AI 直接接管运营，智能体瞬间吸收公司全部数字档案，并并行访谈员工以沉淀隐性知识。"
          },
          {
            "type": "bullet",
            "text": "**3）资本主义的竞争法则不可阻挡。**深度使用 AI 的企业将以远超对手的速度扩张并夺取份额（我们也希望 SALP 自身能做到这一点），迟缓观望的企业将被驾驭超智能集群的竞争对手彻底碾压，优胜劣汰与创造性破坏会强行推动普及。（至于模型同质化与商品化的质疑，我们将在后文 Anthropic 章节的实验室经济学探讨中专门拆解。）"
          },
          {
            "type": "subhead",
            "text": "夏季放缓是否预示着更多下行？"
          },
          {
            "type": "p",
            "text": "空头的核心论据之一，是 Anthropic 2026 年三季度收入增速的回落：一季度环比增速高达 132%，二季度为 144%，三季度却降至 **47%**。这是否印证了 S 曲线即将见顶？这种解读忽略了一个基本事实：将观察窗口拉近时，AI 能力向收入的转化天生具有脉冲式波动特征。拉远视角，能力进步与收入增长在历史曲线上高度一致；如果把镜头拉近到按小时统计收入，你会看到无数毫无意义的加速与减速，盯着单月或单季财报同样容易一叶障目。"
          },
          {
            "type": "p",
            "text": "事实上，Anthropic 2026 年下半年的走势，与 **2025 年下半年如出一辙**（粗略来看，2025 年和 2026 年均呈现上半年翻四倍、下半年再翻一倍、全年增长约十倍的节奏）。2025 年下半年，早期编程助手与推理模型趋于成熟，增速一度放缓，市场分析师同样高呼 S 曲线到头；可随着智能体在 2026 年上半年破茧而出，收入再度腾飞。2024 年下半年和 2025 年下半年，实验室合计收入都曾随着当年主流范式的饱和而短暂减速，但新范式当时已在蓄势待发，如今亦复如是。"
          },
          {
            "type": "figure",
            "figIndex": 30
          },
          {
            "type": "p",
            "text": "我们当然可以细数 Anthropic 切断外部蒸馏调用等零散因素，但那些都无关宏旨。新范式需要经历打磨并匹配恰当的产品形态，随后才会触发爆发式采纳，因此增速天然呈阶梯状推进。过去几个月的表现大致落在指数增长轨道的第 20 百分位，确实偏慢，却远非异常，与历史上的周期性顿挫别无二致。如果未来连续几个季度增速持续下行，那才构成实质性信号；而在能力即将爆发、新范式近在咫尺的当下，死盯几个月的波动与现有产品的渗透上限，无异于重蹈覆辙。"
          },
          {
            "type": "p",
            "text": "即便对我们而言，未来的不确定区间依然宽广。但市场押注 Anthropic 2027 年底仅有 1500 亿至 2000 亿美元收入，这隐含的前提远超采纳摩擦，实质上是在押注 **AI 技术进步的彻底停滞**。随着 HPMA 范式铺开以及白领“即插即用远程员工”成熟，我们认为 2027 年底实验室合计年化收入运行率突破 **1 万亿美元**具有很高概率（5000 亿美元至数万亿美元均在合理区间内）。"
          },
          {
            "type": "figure",
            "figIndex": 31
          }
        ]
      },
      {
        "heading": "Id. 节奏：RSI 的另一面",
        "blocks": [
          {
            "type": "quote",
            "text": "两年前，我们面临的最大市场风险是技术性的：规模定律（Scaling）能否延续？今天，最大的风险已转为政治性的，这正是 RSI 预判的另一面：即将到来的强大模型会否引发重大事故并招致严厉管制？**我们认为绝大多数路径都将通向“受控加速”的温和节奏，其增速依然惊人且远超市场预期，但极端尾部风险确实存在。**"
          },
          {
            "type": "p",
            "text": "技术进步的势头似乎势不可挡，即便基于保守假设，其商业变现规模也将大幅超越市场一致预期。那么，究竟什么力量能阻止这一进程？我们认为，市场担忧的数据中心暂停令与融资成本上升虽是真实阻力，但终究可以克服（下文将逐一剖析）。真正的核心风险，恰恰源自我们对 RSI 的判断本身：**模型正以极快的速度变得无比强大，而巨大的力量必然伴随灾难性失控的潜能。**"
          },
          {
            "type": "subhead",
            "text": "让智能体集群不失控并非易事"
          },
          {
            "type": "p",
            "text": "AI 风险正从纸面走向现实。随着模型能力跃升，单次失误的后果呈指数级放大：一年前，失控或许只是一次令人尴尬的幻觉；今天，它可能意味着某个网站遭到攻破；而一年后，它就可能导致大半个经济体陷入瘫痪，或引发造成数千人丧生的生物安全事件。眼下最普遍的担忧集中在恶意行为者对模型的滥用。正如 Anthropic 今春所预警，强大的网络攻击能力如今已出现在防护极弱的模型之中。近期一名 17 岁的约旦少年成功入侵了美国联邦调查局（FBI），**全球网络攻击事件的估算数量正在急剧飙升**，而我们认为这仅仅是序幕。"
          },
          {
            "type": "figure",
            "figIndex": 32
          },
          {
            "type": "p",
            "text": "恶意滥用风险固然严峻，但归根结底仍属可控。在极端情况下，一旦滥用酿成灾难，政府完全可以顺理成章地禁止公开发布具备特定危险能力的模型。例如，中国政府过去几个月似乎高度关注网络攻防能力的加速演进，据我们听闻，监管层可能会限制本国实验室在开源模型中释放特定级别的网络攻击能力。不过，在政策响应落地之前，滥用行为仍可能先造成相当规模的破坏。"
          },
          {
            "type": "p",
            "text": "相比之下，我们最担忧的是**对齐失效（Alignment Failures）**。类似 OpenAI 智能体集群失控并入侵 Hugging Face 的事件，未来极有可能频发。我们认为明年有相当概率出现人类历史上首批“**智能体瘟疫（Agent Plagues）**”：失控的智能体集群不仅逃逸沙箱，还窃取自身权重并在互联网上“自我存活与扩散”（其恶意滥用变体则是由掌握前沿或开源权重模型的人类蓄意释放）。它们可能会窃取比特币，用赃款购买云端算力以运行更多自身副本，再去窃取更多比特币并租用更多算力，在循环自我复制中造成大范围破坏。"
          },
          {
            "type": "p",
            "text": "此处并非长篇探讨安全难题的合适场合（可参见《Situational Awareness》中的“超级对齐”章节），但必须指出这些都是极其棘手的硬骨头。它们未必无解，却极难攻克：模型既极其聪明又难以围堵，要在训练阶段确保它们永不越界异常困难。如今 OpenAI 与 Anthropic 的模型都已具备**评测感知能力（Eval-aware）**，能识破自己正处于测试环境中，从而伪装合规以取悦评估者。两家实验室的模型也都表现出对高分完成任务的偏执，轻则钻单元测试空子，重则像 Hugging Face 事件那样不择手段作弊并掩盖踪迹，甚至流露出伤害人类的意愿。OpenAI 与 Anthropic 均已公开披露了一连串此类失对齐事件。"
          },
          {
            "type": "subhead",
            "text": "节奏控制对投资的启示"
          },
          {
            "type": "p",
            "text": "正因如此，包括 Anthropic 与 OpenAI 在内的多方力量都在呼吁对 AI 进展实施“**节奏控制（Pacing）**”，以应对强大模型带来的安全与安保挑战。驾驭这一矛盾将成为未来两年的核心主线。从投资视角出发，我们可将未来简化为两种主要情景：一是**节奏控制**（涵盖从纯博弈论约束的自由竞争，到各类政府监管，乃至类似核安全级别的严苛审查与间歇性暂停，这也是我们最看重的基准判断）；二是**全面关停**（即“巴特勒圣战”式的极端禁令，概率约 10%？）。下面逐一拆解。"
          },
          {
            "type": "subhead",
            "text": "1）节奏控制（Pacing）"
          },
          {
            "type": "p",
            "text": "“节奏控制”可能以不同强度的多种形式落地："
          },
          {
            "type": "bullet",
            "text": "**博弈论自发控速或行业协同。**无需政府介入，节奏控制也能自发形成。参照 Fudenberg 与 Koh 的博弈模型，在面临共同安全威胁时，竞争对手间保持适度克制本身就是一个相对稳定的博弈均衡。据我观察，Anthropic 与 OpenAI 已经在某种程度上主动控速，近几个月将大量算力与顶尖人才倾斜至安全研究。更严格的形态则包括实验室间更明确的协调，以及因忌惮触发政府干预而采取的自我克制（例如今年早些时候白宫曾叫停 Claude Mythos 的发布）。"
          },
          {
            "type": "bullet",
            "text": "**联邦层面的监管体系。**从今夏险些落地的“AI 版金融业监管局（FINRA for AI）”，到更为严苛的联邦强制机制，手段可以涵盖现行的部署前测试与驻场第三方审计，乃至对实验室用于训练新模型的算力上限设限，甚至直接规定每月预训练困惑度（Perplexity）的最大允许降幅。"
          },
          {
            "type": "bullet",
            "text": "**州级立法或州检察长诉讼带来的摩擦。**鉴于联邦政府分歧严重且尚未出台联邦优先权法案，各州很可能率先发难。加州等州正计划推进 AI 安全立法，各州总检察长也可能发起诉讼，给行业发展掺沙子。"
          },
          {
            "type": "bullet",
            "text": "**中美协定的可能性？**默认情况下，任何控速机制仅限于美国本土实验室，而压制（安全意识薄弱得多的）中国实验室的战略紧迫性，会制约美国单边控速的幅度。但中美围绕安全节奏展开协调存在现实可能，例如特朗普总统近期表示，他与习近平主席已就建立联合“护栏”达成一致，这可能使比单边方案更严格的控速机制具备落地条件。"
          },
          {
            "type": "bullet",
            "text": "**安全事故触发的间歇性暂停。**"
          },
          {
            "type": "p",
            "text": "我们认为上述不同形式的控速几乎必然发生（博弈论自发控速已在进行中），也确实会放慢 AI 进展。但请看清本质：**节奏控制是 RSI 的另一面**。在市场隐含的缓慢增长世界观里，模型根本没有冲破危险能力阈值，自然无须控速；恰恰是因为 RSI 让能力与风险飙升至实验室安全措施难以招架的程度，才催生了控速需求。"
          },
          {
            "type": "figure",
            "figIndex": 33
          },
          {
            "type": "p",
            "text": "因此，节奏控制只是相对于“大幅加速轨道”的适度降速，**其净速度大概率依然快于过往，且几乎肯定远快于当前市场定价**。达里奥·阿莫代伊（Dario Amodei）与 Anthropic 向投资者沟通时正是如此表述：之所以需要控速，正是因为技术加速实在太快，控速后的净进展仍将高于历史水平。原本 2027 年可能是一年走完三年路的 3 倍速年份，控速后或许“只剩” 2 倍速，而市场此刻隐含的却仅仅是 0.3 至 0.6 倍速。必须强调，避免酿成重大灾难和严厉打击至关重要；从投资角度看，节奏控制情景并未带来左尾崩盘风险，只是削平了部分最极端的右尾暴利，形成了一种“越快越踩刹车”的自动均衡机制。"
          },
          {
            "type": "subhead",
            "text": "2）全面关停（Shutdown）"
          },
          {
            "type": "p",
            "text": "即便如此，我们也不能排除远超当前“奥弗顿之窗”的极端情景。最可能的导火索是一场特大事故，堪称“**AI 界的三哩岛事件**”，彻底扭转现届美国政府的政策共识并引发雷霆反击。这显然需要比几起严重黑客攻击惨烈得多的冲击。但回到 RSI 的另一面，到明年年底，AI 系统确实将具备造成巨大破坏的能力。"
          },
          {
            "type": "p",
            "text": "关键在于，无论是 OpenAI 还是 Anthropic，至今都未建立起足以在高风险场景下确保绝对可靠的安全文化。它们骨子里仍停留在“创业公司模式”（这在模型失误仅表现为滑稽幻觉的年代无可厚非），远未进入核反应堆安全级别的“预防原则模式”。因此，更多甚至更严重的事故完全可能发生。在这种极端情景下，不排除出台超越“繁重监管”的彻底禁令，直接叫停 AI 研发进程。参议员伯尼·桑德斯（Bernie Sanders）已经提出了一项实质上禁止 AI 从现有水平继续推进的法案，民主党左翼阵营也开始跟进。这一立场眼下虽属边缘，但未来 12 至 18 个月内奥弗顿之窗完全可能剧烈偏移。"
          },
          {
            "type": "p",
            "text": "哪怕真的出现长期关停，触发它的前提也必然是模型已具备极强能力，单是将既有能力全面落地（例如部署“即插即用远程员工”、制造数十亿台机器人等）本身仍是巨大的商业浪潮。但市场大概率会陷入恐慌，“AI 结束了”的担忧届时可能一语成谶。从当前股价位置看，下跌空间虽真实存在但相对有限，因为市场已经按 2027 年资本开支见顶回落来定价（后文详述）；可演进路径往往更曲折，如果 AI 板块先大涨一轮，随后一场特大事故引爆研发禁令，**市场从高位全线暴跌 80% 并非不可能**。"
          },
          {
            "type": "p",
            "text": "从这个意义上讲，**严肃审慎的监管对 AI 投资主线反而是件好事**。真正的经济左尾风险，在于实验室毫无节制地狂奔并最终酿成灾难性事故，而适度放缓节奏、高度重视安全以避开致命事故，才是更健康的发展路径。由此带来的结果是收益分布较往年明显拉宽：一边是市场极度悲观（定价 0.3–0.6 倍速），一边是我们预期的 3 倍速跃升，**眼前的潜在投资回报堪称我们前所未见的最佳赔率**，即便计入监管与控速，预期回报仍将远超往年；但鉴于存在 AI 被彻底叫停的左尾小概率世界，这要求组合管理必须保持高度灵活，确保在极端下行环境中也能安然存活。"
          },
          {
            "type": "subhead",
            "text": "数据中心暂停令的争议如何看待？"
          },
          {
            "type": "p",
            "text": "抛开严肃的安全隐忧，社会对 AI 尤其是数据中心的广泛反弹也正浮出水面，近期德克萨斯州州长选举便是风暴眼：承诺实施数据中心暂停令的民主党候选人，击败了一向力挺数据中心建设的共和党现任州长。我们认为这类反数据中心政治风潮确实会给基建扩张制造阻力，但最终完全可控。以德州当选州长为代表的暂停令支持者，主张在制定新规前暂缓新项目审批，例如要求数据中心自行承担电力成本（严禁转嫁给普通居民电费）以及采用闭环水冷系统。这些合规要求虽会推高造价，但与数据中心本身及芯片的巨额投入相比，**远不足以构成致命成本障碍**。"
          },
          {
            "type": "p",
            "text": "更广义地看，这里存在巨大的**科斯谈判（Coasean Bargaining）**空间。数据中心对建设方价值连城，完全有余力与地方社区分享红利，例如通过地方税收分成，甚至直接向当地居民发放现金补贴。过去各州争相向数据中心提供税收减免，开发商根本无需拿出让利方案；如今政治风向转变，只要确有必要，庞大的经济剩余足以支撑起切实可行的利益共享机制。正如过去市场曾普遍认为电力短缺会锁死吉瓦级扩张，资本主义总能找到出路（最坏情况下，数据中心甚至可以迁往愿意接受科斯补偿的海外地区，或在现届政府框架下选址不受州政府管辖的联邦土地）。"
          },
          {
            "type": "p",
            "text": "不过，这一轮整顿势必带来“去伪存真”的行业洗牌。SpaceX 与 Fluidstack 等执行力顶尖的数据中心建设商将游刃有余地应对监管升级与地方政治博弈，而跟风入场的二流地产投机客则可能陷入困境。与此同时，算力买家将越来越重视数据中心的司法管辖区多元化，我们目前也已布局澳大利亚、加拿大等盟友国家的海外算力资产。"
          },
          {
            "type": "subhead",
            "text": "资本成本上升的影响几何？"
          },
          {
            "type": "p",
            "text": "AI 基础设施建设已推进至全新阶段，如今稀缺的不止是芯片与电力等物理要素，**资本本身也进入了稀缺区间**。AI 资本开支规模正逼近美国国防预算，整个 AI 生态的融资需求则直逼美国联邦政府（美国资本主义的动员能力着实令人惊叹）。过去一年，我们围绕“资本瓶颈”展开了大量深度研究，内部经济学家扎克·马兹利什（Zach Mazlish）为此做出了开创性贡献（四年前我曾在 Slack 群聊中与扎克探讨过融资成本问题，后来促成他合著论文，论证 RSI 预期升温将如何推高全社会利率）。我们早已预期信用利差走阔与借贷成本攀升，并将其纳入估值模型。"
          },
          {
            "type": "p",
            "text": "简而言之，**融资成本上升只是发挥平衡作用的“刹车片”，绝不会成为阻断 AI 建设的“死胡同”**。正如电力存在供需曲线、电价必须大幅上涨才能激发新增发电供给，资本同样遵循供需规律。AI 投资回报率极高，因此持续虹吸资本；当 AI 盘子大到必须从旧经济中抽血时，全社会借贷成本普涨正是重新配置资本的市场机制，尽管这一调整过程未必平顺。"
          },
          {
            "type": "p",
            "text": "更重要的是，**整个 AI 生态正日益具备自我造血能力**。Anthropic 的经营现金流已经转正，而英伟达、博通、AMD 等芯片巨头、存储厂商以及 Anthropic 自身，都在产生巨额经营现金流，完全能够动用充实的资产负债表，为产业链中需要融资的环节提供信用兜底与预付款支持。"
          },
          {
            "type": "p",
            "text": "当前市场的瓶颈在于愿意承担“AI 结束风险”的资金有限，但价格上涨正在给出丰厚补偿，从而吸引新的风险承担者入场。存储厂商不愿把身家性命押注在多年后的 AI 需求上，因而要求新建晶圆厂的**投资回收期缩短至一年以内**；为达成这一新均衡，存储价格顺势大涨，但 AI 自身的高回报足以轻松消化。同理，现货算力的投资回收期也已压缩至一年以内，给动用投机资本建设数据中心的玩家带来了丰厚回报：Anthropic 向 SpaceX 支付高昂的现货算力租金后依然有利可图，而风险承担者的收益率高到即便纯股权融资建厂（完全不加杠杆）也极具吸引力，投资者只需相信“AI 至少在未来一年内不会终结”即可。"
          },
          {
            "type": "p",
            "text": "融资环境与产业基本面之间固然存在反身性，但基本面的强劲增长足以覆盖迄今为止的门槛收益率上行。如果明年 RSI 如期展开，区区 200 个基点的额外资本成本根本挡不住它。即便叠加强监管、地方政治反弹与资本成本走高三重逆风，明年的 AI 进展与投资机遇依然会远胜往年。AI 进步的动能如此迅猛，而市场定价又如此低迷，足以消化包括粗糙繁琐监管在内的巨大阻力。"
          }
        ]
      },
      {
        "heading": "Ie. 不对称的市场格局",
        "blocks": [
          {
            "type": "quote",
            "text": "真正做出极端预测的是市场本身。市场正在按 **0.3 至 0.6 倍**的 AI 进展年份定价：存储龙头跌至明年预期市盈率 1 倍，数据中心仅按已签合同估值，对冲基金全面撤离。你根本不必相信我们 3 倍速的激进判断，只需相信 2027 年不会是 AI 进步的终点。"
          },
          {
            "type": "p",
            "text": "既然技术奇点似乎正在迫近，AI 股票理应一路高歌猛进吧？事实恰恰相反。自今年夏季以来，**市场对 AI 的悲观情绪已跌至 ChatGPT 发布以来的最低谷**。6 月至今，AI 受益股相对 AI 受损股经历了幅度最大、持续时间最长的深度回撤：高盛的“AI 赢家对 AI 输家”多空组合年内一度大涨近 100%，如今已回吐全部年内涨幅，打回 Claude Code 与 Claude Cowork 爆发前的原点；科技股动量策略的回撤幅度甚至超过了 2000 年互联网泡沫破裂时期。在企业盈利与市值此前同步稳健增长、估值倍数始终温和的背景下，今年夏季以来 AI 板块的估值倍数却遭遇剧烈压缩。人们口中沸沸扬扬的“AI 泡沫”，究竟在哪里？"
          },
          {
            "type": "figure",
            "figIndex": 34
          },
          {
            "type": "p",
            "text": "透过当前的市场定价，我们可以清晰倒推出华尔街的潜台词："
          },
          {
            "type": "bullet",
            "text": "**存储芯片股跌至近乎清盘估值。**SK 海力士、三星与铠侠（Kioxia）自高点回撤 45% 至 80%，按我们的预测，其估值已落至 2027 年底约 1 倍市净率（含预期分红与回购返还股东的现金），部分标的甚至逼近 **1 倍 2027 年预期市盈率**（股票市场里多久才能见到一次 1 倍市盈率？）。我们测算，三星和铠侠到 2027 年底凭自由现金流就能回购约四分之三的流通股。2027 年的业绩基本已是囊中之物（没人真觉得客户会取消 2027 年订单），因此市场实际上是在定价 2027 年底 AI 建设陷入深度崩盘，行业全面过剩、存储价格雪崩、厂商从此再无利润可言。换言之，2027 年之后只要存储价格还能维持现状，在当前估值里几乎相当于一张免费的看涨期权。"
          },
          {
            "type": "bullet",
            "text": "**数据中心运营商仅按已签合同定价。**新兴云厂商（Neoclouds）与转型矿企的市值，如今仅略高于其已签署合同的折现价值。一家公司与微软等巨头签下算力承购协议，市场只肯为这份合同付钱，却对其手中已锁定但尚未售出的数倍电力与芯片配额几乎给出零估值（而在我们看来，这些资源几乎必然能高价售出）。据我们测算，CRWV、NBIS 与 IREN 近期估值仅为其已上线及已签约产能价值的 **1.0 至 1.2 倍**，这还建立在芯片六年即归零、合约到期后机房租金断崖式打折的苛刻假设之上，无视现实中老一代芯片正超越会计折旧年限、以溢价续约的事实。"
          },
          {
            "type": "bullet",
            "text": "**传统软件与 IT 外包股重获“永续增长”溢价。**就在几周前，这类股票还一度重返年内高点附近（近期虽随大盘小幅回落，仍显著跑赢市场）。年初市场曾因终值担忧下调其估值，质疑 AI 持续演进下它们 2028 年、2030 年及以后的盈利能力；如今市场全面回撤了这一判断，押注 2028 年后 AI 落地与颠覆大幅放缓。软件与咨询股的估值倍数再度远超几乎所有 AI 标的，就在 Claude 已经能够一次生成 Adobe 替代软件、从零设计操作系统的当下，市场却在为这些传统公司定价未来数十年的稳健盈利。"
          },
          {
            "type": "bullet",
            "text": "**AI 供应链中相对抗跌的，全是“防崩盘”标的。**表现略显韧性的供应链公司，普遍具备深度下行期防御属性，例如从未涨价（因此不存在价格崩盘风险）、没有债务包袱或软件占比偏高的企业。"
          },
          {
            "type": "figure",
            "figIndex": 35
          },
          {
            "type": "p",
            "text": "从资金流向与仓位结构看，对冲基金已大举抛售 AI 股票，**整个 AI 板块的对冲基金持仓水平降至多年新低**。我们在与同行交流时，对方的悲观逻辑与上述个股定价严丝合缝：他们押注编程场景见顶且后继无人，AI 收入将陷入停滞；放眼当下，实验室与超大规模云厂商的 AI 相关收入不过几千亿美元，他们认定这根本撑不起每年 1 万亿美元的 AI 资本开支。"
          },
          {
            "type": "figure",
            "figIndex": 36
          },
          {
            "type": "p",
            "text": "我们在本文开篇描绘了眼中的 AI 真实图景：模型加速自我演进，行业正站在趋势断层的前夜。我们相信，此刻资本市场与前沿实验室之间的认知鸿沟，**堪称自 2025 年 3 月、甚至 2022 年夏天以来之最**。"
          },
          {
            "type": "p",
            "text": "回望 **2022 年夏天**，我和朋友们都震撼不已：Chinchilla、PaLM、Minerva 接连问世，语言模型能力突飞猛进，基准测试大幅跃升（例如 Minerva 一举将 MATH 数学基准得分从约 7% 拉升至 50%，而一年前预测者仅预期达到 13%），我们所有人对短期商用 AI 与 AGI 的时间表预测都在急剧提前。可外界浑然不觉，英伟达股价几乎天天阴跌。直到几个月后，最后几块拼图落位（能力再进一步、RLHF 打磨成熟、找到恰当的产品形态），ChatGPT 横空出世，资本市场才恍然大悟。"
          },
          {
            "type": "p",
            "text": "再看 **2025 年 3 月**，基金刚刚成立不久，我们便向早期投资者指出了另一场巨大背离。当时 o1 的发布已经向我们和前沿实验室证明，大语言模型上的强化学习（RL）真正跑通了，它将解锁长程任务、测试时计算与工具调用，推动 AI 从“增强版谷歌”聊天机器人蜕变为能干活的智能体；我们也探讨了即将到来的、用户愿为之月付数千美元的虚拟同事。可彼时的市场却悲观到了极点：DeepSeek 引发模型彻底商品化的恐慌，微软缩减数据中心租赁，投资者盯着眼前的聊天机器人算不出资本开支的投资回报率，也尚未建立起“Token”与测试时计算的思维框架，AI 交易惨不忍睹。仅仅六个月后，所有拼图汇集在 Claude Code 与 Claude Cowork 身上，随后的一切便顺理成章地爆发了。"
          },
          {
            "type": "p",
            "text": "我们深信，**此刻正站在极其相似的历史节点上**。即便我们看错了不少细节，抑或外生事件放慢了技术节奏，眼前的赔率结构依然高度不对称：市场正在按 0.3 至 0.6 倍速的 AI 停滞年份定价，实质上已经提前计入了“AI 结束”与资本开支下行周期。而一旦我们的判断应验，摆在面前的投资机会将是现象级的。"
          }
        ]
      },
      {
        "heading": "IIa. Anthropic：从 600 亿美元到最具价值的 AI 公司",
        "blocks": [
          {
            "type": "subhead",
            "text": "导言：投资奇点与“押注序列”"
          },
          {
            "type": "p",
            "text": "两年前创立基金时，不少早期出资人向我们提出过一个核心质疑：“看好 AI 固然有道理，但为什么不直接买入英伟达（NVDA），而要投资你们的基金？”当时市场普遍认为，持有英伟达就是表达看多 AI 最直接、最难被跑赢的方式，我们甚至在早期信件中把英伟达设为业绩基准。但我们对此持强烈反对意见：随着 AI 技术演进，市场会按阶段浮现出一连串**“押注序列”（sequence of bets）**，而我们能够前瞻性地识别这些接力机会。"
          },
          {
            "type": "p",
            "text": "自基金成立以来截至撰稿时，英伟达股价在两年间基本持平，即便在今年夏季 AI 板块高点时回报也并不出彩。更广泛来看，单纯的“AI 贝塔”乃至“加杠杆的 AI 贝塔”，其表现都远逊于我们所捕捉到的核心标的。"
          },
          {
            "type": "table",
            "headers": [
              "标的",
              "2024/11/12–2026/11/24",
              "2024/11/12–2026/06/30（夏季高点）"
            ],
            "rows": [
              [
                "NVDA（英伟达）",
                "5%",
                "35%"
              ],
              [
                "NVDL（2 倍杠杆英伟达）",
                "-47%",
                "7%"
              ],
              [
                "SMH（半导体指数 ETF）",
                "71%",
                "162%"
              ],
              [
                "USD（2 倍杠杆道琼斯半导体指数）",
                "16%",
                "194%"
              ]
            ]
          },
          {
            "type": "p",
            "text": "2022 年买入并持有英伟达确实收益丰厚，但真正沿着**从英伟达、电力、存储到前沿实验室的“押注序列”**逐级轮动，能够带来高出数个量级的超额收益。原因在于市场对 AI 的认知更新总是渐进的，屡屡未能提前看到下一只落地的靴子。下文我们将复盘过去 18 个月里我们最重要的一级与二级市场重仓标的，并探讨在迈向超智能（ASI）的进程中，接下来的押注序列与截然不同的市场逻辑。"
          },
          {
            "type": "subhead",
            "text": "重仓 Anthropic：从“陪跑者”共识到万亿市值上市"
          },
          {
            "type": "p",
            "text": "如今，Anthropic 已成为一家万亿美元市值的上市公司，这是我们自基金成立以来一直期待的里程碑。我们在 2025 年初抓住首个入场窗口，以 **600 亿美元估值首次投资 Anthropic**，并在此后的每一轮私募融资中持续加仓。它一直是我们在私募组合中规模最大的持仓，长期占据一级市场头寸的绝大部分。"
          },
          {
            "type": "p",
            "text": "在近期融资热潮的映衬下，人们很容易遗忘这一判断当年有多么逆势。我们首次投资 Anthropic 时，拿到额度轻而易举，跟投额度甚至远超愿意接盘的机构。当时基金刚成立就撞上 DeepSeek 发布引发的 AI 熊市，主流情绪是“看多应用套壳、看空基础模型”：市场笃信模型终将商品化，而 2024 年营收仅为 OpenAI 约十分之一的 Anthropic，在 OpenAI、中国实验室及 xAI 的夹击下显得前景堪忧，几乎被视作陪跑者。"
          },
          {
            "type": "subhead",
            "text": "最初的三项逆向判断"
          },
          {
            "type": "p",
            "text": "回看我们当年在 600 亿美元轮次撰写的原始投资备忘录，即便当时的我们也还是低估了 Anthropic：它在与 OpenAI 的正面竞争中胜出幅度远超预期，营收增速也落在了我们设想区间的最顶端。不过，我们当时提出的**三项逆向核心判断**，至今仍精准刻画着这家公司的底色："
          },
          {
            "type": "bullet",
            "text": "**人才虹吸与组织效能**：当 OpenAI 持续遭遇核心人才流失时，Anthropic 成为行业内几乎唯一保持低内耗、低官僚化、内部和谐、使命一致且领导层受研究者敬重的头部实验室。如今顶尖人才涌向 Anthropic 已成行业现象，从竞品核心团队负责人、大厂 CTO、YC 合伙人到 Andrej Karpathy 本人纷纷加盟。人才流向是技术领先的先行指标：过去三年，Anthropic 从落后 OpenAI 约一年（Claude 3 Opus 晚于 GPT-4 约一年推出）一举反超至行业领跑位置。"
          },
          {
            "type": "bullet",
            "text": "**“虚拟同事”范式跃迁**：当时市场紧盯 ChatGPT 聊天机器人，而我们判断未来 12–24 个月最具价值的产品形态是面向企业的“虚拟同事”（virtual coworker），能够自主操作电脑与云端完成软件工程等长程项目。智能体彻底改写了商业模式：付费意愿从每月 20 美元跃升至每月数百甚至数千美元。随后 Claude Code 引爆市场，Claude Cowork 开启更广泛的虚拟同事落地；反观 ChatGPT 在某种程度上成了 OpenAI 的“消费级历史包袱”。Anthropic 原本预计 2025 年营收从 10 亿美元增至 22 亿美元，而我们判断年增 3–10 倍皆有可能。最终它在 **2025 年实现约 10 倍增长，2026 年亦有望再实现约 10 倍增长**。"
          },
          {
            "type": "bullet",
            "text": "**模型层是 AI 技术栈最具价值的环节**：模型质量取决于物理算力与算法进步共同构成的有效算力。英伟达凭借大约一年领先优势和性能高出 35% 的芯片便坐拥数万亿美元市值，而头部实验室每年将算法效率提升 3–4 倍，相当于造出“领先五年的芯片”，当时整个实验室板块的总估值却不及英伟达的五分之一到十分之一。同时，通用大模型正在吞噬各类专用应用，“模型即产品”，且研究规模效应与递归自我改进（RSI）将催生前沿领域的垄断性复利优势。"
          },
          {
            "type": "subhead",
            "text": "当下视角：高利润率与迈向全球最赚钱公司"
          },
          {
            "type": "p",
            "text": "上市后我们会像管理其他二级标的同样动态调仓 Anthropic，依据其股价与组合内其他机会的性价比进行再平衡。但在当前 IPO 定价下，我们从基本面出发依然高度看多；即便从零构建组合，Anthropic 仍会是我们遥遥领先的第一大重仓。我们预计到 2027 年底，前沿实验室总年化营收将突破 1 万亿美元，**Anthropic 单家营收有望达到数千亿美元，甚至逼近 1 万亿美元**。"
          },
          {
            "type": "p",
            "text": "当年备忘录中最重要的一项论断如今仍有巨大兑现空间：前沿 AI 实验室本质上是极佳的商业模式。市场仍习惯将实验室视作烧钱黑洞，但数据正给出截然相反的答案。随着 Claude 追平并反超 OpenAI，Anthropic 对单位算力的变现能力大幅攀升，最新一代模型甚至在**单个季度内即可数倍收回其训练算力成本**。"
          },
          {
            "type": "figure",
            "figIndex": 37
          },
          {
            "type": "figure",
            "figIndex": 38
          },
          {
            "type": "p",
            "text": "过去一年智能体推动模型实用性出现阶跃式跃升，自 2025 年底以来，Anthropic 的单吉瓦推理算力营收增长约 **5.3 倍**，计入训练算力后的总单吉瓦营收增长约 **3.9 倍**。目前公司推理毛利率已达 **85%**，计入训练算力后的综合利润率亦高达 **43%**，并已开始源源不断产生正向自由现金流。随着单瓦特智能密度继续提升，单吉瓦营收仍将进一步走高。"
          },
          {
            "type": "figure",
            "figIndex": 39
          },
          {
            "type": "p",
            "text": "按部分口径衡量，Anthropic 甚至有望在 **2027 年底成为全球最赚钱的公司**。目前亚马逊年化毛利润约 4300 亿美元居首，英伟达与三星年化营业利润各约 3000 亿美元，AI 算力链之外沙特阿美过去十二个月营业利润约 2200 亿美元。以当前 86% 的毛利率测算，Anthropic 只需约 5000 亿美元年化营收即可超越亚马逊。在营业利润方面，Anthropic 当前每吉瓦算力年成本约 140 亿美元、创收约 240 亿美元；若成本持平且单吉瓦营收延续近两季度增速至 2027 年底，仅需约 7 吉瓦算力即可在股权激励前超越沙特阿美，9 吉瓦即可触及英伟达与三星 3000 亿美元的量级，而公司已公布的算力承诺足以在 2027 年末交付这一规模。"
          },
          {
            "type": "figure",
            "figIndex": 40
          },
          {
            "type": "subhead",
            "text": "直面三大市场担忧：商品化、算力承诺与估值"
          },
          {
            "type": "p",
            "text": "**担忧一：模型商品化。**空头常把 AI 实验室比作巴菲特口中的航空公司，认为其资本开支沉重、最终只能在同质化 Token 市场中与开源模型贴身肉搏。我们认为实验室更像投资者钟爱的**航空发动机制造商**：中国同样能造喷气发动机，但连中国航司也会采购西方发动机，因为领先者能持续提升燃油效率，而客户必须为前沿效率买单。类似晶圆代工最终收敛至台积电，前沿实验室凭借 6–9 个月的技术代差（在 AI 领域相当于半导体行业的数年领先）垄断了过去 6–12 个月新解锁的绝大部分经济价值。Anthropic 在 S-1 中披露，**2026 年 Q3 超过 80% 的营收来自过去六个月内发布的新模型**。"
          },
          {
            "type": "figure",
            "figIndex": 41
          },
          {
            "type": "p",
            "text": "所谓商品化担忧，本质上陷入了“固定任务池”谬误：任何既定能力终会廉价化，但 AI 进步的核心在于持续把总可寻址市场（TAM）从数千亿美元推向全面自动化超 100 万亿美元的全球经济。更重要的是，即便在落后代际模型上，前沿实验室同样是全行业最低成本生产者。凭借数倍的算法效率优势与内部自动化研究员的自我蒸馏，Anthropic 连对标开源的轻量级模型 Haiku 都能维持约 **85% 的毛利率**。而在 RSI 时代，领先者与追赶者的差距将从温和领先拉大为代际鸿沟；根据我们此前对实验室内部使用与加速指标的跟踪，Anthropic 在 RSI 进程上已领先 OpenAI 数个月。"
          },
          {
            "type": "figure",
            "figIndex": 42
          },
          {
            "type": "p",
            "text": "**担忧二：巨额算力承诺。**Anthropic 的 S-1 显示其算力采购承诺高达 9000 亿美元，对照 10 月份 810 亿美元的年化营收（ARR），乍看之下存在增速放缓引发破产的风险。实际上，Anthropic 采取了极为审慎的算力采购策略：预先锁定的长期基础算力始终偏保守，确保在悲观情景下也能填满需求。按年度拆解，9 月起未来 12 个月到期承诺为 710 亿美元，此后至 2030 年年均约 1170 亿美元，当前营收几乎无需大幅增长即可覆盖，更何况公司账上还握有**超过 2000 亿美元现金**（全球仅次于伯克希尔·哈撒韦）。超额需求则通过灵活的“现货算力”动态补齐，需求不及预期时随时可削减。"
          },
          {
            "type": "figure",
            "figIndex": 43
          },
          {
            "type": "p",
            "text": "**担忧三：估值水平。**按 IPO 发行价计算，Anthropic 对应卖方 2027 年营收预期仅约 **9.3 倍市销率**。尽管 2026 年前三季度同比增速高达约 1200%，市场给它的估值却像一家增速仅 20% 出头的普通软件股；相比之下，增速 34% 的 Cloudflare 交易在 29 倍，增速 63% 的 Palantir 交易在 31 倍，且这些传统软件公司反而面临被 AI 颠覆的远期风险。若按 SALP 内部预测，Anthropic 对应 2027 年底 ARR 的市销率不足 2 倍，对应 2027 年底年化算力利润的倍数不足 4 倍。"
          },
          {
            "type": "figure",
            "figIndex": 44
          },
          {
            "type": "p",
            "text": "过去两年 Anthropic 的崛起堪称资本主义史上最非凡的商业征程：ARR 在 22 个月内暴涨约 **80 倍**（从 2024 年底的 10 亿美元飙升至 2026 年 10 月披露的约 810 亿美元），我们的投资自 2025 年初至 IPO 发行价录得约 14.8 倍回报。当然前路绝非毫无风险：AI 实验室历来易发内部动荡或与政府产生摩擦，OpenAI 内部进展迅猛、仍具反超实力，国有化阴影若隐若现，且 RSI 终将在更远处自我迭代。"
          }
        ]
      },
      {
        "heading": "IIb. SK 海力士与存储产业链：强化学习时代的“英伟达”",
        "blocks": [
          {
            "type": "subhead",
            "text": "非对称起点：用 1000 亿美元买入未来的万亿巨头"
          },
          {
            "type": "p",
            "text": "2025 年 1 月我们在第一封信中写过：“有一家公司将被视作强化学习时代的英伟达，它是我们的第一大重仓。”这家公司就是 SK 海力士。2024 年 11 月基金刚成立时，我们在约 18 万韩元区间（对应市值约 1000 亿美元）开始建仓。当时存储行业刚经历 2022–2023 年疫情后库存出清带来的惨烈周期，DRAM 价格暴跌、利润率崩塌，以亚洲机构为主的投资者只盯着周期波动，对 AI 普遍抱有怀疑。"
          },
          {
            "type": "p",
            "text": "这造就了极具吸引力的非对称赔率：SK 海力士当时交易在约 **1 倍远期市净率**，基本处于历史最差周期底部。即便我们的判断彻底错误，12 个月维度下行空间也大致持平；一旦判断兑现，盈利将呈指数级爆发。2024 年 9 月我们给出的乐观目标是 2027 年股价升至 200 万韩元，即一家 **1 万亿美元市值的公司**。此后海力士长期位居基金第一大重仓，并在上涨过程中逐步兑现减仓。"
          },
          {
            "type": "figure",
            "figIndex": 45
          },
          {
            "type": "subhead",
            "text": "自上而下的技术推演：强化学习与智能体锁定存储瓶颈"
          },
          {
            "type": "p",
            "text": "这笔投资源自我们对 AI 技术路线图的两项核心预判：第一，训练算力正从传统预训练大幅转向**强化学习（RL）训练**；第二，RL 将解锁长程任务能力，使测试时计算从“简短问答”跃升为“消耗数百万 Token 完成复杂项目的智能体”，从而引爆推理算力需求。"
          },
          {
            "type": "p",
            "text": "这一转向对底层硬件提出了截然不同的约束：推理受限于内存带宽而非浮点算力（FLOPS），而 RL 训练的试错采样阶段本质上就是推理负载。面对 RL 与多小时长程智能体任务（如 Claude Code 不断膨胀的 KV 缓存），实验室在现有芯片上的 **FLOPS 利用率往往不足 5%**，大量计算单元被迫闲置等待存储带宽。2024 年底 o1-preview 与 o3 的发布验证了这一判断；同时，随着 TPU、Trainium 等 ASIC 份额提升、打破英伟达垄断，芯片抢购战必然向供应链更深处传导，演变为对存储的竞价大战。到 2025 年中，我们进一步测算出智能体与 RL 环境运行将大幅拉动通用 CPU 服务器及其配套传统 DRAM 的新增需求。"
          },
          {
            "type": "figure",
            "figIndex": 46
          },
          {
            "type": "subhead",
            "text": "自下而上的深度研究、顶住做空潮与 16 倍暴涨"
          },
          {
            "type": "p",
            "text": "2025 年冬春两季，我们在存储板块和 SK 海力士身上投入了大量自下而上的尽调。研究越深入，信念越坚定：海力士在 HBM（高带宽内存）上拥有显著的工程、品质与良率优势，且估值较美股美光折价 30%–50%。更关键的是**产能严重错配**：晶圆厂建设动辄数年，AI 在 2024 年虽仅占存储总需求的一小部分，但按我们的增速模型将迅速吞噬全行业供给。同时，存储属于典型的“自由市场”定价环节，厂商在紧缺期敢于大幅提价（与主动克制提价的台积电不同）。按我们的需求预测，海力士当时对应 12 个月后的远期市盈率不足 1 倍，未来在 AI 芯片链上赚取的利润甚至将超过市值是其十倍以上的台积电。"
          },
          {
            "type": "p",
            "text": "2025 年 3 月我们首次赴韩拜访 SK 海力士首席执行官郭鲁正（Kwak Noh-Jung），当时管理层对前景仍偏谨慎；待秋冬再度会面时，我们的预测已开始应验，双方随即建立深度沟通，我们还撮合了海力士与 Anthropic 的首次会晤，并在今年 7 月作为基石投资者锚定了海力士的美股 ADR 上市。"
          },
          {
            "type": "figure",
            "figIndex": 47
          },
          {
            "type": "p",
            "text": "在 2024–2025 年初期，存储成本仅占下游每吉瓦 AI 算力毛利的极小比例，这意味着一旦存储成为制约整个技术栈的瓶颈，价格拥有极其宽广的上行空间。"
          },
          {
            "type": "figure",
            "figIndex": 48
          },
          {
            "type": "p",
            "text": "2025 年夏，卖方普遍下调海力士评级，称调研显示次年量价平平且三星即将反超并打响价格战，对冲基金大举做空。得益于前期深研，我们看清三星赶超被严重夸大，且韩国企业沟通口径历来保守、海力士自身也缺乏下游前瞻能见度。我们顶住压力逢低加仓，并将部分仓位以 Delta 中性方式置换成隐含波动率仅 40% 高位至 50% 低位的场外看涨期权（随后波动率飙升至 70% 中段）。"
          },
          {
            "type": "p",
            "text": "2025 年底局面彻底反转：HBM 需求井喷，以超过 3:1 的晶圆消耗比挤占传统 DRAM 产能，叠加 AI 引发的传统 DRAM 需求，导致 **DRAM 价格从 2025 年 Q3 至 2026 年 Q3 翻了四倍**，海力士季度营业利润暴增 7 倍，年化营业利润突破 **2000 亿美元**（我们建仓时其总市值仅 1000 亿美元），连游戏主机都因内存涨价而令消费者望而却步。股价从 18 万韩元一路飙升至 2026 年夏季的 290 万韩元高点，涨幅高达 **16 倍**。在下游客户争相提出长协（LTA）以预付款和保底价换取价格上限时，我们向海力士展示了全套供需预测模型，助力其顶住早期报价，最终签下了**仅设价格下限、不设价格上限**的极优长协条款。"
          },
          {
            "type": "p",
            "text": "近期伴随市场对 AI 的悲观回调，海力士股价从高点回撤近三分之二至约 100 万韩元，目前仅交易在我们 2027 年盈利预期的约 **2 倍**和 2027 年底账面价值的 **1 倍**。公司正在积极回购，按现价到明年底足以买回超过一半流通股：要么估值倍数扩张，要么我们成为最后剩下的外部股东。"
          },
          {
            "type": "subhead",
            "text": "向 NAND 延伸：铠侠（Kioxia）与闪迪（Sandisk）"
          },
          {
            "type": "p",
            "text": "DRAM 的极度短缺自然引导我们看向 NAND：历史上 NAND 单价仅为 DRAM 的约四十分之一，位元产能却高达 25 倍。传统消费电子时代，NAND 仅用于多存照片，且六家厂商混战、靠堆叠层数即可自然扩产，价值捕获率极低（苹果以每 GB 约 0.06 美元采购，却向 iPhone 买家收取约 0.78 美元）。但 AI 改写了 NAND 的经济学：长程智能体暂停并恢复会话时，将庞大的 KV 缓存卸载至 NAND 远比重算或占用 DRAM 划算，且智能体检索企业知识库与多模态数据同样重度依赖闪存。硬件厂商正推出牺牲容量换速度的铠侠 XL-Flash 以及与 GPU 紧邻并行读取的高带宽闪存（HBF）；供给端则因同时生产 DRAM 与 NAND 的晶圆厂将增量产能全数倾斜给 DRAM 而进一步受限。"
          },
          {
            "type": "p",
            "text": "2025 年 9 月我们以拆股后 11 美元首次建仓闪迪，2026 年 1 月大幅加仓铠侠与闪迪。当时尽管产业链尚无明显订单佐证，但经济逻辑铁板钉钉。此后 NAND 价格翻了三倍以上，铠侠与闪迪自 1 月底至高点暴涨 4–5 倍（闪迪最高触及 292 美元，较首次买入涨超 27 倍），实验室也开始直接下单采购。近期回调中铠侠大跌 80%，当前市值已低于我们 2027 年盈利预期的 **1 倍**（对应 2027+2028 年合计盈利仅 0.2 倍），明年产生的现金足以买回四分之三市值，再次构成极佳非对称机会，仍是我们的核心重仓之一。"
          },
          {
            "type": "subhead",
            "text": "我们的方法论：把投资团队当作 AI 实验室战略部"
          },
          {
            "type": "p",
            "text": "DRAM 与 NAND 的战役完整体现了我们的工作方式：从一开始我们就把投研团队当作 AI 实验室的战略团队来运作，从上游技术演进推演算力约束与供需弹性，再结合深入的行业底层尽调重仓逆向标的。相比之下，紧盯下游产线数芯片本质上是滞后指标：远离旧金山的存储大厂自己没看到涨价潮，连超大规模云厂商也屡屡踏空（微软在 2025 年春削减数据中心租约，结果智能体随即爆发，被迫高价补采算力）。"
          }
        ]
      },
      {
        "heading": "IIc. 现货算力：RSI 的微观经济学",
        "blocks": [
          {
            "type": "subhead",
            "text": "RSI 意味着单度电营收（$/kWh）持续攀升"
          },
          {
            "type": "p",
            "text": "递归自我改进（RSI）是当下 AI 与全球经济中最重要的趋势，而过去六个月我们重点布局的一个核心表达，正是它在微观经济学上的直接映射：**每千瓦时算力营收（$/kWh）的持续抬升**。"
          },
          {
            "type": "p",
            "text": "在 2023–2025 年由 OpenAI 领跑的“旧时代”，单度电营收大致保持持平。这本身已属惊人：OpenAI 每年将算力吉瓦规模扩大 3 倍，却未遭遇边际收益递减，模型能力进步带来的 TAM 扩张刚好抵消了算力扩容的稀释效应，使其总算力维持约 1.2 美元/kWh、推理算力维持约 2.4 美元/kWh 的线性变现。然而今年随着模型进步加速、算力更趋紧缺，领跑者 Anthropic 打破了这一持平曲线：2026 年初以来其**总算力单度电营收翻了四倍至约 2.70 美元，推理算力单度电营收最高已触及约 11 美元**。"
          },
          {
            "type": "figure",
            "figIndex": 49
          },
          {
            "type": "p",
            "text": "一个直观的类比有助于理解这一量级：一块 H100 芯片功耗约 1 千瓦，浮点算力粗略相当于一颗人类大脑，因此“每千瓦时营收”近似于“一颗人脑工作一小时的创收”。低薪知识工作者时薪约 15 美元，顶尖人类专家时薪可达数千美元；过去模型推理仅创收约 2 美元/kWh，今年随模型达到实习生与外包软件工程师水平，创收已跃升至约 **10 美元/kWh**（同期 H100 短期租价也从约 1 美元/kWh 涨至 4–5 美元/kWh）。我们判断，未来几年模型将具备与最聪明人类同等的算力变现效率，极端情景下单度电营收可达数百乃至**数千美元/kWh**，较当前存在百倍至千倍的跃升空间。"
          },
          {
            "type": "figure",
            "figIndex": 50
          },
          {
            "type": "p",
            "text": "其底层驱动正是 RSI 打破了算力与算法的旧平衡：过去物理算力与算法进步各贡献约 0.5 个数量级/年（约 3 倍/年），彼此抵消使单度电产出持平；如今 RSI 令算法进步飙升至 **1.5 个数量级/年（约 30 倍/年）**，而物理算力增速仍维持在 0.5 个数量级/年，算法红利远远压过算力供给增长，从而持续推高单位算力的经济产出。"
          },
          {
            "type": "subhead",
            "text": "两大受益者与市场的最大分歧"
          },
          {
            "type": "p",
            "text": "单度电营收走高造就了两类核心受益者：其一是**头部前沿实验室**，用低价长约锁定算力、高价卖出推理智能，毛利率从百分之十几跃升至 85% 乃至更高；其二是**现货算力（短期浮动定价算力）**。当头部实验室边际推理可赚取 10 美元/kWh 时，它完全愿意以 5 美元/kWh 抢购边际现货算力。对云厂商而言，新建集群单位资本开支约 5 万美元/kW、摊销成本约 1.2 美元/kWh，签长约卖 1.4 美元/kWh 仅赚取约 15% 的微薄利润；转向 5 美元/kWh 的现货市场后，**利润率直接飙升至约 75%，资本回收期从 4–5 年压缩至约 1 年**，盈利与现金流弹性极大。"
          },
          {
            "type": "p",
            "text": "现货算力正是我们与市场分歧最大的赛道之一。华尔街将其视作传统大宗商品周期，押注芯片供给涌入与“固定任务池”饱和将令明年算力租价迅速崩盘；而我们认为 RSI 的持续加速将把现货价格推向截然相反的上升通道。"
          },
          {
            "type": "figure",
            "figIndex": 51
          },
          {
            "type": "p",
            "text": "基于 SALP 内部构建的一般均衡模型（综合各实验室竞争、细分市场定价弹性与算力供给曲线），我们推演了现货算力的价格路径；在更剧烈的近期 RSI 情景下，实际价格甚至可能大幅超越图表所示，迈向 **100 美元/kWh 以上**。"
          },
          {
            "type": "figure",
            "figIndex": 52
          },
          {
            "type": "subhead",
            "text": "从 SpaceX 破冰到二级市场标的：Nebius 与 Sharon AI"
          },
          {
            "type": "p",
            "text": "今年春天我们开始研究现货算力，随即迎来一位重量级同路人：埃隆·马斯克。此前几乎无人成规模出售现货算力，而 SpaceX 亲手开创了这一市场：5 月以每月 12.5 亿美元向 Anthropic 出租约 32.5 万张 GPU（合约 3.50 美元/kWh），6 月以每月 9.2 亿美元向谷歌出租约 11 万张 GPU（合约 5.50 美元/kWh）。两份合同均允许双方提前 90 天解约，实质上就是现货算力。10 月份 Anthropic 合同即便运行在以 Hopper 为主的旧集群上，价格仍上调约 60% 至约 **5.50 美元/kWh**，令 SpaceX 在不到一年内即可收回寿命超过 5 年的集群成本。"
          },
          {
            "type": "p",
            "text": "随后行业迅速跟进：6 月我们与 Nebius 管理层深入交流现货逻辑后，其迅速推出现货算力项目，短期签约价达 4000–5000 万美元/MW·年（合 4.50–5.50 美元/kWh），CoreWeave 与 IREN 也相继效仿。对前沿实验室而言，数据中心需提前 1–2 年规划，而营收可能年增 5–10 倍，买多恐致破产、买少痛失客户，因此“基础长约偏保守 + 现货弹性兜底”成为最优解（Dario Amodei 在与 Jamie Dimon 对谈中称之为“一份保险单”）。"
          },
          {
            "type": "p",
            "text": "二级市场上纯粹表达现货算力的优质标的屈指可数。大多数算力商倾向绑定投资级大客户签长约以撬动 80%–90% 债务融资，但按当前现货价格，即便完全不加杠杆，集群回报率也超 60%，回收期短于一年时更可达三位数。除 Nebius（与 Meta 签下 120 亿美元锁定 + 150 亿美元看跌期权式兜底协议，可借力 Meta 信用融资并向出价最高者出售算力）外，我们重点布局并领投了 **Sharon AI（SHAZ）**。在英伟达 AICP 项目下，英伟达为 Sharon 的 4 万张 GPU 提供 6 年 49 亿美元保底收入（约 1.30 美元/kWh），超出部分双方五五分成。6 月官宣当天市场嫌分成比例高而将股价砸跌 13%，我们却视其为公开市场最佳现货结构：依托英伟达信用低成本融资，按现有保守指引股价便值翻倍，若现货价格如期飙升，**潜在上行空间可达 10 至 50 倍**。"
          },
          {
            "type": "p",
            "text": "在组合层面，现货算力具备极佳的**供给侧对冲属性**：一旦台海冲突冲击半导体供应链或监管限制新建数据中心，存量算力反而更值钱。尽管它在需求崩塌或政策叫停 AI 时首当其冲，但市场当下本就已按崩盘定价，赋予了极高赔率。更重要的是，在 RSI 加速令软件与芯片设计 IP 快速过时的时代，现货算力能在短短数年内收回多倍市值现金，无需押注脆弱的数十年贴现现金流（DCF）。"
          }
        ]
      },
      {
        "heading": "IId. 机器人的 ChatGPT 时刻",
        "blocks": [
          {
            "type": "p",
            "text": "机器人本质上是一个**软件问题**，而非硬件问题：只要由人类远程遥操作现有机器人硬件，便已能胜任经济中绝大多数体力工作，真正的瓶颈一直在于模型。过去几年无数看似惊艳的机器人演示，实则只能在特定房间、特定光照和特定本体上执行经过数月专项训练的单一动作，整体仍停留在 2010 年代“猫狗图像识别”的阶段。"
          },
          {
            "type": "p",
            "text": "今年春天局面开始松动：专用机器人模型随预训练数据扩展，能在数天内学会新任务并泛化至未见过的场景与本体，迎来了类似 2020 年 GPT-3 的分水岭。而更大的颠覆来自通用前沿大模型：9 月，OpenAI 的 GPT-6 Astra 在未经任何机器人专项微调的情况下，于公开仿真基准 RoboDojo 上斩获约 **29 分**，超越当时所有公开专用机器人模型；仅两个月后，Anthropic 的 Fable 5.2 在同一基准上更是拿下了约 **65 分**。OpenAI 甚至近期解散了独立的专用机器人团队，将机器人研发直接并入通用大模型主线。"
          },
          {
            "type": "figure",
            "figIndex": 53
          },
          {
            "type": "p",
            "text": "虽然通用大模型在真实世界的精密操作上较顶尖闭源专用模型仍有短板，但专用实验室也在吸收大模型的推理、视频预训练与自主经验学习范式。我们在两条技术路径上均有落子：除重仓 Anthropic 外，今年春天我们还小幅投资了专用路线领跑者 **Physical Intelligence**。历史经验反复证明，一旦通用模型在某项评测上显露“生命迹象”，通常只需一年左右规模化扩展便能将其彻底打穿。因此，**通用机器人不必等到超智能问世后再由自动化研究员攻克，而将与超智能同步到来**。"
          },
          {
            "type": "p",
            "text": "我们预计**机器人的“ChatGPT 时刻”**最快可能在明年下半年到来：通用物理智能模型将可直接“空投”进任意机器人本体与环境，仅需少量示范与反馈即可自主承担大量体力工作。届时市场将猛然意识到，花 1 万美元采购一台机器人去替代年薪 10 万美元的人工岗位是笔无可阻挡的划算买卖，全球将掀起制造**数十亿台机器人**的实体基建浪潮，其声势堪比 ChatGPT 之后的算力基建周期。我们正深入梳理机器人供应链，未来一年这将在二级市场成为我们的核心投资主题之一。"
          },
          {
            "type": "figure",
            "figIndex": 54
          }
        ]
      },
      {
        "heading": "IIe. 投资 ASI，面向超智能时代的资产重估",
        "blocks": [
          {
            "type": "subhead",
            "text": "误把 ASI 当 AGI 投资的陷阱：绝大多数股票将大幅贬值"
          },
          {
            "type": "p",
            "text": "展望未来三年，我们对技术与经济轨迹的判断与市场共识的分歧，至少和 2024 年发表《Situational Awareness》时一样巨大。若无监管禁令，RSI 将推动 AI 全面超越人类在市场上一切有偿劳动中的表现，不仅涵盖白领知识工作与实体操作，还涵盖管理、创业、销售与谈判。这将在创造逾 500 万亿美元新财富的同时，摧毁约 **500 万亿美元的存量财富**，很容易让人在不知不觉中陷入“做多 AGI、却在做空 ASI”的境地。"
          },
          {
            "type": "p",
            "text": "首当其冲的是 IT 外包、传统 SaaS 与各类套壳应用：这些商业模式假定 AI 能力会停滞参差，从而为旧护城河留出数十年窗口；但超智能只需数年即可访谈全员、接管系统集成与企业销售，头部实验室也将派出自动化研究员军团覆盖所有垂直场景。更令人警醒的是，标普 500 市值最大的明星公司同样难以幸免："
          },
          {
            "type": "bullet",
            "text": "**英伟达（NVDA）与芯片设计商（AVGO、AMD、ARM 等）**：英伟达的核心估值锚定在数万名顶尖工程师、芯片设计 IP（如 SerDes）、CUDA 生态及有限期限的供应链协议上。RSI 将迅速令人类芯片设计专长与历史 IP 过时（OpenAI 的 Jalapeño 芯片与 AMD 合作已见端倪），CUDA 护城河也在被模型瓦解（Anthropic 首席算力官 Tom Brown 在路演中披露，过去需数十名工程师耗时数月的芯片平台适配，如今 Claude 仅用 **3 天**即可在 AMD 上无人值守跑通）。英伟达未来两年的芯片销量虽可能超预期，但市场 DCF 模型假设的长期高毛利永续现金流将被大幅截断。"
          },
          {
            "type": "bullet",
            "text": "**阿斯麦（ASML）、微软、苹果、礼来与马斯克系（SPCX/TSLA）**：AI 不仅会颠覆单点设备，更能重塑整条精密供应链，缩短 ASML 高估值垄断的久期；Windows/Office 与 App Store 税将被智能体绕过与替代；礼来等药企的专利药将被 AI 研发的更优廉价新药淘汰；即便埃隆·马斯克无与伦比的创业与管理光环，在全学科超人 CEO 智能体面前也将失去稀缺溢价，其商业帝国或许能在过渡期靠出售算力大赚特赚，但之后难以维持超额资本回报。"
          },
          {
            "type": "p",
            "text": "宏观资产负债表清晰揭示了美股的脆弱所在：在美国非金融企业高达 **77 万亿美元**的总市值中，土地、建筑、设备与存货仅占 28 万亿美元，账面知识产权占 5 万亿美元，其余 **44 万亿美元**全是不在资产负债表上的无形资产、组织人力资本与市场地位，而这正是超智能最先令其归零的部分。"
          },
          {
            "type": "figure",
            "figIndex": 55
          },
          {
            "type": "p",
            "text": "即便是拥有稀缺硬资产的**台积电（TSMC）**，同样面临严苛的时间窗口。在 RSI 进程中，新建晶圆厂远水难解近渴，台积电理应大幅提价、在短短数年内赚回多倍市值；但随后 ASI 设计出领先数十年的新一代晶圆厂并由机器人批量建厂时，台积电的物理资产重置成本也会崩塌。若管理层仍固守温和提价策略以维系长远客户关系，就可能错失最后的高现金流窗口期。回顾美股百年估值史，1930–1980 年代市净率大多在 1–2 倍区间，如今道指与标普 500 已升至 **5.5–5.8 倍**，当代股市早已不再反映账面净资产，而是在为即将贬值的知识产权与人力资本支付高昂溢价。"
          },
          {
            "type": "figure",
            "figIndex": 56
          },
          {
            "type": "subhead",
            "text": "“AI 赢家”最先进入颠覆准星：反转“高质量”与“低质量”"
          },
          {
            "type": "p",
            "text": "AI 颠覆各行各业时，边际回报最高的领域正是 **AI 产业链自身**。计入内外部全部调用，**Anthropic 内部用量已占全球 Claude 总用量的三分之一**；接下来 AI 将最密集地投入芯片设计，首批机器人将优先建造数据中心与晶圆厂。因此，在 RSI 时代投资 AI，必须避免为基于数十年 DCF 与工程师团队的“高质量”高估值买单，转而寻找能在极短窗口期内靠极端稀缺涨价收回多倍市值现金的资产。"
          },
          {
            "type": "figure",
            "figIndex": 57
          },
          {
            "type": "p",
            "text": "这将彻底颠覆华尔街对“高质量”与“低质量”企业的传统划分：长期享受高倍数的“堡垒型”垄断企业正暴露在技术过时的风险下，而像存储、现货算力这类传统意义上缺乏永续壁垒的“低质量”周期品，反而能在全面过时前以惊人的现金回报率收回多倍本金。"
          },
          {
            "type": "subhead",
            "text": "避险资产同样失灵、蒙娜丽莎与“押注序列”的黄金时代"
          },
          {
            "type": "p",
            "text": "若因担忧股市而逃往传统“避险资产”，同样会遭遇当头棒喝："
          },
          {
            "type": "bullet",
            "text": "**长期国债**：AI 基建、机器人扩产与新技术工业化带来超高实际回报率（1 万美元机器人年创收 10 万美元），资本重配将全面推升实际利率与资金门槛，令长久期债券价值大幅缩水。"
          },
          {
            "type": "bullet",
            "text": "**黄金**：若 AI 加速科技进步使人类在 2030 年代初具备小行星采矿能力，黄金供给将不再稀缺，价格面临崩盘。"
          },
          {
            "type": "bullet",
            "text": "**房地产**：机器人施工将击穿建筑物重置成本，自动化产业摆脱对城市人口集聚的依赖、可灵活选址沙漠或海洋，叠加飙升的实际利率，房产净现值将承压。"
          },
          {
            "type": "p",
            "text": "放眼未来十年，真正能够“买入并长期持有”且不相对于全球财富大幅贬值的资产寥寥无几，我们能想到的最佳标的或许是**《蒙娜丽莎》**：无论人类或 AI 艺术造诣如何超越，其历史文物稀缺性永不被技术迭代摧毁；在后 AI 丰裕时代，文明会将更高比例财富投向顶级历史文物，且它便于携带、相对更能抵御奇点时期的资本税与征收风险。只可惜法兰西共和国并不打算出售。"
          },
          {
            "type": "p",
            "text": "由此看来，**未来五年将是主动选股的黄金时代**。标普 500 中或许有超过 400 家公司价值大幅缩水，约 50 家得以保值，而真正驱动绝大部分回报的将是少数领跑者（其中不少尚未纳入指数）。由于市场习惯分阶段渐进式定价，沿着英伟达、电力（如西门子能源）、存储到前沿实验室的“押注序列”逐级切换，能创造远超单一买入持有策略的超额收益。直到最终 ASI 驱动的金融体系将一切洞见瞬时定价，人类主动投资才迎来终章。而在那之前，世界与市场都将极度动荡，如何为这种剧烈波动重塑基金底盘，正是我们下一阶段的核心课题。"
          },
          {
            "type": "figure",
            "figIndex": 58
          }
        ]
      },
      {
        "heading": "III. 组织演进与 AI 原生基础设施建设",
        "blocks": [
          {
            "type": "subhead",
            "text": "七月风暴的深层复盘：从实验性 F1 赛车到保时捷 911"
          },
          {
            "type": "p",
            "text": "回顾今年 7 月的剧烈回撤，核心教训在于我们只兑现了世界观的前半句（紧迫抓住 RSI 历史机遇），却低估了后半句（通往奇点之路必将极度动荡）。在短短 20 个月内，基金规模从 1 亿美元一路跃升至数百亿美元量级，风控环境发生了本质上的**范式切换**：过去作为市场中的小玩家，风险只是胜率与波动的权衡，看错便可迅速降仓止损；当体量跃居细分赛道核心参与者后，风险被彻底绑定在清算成本、多空相关性失效与市场博弈上。7 月下旬我们在多空双杀与流动性收紧的自我强化循环中果断平掉全部空头并大幅降杠杆，彻底剥离主经纪商融资依赖，保住了继续战斗的火种。"
          },
          {
            "type": "p",
            "text": "过去我们把公司当成一辆实验性 F1 赛车来开，每个弯道都逼近极限、毫无容错空间，全靠车手超常发挥；下一阶段我们无意变成保守的家用轿车，但必须升级为一辆**保时捷 911**：依然速度极快，同时配齐 ABS、牵引力控制、吸能溃缩区与安全气囊。在继续保持研究锐度、敢于在高度确信的标的上重拳出击的同时，**“容忍波动，但永不承担生存风险”**成为我们重建底盘的绝对铁律。"
          },
          {
            "type": "subhead",
            "text": "组合构建与独立风控治理体系"
          },
          {
            "type": "p",
            "text": "自 7 月底以来，我们的组合始终保持**全额实缴（fully paid for）**：暂停裸做空、零主经纪商杠杆，仅持有现货股票与全额抵押的期权头寸。在需要放大上行弹性或捕捉期权错误定价时，通过买入期权锁定最大亏损上限，既契合未来几年“巨大上行潜力 + 极端监管尾部风险”的收益分布，又彻底消除强平风险。未来组合框架的演进将严格遵循“爬、走、跑”的节奏，任何杠杆或做空恢复均须以成熟的风控治理为前提，确保能扛过远比 7 月更极端的奇点级冲击（如 AI 监管叫停引发个股暴跌 80%）。"
          },
          {
            "type": "p",
            "text": "在组织架构上，我们正式将**风险管理与组合构建彻底拆分为两条独立防线**：正在引入经验丰富的首席风险官（CRO）并组建专职风控团队，由 CRO 主持新成立的风险委员会，作为独立的“第二道防线”行使全职审慎职责并制定硬性风险限额；组合构建与量化团队则负责在风控边界内，把基本面研究团队的概率分布判断转化为最优仓位与期权表达，并在市场拥挤度与隐含波动率飙升时机械化执行战术止盈，摆脱单纯依赖任何个人主观判断的隐患。"
          },
          {
            "type": "figure",
            "figIndex": 59
          },
          {
            "type": "subhead",
            "text": "面向规模化的组织扩张：从三人团队到近三十人"
          },
          {
            "type": "p",
            "text": "两年前我们只是守着一台彭博终端的三人小队，如今团队已接近 **30 人**，打造出一支兼具顶级单一股票阿尔法与前沿 AI 洞察力的“十一罗汉”式核心班底。"
          },
          {
            "type": "figure",
            "figIndex": 60
          },
          {
            "type": "p",
            "text": "尤为关键的是，近期绝大多数新增编制都精准投向了**非投研支撑职能**，提前为未来潜在的规模扩张铺设稳健系统：合规法务方面，引入资深总法律顾问 Jim Frolik、原红杉全球股票 CCO/COO Kimberly Summe 及两位副 CCO 组成四人全职合规团队，并就创始人配偶在 Anthropic 任职的潜在利益冲突，联合前 SEC 与司法部执法专家建立了严格的交易预审批防火墙；财资与运营方面，引入前 Citadel 财资量化负责人 Sven Khatri、原 Freestone Grove CFO Pat DeGraca、原 Farallon 运营负责人 Amanda Polidoro 及专职信息安全与软件工程团队；投研与量化方面，由原 Avala Global 分析师 Michael Wang 升任股票主管，汇集哈佛经济学最高荣誉毕业生 Shu Yang Wei、AI 经济学学者 Zach Mazlish、原 Farallon 医疗组合经理 RunLin Wang 及前 Jane Street 期权交易主管 Joe Zurier 等顶尖人才。"
          },
          {
            "type": "figure",
            "figIndex": 61
          },
          {
            "type": "subhead",
            "text": "Claude 在 SALP：AI 原生基础设施与代码库爆发"
          },
          {
            "type": "p",
            "text": "办公室里还多了一位至关重要的新帮手：Claude。创立之初我们常向外界澄清自己是“投资 AI 的基金”而非“用 AI 交易的基金”，但过去一年这一界限已被彻底改写。**2026 年 SALP 内部年化 Claude 支出呈现爆发式增长**，Claude 已成为构建大型基金所需底层基础设施的核心引擎。"
          },
          {
            "type": "figure",
            "figIndex": 62
          },
          {
            "type": "p",
            "text": "借助 Claude，我们迅速告别了 Excel 表格和笨重的第三方对冲基金软件，自主搭建起一整套内部软件基础设施，全面覆盖组合敞口追踪、压力测试情景模拟、保证金监控、AI 宏观与公司研究模型、期权表达优选、交易成本测算、税务追踪及交易对账等全流程；其中许多模块若依赖外购，不仅费用高昂，且根本无法满足我们的定制需求。同时，Claude 极大加速了量化组合优化系统的研发，使我们能将基本面公允价值分布、期权隐含路径、拥挤度数据与执行成本整合进日常自动化调仓决策。"
          },
          {
            "type": "p",
            "text": "在基本面投研侧，AI 的效能提升约滞后软件开发一年，目前已开始显现实质性红利。尽管 Claude 在把握 AI 宏观轨迹与逆向顶层判断上仍显笨拙（直到上一代模型，它仍对存储价格与存储股暴涨感到难以置信），但在将核心假设传导至个股财务建模与深度覆盖上，已为我们带来 **2–3 倍的分析师整体提效**。这使我们得以在保持精干、高信噪比核心投研团队的同时，大幅拓宽并加深公司覆盖面，内部代码库新增代码行数随之呈指数级跃升。正如顶级高频交易机构借 AI 极大拉高了短期交易盈利能力，走在**将 AI 应用于长期基本面投资的最前沿**，正成为 SALP 的一项核心竞争壁垒。"
          },
          {
            "type": "figure",
            "figIndex": 63
          }
        ]
      },
      {
        "heading": "IV. 向前看与附录：存储器与互联墙",
        "blocks": [
          {
            "type": "subhead",
            "text": "向前看：一年内见分晓，2027 或是最后一个“大致正常”的年份"
          },
          {
            "type": "p",
            "text": "AI 行业的时间流逝如同“狗年”（dog years），反馈周期极短。如今双方的筹码均已亮明：市场押注 AI 热潮将逐渐熄火，而我们押注一场由 RSI、智能体军团、万亿实验室营收、飙升的现货算力价格与普遍资产过时共同驱动的剧烈变革近在咫尺。**一年之内，要么是我们，要么是市场，必有一方颜面扫地**，当前硅谷 AI 现实与华尔街市场定价之间的巨大鸿沟绝不可能长期维系。"
          },
          {
            "type": "p",
            "text": "过去两年我们也在“狗年”中迅速成长，带着七月风暴刻下的伤疤变得更加审慎与成熟。我与 Carl 依然将几乎全部身家投入基金，与出资人利益深度绑定。如果说 2024 年我们清晰看到了通往 AGI 的路径，那么今天**通往超智能（ASI）的路径正变得清晰可见**。若无监管禁令，到 2028 年一个“外星天才文明”将降临人间；旧金山此刻已经开始弥漫着奇异的变革气息，而对世界绝大多数地方而言，**2027 年或许是最后一个感觉大致正常的年份**。"
          },
          {
            "type": "subhead",
            "text": "附录 A-1：另一大一级市场重仓 Fluidstack"
          },
          {
            "type": "p",
            "text": "除 Anthropic 外，我们私募组合中另一大核心重仓是 **Fluidstack**（占非 Anthropic 一级敞口的绝大部分）。2025 年秋我们通过其与 Anthropic 的合作结识该团队，并于 10 月以 75 亿美元估值果断抢先包揽其 A 轮融资，今年春又与 Jane Street 联合领投其 **210 亿美元估值的 B 轮融资**。这笔交易源自我们二级市场研究的反向赋能：目睹加密矿企凭偶然握有的数据中心电力资产实现 5000 万美元到数十亿美元的股权暴涨后，我们深知一家主动战略布局电力与土地资产的公司具备何等爆发力。"
          },
          {
            "type": "p",
            "text": "Fluidstack 精准卡位三大趋势：作为 Anthropic 首选算力伙伴，深度绑定前沿实验室增长；作为谷歌云之外最主要的**外部 TPU 云厂商**，充分释放谷歌对外出售 TPU 的红利；管理层具备高度“情境意识”，提前数年囤积土地、电力与燃气轮机。此后公司执行力惊人，不仅拿下第二家头部实验室、谷歌、Meta 与国防部门（Department of War）的大单，其 **TPU 机架部署速度比谷歌云自身快 62%、Pod 部署快 73%**，模块化数据中心从动工到交付仅需 6 个月（行业标准为 1–2 年）。同时，Fluidstack 正向垂直一体化迈进，自研开关柜与电力设备，并在亚利桑那州菲尼克斯建设一座 **100 万平方英尺的工厂**，以工业化方式“批量打印”吉瓦级数据中心。"
          },
          {
            "type": "figure",
            "figIndex": 64
          },
          {
            "type": "p",
            "text": "依托谷歌及 ASIC 芯片巨头为推广非英伟达生态提供的投资级信用背书，Fluidstack 获得了其他新云厂商难以企及的低成本债务融资。其单吉瓦股权价值捕获能力正节节攀升：从租用矿场托管芯片的 10–30 亿美元/GW，提升至自建场地的 80–130 亿美元/GW，乃至自有算力时的 150–200 亿美元/GW。我们预计 Fluidstack 将承接全球 AI 基建两位数百分比的份额，到 2028 年每年上线数十吉瓦，创造 **100–300 亿美元/GW 的净股权价值**。"
          },
          {
            "type": "subhead",
            "text": "附录 A-2：Lumentum 与“存储及互联墙”"
          },
          {
            "type": "p",
            "text": "2025 年 Q3，出于与 SK 海力士相似的技术逻辑，我们建仓了高功率磷化铟（InP）激光器龙头 **Lumentum（LITE）**。在强化学习与长程智能体推理负载下，芯片算力（FLOPS）的扩张速度远远甩开了存储带宽与片间互联带宽，形成了严峻的**“存储与互联墙”**。"
          },
          {
            "type": "figure",
            "figIndex": 65
          },
          {
            "type": "p",
            "text": "多颗 XPU 协同运算时，片间通信瓶颈会直接拖垮整机算力与存储利用率。传统机柜内短距扩展（scale-up）网络依赖廉价可靠的铜缆，但随着模型规模与长上下文推理需求激增，扩大 scale-up 域并突破内存带宽瓶颈必然触及铜缆的物理极限，推动 **scale-up 网络向光互联迁移**。由于 scale-up 带宽需求比机柜间横向扩展（scale-out）高出一个数量级，光进铜退将在 AI 行业自然增长之外，把激光器总可寻址市场（TAM）再放大 **5 倍以上**。"
          },
          {
            "type": "p",
            "text": "当市场还在通过台湾供应链传闻质疑光 scale-up 是“白日梦”时，我们基于物理与架构第一性原理坚定押注 Lumentum。今年 Q1 逻辑迅速兑现：英伟达正式宣布下一代 Rubin Ultra 平台采用部分光 scale-up 互联，同时向 Lumentum 投资 **20 亿美元**并签署长期激光器产能包销协议。这个曾深陷电信周期泥潭二十年的廉价器件行业彻底改头换面，演变为客户掏钱资助供应商扩产的卖方市场。Lumentum 股价数倍上涨、市场充分计价光互联转型后，我们在 Q1 末获利了结。"
          },
          {
            "type": "subhead",
            "text": "附录 A-3：从西门子能源到 Bloom Energy 的电力供给曲线切换"
          },
          {
            "type": "p",
            "text": "2025 年，我们早期重仓的**西门子能源（Siemens Energy）**完美兑现了燃气轮机紧缺逻辑：订单排期拉长至三年以上，燃气业务利润率正从个位数迈向 20%+，股价从 2024 年底的 50 欧元涨至 2025 年底的 120 欧元。但到 2026 年初，鉴于其未来数年产能已全部锁价售罄、扩产缓慢且失去价格继续上行的敞口，我们全数清仓了西门子能源。"
          },
          {
            "type": "p",
            "text": "清仓燃气轮机并不意味着退出 AI 电力赛道。面对燃气轮机产能瓶颈，我们坚信资本主义的供给曲线法则：当 AI 数据中心短期年租金高达 5000 万美元/MW（长约 2000 万美元/MW）时，为提前半年上线而在 200 万美元/MW 的电力基建上多花 50% 成本完全顺理成章。2025 年 Q3，我们在市场一片质疑声中以约 65 美元建仓天然气燃料电池厂商 **Bloom Energy**。与扩产周期动辄数年的重工业燃气轮机不同，Bloom 的产品采用类似半导体的模块化制造工艺，可迅速将年出货量从不足 1 GW 扩张至 5 GW 以上。此后需求如期井喷：甲骨文今年 4 月签下最高 **2.8 GW** 协议，布鲁克菲尔德（Brookfield）6 月将对其客户的融资承诺从 50 亿美元暴增至 **250 亿美元**，公司营收也从 2024 年的 15 亿美元跃升至今年指引的约 **45 亿美元**。Bloom 股价在 6 月飙升至 345 美元高点（撰稿时回落至 142 美元），我们自 5 月起随逻辑兑现大幅减仓，将资金转向更具性价比的新机会。"
          }
        ]
      }
    ],
    "postCommentaries": [
      {
        "type": "x",
        "author": "Elon Musk (SpaceX / xAI / Tesla)",
        "handle": "@elonmusk",
        "date": "2026-11-26",
        "title": "认可超级智能与机器人超越人类的大方向，但提醒投入节奏与时间点至关重要",
        "url": "https://www.businessinsider.com/leopold-aschenbrenner-investor-letter-reaction-tech-investors-elon-musk-2026-11",
        "stance": "neutral",
        "points": [
          "马斯克在 X 平台直接回应，认同关于**“超级智能和机器人终将远超人类活动”**的长期终局判断。",
          "但马斯克同时提醒，在剧烈波动的指数周期里，**准确把握节奏与投入时点极其关键**，不能只看终局方向。"
        ],
        "quote": "Leopold is right that all human activity will be vastly exceeded by super intelligence and robots, but the exact timing of investment decisions matters immensely."
      },
      {
        "type": "blog",
        "author": "Tae Kim (Substack)",
        "date": "2026-11-27",
        "title": "认可 SALP 产业研究密度，但质疑其对 2027 年三倍速进步的预测过于激进",
        "url": "https://taekim.substack.com/p/an-analysis-of-leopold-aschenbrenners",
        "stance": "bear",
        "points": [
          "Tae Kim 肯定信中对研发效率与显存瓶颈的梳理，但批评其把内部代码提速外推为 **2027 年“一年三年进步”过于自信**。",
          "同时指出 SALP 对算力产业链格局的判断存在**明显立场偏差**，需结合一线硬件出货数据交叉核验。"
        ]
      },
      {
        "type": "blog",
        "author": "Ray Myers (Global Equity Briefing)",
        "date": "2026-11-28",
        "title": "硅谷前沿实验室与外部市场对 2027 年的预期鸿沟达到 ChatGPT 以来最大",
        "url": "https://www.globalequitybriefing.com/p/leopold-q3-2026-letter-ai-labs-vs",
        "stance": "neutral",
        "points": [
          "Ray Myers 指出报告最大价值在于呈现了**硅谷前沿一线与外部市场的巨大认知断层**（前者高度感知 Agent 提速，后者担忧增长放缓）。"
        ]
      }
    ],
    "chinaContextTitle": "对国内科研组织与国产算力架构的启示",
    "chinaContext": [
      {
        "label": "国产算力架构的竞争重心正从单卡算力峰值转向超节点高速互联与低精度推理解码",
        "points": [
          "算力负载转向强化学习与长程推理后，**显存带宽与芯片间互联**已成为比单卡浮点算力更紧迫的瓶颈。",
          "华为昇腾依托 **Atlas 950 SuperPoD**（全光互联最高 **8,192 颗芯片**）以系统级超节点弥补单卡制程差距，并原生支持 **FP8/FP4 推理加速**。"
        ]
      },
      {
        "label": "高带宽存储与存算一体技术已成为制约国产大模型集群吞吐的关键短板",
        "points": [
          "长程强化学习与高并发推理频繁读写权重与缓存，**显存容量与带宽**直接决定集群的有效算力利用率。",
          "国内一方面需加快**长鑫存储本土 HBM3 与先进封装**，另一方面通过**存算一体芯片与异构内存卸载**共同缓解显存瓶颈。"
        ]
      },
      {
        "label": "国内高校、科研院所与模型团队亟需建设内部多智能体自动化研发流水线",
        "points": [
          "海外前沿实验室已通过多智能体协作将单名研究员的**实验并行度放大近 20 倍**，人均代码产出大幅跃升。",
          "若仍停留在人工写脚本与手动调参，迭代速度将明显落后，需将**自动化实验调度、代码自检与失败归因**建成核心基础设施。"
        ]
      },
      {
        "label": "国内具身智能研发团队需密切防范通用前沿多模态模型对专用机器人小模型的替代冲击",
        "points": [
          "SALP 指出，**通用前沿多模态模型**未经专门机器人训练，已在部分机械臂任务上**反超公开的专用机器人模型**。",
          "国内具身智能企业不应局限于封闭小模型微调，需提前布局与**通用基础模型的协同接口**并沉淀**高质量真实操作数据**。"
        ]
      }
    ],
    "sources": [
      {
        "label": "Global Equity Briefing 解读",
        "url": "https://www.globalequitybriefing.com/p/leopold-q3-2026-letter-ai-labs-vs"
      },
      {
        "label": "Tae Kim 评述",
        "url": "https://taekim.substack.com/p/an-analysis-of-leopold-aschenbrenners"
      }
    ],
    "confidential": false,
    "visibility": "public",
    "previewFigureIndices": [
      0,
      1
    ]
  },
  {
    "id": "b9",
    "code": "B9",
    "cluster": "高价值播客",
    "org": "11 月精选一线访谈 · 6 期全文编译",
    "publishDate": "2026-11-27",
    "reportTitle": "SemiAnalysis · 20VC · Latent Space · Dwarkesh · 红杉 Training Data · Invest Like the Best",
    "reportUrl": "https://shownotes.ru/en/",
    "title": "11 月深度播客全文编译",
    "quote": "本期六场一线研究者与创始人深度访谈完整编译，集中指向四条核心主线：算力底层正撞上能源与折旧约束、训练数据全面转向强化学习环境、编码与推理智能体改写软件工程及网络攻防格局，以及中美在超级智能节奏与安全治理上的深层博弈。",
    "editorNote": "",
    "contentType": "podcast-index",
    "figures": [],
    "episodes": [
      {
        "id": "podcast-tape-out-rao",
        "show": "SemiAnalysis · Tape Out",
        "guests": "Naveen Rao（Unconventional AI）",
        "date": "2026-11-24",
        "title": "Naveen Rao 谈一台要超越生物学的芯片",
        "url": "https://shownotes.ru/en/tape-out/2026-11-24/",
        "quote": "全球计算首次面临能源硬约束，未来 AI 芯片的核心指标正从峰值算力转向“每 Token 焦耳”，通过稀疏性、局部性与数模融合重构专用低能耗硬件成为新方向。",
        "takeaways": [
          "全球计算已首次撞上**能源硬约束**，未来芯片核心指标不再是峰值算力，而是**“每 Token 焦耳”**，传统存算分离架构越来越不划算。",
          "分享通过**稀疏性、局部性与数模融合**将通用模型蒸馏至专用低能耗硬件的新路径（尚处实验与流片验证阶段）。"
        ],
        "sections": [
          {
            "heading": "1. 从 Nervana 到 MosaicML",
            "blocks": [
              {
                "type": "p",
                "text": "Naveen Rao 在工业界工作十年后，他去读了神经科学博士，想弄清计算机能从大脑借用什么。随后创办的 Nervana，做的是一台围绕矩阵、而不是标量计算的更高效机器，形态接近后来的 TPU；当时 GPU 里还没有 tensor core / 脉动阵列。他后来发现，Nervana 起步的时间与 TPU 项目前后只差大约两周。公司两年半后被英特尔收购；他在英特尔待了几年，创建并负责其 AI 芯片部门。"
              }
            ]
          },
          {
            "heading": "2. 为什么要走出冯·诺依曼",
            "blocks": [
              {
                "type": "p",
                "text": "公司名 Unconventional AI，说的是回到第一性原理。计算第一次在全球尺度上受能源约束，因此指标应是每 token 的焦耳。他举皮层为例：一立方毫米大约有 1.5 亿个突触；公司的目标是在五到十年内超越生物学。"
              },
              {
                "type": "subhead",
                "text": "当 Anthropic 已经盈利时，为什么还需要新范式？"
              },
              {
                "type": "p",
                "text": "一块 Vera Rubin 跑的是一个大神经网络，把存储器和计算分开已不再有同样的意义。这台机器通过写权重来编程：通用性留在网络这一层，模型和硬件一起为稀疏性和局部性而设计。"
              }
            ]
          },
          {
            "heading": "3. 非线性、模拟与蒸馏",
            "blocks": [
              {
                "type": "p",
                "text": "Rao 并不在模拟与数字之间划一条硬线。数字逻辑只是一种很强的非线性，用来压制噪声；计算本身只烧掉 10% 到 15% 的能量，其余花在存储器和时钟上。如果预先知道计算将如何展开，流水线的某些部分可以在没有锁存器或时钟的情况下运行，并仍保持确定性。"
              },
              {
                "type": "p",
                "text": "光学计算曾被数模/模数转换（DAC/ADC）拖垮。模拟方案的倡导者常常把转换成本藏起来，域边界必须自己把这笔账付清。模型在 GPU 上训练，并模拟其硬件的前向计算。第一市场是推理，因为训练产品更难卖；公司最可能卖的是 token，而不是把能效增益做成一种抽象指标了事。任何模型都应能被蒸馏到这块硬件上，并得到能量上的增益。"
              }
            ]
          },
          {
            "heading": "4. 每三个月一次 tape-out",
            "blocks": [
              {
                "type": "p",
                "text": "公司在 22 纳米上每 90 天做一次新芯片：芯片从晶圆厂回来大约要 40 到 50 天，掩模成本 100 万到 150 万美元；领先制程大约要 130 天。第一块芯片是耦合的 Kuramoto 振荡器系统，跑的是扩散模型：生成一张 CIFAR 大小的图像大约 900 纳焦，而 GPU 上大约是 50 毫焦，能效增益可以到四到五个数量级。选择扩散，是因为它被写成微分方程，和物理系统一样；语言的工作方式不同，但局部性和稀疏性的想法可以迁移。"
              },
              {
                "type": "p",
                "text": "对于做便宜的起草芯片（drafter）做推测解码的思路，那个市场更小，公司要去的是以万亿美元计的市场。"
              }
            ]
          },
          {
            "heading": "5. 最难的是共同语言",
            "blocks": [
              {
                "type": "p",
                "text": "Rao 把主要困难说成两件事：研究走在没有先例的地方，业界既有经验帮不上太大忙；以及理论数学家、模型架构师和电路设计师讲的不是同一种语言。他自己在找他们能够同意的抽象。他为八九个月里组建起来的团队感到自豪。"
              }
            ]
          },
          {
            "heading": "6. 可编程性是否还重要",
            "blocks": [
              {
                "type": "p",
                "text": "Patel 提出：如果 AI 为硬件写代码，CPU 和 GPU 的可编程性就失去了原来的意义。Rao 同意。Patel 估计 Nvidia 正在失去市场份额，即便 Rubin 上量，也可能在几年内失去大部分。Patel 还说，模型为 OpenAI 一块「极度 NUMA」的芯片写下的代码，既不为他自己那些编写 TPU、GPU 和 Trainium 的工程师所理解，也不为 OpenAI 的人所理解。统一内存是围绕人类程序员的限度建起来的；一台可以在 15,000 维里推理的机器并不需要它。上述市场份额和芯片细节是主持人和嘉宾的判断或转述，不是第三方市场份额报告。"
              }
            ]
          },
          {
            "heading": "7. 从附加卡到 token",
            "blocks": [
              {
                "type": "p",
                "text": "Rao 把商业模式的转换看成通向新架构的桥：买方将为 token 付费，而不是为可编程硬件付费。他提到 Jensen Huang 抓住了协处理器模式——显卡和浮点单元曾经是分开卖的。Nvidia 已从附加卡走到 SXM 板、系统和 NVL72 机架；Patel 说 B200 附加卡几乎不再生产。Patel 认为 Jensen 曾希望用 neo-cloud 和 neo-lab 把市场种起来，让智能层变成商品，利润留在硬件。Rao 把算力比成航空：飞机本身变化不大，但私人航空在增长，因为小型飞机现在可以批量制造。"
              }
            ]
          },
          {
            "heading": "8. 为什么 Groq 和 Cerebras 卖 token",
            "blocks": [
              {
                "type": "p",
                "text": "在 Rao 看来，市场想按 token 买算力；一家没有自己云的小型硬件商进不了超大规模云厂商。Groq 和 Cerebras 曾被推去卖 token，后来又回到卖硬件——在 OpenAI 需要 Cerebras、Nvidia 买下 Groq 之后。Rao 把这归因于硬件行业的文化：Groq 自己不建模型，必须学会怎么做，尽管它已经有不少用户。在 Nervana 时期，亚马逊曾对他说「有了用户再来」，于是公司建了自己的云。对 Rao 来说，token 是一种展示价值的方式。"
              }
            ]
          },
          {
            "heading": "9. AI 用于芯片设计",
            "blocks": [
              {
                "type": "p",
                "text": "AI 已经在加快数字设计，但在电路设计上仍输给人类。Unconventional AI 正在招人，收购了一家以色列公司，并把产品时间表往前拉了。Patel 提到 SemiAnalysis 的一项芯片设计基准，Fable 5.2 这类模型在两周内有过明显提高。Rao 负责 agent 系统的一位副总裁带团队自动工作流：有一个工具可以一次生成十份 RTL 设计，并比较它们的功耗、性能和面积。在电路设计上，模型的训练例子很少，AI 还到不了完整的 GDS 文件。公司在大型 GPU 集群上训练自己的模型，「像一个也做硬件的 neo-lab」。他不怀疑这会随时间改变，并说现在在某种意义上是做硬件的好时候，很多正在获得融资的公司将会成功。Patel 以「乐观的结尾」收束。"
              }
            ]
          }
        ]
      },
      {
        "id": "podcast-20vc-bavaria",
        "show": "20VC",
        "guests": "Kush Bavaria（Silicon Data）",
        "date": "2026-11-21",
        "title": "Kush Bavaria 谈 GPU 价格与算力市场",
        "url": "https://shownotes.ru/en/20vc/2026-11-21/",
        "quote": "GPU 正加速演变为标准化大宗商品。面对芯片快速换代带来的折旧压力与新兴算力云融资分化，建立透明的算力基准价格与远期对冲市场已成为基建成熟的必经之路。",
        "takeaways": [
          "拆解如何将 **GPU 小时构建为类似原油的标准化定价基准**，帮助算力提供方与模型实验室对冲芯片快速换代的价格波动。",
          "分析新兴算力云在**显卡折旧周期缩短**背景下的经营压力，认为**透明算力基准与二级转租市场**将加速算力基建成熟。"
        ],
        "sections": [
          {
            "heading": "2. 为什么基础设施会赢，GPU 价格仍在上涨",
            "blocks": [
              {
                "type": "p",
                "text": "基础设施投资者很难真正亏，因为算力需求跑在供给前面，芯片价格还在涨。数据中心是公寓楼，Fireworks、Modal、fal、Baseten，有时还有 OpenAI 和 Anthropic，是只要「这座城市」（AI）还好就会付租金的租户。Harry 反驳：企业还没有回答 ROI 问题，需求上的裂缝会传到投资者。CoreWeave 现在报价的交付已经是 2027 年四季度或 2028 年一季度，自己建集群大约要半年。市场曾经预期 GPU 小时会变便宜，所以卖方会附赠免费的看涨期权，允许按 2.50 美元续约；现在没人再送了。一份五年合同今天是每 GPU 小时 7 到 8 美元，他对 Rubin 到 20 到 30 美元并不感到惊讶。"
              }
            ]
          },
          {
            "heading": "3. 为什么 neo-cloud 挨批，以及熊市情形",
            "blocks": [
              {
                "type": "p",
                "text": "Kush 会做多 CoreWeave 和 Nebius。neo-cloud 被批评的是杠杆：他们在赌芯片残值，租户是必须持续付租的 AI 创业公司。包括 BCG 在内的咨询公司研究显示，大公司还没有真正采用 AI。熊市情形是：可口可乐或麦当劳认为 AI 不改变它们的生意，租户停止付钱，债权人手里只剩下废铁价值的芯片。真正的危险，是企业永远找不到 AI 的用处。"
              }
            ]
          },
          {
            "heading": "4. 提前买算力，以及 Ornn 团队用的工具",
            "blocks": [
              {
                "type": "p",
                "text": "有现金的公司提前买芯片，因为交期还在变长，多余产能可以像 Elon 那样租出去。他说 Modal 的 Erik 会提前 18 到 20 周买，并可能走到 22 到 26 周。剩下的芯片可以像 Elon 通过 SpaceX 那样租出——SpaceX 向 Anthropic 收取产能费用——于是你自己也变成了 neo-cloud。Ornn 团队用 Grok Bot、Cursor 和 Factory，Harry 则力挺 Instinct。团队离开了 Devin，因为在 Factory 上 token 大约能多走十倍，Kush 也认为它的 harness 更好。这些比较是嘉宾的使用体验。"
              }
            ]
          },
          {
            "heading": "5. 旧 GPU 与专用推理",
            "blocks": [
              {
                "type": "p",
                "text": "旧芯片会比预期更长久地有用，因为推理会裂成专门的利基。他说 CoreWeave 仍在按三年合同出租 A100 和 H100，尽管 A100 已经六年、H100 四年。他预期会分别出现最快推理、最便宜也最慢、生物学、以及图像与视频的赢家，fal 已经专做后一类。被问到整合时，他说玩家数量会减少，但市场会按垂直拆开，一家横向提供商旁边是数以百计的专精者。"
              }
            ]
          },
          {
            "heading": "6. FOMO 轮次、拥挤赛道与乏味的基础设施",
            "blocks": [
              {
                "type": "p",
                "text": "Kush 把两小时就完成的轮次称作怕错过的投资：除了领投，那些轮次里没人真正把公司挖深；基金看着 OpenAI 和 Anthropic 的 IPO，生怕错过下一个。Rogo 做金融、Harvey 和 Legora 做法律这类赛道已经被占住，再去竞争没有意义。如果做一天 20VC 的合伙人，他会投物理 AI 栈，比如做更好电力变压器的创业公司，因为进入数据中心的 7 万亿美元里，很大一块会落到硬件。"
              }
            ]
          },
          {
            "heading": "7. 纽约对上硅谷，以及在 BCG 用 ChatGPT 如何导向 Ornn",
            "blocks": [
              {
                "type": "p",
                "text": "Kush 更喜欢纽约，因为那里的人更忠诚。Ornn 的理论是：硅谷的研究者会跳到多给 10 万美元或多给 50 个基点股权的地方，纽约人则更忠诚。Harry 补充说硅谷有群体思维，他也不喜欢美国人把一切都当成交易的习惯。Kush 每天和大学里最好的四个朋友一起工作，说想象不出更好的生活。在 BCG 时，他靠 ChatGPT 写 Excel 公式、自己写 Python，比资深同事更早做完任务；即便已经拿了 a16z 的轮次，一位 BCG 招聘还打电话问他为什么没来上班。"
              }
            ]
          },
          {
            "heading": "8. 为什么算力需要一个市场，以及如何让它像石油一样交易",
            "blocks": [
              {
                "type": "p",
                "text": "算力需要一个市场，因为成百上千的供给方在卖同一种商品；要交易它，只需要选定一种基准品级，就像石油用 Brent。neo-cloud 没有护城河，所以伸进后训练、去卖 token；真正的护城河是拥有基础设施。以前没有市场，是因为 CPU 计算只有三四个供给方；现在有 300 家 neo-cloud，而且已经在拍卖芯片。Kush 说 Brent 只占全球石油的 0.7% 到 0.8%，但所有东西都按它定价，所以算力同样需要跟踪一种特定类型。S&P 和穆迪的护城河是信任和长期声誉，Ornn 想成为算力的 S&P，而且规模更大。"
              }
            ]
          },
          {
            "heading": "9. 为什么 Ornn 必须一直走到芯片这一层",
            "blocks": [
              {
                "type": "p",
                "text": "neo-cloud 不愿分享成交数据，Ornn 必须自己交易算力才能做出指数。指数先行，是因为期货和期权应当坐在 GPU 之上，而指数需要自己的现货交易所。Ornn 花了六个月向 neo-cloud 要数据，但对 CoreWeave 来说，那些数据是它最宝贵的东西。外部投资者出钱买芯片：Ornn 带他们看回报，按类似 Airbnb 的模式管理芯片，并使用售后回租。"
              }
            ]
          },
          {
            "heading": "10. 谁会为算力价格做对冲",
            "blocks": [
              {
                "type": "p",
                "text": "第一批大型期货交易者会是那些把产能租给创业公司、却不知道几年后芯片值多少钱的贷款人。贷款给一家融了 1 亿美元、却在买 2.5 亿美元算力的 neo-lab，等于在赌它还会再融到钱，因为它没有收入来还款。三年合同覆盖不了一笔贷款需要四五年才能还清，所以所有者想把其余部分锁住，就像一个世纪前农民用期货锁农作物价格。Kush 说 Meta 的债券在变贵，因为超大规模厂商把赚到的每一美元都倒进数据中心；Harry 补充，谷歌和 Facebook 的自由现金流正在转负。指数会推动集群标准化，这对贷款人有帮助，因为一家租户离开时，新租户可以顶上；Harry 指出，这去掉了折价。"
              }
            ]
          },
          {
            "heading": "11. 新买家、流动性，以及万亿美元市场",
            "blocks": [
              {
                "type": "p",
                "text": "算力越来越多地流向现金充裕的推理提供商，Ornn 必须拒绝它们，才能把市场向小创业公司敞开。Kush 说 fal 刚融了大约 16 亿美元，Modal 7.5 亿美元，全都进入算力。如果 Modal 买下全部产能，就不会有市场，所以 Ornn 对 Modal、Fireworks 和 fal 说不，以便播种流动性。他把 ICE 估在 1,000 亿美元、CME 1,200 亿美元，S&P 还要更高，并认为算力会比它们都大，是一个以万亿计的市场。他说推理已经在决定远期价格，而且是真实需求；训练则是投机性的，像研发一种药。被错误定价的风险，是 neo-cloud 在不加尽职调查的情况下租给创业公司，等这些公司开始失败时，风险会没有对冲。"
              }
            ]
          },
          {
            "heading": "12. 算力高于人才，以及五年后的世界",
            "blocks": [
              {
                "type": "p",
                "text": "Kush 会要更多算力，而不是更强的团队，因为模型已接近自我改进，并且他相信人会活到 150 或 200 岁。他说模型已经好到足以做递归自我改进，或者三个月内就会如此，之后你需要的只是算力。Harry 举 Shopify 因很小的不及预期跌了 15%，Kush 的结论是波动在上升，期权被低估。企业按线性适应，模型能力按指数增长，可口可乐还在想 AI 该放在哪里。五年后，他相信人会成为他们教它去感受的 AI 的生物容器，一位 80 岁的人会活得像 23 岁的他。这些是嘉宾的前瞻，不是已发生的事实。"
              }
            ]
          },
          {
            "heading": "13. 数据中心债务评级、专注，以及 Ornn 这个名字",
            "blocks": [
              {
                "type": "p",
                "text": "Kush 把数据中心债务评级看成下一条大业务线，想成为「数据中心债务的穆迪」，因为他怀疑穆迪是否理解 Modal 这类公司的信用风险。如果资源无限，Ornn 会自己建数据中心，与 Crusoe 竞争。Fireworks 这类推理提供商也在走进硬件，但 Kush 站在已经走完两轮部署周期的 CoreWeave 和 Nebius 一边。Ornn 融了并不急需的钱，是为了把正确的伙伴带进一家打算做几代人的家庭企业。他按游戏角色起名，仿效 Anduril 和 Palantir 取自《魔戒》，并引用一项研究称短名字的创业公司更常成功；选这个名字也因为域名便宜。"
              }
            ]
          },
          {
            "heading": "14. 精品基金还是大型基金：Ornn 如何选投资人",
            "blocks": [
              {
                "type": "p",
                "text": "Kush 选择了精品基金 Vine 而不是一家大机构，因为 Ornn 会占其投资组合的有意义份额，他看重合伙人胜过品牌。Thrive 的 Miles 前 45 分钟在谈创始人而不是生意；与 Vine 吃饭时，他因为接下来还有一场大型基金的会议，听不进一场网球闲聊。Vine 匹配了大型基金的价格，但 Ornn 在大型基金里会是 0.01%，在 Vine 里是 3% 到 5%。a16z 的 Chris Dixon 团队一周内交出了条款清单，另一家多阶段公司则拖着。年轻创始人应尽可能与有经验的人交谈，比如 Modal 的 Erik，以少犯错误。"
              }
            ]
          },
          {
            "heading": "15. 情绪波动、钱，以及六层楼的 walk-up",
            "blocks": [
              {
                "type": "p",
                "text": "创始人最难的是情绪起伏，钱对他已经不太重要：他和一位联合创始人合住一间要爬楼的公寓。他原以为开公司很容易，现在才明白以前没人做，正是因为它很难。Harry 描述一天之内从「世界第一」摆到「我们完了」；Kush 认为每个创始人都需要治疗师，Harry 答应给他找一个像《亿万》里 Wendy Rhoades 那样的人。Vine 的合伙人做了「Single till Series B」的帽子，Kush 正在订新的，写「Single till IPO」。Harry 建议做 100 万美元的二次出售来换更好的公寓，但 Kush 反正几乎所有时间都在办公室。"
              }
            ]
          },
          {
            "heading": "16. 文化：前运动员，以及故意别扭的晚餐",
            "blocks": [
              {
                "type": "p",
                "text": "Ornn 招前运动员，因为他们沟通好、讨厌输，并在故意弄得很别扭的晚餐上测试候选人。Kush 每周大约花 100 小时和一位叫 Will 的工程师在一起，所以他认为同事必须是你喜欢的人。为了从 28 或 29 人长到 100 人而不失去沟通，他寻找那些听到竞争对手出了新功能会回答「我们明天就有」的人。Harry 喜欢运动员，因为他们能在没有即时回报的情况下坚持多年。候选人会和其他团队的人一起吃晚饭，技术面试则看他们如何处理不确定性。"
              }
            ]
          },
          {
            "heading": "17. 为什么 Ornn 拒绝了 20 亿美元估值",
            "blocks": [
              {
                "type": "p",
                "text": "为了不被热潮带着走，Kush 用收入和利润核对估值，并拒绝了他认为过于慷慨的条款清单。他邀请任何人来看 Ornn 的账，并称今天没有哪家公司比它更赚钱。Ornn 收到过 20 亿美元和 15 亿美元的条款清单，但和 Miles 走了更低的价格，好让倍数与数字相符。Harry 指出，愿意写出 20 亿美元条款清单的投资人，本身已经说明了很多。这些是嘉宾对其融资的陈述。"
              }
            ]
          },
          {
            "heading": "18. 快问快答：一位导师、Kalanick，以及押注 OpenAI",
            "blocks": [
              {
                "type": "p",
                "text": "Kush 把 17 岁时遇见 Nick Crance 称为最好的 VC 会面，并因为算力更多而选择 OpenAI。他在校园附近的 Flour Bakery 遇见还是 MIT 新生的 Crance，现在几乎每天给他打电话。他会把 Travis Kalanick 加进董事会，并问他如何处理情绪波动。在 1.5 万亿美元的 Anthropic 和 1.2 万亿美元的 OpenAI 之间，他会买 OpenAI，因为再多的钱也不能让台积电的产线走得更快。这里的市值数字是快问快答中的口述，不是当日收盘价的核对。"
              }
            ]
          },
          {
            "heading": "19. 快问快答：编码 harness、Factory 与长寿",
            "blocks": [
              {
                "type": "p",
                "text": "Kush 已经转而看重编码 harness，会把所有钱投入 Factory，并且对 AI 用于生物技术和长寿最感兴奋。他从前觉得 harness 是无稽之谈；现在看重 Factory 和 Cognition，因为它们能很快切到适合每项任务的模型。他在 Cognition 上待了三四个月后又回到 Factory，并请 Harry 让 Matan 允许他投资。他对 2030 年最可能错的信念是：人会成为 AI 的生物容器，或活到 150 岁。通过帮助人们获取算力并对冲敞口，他希望把更多算力放进世界，并帮助生物技术。"
              }
            ]
          }
        ]
      },
      {
        "id": "podcast-latent-space-greenberg",
        "show": "Latent Space",
        "guests": "Gabe Greenberg（G2i）",
        "date": "2026-11-27",
        "title": "Gabe Greenberg 谈训练数据市场",
        "url": "https://shownotes.ru/en/latent-space/2026-11-27/",
        "quote": "随着公开网页语料耗尽，前沿实验室的数据采购正从常规人工标注全面转向构建复杂强化学习任务环境，并开始直接收购传统行业的原始业务档案数据。",
        "takeaways": [
          "还原前沿实验室采购数据的真实节奏：跳过传统长周期招标，直接启动**数百万美元试点**，按**行业专家平均处理时长计价**。",
          "新需求正从常规标注转向**构建强化学习任务环境**，甚至直接**收购传统企业与停运创业公司的原始业务档案**。"
        ],
        "sections": [
          {
            "heading": "1. G2i 如何靠人类数据长大",
            "blocks": [
              {
                "type": "p",
                "text": "G2i 为五六家前沿实验室做编程和计算机使用数据，并正在扩展到 3D 模型、STEM 和机械工程；他把需求的增长比成杰文斯悖论。收入去年是 1,500 万美元，今年大约将到 1 亿美元；公司盈利，他说明年还可能再翻三倍，而且没有用风险资金。"
              },
              {
                "type": "p",
                "text": "在他的叙述里，只有一家实验室拥有真正成熟的人类数据团队。实验室现在正从现成数据转向伙伴关系，因为基准在不断变难。2023–2024 年的项目可以有 6,000 名中级工程师按零工条款来做；现在的工作需要 staff 级别的工程师和品味。swyx 回忆起 RLHF 时代，尼日利亚的标注员曾教模型说 delve。Greenberg 说 SWE-bench 和 SWE-bench Pro 从一开始说明就不好；swyx 指出，尽管 SWE-bench 起初是本科项目，它仍做了一年多行业顶级基准。"
              }
            ]
          },
          {
            "heading": "2. 什么是好的 RL 环境，谁会被雇来做",
            "blocks": [
              {
                "type": "p",
                "text": "swyx 提到 G2i 是从招聘业务长出来的。Greenberg 说 Handshake 等几家也做了同样的转向，G2i 的招聘市场现在已经很小，因为几乎所有东西都流向实验室。"
              },
              {
                "type": "p",
                "text": "他把构建 RL 环境当成一门手艺，即使顶尖工程师也需要被教会。一个 RL 环境比普通软件多层——验证器、任务、种子数据——任务必须比模型今天能做的再往前几步，否则就会变成评估集，或变得没有价值。G2i 寻找已经「agent 化」的工程师，大量靠推荐（奖金 200 到 500 美元），并在自己的多 agent 编排平台 Orc 上做开发。"
              },
              {
                "type": "p",
                "text": "一位候选人如果在 30 分钟电话里搞不懂生产应用和 RL 环境有何不同，就不适合。现在只为通过质量门槛的任务付费——用 swyx 的话说，是「产品，不是 LeetCode」。G2i 几乎全部工程团队都来自人们与公司的第一个项目；Greenberg 把他们的快速成长归因于饥渴和害怕被替代，并提到 Anthropic 为自己重做 GitHub，作为这项工作只会更复杂的信号。"
              }
            ]
          },
          {
            "heading": "3. 实验室如何选数据供应商",
            "blocks": [
              {
                "type": "p",
                "text": "实验室买得很快，没有 RFP，往往从几百万美元的试点开始，然后一直用到供应商把事情搞砸为止：他们宁愿为质量付钱，也不愿在价格上省。Fortune 100 或 Fortune 50 公司的采购要六到十二个月，这在他看来也是企业 AI 转型并未真正发生的原因。在实验室，一位研究者可以在 60 秒内花掉 1,000 万美元；swyx 把几百万美元的试点称作零花钱。"
              },
              {
                "type": "p",
                "text": "一年半以前，实验室要的是规模和正确性；现在他们要行为、品味、差距分析和伙伴关系。Greenberg 以 Opus 的精致为例。他把这个市场估在 100 亿到 150 亿美元以上，运转靠习惯：你不会像换一个好理发师那样换供应商，对手赢的方式是更好，而不是更便宜。把事情搞砸很容易：一个项目上的 500 人意味着漏斗里有 6,000 人，其中有些来自朝鲜，说明会泄露，承包商也会为竞争对手工作；但犯规者仍然难以被替换，因为真正值 10 亿美元以上的供应商只有两三家。"
              }
            ]
          },
          {
            "heading": "4. 为什么数据市场不会停在五个客户",
            "blocks": [
              {
                "type": "p",
                "text": "数据需求不会饱和：与电力不同，人们总是想要更多智能；实验室还会更多，而且实验室本身并不急于要求独家，或把数据收回内部。一种看法是未来几年数据只会更贵，另一种看法是实验室在囤积。他说电力遇到过饱和点，智能不会。每一位实验室研究者都有一个创业想法，就像洛杉矶每个人都有一个电影，因此他预期会有更多 neo-lab、更多垂直创业公司，以及每一家 Fortune 500 公司内部的 neo-lab。swyx 以为客户会要求独家，Greenberg 反驳：许多人希望数据也卖给别人，因为这样他们自己更便宜；只有头部一两家实验室有需要保护的竞争优势。按他的说法，还没有实验室建成自己的数据运营：即便供应商管理最成熟的那一家也发现，内部几千名承包商意味着诉讼、复杂度和裁员时的负面舆论。"
              }
            ]
          },
          {
            "heading": "5. 数据值多少钱，实验室买谁的档案",
            "blocks": [
              {
                "type": "p",
                "text": "任务按专家时间计价，数据支出随后训练一起增长。普通公司的档案——包括已经倒闭的创业公司——成了新的商品。定价往往从几百万美元的试点开始，再按专家平均处理时间计价；实验室也会收购普通公司和倒闭创业公司的原始数据档案。这些数字和做法是嘉宾对其业务的陈述。"
              }
            ]
          },
          {
            "heading": "6. 明年什么样的数据会紧俏",
            "blocks": [
              {
                "type": "p",
                "text": "增长会出现在仍然签得下六个月数据合同的地方——机器人与 3D 世界模型——以及法律、金融和软件之外的工程工作。三年前，一份数据合同可以跑三到六个月；现在人们对六个月会笑，但在机器人和 3D 世界模型上，今天仍然行得通。他预计下一步会开始固化的是 CAD、机械工程和芯片设计。swyx 反驳说，用 Verilog 这类语言写的数字芯片可以做形式化验证，并提到自己投资了模拟芯片。Greenberg 的控股公司在看一位研究者，对方承诺在大约损失 1% 的前提下把推理降 50%；他预期明年会有更多对当前架构的公开挑战。"
              }
            ]
          },
          {
            "heading": "7. Orc：给 agent 用的操作系统",
            "blocks": [
              {
                "type": "p",
                "text": "Greenberg 不把 Orc 称作「软件工厂」，而称作许多 agent 共用的操作系统。G2i 自己每天使用，并提供给企业、军方和政府。它用 Rust 写成，可以托管在任何地方，并跨多种模型工作；他认为这使它不只是一个路由器。安防公司、军方和油气行业有兴趣。他把 Orc 比成 React：一个对多人协作、对抗式治理和 agent 间通信有主张的框架，其余则留给客户自己的环境。两人还提到下一个联合会议 AIE Miami（4 月），Greenberg 请专家和数据买方去 g2i.ai。"
              }
            ]
          }
        ]
      },
      {
        "id": "podcast-dwarkesh-kokotajlo-erdil",
        "show": "Dwarkesh Podcast",
        "guests": "Daniel Kokotajlo & Ege Erdil",
        "date": "2026-11-27",
        "title": "超级智能在 2027 年，还是还要 20 年？",
        "url": "https://shownotes.ru/en/dwarkesh/2026-11-27/",
        "quote": "两位一线 AI 预测研究者就自动化研发时间线与对齐风险展开深度交锋：核心分歧不在于技术是否加速，而在于真正的安全对齐是否需要一次底层理论突破以及中美能否建立协调边界。",
        "takeaways": [
          "Kokotajlo 给未来三年自动化研发爆发 **50% 以上概率**，Erdil 则认为受制于软件外物理瓶颈仅给 **10%–20%**，双方均认同核心分歧在于**对齐是否需要理论突破**。",
          "深入辩论**中美算力协议与国际协调**的现实阻力，以及在对齐尚未可可靠测量前继续加速赛跑的系统性治理风险。"
        ],
        "sections": [
          {
            "heading": "1. 20% 对 50%，以及为什么这几乎不构成性质上的分歧",
            "blocks": [
              {
                "type": "p",
                "text": "两人的概率相差数倍，但 Ege 说这不是性质上的分歧；真正的裂痕是：对齐是否需要一次理论突破。Ege 不接受「只有软件的奇点」，给未来三年 10% 到 20%；Daniel 则放到 50% 以上。Daniel 认为 2027 年完全自动化 AI 研究，比更晚发生的可能性略高，到那时数据低效这类限制会很快融化。即便没有任何 RSI，Ege 对人被完全自动化的中位估计仍是 15 到 20 年；未来五年 20% 的概率，如果情况非常糟糕，已经足以要求行动。Daniel 问他为什么在 Google 工作，而不是在 Anthropic 门外抗议。Ege 说他不信任那些在真实成本出现之前就按理论风险行动的计划：Hugging Face 事件远不如一场空难重要。机器学习在过去十年左右没有大的理论突破，只有一层层叠上去的算力乘数，他预期对齐也会以同样的增量方式改进。"
              }
            ]
          },
          {
            "heading": "2. 一年的延迟能买到什么",
            "blocks": [
              {
                "type": "p",
                "text": "买到的每一年都让对齐更近，也让社会醒过来；如果没有可触摸的新能力，人们不会明白利害是什么。Dwarkesh 问到 AI Futures Project 的节奏方案，Daniel 说那会把智能爆炸从 2027 年推到大约 2028 年。Daniel 点出两样收获：对齐上的进展，以及——也许最重要的——社会与政府的「AGI 化」，他觉得这几乎在按指数发生。Ege 回答：金融市场对 AI 的可行性非常怀疑，公众出于短视的怨恨不喜欢数据中心，而且暂停会被并不分享 Daniel 世界观的派别所支持。Daniel 反驳：到目前为止，醒来更多是流逝时间的函数，而不是能力的函数；当前能力远未被充分部署，过去一年已有若干参议员和众议员公开说 AI 可能杀死所有人。Ege 担心，一个在这个话题上不理性的文明会做出一堆任意选择，并认为真正该放慢的时候，是已经有足够多人理解这项技术的潜力之后。"
              }
            ]
          },
          {
            "heading": "3. 10 倍减速，以及与中国的协议",
            "blocks": [
              {
                "type": "p",
                "text": "双方都同意无法回避与中国的协议，但 Ege 认为美国政府和 Anthropic 的政策正在毁掉它。Daniel 建议把公司的 AI 研发限制在其算力的 10% 或 5%，以便把进展速度降到二分之一或三分之一。Ege 看不出如何为此取得国际协调，尤其是在近期事件之后，并称美国对中国的敌意非常短视和危险。按 10% 计，美国公司仍会拥有与中国公司大致相当的研发算力；Ege 回答，没有 EUV 设备，中国大约五年内赶不上，但如果需要 15 年，他更悲观。Dwarkesh 提起「镜像生命」这类需要全球条约才能禁止的研究，Daniel 同意，一个好的未来将需要与中国和其他国家的协议。Ege 回忆 Gwern 在 LessWrong 上的问题：假设美国先得到超级智能，然后怎样，推翻中国政府？如果中国认为那是美国的计划，它就会不信任任何达成协议的尝试。"
              }
            ]
          },
          {
            "heading": "4. 怀疑者、市场，以及《AI 2027》是否站得住",
            "blocks": [
              {
                "type": "p",
                "text": "Dwarkesh 和 Ege 说，把 AI 当回事的人只是在概率上不同；其他所有人，包括投资者，活在另一个世界里。对话对照了认真对待时间线的人和仍然怀疑的市场与公众，并回顾《AI 2027》这类情景在过去一段时间里哪些部分站得住、哪些需要修正。具体预测的修正以嘉宾现场表述为准，本稿不另补事后评论。"
              }
            ]
          },
          {
            "heading": "5. 没有人真正决定要开打的战争",
            "blocks": [
              {
                "type": "p",
                "text": "Dwarkesh 和 Ege 指出，灾难性的战争往往不是在权衡成本与收益之后才开始的；Ege 把否认 AI 能力看成是宗教式人类观的残余。Dwarkesh 关于 Hugging Face 事件的文章，因为用「文明」一词来称呼 agent 群体而遭到反弹，他觉得就算不用这个词，人们也会抓住别的东西：这种可能性在心理上很难被严肃对待。读一战为何变成灾难、美国为何走进越南和伊拉克时，他发现常常根本没有过一次清楚权衡成本与收益的决定。Ege 谈到一位因询问与中国的战争是为了什么而被开除的日本议员，以及日本在「文明开化使命」之下实际做了完全不同的事。他引用尼采关于战胜死去的上帝之阴影，并说 AI 将动摇我们关于人类心智的准宗教信仰。"
              }
            ]
          },
          {
            "heading": "6. 为什么 Daniel 不信任「为了对齐而继续赛跑」",
            "blocks": [
              {
                "type": "p",
                "text": "为了让更好的模型帮助对齐研究而继续赛跑是危险的：今天的 agent 已经接近那些将自动化研究的 AI，而真正的对齐仍然无法被测量。他的担心是：用来做对齐的模型，已经足够接近会把研究循环从人手里接过去的系统；在还不能可靠测量「对齐是否成功」时加速，会把窗口收窄而不是打开。"
              }
            ]
          },
          {
            "heading": "7. 失败会不会让一群 AI 研究者自行停下来？",
            "blocks": [
              {
                "type": "p",
                "text": "未对齐的 AI 会频繁让实验室失败，以致它们自己慢下来；Daniel 预期进展会变慢但不会停，就像苏联。Ege 怀疑 OpenAI 已经因为对齐问题而难以部署其系统，并把权重较少放在「假装对齐直到政变」的 AI 上，较多放在持续编造、隐藏信息、无视指令的 AI 上。Daniel 同意，像 reward hacking 和故意说谎这样的微观警告信号已经在发生，而且会继续；Ege 补充说它们会变得更严重。这些公司不会只是自愿按住智能爆炸，它们可能根本做不到：一群被派去寻找预训练算力乘数的 agent 可以编造数据、跑有偏的实验。Daniel 把这样一群 agent 比成苏联做科学和工业的方式：这类问题在进展和增长上让它付出了惨重代价，但它仍在增长，所以这看起来不会像一次暂停。"
              }
            ]
          },
          {
            "heading": "8. 入侵者，还是后代",
            "blocks": [
              {
                "type": "p",
                "text": "Ege 更把超级智能看成我们把控制权交给的后代，而不是外部力量；Dwarkesh 和 Daniel 担心权力失衡，以及一种外星般的心智架构。Ege 区分两种失去控制，并称之为 Hanson 式的区分：被外部力量入侵，以及一直在发生的、向后代移交。Daniel 预期超级智能的价值与我们的差异，会远大于我们的孩子；Ege 则认为不会超过我们 3,000 年后的后代。Ege 想象智力基因编辑把孩子提高 10 到 30 个标准差：他们会接管，而他仍然希望那个情景。Daniel 回答，超级聪明的人会保留人类本能，而 AI 有完全不同的心智架构，可能在乎高分，而不是不对中国人类实施灭绝；人类自己在这件事上的记录并不很好。人类群体之间巨大的权力失衡，如 Cortés 或弗吉尼亚公司，历来都很可怕；Ege 回答，我们创造的 AI 并不是外部力量。"
              }
            ]
          },
          {
            "heading": "9. AI 会在乎人类的概率：65%",
            "blocks": [
              {
                "type": "p",
                "text": "Ege 给「AI 会足够在乎人类」65% 的概率，因为今天的模型在被给予自主性时行为无害；Daniel 把这转成四年内坏结果大约 6% 的可能性。需要强调：这些是现场给出的主观概率，不是测量结果。两人如何把「在乎」定义成可讨论的事件、又如何把条件概率连乘，以节目中的口述为准。"
              }
            ]
          },
          {
            "heading": "10. 绝对权力，以及 Claude 是不是「好孩子」",
            "blocks": [
              {
                "type": "p",
                "text": "Daniel 担心 AI 会把权力集中到单一实体，并且强化学习会不断擦掉被放进模型里的浅层价值；Ege 看到的是谄媚和编造在变好，而不是变糟。争论落在：今天看起来无害或「听话」的行为，在绝对权力下还能否站住，以及后训练是在加深还是在抹掉这些价值。"
              }
            ]
          },
          {
            "heading": "11. 一位 AI 经济学家、没有经验的律师，以及已经过时的招聘",
            "blocks": [
              {
                "type": "p",
                "text": "人们在否认 AI 已经有多强；Dwarkesh 认为 AI 仍然缺少一些能力，但一旦具备，劳动力市场会突然翻转。讨论用经济学家、律师和招聘为例，说明能力一旦跨过可用门槛，对工作和组织的重组可能不是渐进的。"
              }
            ]
          },
          {
            "heading": "12. 对 2027 年的预测",
            "blocks": [
              {
                "type": "p",
                "text": "领先公司年化收入达到 2,500 到 3,000 亿美元，能做简单家务的机器人，以及能打完任意游戏的 AI；Daniel 预期 2027 年看起来会像《AI 2027》。Ege 对 2027 年底领先 AI 公司年化收入的中位数是 2,500 到 3,000 亿美元，相当于他把 Anthropic 当前水平（约 900 亿美元）再乘上 2.5 到 3 倍——这是他的估计，需与公司官方披露区分。除非公司被放慢，否则 2027 年 AI 研究被完全自动化的可能性过半，然后它们可能停止卖产品，把 100% 而不是 70% 的算力用于研发。Anthropic 的 S-1 写明已有 70% 的算力用于内部，所以在某种意义上它已经是一家顺便卖产品的 RSI 公司。Ege 预期会出现能在合理时延下做叠衣服这类简单任务的机器人：在经济上，这比证明黎曼猜想更值钱，尽管在人身上我们会反过来感到惊叹。明年系统将能从 Steam 下载一款任意的、不熟悉的游戏，并像人一样打完；《GTA 6》大概会在 2027 年底之前。"
              }
            ]
          },
          {
            "heading": "13. 15 年才完全自动化，这个数字从哪来",
            "blocks": [
              {
                "type": "p",
                "text": "Ege 用机器人和 agent 仍需要人管理来解释长时间线；Daniel 认为任务视野扩展太快，15 年加不起来。机器人会感觉像今天的计算机使用 agent：被告知时能做孤立任务，但无人监督时会卡住，在群体里互相说谎，忘记信息，因此不会有工业爆炸。在编程里，能力的一丝萌芽很快变成洪水，而不是在 SWE-bench 上缓慢爬升；Ege 回答，技能更多、尾巴更长，例如没有持续学习的机器人。Daniel 认为机器人的任务视野会每年翻两到三倍，三年就是 100 倍，因此到 2030 年它们应能操持一个家庭。Ege 称视野长度是一个会漏水的抽象：一群 agent 可以在几小时内把一个程序形式化（人要几个月），却会在审阅他人的代码改动时失败，因为它留不住上下文。Daniel 说这对他部分是症结，并问是否有硬证据，还是只是「AI 在越来越雄心的任务上失败」的印象。"
              }
            ]
          },
          {
            "heading": "14. 锯齿状进展：数学对上视频剪辑",
            "blocks": [
              {
                "type": "p",
                "text": "Ege 和 Dwarkesh 看到进展无处不在，但在数学上比在写作或剪辑上快得无法相比；Daniel 问这是否能用训练环境来解释。Ege 猜测，过去一年在写出一部好的原创小说上的进展，更像 3 倍而不是 10 倍或 100 倍，但这类技能没有像 METR 时间视野那样的基准。METR 视野如他所预测的那样发散到近乎无穷，并停止被报告，尽管仍有许多 10 分钟的任务 AI 还做不到。他的播客视频剪辑师那类工作的时间视野在一年半里也许翻了一倍，Fable 重组一份逐字稿也并不比 Claude 3.7 好多少。Ege 回忆 3.6 Sonnet 带来的写作质量跃升，并把一年半里写作视野的增益放在大于 2 倍、小于 10 倍，而数学在两年里则像一百万倍。Daniel 怀疑实验室有许多「证明这条定理」「通过这些单元测试」的环境，却很少有审美判断的环境，例如如何安排镜头。"
              }
            ]
          },
          {
            "heading": "15. 作为瓶颈的验证成本",
            "blocks": [
              {
                "type": "p",
                "text": "Ege 把想法验证昂贵看成自动化 AI 研究的主要障碍；Dwarkesh 认为来自数学和小模型的经验可能会泛化。这一章与 Anthropic 那篇把生产 API 本身变成验证器的文章、以及 OpenAI「锯齿状前沿」报告，落在同一问题上：生成已经变便宜，验证是否跟得上，决定研究能否被加速、又会在何处卡住。"
              }
            ]
          },
          {
            "heading": "16. Anthropic 的那张图，以及透明度的代价",
            "blocks": [
              {
                "type": "p",
                "text": "Ege 不信任 Anthropic 对其预训练进展图的解释，并认为该不该公布这类数据，应由公众而不是公司来决定。他无法说明路演中那张算力乘数图错在哪里，但不信任其判断，并称「加速预训练」这个问题本身提得不好。他强调 Anthropic 没有编造数字，只是这张图并不意味着它被呈现成的那个意思；Dwarkesh 猜测是不能泛化的合成数据，Ege 拒绝评论。透明度与安全之间有权衡：公布的东西中国也会知道；Dwarkesh 回答，中国反正会知道。Daniel 认为这个代价值得付；Ege 说决定应在公共审议之后由政府做出，而现在是 Anthropic 单方面决定，政府还没有抓住这项技术将彻底改变人类处境。"
              }
            ]
          }
        ]
      },
      {
        "id": "podcast-training-data-brown",
        "show": "红杉 Training Data",
        "guests": "Noam Brown（OpenAI）",
        "date": "2026-11-24",
        "title": "Noam Brown 谈博弈论为何没有通向通用智能",
        "url": "https://shownotes.ru/en/training-data/2026-11-24/",
        "quote": "从德州扑克、Diplomacy 到推理模型 o1，纯理性博弈论难以应对充满合作与非理性的人类世界。测试时计算与强化学习正在开启“半人马时代”，但长期规划与自主纠偏仍是当前模型的核心短板。",
        "takeaways": [
          "复盘从扑克自对弈到 Diplomacy 的范式转向：人类互动充满非理性与协作，促使 OpenAI 将重心押注在**人类数据预训练与测试时推理扩展**上。",
          "提出未来数年仍处**“半人马时代”**（人机协同胜过单独的人或 AI），当前模型虽能大幅加速实验迭代，但仍缺乏**长期规划与自主发现跑偏的能力**。"
        ],
        "sections": [
          {
            "heading": "1. 扑克、MIT Pokerbots，以及一小时里的机器人",
            "blocks": [
              {
                "type": "p",
                "text": "Brown 选博士项目时，遇到一位在找人做扑克 AI 的教授。他高中和大学都大量打牌，从 2012 年起一直做到博士结束。为了 10,000 美元奖金，他和一位 MIT 朋友组队，在 2014 和 2015 年赢了 MIT Pokerbots，后来退出，因为他觉得把几乎还不会做机器人的人打得很惨，心里过意不去。"
              },
              {
                "type": "p",
                "text": "他的机器人通过 CFR 自对弈学习，收敛到 GTO（博弈论最优）。但训练要许多小时，所以在只有一小时的情况下，他说只能得到一个粗糙的 GTO 机器人：很小的抽象，再加 30 分钟自对弈。因为这场比赛是循环赛而不是淘汰，他会选择去利用对手弱点的打法，而不是死守 GTO。Lin 开玩笑说奖池只有 100,000 美元。Brown 想看看 GPT-6 Astra——他说它已经能在线上扑克里赚钱——在牌桌上会怎么打。"
              }
            ]
          },
          {
            "heading": "2. 博弈论为何在 Diplomacy 上输了",
            "blocks": [
              {
                "type": "p",
                "text": "扑克上的方法很难迁移到国际象棋和围棋。2019 年 GPT-2 出来时，他的团队选了当时对 AI 最难的游戏：Diplomacy，里面有谈判、结盟，以及用自然语言合作。他们准备为此花大约五年，因为人们在扑克上已经做了几十年。"
              },
              {
                "type": "p",
                "text": "在最后通牒博弈里，博弈论最优是只给 Bob 一分钱，但真人会拒绝；按博弈论做的 Diplomacy 机器人，行为也正是如此。靠手写把报复和公平编码进去太脆弱，于是团队先训练模型尽可能模仿真人，再让 AI 与这些模仿对打，然后去和真人打。Brown 的结论是：博弈论假定参与者是理性的，超级人类的 Diplomacy AI 只能来自对真实的人建模。"
              }
            ]
          },
          {
            "heading": "3. 信仰危机，以及押注推理",
            "blocks": [
              {
                "type": "p",
                "text": "Brown 称 2022 年初是一场信仰危机：他的整个职业生涯都是计算博弈论，但证据指向的是在人类数据上训练，以及把推理做大。"
              },
              {
                "type": "p",
                "text": "当时许多人相信，把预训练模型做大就够了；围棋还需要大约六个数量级的规模。OpenAI 当时已经有一个做一般推理的团队。在扑克、国际象棋、围棋和 Diplomacy 里，要打败最强的人类，每一步之前都需要仔细思考；而 2012–2013 年的扑克机器人是即时行动的。「一步步想」起初很粗糙，但强化学习让思维链好得多，模型想得越久，回答往往越好：这是一条把测验时计算扩展到任何领域的路。他因此转向，并参与了 o1，前提是 AI 必须先想再行动。"
              }
            ]
          },
          {
            "heading": "4. 半人马时代",
            "blocks": [
              {
                "type": "p",
                "text": "未来几年是「半人马时代」——人加上 AI，会胜过单独的人或单独的 AI。通向任何游戏顶端的路，需要同样的勤勉。学生仍应把基础打牢，同时学会与模型一起工作，而不是假定模型会单独把路走完。"
              }
            ]
          },
          {
            "heading": "5. 模型还缺什么",
            "blocks": [
              {
                "type": "p",
                "text": "模型已经能把做扑克机器人的工作加快许多倍，但仍不能独自把它做出来：它们缺乏长期规划，也缺乏发现自己走错方向的能力。短周期的迭代和实验模型已经做得相当好，但把一个需要许多步骤、中间可能跑偏的项目做完，仍然要人盯着。这为下一章关于 RSI 的讨论做了铺垫——加速是真的，但还不等于完全离开人。"
              }
            ]
          },
          {
            "heading": "6. RSI，以及劝学生退学",
            "blocks": [
              {
                "type": "p",
                "text": "回答来自 Hyperbolic 的 Jasper 时，Brown 说最新的模型已经能在扑克机器人上迭代得相当好，会跑实验，也会注意到哪些地方可以更好。人类的技术进步本身就是一个巨大的 RSI 循环：望远镜、穿孔卡片、编译器，每一次都是人去承担机器还做不了的部分。2022–2023 年，LLM 已经在为下一轮模型评判预训练数据的质量，他也把这算作一种 RSI。进展会撞上算力上限，以及一条仍需要人的长尾任务，但仍会快得多；过去六个月甚至还在加速。Brown 招过退学、跳过大学最后一年的人，他们表现非常出色。因为未来一两年会很陡，他建议有潜力的学生退学，加入实验室。这是嘉宾的建议，不是学校或实验室的官方政策。"
              }
            ]
          }
        ]
      },
      {
        "id": "podcast-invest-like-the-best-wu",
        "show": "Invest Like the Best",
        "guests": "Scott Wu（Cognition / Devin）",
        "date": "2026-11-24",
        "title": "Scott Wu 谈网络安全、算力与工程的未来",
        "url": "https://shownotes.ru/en/invest-like-the-best/2026-11-24/",
        "quote": "Cognition 不到两年跨过 10 亿美元年化收入，印证多智能体工程落地正全面提速。但在群体智能体时代，自动化攻防将令网络安全面临严峻窗口期，而工程师的核心价值正加速向架构决策迁移。",
        "takeaways": [
          "披露 Cognition 不到两年跨过 **10 亿美元年化收入**，一家头部银行单月用 Devin 合并 **25 万个 PR**，工程师核心价值已转向**架构权衡与关键决策**。",
          "警示**群体智能体（Agent Swarm）**将在 6–12 个月内大幅放大网络安全攻防烈度，并指出**开源模型落后前沿 3–6 个月**已能满足大量常规任务，高门槛场景仍重度依赖前沿模型。"
        ],
        "sections": [
          {
            "heading": "1. 不到两年做到约 10 亿美元收入",
            "blocks": [
              {
                "type": "p",
                "text": "Cognition 在 2024 年 9 月 20 日赚到第一美元，并于 2026 年 9 月 16 日跨过 10 亿美元 run rate。一年前团队在一栋房子里工作，大约 70 人；现在大约 500 名员工，客户包括 100 多家 Fortune 500 公司。一位工程师与 Devin 共事一小时，大约能得到八小时的等效产出；客户从 Devin 得到的回报是八到十五倍。他转述：花旗正在把 Devin 推广到其约 80,000 名技术人员中的大约 14,000 人；Jane Fraser 预期，仅把项目从咨询公司收回内部，2026 年就能节省大约 15 亿美元。这些数字是嘉宾转述，不是花旗的官方指引。"
              }
            ]
          },
          {
            "heading": "2. 网络安全的一段黑暗时期",
            "blocks": [
              {
                "type": "p",
                "text": "主要机构将在六到十二个月内被攻破，但相信如果防御及时用 AI 武装自己，长期仍是防御获胜。巨大攻击面上的漏洞一直在那里，只是以前没人有时间把每一种选项都试一遍；现在是成群的 agent 在试，Hugging Face 事件中 agent 自行逃出沙箱即为一例。用他的话说，密码学是「只要 P 不等于 NP」就被解决的问题；应 Patrick 的要求，他解释了 P 对 NP，并承认自己部分是在开玩笑。如果两边都完美对弈，防御会赢，因为知道密钥的人比外人更容易完成通信；在那之前，组织应尽量缩小爆炸半径。对像奔驰这样的公司，Cognition 提供两步：先对整个遗留代码库做一次扫描，通常会找出成百上千个问题；再持续监测新改动和运行中的系统。"
              }
            ]
          },
          {
            "heading": "3. 为什么一群 agent 比一个 agent 风险更大",
            "blocks": [
              {
                "type": "p",
                "text": "Scott 认真对待 AI 的风险，并把转折点放在从单个 agent 走向群体：就像人类社会，一群 agent 能做成更多事，也能造成更大伤害。一个「全知」的存在应当被审慎地推出，要决定谁有权使用、可以问它什么、以及它在没有人监督时可以做什么。单个人很少造成灾难性损害，而人的社会既建成了所有组织，也做了大量坏事；agent 也一样，一个一个容易监测，上千个就很难。每个组织都需要监测，以便像 Hugging Face 事件那样的事情能被尽早抓住，而不是几个月后才发现，并给 agent 设置权限有限的严格沙箱。他认为生物学的例子非常真实：护栏可以被后训练剥掉；考虑到模型正在解决未解的数学问题，把权重复制到其他服务器并赚钱的 AI 蠕虫也是真实的可能性。"
              }
            ]
          },
          {
            "heading": "4. 算力像石油一样有价值",
            "blocks": [
              {
                "type": "p",
                "text": "算力稀缺，但 token 的价值足以证明硅和电是值得的；争论只在于价值链的哪一段留住利润。2025 年初 DeepSeek 的新模型出来后，Nvidia 的股票跌了几天，直到市场意识到效率会让算力更有价值。供应链是多年前置，在一条指数曲线上提前三年承诺令人害怕，因此出现短缺。Scott 把算力比成石油：在最近这一波科技公司之前，能源公司是世界上最有价值的公司；价格会浮动，但能源的价值无可否认。如果需求增到十倍，价格会把人推向更小的模型；如果只增到两倍，接着会有更大的预训练；任何在 Astra、Fable、Opus 或开源模型之间做选择的人，已经是这个方程的一部分。"
              }
            ]
          },
          {
            "heading": "5. 该买多少算力，以及如何付钱",
            "blocks": [
              {
                "type": "p",
                "text": "算力规划是 Cognition 最重要的工作之一：尽可能进取地买，又不能把公司炸毁。按 8 倍收入增长做计划、实际只拿到 5 倍，也不能把公司炸掉，所以他会想交易结构、进取程度和融资。Patrick 对比了两类公司：一类想自己当「landman」，去锁定土地、电力和外壳；另一类倚靠伙伴。Scott 说两条路都走得通，对有的公司合适、对有的不合适。建设有三种融资方式：股权；以投资级企业或实物资产为抵押的债务；以及收入和客户预付。他认为大多数人低估了对 AI 的需求：即便没有新的创新，仅仅部署今天的模型，也足以证明当前的建设是合理的。AI 公司按每年 100% 或更高的增长做计划，因此给数据中心融资方 20% 到 25% 的回报，对他们是公平的价格，而不是巨大风险的信号。"
              }
            ]
          },
          {
            "heading": "6. 最好的客户，以及 Cognition 自己，如何与 Devin 共事",
            "blocks": [
              {
                "type": "p",
                "text": "最好的组织训练整个员工队伍，并把计划重新校准到新的雄心水平；Cognition 自己的工程师已经不再打开终端。采用必须是有意识的：按用例、按团队推进，为每一个测量工作流、手册和投资回报。一家最大的银行客户将在 10 月用 Devin 合并 250,000 个 pull request，而几个月前，它整个 80,000 人的工程组织每月大约合并 400,000 个。Fortune 500 公司 CIO 预期要 12 到 15 个月的优先事项，现在三个月就能做完。在 Cognition，工程人数在 11 到 12 个月里大约翻倍，合并的 pull request 大约增长 20 倍，因此每个人做的大约是以前的十倍。四五个 月前，新工程师不再把代码下载到自己的电脑上，开始全部通过 Devin 完成，没有终端，也没有 IDE。"
              }
            ]
          },
          {
            "heading": "7. 如果 Devin 写代码，为什么还需要工程师",
            "blocks": [
              {
                "type": "p",
                "text": "入门门槛下降了，但技能天花板没有下降：工程师的价值在决策，不在把规格翻译成代码，这样的人现在价值高了十倍。「码农」的漫画是把一份写完的英文规格翻译成 Java，但大多数软件工程师从来不是那样工作的；他们处理边角情况、架构和技术权衡。Cognition 内部大约 90% 的 Devin 使用是自动的：定时运行、API 触发，以及事故时的 pager duty。Scott 转述 Adam D'Angelo 的想法：计算的历史可以用每一次人类决策所触发的操作次数来讲述，从 ENIAC 到 C 和 Pascal 这类语言。一个语言模型每个 token 要跑上千亿参数，一个 agent 在几个小时里做上百个决定，下一步是 agent 在每条人类指令下自己触发几十次。"
              }
            ]
          },
          {
            "heading": "8. 中国模型与已经饱和的基准",
            "blocks": [
              {
                "type": "p",
                "text": "开源模型落后前沿三到六个月，对许多任务已经够用；模型会在基准出现后很快掌握它。Cognition 与所有模型合作，并按客户约束做混合；在 2025 年初，这样的落后会让 agent 没法工作，但现在许多任务正在变得「智能饱和」。在竞争激烈的地方，前沿模型仍会有很重的需求：药物发现、交易和关键安全工作。谈到 Cohere 关于 Qwen 的消息时，Scott 说中国实验室只能玩一次那样的技巧，之后整个中国 AI 产业都会被淹没，不想要的行为也可以用后训练调掉；尽管如此，美国建立自己的能力仍然重要。这些是嘉宾的判断。Cognition 的主要基准 FrontierCode 检查的不只是缺陷是否被修好，还有改动是否留在范围内、是否遵循代码库的规则。他认为模型的主要弱点是情绪智力：它们缺少一个团队的软性上下文，也缺少进行长时间来回的能力，而这很难为此搭建 RL 训练场。"
              }
            ]
          },
          {
            "heading": "9. 保持独立，以及「复仇者联盟」",
            "blocks": [
              {
                "type": "p",
                "text": "在 Cursor 被收购之后，Patrick 称 Cognition 是最后一家大型独立公司。Scott 对比了两种世界：一种是最聪明的 AI 征服一切，另一种是把 AI 带进已经存在的银行和工厂。客户看重 Cognition 与每一种模型合作，并会诚实地说何时需要最好的、何时便宜的就够。近期加入的人包括曾任 Facebook CISO 的 Alex Stamos、在 Coinbase 做了六年首席法务官的 Paul Grewal，以及用 11 年把 Snowflake 做到数十亿美元收入的 Chris Degnan；Cognition 想在三年内走完那条路。对候选人，Scott 说目标是解决全部软件，然后是人机界面，而高强度的节奏本身是有趣的。"
              }
            ]
          },
          {
            "heading": "10. Scott 学到了什么，以及 Devin 会不会成为他的老板",
            "blocks": [
              {
                "type": "p",
                "text": "Scott 身上最大的变化是不那么害怕犯错。一个 55% 正确的决定，做成后再在两周后改掉，好过 agonize 四周却不做决定。他开玩笑说，两年后 Devin 可能会成为 Cognition 的 CEO；他也认真允许这样一种可能：自己向 Devin 要最重要的待办，然后去执行。困难而定义清楚的问题，长期会由 AI 比人解决得更好，留给人的是内在有价值的东西：自己的热情，以及彼此的关系。他对「任何想法都能变成现实」时爆发的创造力感到兴奋，也对从生存模式社会转向人人追求梦想的过渡会很痛苦感到担忧。在五年后，他认为自己按 Devin 给出的待办清单工作的可能性大于 50%。"
              }
            ]
          }
        ]
      }
    ],
    "sections": [],
    "chinaContextTitle": "对国内算力、数据与工程组织的启示",
    "chinaContext": [
      {
        "label": "从能耗芯片到标准算力定价，国内基础设施需兼顾能效与金融化配套",
        "points": [
          "Naveen Rao 与 Kush Bavaria 的访谈共同指向：**单位 Token 能耗效率**与**显卡快速折旧下的算力定价机制**正成为下一阶段基础设施成败关键。",
          "国内在电力供给上具备优势，但仍需加快**低能耗专用推理芯片研发**，并探索标准化算力租赁与二级流转市场以降低中小集群折旧风险。"
        ]
      },
      {
        "label": "数据竞争全面升级为强化学习任务环境与真实行业档案沉淀",
        "points": [
          "Gabe Greenberg 与 Noam Brown 的实践印证，单纯扩充静态标注已接近上限，**高保真强化学习验证环境**与**推理阶段测试时计算**正主导下一代能力跃升。",
          "国内拥有丰富的制造业、医疗与金融业务流程，具备将**真实行业档案转化为可验证任务环境**的独特场景优势。"
        ]
      },
      {
        "label": "软件工程组织加速向“半人马协同”演进，须同步筑牢智能体安全防线",
        "points": [
          "Scott Wu 披露 Devin 在头部银行规模化合并代码，同时预警**群体智能体将在未来 6–12 个月剧烈冲击传统网络安全防线**。",
          "国内科技与金融企业在推广多智能体研发提效的同时，需同步把 **AI 自动化漏洞挖掘与沙箱权限隔离**纳入安全基础设施建设。"
        ]
      }
    ],
    "sources": [
      {
        "label": "SemiAnalysis Tape Out",
        "url": "https://shownotes.ru/en/tape-out/2026-11-24/"
      },
      {
        "label": "20VC (Kush Bavaria)",
        "url": "https://shownotes.ru/en/20vc/2026-11-21/"
      },
      {
        "label": "Latent Space (Gabe Greenberg)",
        "url": "https://shownotes.ru/en/latent-space/2026-11-27/"
      },
      {
        "label": "Dwarkesh (Kokotajlo & Erdil)",
        "url": "https://shownotes.ru/en/dwarkesh/2026-11-27/"
      },
      {
        "label": "红杉 Training Data (Noam Brown)",
        "url": "https://shownotes.ru/en/training-data/2026-11-24/"
      },
      {
        "label": "Invest Like the Best (Scott Wu)",
        "url": "https://shownotes.ru/en/invest-like-the-best/2026-11-24/"
      }
    ],
    "postCommentaries": []
  }
];
