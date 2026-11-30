window.MONTHLY_DATA = window.MONTHLY_DATA || {};

window.MONTHLY_DATA.trends = [
  {
    "id": "b1",
    "code": "B1",
    "cluster": "企业级与商业化",
    "publishDate": "2026-11-03",
    "org": "Menlo Ventures · 2026.11",
    "reportTitle": "2026: The State of Enterprise AI",
    "reportUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/",
    "title": "2026 年企业 AI 现状",
    "quote": "企业 AI 预算已从部门试点转为独立的新增投入，自主 Agent 正在取代单次问答聊天，成为企业消耗算力和重构软件工作流的核心驱动力。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/01-enterprise-ai-spend.jpg",
        "caption": "企业生成式 AI 部署支出年度规模",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/02-agents-vs-human-tokens.jpg",
        "caption": "Agent 与人类 token 用量对比",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/03-spend-on-frontier-labs.jpg",
        "caption": "企业 AI 支出流向前沿实验室的份额（约 69%）",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/04-llm-api-market-share.jpg",
        "caption": "LLM API 市场份额（Anthropic / OpenAI / Google 等）",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/05-enterprise-ai-spend-vs-budgets.jpg",
        "caption": "企业 AI 支出对比预算",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/06-build-vs-deploy-spend.jpg",
        "caption": "建模型（Build）与部署（Deploy）支出",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/07-frontier-models-gaining-share.jpg",
        "caption": "前沿模型正在扩大份额",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/08-open-source-tokens-vs-spend.jpg",
        "caption": "开源：用量 vs 支出",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/09-post-training-adoption.jpg",
        "caption": "后训练采用情况",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/10-coding-leads-application-spend.jpg",
        "caption": "应用支出：编程领先",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/11-ai-coding-spend.jpg",
        "caption": "AI 编程支出",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/12-horizontal-ai-market-map.jpg",
        "caption": "水平应用市场地图",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/13-vertical-ai-market-map.jpg",
        "caption": "垂直应用市场地图",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/14-startups-vs-incumbents.jpg",
        "caption": "AI 原生公司 vs 现任厂商",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/15-agent-infrastructure-adoption.jpg",
        "caption": "Agent 基础设施采用",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/"
      },
      {
        "src": "assets/2026-11/reports/menlo-enterprise-ai/16-ai-infrastructure-market-map.jpg",
        "caption": "AI 基础设施市场地图（原 PDF 第 19 页）",
        "sourceUrl": "https://menlovc.com/perspective/2026-the-state-of-enterprise-ai/",
        "page": "第 19 页"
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
            "type": "p",
            "text": "图 1（约 PDF 第 2 页 / 网页首图）： 企业生成式 AI 部署支出年度规模。数据点：$1.7B（2023）、$8.5B（2024，5.0x）、$33B（2025，3.9x）、$176.8B（2026 年 9 月，5.4x）。原图：https://menlovc.com/wp-content/uploads/2026/10/1-enterprise_ai_spend-110226-scaled-e1793658949974.webp ，完整版在 官方 PDF。"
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
            "type": "p",
            "text": "图（约 PDF 第 3 页）： OpenRouter 上人类 vs agent 周 token。要点：agent 占 80%、130.9T/周，约 7 倍于人类用量。"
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
            "type": "p",
            "text": "图（约 PDF 第 4 页）： 前沿实验室份额。2026 年三家占 69%（$122.7B），支出同比增长 7.5x，其余市场 3.3x。"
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
            "type": "p",
            "text": "图（约 PDF 第 5 页）： 企业 LLM API 支出份额，Anthropic + OpenAI = 86%。"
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
            "type": "p",
            "text": "图（约 PDF 第 6 页）： 计划 vs 实际。平均 计划 1.9x / 实际 4.7x，中位数 计划 1.8x / 实际 2.2x。"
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
            "type": "p",
            "text": "图（PDF 第 7 页图注）： 建模型支出增 5.3x 至 $102.5B，用 AI 支出增 5.4x 至 $176.8B，为前者的 1.7 倍。"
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
            "type": "p",
            "text": "图（约 PDF 第 8 页图注）： 2025 Q3 至 2026 Q3，前沿模型占企业 AI 支出份额从 35% 升至 63%，token 份额从 18% 升至 42%。开源 token 份额从 11% 升至 19%，较小闭源模型从 29% 降至 13%。"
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
            "type": "p",
            "text": "图（约 PDF 第 9 页图注）： 2025 年 9 月至 2026 年 9 月，开源 token 份额 11% → 19%，支出份额 6% → 4%，平均 token 价格下降 3.3x。"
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
            "type": "p",
            "text": "图（约 PDF 第 11 页图注）： 后训练采用率 6% → 10%，其中 91% 依赖外部伙伴。"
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
            "type": "p",
            "text": "图（约 PDF 第 12 页图注）： 2026 年应用支出集中：编程 $34.0B（+7.7x）、企业 AI 聊天 $25.0B（+3.0x），占 $77.3B 的 76%，医疗 $3.7B 第三。"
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
            "type": "p",
            "text": "图（约 PDF 第 16 页图注）： AI 原生提供商拿下最大品类编程（$34B）的 96%。现任厂商在另外五个合计 $6.5B 的品类领先：IT、数据科学、HR、客户成功、营销。"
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
            "type": "p",
            "text": "图（约 PDF 第 17 页图注）： 2025 至 2026，代码沙箱采用率 11% → 40%，搜索 5% → 30%，浏览器基础设施 4% → 14%。"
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
        "label": "政企落地走向协同套件与私有云整合",
        "points": [
          "字节已完成豆包、飞书与火山引擎整合，超 90% 飞书新客户打包采购 AI，整体 AI 年化收入逼近 40 亿美元。",
          "阿里云依托 Qwen 与 AgentRun 平台带动外部云收入提速，AI 相关产品占比约 30%。",
          "对照美国 55% 净新增预算，国内央国企更看重私有云、混合部署与本地开源权重可控性。"
        ]
      },
      {
        "label": "开源出海占绝对份额，下一步拼服务溢价",
        "points": [
          "Menlo 调研显示 Kimi、DeepSeek、GLM 与 Qwen 合计占海外开源企业支出的 89%。",
          "单纯低价卖模型调用难以沉淀长期毛利，国内厂商需向工作流编排、权限审计与私有化运维延伸。"
        ]
      },
      {
        "label": "先切办公与跨系统协同，绕开核心系统替换",
        "points": [
          "海外同样尚未大规模替换 ERP 等传统核心系统，支出集中在编程与企业助手。",
          "国内 WPS AI、飞书与腾讯 WorkBuddy 从文档、审批与多智能体协同切入，更契合大企业存量预算节奏。"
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
    "id": "b2",
    "code": "B2",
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
        "label": "创新药管线出海与跨国授权是核心盈利锚",
        "points": [
          "海外 AI 制药支出单年增长 23 倍，国内英矽智能（与 SK 生物医药最高 25 亿美元合作）、晶泰科技（联手东阳光药及法国皮尔法伯）已跑通首付款加里程碑变现。",
          "叠加中国一期与二期临床执行快、成本低，全球化管线授权是最清晰的高客单路径。"
        ]
      },
      {
        "label": "干实验加自动化湿实验构筑数据护城河",
        "points": [
          "镁伽科技、晶泰科技与英矽智能正把高通量机器人湿实验接入模型训练闭环，持续产出自有高精度实验数据。",
          "干湿闭环把从靶点发现到临床前候选分子的周期压短至一年左右，远强于纯算法软件工具。"
        ]
      },
      {
        "label": "院内应用绕开病历红海，深耕临床试验与专科辅助",
        "points": [
          "美国病历记写新增支出的 68% 已被微软与 Epic 拿走，国内公立医院受系统封闭与医保口径约束更强。",
          "国内医疗 AI 团队应避开同质化文书工具，转向三甲医院真实世界数据（RWD）、临床试验入组与研究者发起试验（IIT）加速。"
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
    "id": "b3",
    "code": "B3",
    "cluster": "Agent 与新分发",
    "publishDate": "2026-11-23",
    "org": "a16z · 2026.11",
    "reportTitle": "Welcome to the B2A Economy · How to Win Bots and Influence Purchases",
    "reportUrl": "https://a16z.news/p/welcome-to-the-b2a-economy-how-agents",
    "title": "Welcome to the B2A Economy（如何赢得 Agent 客户）",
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
            "text": "作者认为，这是平台迁移的早期形态：采用已经可以测量，但由此产生的商业模式大多还看不见。每一次先前的平台迁移，都同时改变了人们能做什么，以及企业如何触达他们。Web 给了企业一个谁都能走进来的店面，移动把这个店面放进每个人的口袋。AI 已经改变了人们能做什么，但它对分发的改造才刚刚开始。"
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
            "text": "Agent / 具有 agent 能力的模型。 多数人把“消费级 agent”想成 Instinct、Muse、Wabi 这类独立 harness。作者认为，随着背后模型越来越偏向行动，很快每款产品都会以 agent 方式运行。ChatGPT（当时有 12 亿周活跃用户）在这里的机会尤其值得注意。"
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
            "text": "作者写道，这个领域每天都在变。文末给出他们当时对市场的最佳映射，既包括 agent 本身，也包括让它们得以存在的基础设施。地图上的公司名单以原图为准，未在此逐一转录。同一组地图的发布帖与说明见 2026-11-13-a16z-消费级Agent市场地图。"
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
            "text": "作者认为，帮助企业理解如何向 agent 做营销和销售，对创业公司是一个很大的机会。如果有人在做这件事，他们希望听到来信。"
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
          "主体是 Meta 与亚马逊零售站，不是 AWS。2026 年 4 月 Meta 与 AWS 的 Graviton 协议是另一件事，不要与本条混写。",
          "2026 年 9 月，亚马逊以其违反用户协议为由，封禁 Muse 进入亚马逊网上商店。此后双方多次商谈解除封锁，焦点是搜索呈现和广告处理：Muse 在设计上会绕开亚马逊站内广告。公开报道援引的量级是广告业务约 686 亿美元、接近营收的一成。",
          "截至该报道发出时，协议尚未达成，需双方首席执行官点头。不得写成已签署协议。Jassy 表示不排除放行外部购物代理，但要求有公平的价值交换。双方均未置评。",
          "这直接补上 a16z 续篇所写“YipitData 样本不含亚马逊、测试中亚马逊结账仅 Grok Bot 能每次进入购物车”之后的进展，不是对续篇实验本身的更正。"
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
          "沃尔玛通过自建 Agent Gateway，让 Muse 购买黑色星期五商品。",
          "用户可设置消费上限，并逐笔确认。Muse 拿不到沃尔玛更广的购物历史。",
          "Instacart 也已接入。这与亚马逊尚未放行外部购物代理形成对照。"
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
          "Muse 本身暂时没有广告，但可通过 Instagram 的收藏与购物意图提高广告转化。",
          "扎克伯格称，25% 的 Muse 用户会购物，购物是第一大使用场景，客单价超过 200 美元，并计划对成交收取一小笔费用。后者是计划，不是已经实施的收费安排。",
          "Forter 称，截至 2026-11-22 那一周，Muse 占其观测到的代理成交单量的 51%。该比例限于 Forter 所观测样本，不是全市场普查。"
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
          "ChatGPT Wallet 合作方为 American Express、Chase、Mastercard、Visa。先向美国 ChatGPT Pro 的 dots 开放。",
          "代理付款不交出真实卡号，每笔交易需生物识别。对应 B2A 结账与支付摩擦。",
          "续篇正文已简要提到 11 月 13 日上线、用 token 代替真实卡信息、每次购买需用户批准。此处按官网补列合作方、开放范围与生物识别要求，不作为对原文的改写。"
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
          "Daveed Benjamin 指出，如果代理平台因商业合作或自有目录产生推荐倾向，B2A 将立刻面临“代理到底在为谁工作”的买方问责问题。",
          "他呼吁建立可审计的购物规则协议，让委托下单的用户能够查看并设定代理的选择边界。"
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
          "Sumus AI 指出，企业协作类产品不仅要让 Agent 读懂价格和 API，还要明确说明队友能否核验来源、接续任务或审批外部动作。"
        ]
      }
    ],
    "chinaContextTitle": "对国内超级 App 与代理商业生态的启示",
    "chinaContext": [
      {
        "label": "国内 B2A 走向平台主导的协议化开放",
        "points": [
          "2026 年底国内超 155 款主流 App 已封堵未经授权的模拟点击型 GUI Agent。",
          "支付宝推出阿宝与 AHA 协议、微信联合主流手机厂商搭建受控 A2A 通道，全面转向结构化技能接口（MCP / AHA）。"
        ]
      },
      {
        "label": "商户运营需从人眼搜索转向 Agent 技能适配",
        "points": [
          "肯德基、瑞幸等连锁品牌已通过支付宝 AHA 协议一次对接 App、车机、智能眼镜与手机助手。",
          "在代理推荐高度趋同的趋势下，国内商户需尽早把商品库、优惠规则与履约接口标准化为机器可读技能。"
        ]
      },
      {
        "label": "消费级 AI 变现重心在意图导购与原生支付",
        "points": [
          "美国消费级 AI 订阅付费率仅约 4.5%，国内 C 端纯订阅天花板更低。",
          "豆包打通抖音电商、Qwen 嵌入淘宝与支付宝表明，跨商户比价与免跳转原生支付抽佣才是主力闭环。"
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
    "id": "b4",
    "code": "B4",
    "cluster": "医疗与生命科学",
    "publishDate": "2026-02-26",
    "org": "a16z 医疗 & 红杉 Sequoia",
    "reportTitle": "Infinite Healthcare: What’s It Worth? · Services: The New Software",
    "reportUrl": "https://a16z.com/infinite-healthcare-whats-it-worth/",
    "title": "Infinite Healthcare 与 Services: The New Software",
    "quote": "AI 大幅压低了医疗咨询与专业服务中的信息处理成本。新一代软件公司不再只向企业出售提效工具，而是直接交付诊疗、法务与工程等业务结果，正推动专业服务市场重塑定价模式。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/a16z-infinite-healthcare/inf-01.jpg",
        "caption": "医疗信息消费量：免费 vs 付费 Token 结构",
        "sourceUrl": "https://a16z.com/infinite-healthcare-whats-it-worth/",
        "page": "a16z"
      },
      {
        "src": "assets/2026-11/reports/a16z-infinite-healthcare/inf-02.jpg",
        "caption": "医疗 AI 四档定价模型演进（按任务到按患者）",
        "sourceUrl": "https://a16z.com/infinite-healthcare-whats-it-worth/",
        "page": "a16z"
      },
      {
        "src": "assets/2026-11/reports/a16z-infinite-healthcare/inf-03.jpg",
        "caption": "医疗供给扩张与医疗支出结构",
        "sourceUrl": "https://a16z.com/infinite-healthcare-whats-it-worth/",
        "page": "a16z"
      },
      {
        "src": "assets/2026-11/reports/a16z-infinite-healthcare/seq-01-agent-domains.png",
        "caption": "各行业 AI Agent 工具调用占比（软件工程占 49.7%）",
        "page": "Sequoia",
        "sourceUrl": "https://sequoiacap.com/article/services-the-new-software/"
      },
      {
        "src": "assets/2026-11/reports/a16z-infinite-healthcare/seq-02-opportunity-map.png",
        "caption": "红杉专业服务 Copilot vs Autopilot 机会矩阵",
        "page": "Sequoia",
        "sourceUrl": "https://sequoiacap.com/article/services-the-new-software/"
      }
    ],
    "sections": [
      {
        "heading": "第一篇（a16z《Infinite Healthcare》）：引言",
        "blocks": [
          {
            "type": "p",
            "text": "医疗是少数把“用量上升”当成失败的行业。作者认为，这个框架是错的。"
          },
          {
            "type": "p",
            "text": "人们想保持健康。对能方便地获得并维持健康的服务，需求几乎没有上限。但医疗服务的供给，一直受限于临床医生的成本和可得性，即便财务激励完全对齐，也解决不了这个瓶颈。"
          },
          {
            "type": "p",
            "text": "AI 放松了这一约束：大幅扩张护理产能，并把边际成本压下去。以往被推迟、回避或中途放弃的活动，会因为系统终于能吸收它过去在结构上消化不了的工作，而进入系统。"
          },
          {
            "type": "p",
            "text": "延伸含义是：我们可以消费远远更多的东西，具体是 token，更广义是以 agent 方式提供的护理服务，而这正是推动整个庞大系统转向新运行方式所需的开口。Agent 是一种可以几乎无限量、以极低成本、极高体量消费的新型服务提供者，这才是真正改造系统所需的入口。"
          },
          {
            "type": "p",
            "text": "作者认为，真正出人意料的障碍是文化：社会姿态倾向于认为“消费更多医疗是坏事”。这种态度来自可以理解的历史，但会阻碍人们真正想要的变化，如果目标是让每个人更健康。其他行业把杰文斯悖论（Jevons Paradox）视为价格下降后弹性消费上升、从而倒逼生态重构的机遇，医疗也需要这一过程发生。"
          },
          {
            "type": "p",
            "text": "关键问题因此很简单：如何为丰裕消费给基于 AI 的护理定价？做对了，医疗会得到对所有人都有利的技术和经济顺风。作者的态度是：把这件事做对。"
          }
        ]
      },
      {
        "heading": "价格从来不只是价格",
        "blocks": [
          {
            "type": "p",
            "text": "在 AI 里，有人把“惨痛教训”（bitter lesson）概括为：算力是一切的约束，要解决更多问题，就要更多算力。医疗一直如此，只不过约束物不是算力，而是医生。医生和临床人员昂贵，又受可得性限制，于是医疗的价格被简化成“更多护理 = 更贵”，让“消费更多”这件事显得可怕。在医疗支出已经超过其他任何品类（约 $5.3 万亿，接近美国经济的 20%）的时候，如何给即将涌入的护理产能定价，才能既激励朝向更好健康结果的创新，又不把财政撑破？"
          },
          {
            "type": "p",
            "text": "问题先从这里说起：为什么 AI 可能冲破现有的医疗支付制度。今天，支付方为一项医疗服务设定报销水平时，隐含地假定了一定的数量，才能评估该项服务的总预算："
          },
          {
            "type": "p",
            "text": "价格 × 数量 = 医疗总费用"
          },
          {
            "type": "p",
            "text": "设想 AI 使某项服务的数量大幅增长，而价格保持不变：医疗总费用就会以不可持续的方式上升。支付方的担心很直接：用量爆发，费用冲顶。"
          },
          {
            "type": "p",
            "text": "但正确的问题不是如何阻止这种扩张，而是：我们为此得到了什么？要回答这一点，就应该先看一个更健康的人群值多少。"
          }
        ]
      },
      {
        "heading": "健康的价值",
        "blocks": [
          {
            "type": "p",
            "text": "今天的医疗系统，主要由出了问题之后才提供的反应式护理主导，再加上为了配给准入而运转的行政机器。这会带来严重后果。"
          },
          {
            "type": "p",
            "text": "作者用 Jack 和 Jill 两条叙事对照。Jack 起初大体健康。二三十岁坐办公室、吃方便食品，没有人从旁提醒。到 40 岁出现高血压，美国近一半成年人在成年后会如此。五十多岁心脏病发作，随后是一连串并发症、昂贵手术和共病。他比计划更早退休。作者写：他当然有权按自己的方式生活，但系统从未真正给过他另一条路。"
          },
          {
            "type": "p",
            "text": "Jill 起点相同，但得到丰裕、主动的医疗，有 AI 支持的指导、持续监测和早期干预。她与医生的对话是按她个人情况展开的，护理建议来自全球医学界的集体知识，而不只是附近那位医生所知。她吃得更好、动得更多、睡得更好，不是因为比 Jack 更有毅力，而是因为系统被写成了帮助她保持健康。她大体避开了今天困扰 75% 美国成年人的慢性病链条（高血压、糖尿病、肥胖等）。这些年里她做了几次较小的手术，但护理团队，人类临床医生，由 AI agent 辅助并延伸，在每次手术后频繁跟进、引导恢复，帮助她避免再次住院和下游并发症。晚年她使用几种成本不高的药物（例如用于体重的 GLP-1 受体激动剂、用于胆固醇的他汀），坚持护理计划，享受工作，并按自己的意愿退休。"
          },
          {
            "type": "p",
            "text": "Jill 的健康对她本人是无价的。对社会的价值则很大，而且可以沿三个维度量化。以下数字是原文给出的作者推演，不是已经实现的政策效果。"
          },
          {
            "type": "p",
            "text": "1. 减少可避免的医疗支出。 美国一年的医疗支出中，大约一半集中在约 5% 的人口上，总支出的五分之一花在仅 1% 的人身上，正是 Jack 最终落入的慢性病流行人群。帮助患者坚持用药、避免住院，或在筛查中更早发现癌症从而避开昂贵治疗，这类 AI 能从少数人身上产生不成比例的节省。原文举例：仅慢性心衰、高血压和糖尿病的用药依从，每人每年可净节省 $1,300–$7,800，并减少 1–6 个住院日。"
          },
          {
            "type": "p",
            "text": "2. 提高经济产出。 人生病时，生产率下降，或者干脆退出劳动力。美国大约有 1.6 亿劳动者。如果只是其中 1%，约 160 万人，大约相当于一个典型年度退休队列的一半，因为足够健康而多工作一年，他们大约能带来 $2,600 亿的增量 GDP。如果多工作五年、退休年龄更接近 66 岁，则大约能创造 $1.3 万亿的额外经济产出。"
          },
          {
            "type": "p",
            "text": "3. 增加税收、推迟公共支出。 更健康、工作更久的人口向系统缴纳更多，领取更少。在上述情景中，该队列每多工作一年，大约能带来 $300 亿的联邦、州和工资税，同时推迟约 $670 亿的社会保障和联邦医疗保险支出。五年合计，综合财政影响超过 $4,850 亿。而且这一效果会随着每一个到达退休年龄的新队列逐年重复。原文注明推演来自 IRS、SSA 和 CMS 数据。"
          },
          {
            "type": "p",
            "text": "让人保持健康的价值，会在这三个维度上累积。问题不再是我们是否负担得起扩大护理可及，而是我们是否负担得起不这样做。"
          }
        ]
      },
      {
        "heading": "面向丰裕消费的医疗商业模式",
        "blocks": [
          {
            "type": "p",
            "text": "如果更健康人群的价值如此清楚，怎样建立一个能把这部分价值体现出来的定价模式？"
          },
          {
            "type": "p",
            "text": "随着护理产能扩张、获得护理的摩擦被消除，护理消费会自然上升，经济核算的单位也会改变。一次一次的就诊，不再那么突出地作为护理的主要单位。其他行业已经走过这种转换。"
          },
          {
            "type": "p",
            "text": "电信曾按分钟给语音和数据定价，因为网络容量稀缺。基础设施改善后，不限量套餐起初显得有风险，但用量上升并没有把系统压垮。定价从完全按计量，转向主要出售接入，市场总价值随消费一起增长。"
          },
          {
            "type": "p",
            "text": "音乐走了同一条弧线。iTunes 一首一首地卖歌。Spotify 改为出售接入。收听量爆发，消费行为重置，按曲定价逐渐退场，消费者剩余大幅扩大。"
          },
          {
            "type": "p",
            "text": "总括起来，这就是杰文斯悖论：一项服务变得更便宜时，我们往往会大大增加消费，商业模式也不可避免地从计量单位转向出售接入。这种转向之所以可能，是因为有某种东西被消费得远远更多，这才给系统里的参与者留下相机行事的空间，也给系统本身留下调整的空间。"
          },
          {
            "type": "p",
            "text": "作者写道，他们乐于看到杰文斯悖论，而它在 AI 消费里随处可见。下图给出免费与付费 token 用量上升、同时每百万 token 价格下降的示意。"
          },
          {
            "type": "figure",
            "figIndex": 0
          },
          {
            "type": "p",
            "text": "医疗已经具备转向的条件。今天被计量的很大一部分，其实是信息工作，临床评估、读片、心理治疗、分诊。AI 把这类工作的边际成本推向接近零。仍然昂贵的是物理部分：操作、手术、需要上手的治疗。正是这种分离，使具有改造意义的定价成为可能：对信息层提供扰动性的低价或不限量接入，把按次收费留给真正消耗稀缺资源的干预。"
          },
          {
            "type": "p",
            "text": "已经有越来越多的公司沿这条谱系运作。基于 AI 的护理，至少按四种不同模式定价，从按任务付费延伸到不限量接入："
          },
          {
            "type": "figure",
            "figIndex": 1
          },
          {
            "type": "bullet",
            "text": "按任务（Per Task）： 单项 AI 服务按谈妥的费率支付。例如，Valar Labs 训练了分析癌症组织病理、预测对特定患者哪一种治疗最有效的模型，这是传统分子诊断从未做到的。他们正在申请美国 CPT 诊疗编码，以便每次由主治肿瘤科医生开出这项新诊断检验时，获得一笔固定支付。作者设想，这可以演变成一套对多种 AI 诊断任务公开透明的费率表（即：更多 AI 检验、覆盖更多患者和更多病种），前提是每一项检验都有严格的临床验证数据，并保留人在回路中的监督。每一档费率，既可以参照同一任务由人类临床医生完成时的现有报销，也可以参照该项服务的增量价值，尤其当这项服务在 AI 出现之前根本不可能存在。作者认为，即便 AI 诊断检验的消费会大幅增加，系统仍可能节省原本浪费在无效治疗上的数十亿美元。"
          },
          {
            "type": "bullet",
            "text": "按工作流（Per Workflow）： 一组多步骤任务，按每个工作流支付固定费用。例如，Hippocratic AI 提供基于语音的 AI agent，作为护理团队的延伸，给患者打电话处理亚临床任务，预约健康随访、回答接诊问题、识别护理缺口等，并按工作流收取固定费用。产能可以根据真实需求随时增减，这种弹性是人类劳动力难以做到的。原图还补充：收费可按工作流的时长和临床复杂度，但只相当于现行费率的一部分，以便支撑丰裕的临床产能。作者设想，可以为 AI 工作流建立更宽的、按固定费率报销的目录，并要求持证临床医生在适当之处保留最终决定权，类似今天医师助理在医师监督下完成的服务如何报销。"
          },
          {
            "type": "bullet",
            "text": "按病程（Per Episode）： 在一段确定的治疗期内，按设定费率管理患者的某种病况。例如，Thyme Care 为癌症患者提供护理导航和临床支持。为了全天候提供高关注度护理并保持可承受的成本结构，Thyme 的护理团队由 AI 工具增强，帮助他们主动预测问题、管理复杂的线下护理网络，并在数分钟而非数天内分诊患者关切。他们在患者癌症治疗期间按月向每位患者收费，同时与患者的健康计划一起，对确定人群的总护理成本承担财务责任。作者设想，可以把这一模式扩大，明确指定 AI 厂商为合格的“病程护理管理者”，在有充分临床验证和安全监督的前提下，授权为管理某种病况签订多年、共担风险的合同。"
          },
          {
            "type": "bullet",
            "text": "按患者（Per Patient）： 对一组确定的医疗服务提供不限量接入，用“放开用”的定价鼓励患者自由使用。例如，Counsel Health 是一项由医师监督的医疗 AI 服务，给患者不限量的分诊、医学建议和临床护理接入。患者的大部分需求由个性化医疗 AI 处理，Counsel 的医师可以批准受限制的医疗任务，例如开处方、开检查单和转诊专科。Counsel 按每位患者收取固定年费。此外，支付方也可以为订阅一系列医疗 AI 服务设立报销编码，允许对该服务不限量使用，并配上安全保障和临床验证要求，以保护患者安全。"
          },
          {
            "type": "p",
            "text": "所有这些定价模式里，还隐含着另一股顺风：用于自动化行政任务（如临床文书、排程和接诊）的 AI 工具，原文举 Ambience 和 Tennr 为例，正在帮助临床医生更快、更聪明地工作，扩大他们能照顾的患者数量，并创造出使新定价结构变得可行的效率。此外，上述任何模式都可以叠一层“按结果（Per Outcome）”：把一部分费用与具体临床指标挂钩、做成有风险的支付。一种已有的实现，是美国 Medicare 和 Medicaid 创新中心（CMMI）的 Advancing Chronic Care with Effective, Scalable Solutions（ACCESS）模式，它混合了按病程和按结果支付。"
          }
        ]
      },
      {
        "heading": "真正要紧的结构转换",
        "blocks": [
          {
            "type": "p",
            "text": "对上述全部想法，最自然的反对是：我们在医疗上已经花得太多了，为什么还希望总消费上升？"
          },
          {
            "type": "p",
            "text": "作者的回答是：问题从来不是总量，而是配置。我们把巨额支出花在本可以更早发现的疾病治疗上，花在因为无人盯着而恶化的慢性病管理上，还花在一套为了配给准入、因为系统吃不下更多量而设计的官僚机器上。我们在错误的事情上花得太多，也花得太晚。"
          },
          {
            "type": "p",
            "text": "随着 AI 把支出从反应式转向主动式，作者认为应首先思考什么会改善健康结果，然后再思考，在 AI 改变护理交付的经济逻辑之后，哪些东西可以按日或按月、而不是按年更多地消费。当更多消费既能省钱又能让人更健康时，作者主张把消费提高十倍。他们希望看到的，是医疗支出的结构从昂贵的反应式护理，转向主动、持续的服务交付。"
          },
          {
            "type": "figure",
            "figIndex": 2
          }
        ]
      },
      {
        "heading": "那么，无限医疗值多少钱？",
        "blocks": [
          {
            "type": "p",
            "text": "比我们今天花的更多，也比现行框架所能承认的更多。"
          },
          {
            "type": "p",
            "text": "当产能不再是硬约束，问题就变了。它不再是如何把固定的医生时间配给出去，而是：当接入变得持续、可负担且丰裕，当供给是近乎无限智能、并超过人类推理能力时，一个系统能够生产出多少健康。"
          },
          {
            "type": "p",
            "text": "无限医疗之所以值更多，是因为它使今天几乎还不存在的整类护理在规模上变得可行：全时监测、早期信号发现、实时指导和预防，这些都需要发生在医疗问题累积之前。它也值更多，是因为下游效应，更健康的劳动力、更少可避免的危机、负担更轻的公共系统，会远远溢出医疗行业本身。"
          },
          {
            "type": "p",
            "text": "作者认为，能够胜出的定价模式，是承认这一点的模式：不是把按次服务的费率压低，以反映 AI 更低的交付成本，而是用订阅和按患者按月付费的模式，出售持续接入，并把激励与长期健康和经济增长对齐。为丰裕而非为稀缺定价的公司，将拿到最大的回报：消费者行为改变、患者真正参与，以及真实的健康结果提升。由此出现的系统，其服务构成将截然不同，将比我们以前建立的任何系统，都更能用每一美元换来更多健康。"
          }
        ]
      },
      {
        "heading": "第二篇（红杉《Services: The New Software》）：卖工具还是直接交付工作",
        "blocks": [
          {
            "type": "quote",
            "text": "下一家万亿美元科技公司，将是一家伪装成专业服务机构的软件公司。"
          },
          {
            "type": "p",
            "text": "每一个打造 AI 工具的创始人都在问同一个问题：如果下一代 Claude 把我的产品变成一个内置功能怎么办？他们的担忧是对的。如果你卖的是工具，你就在和基础模型赛跑。但如果你直接交付工作本身，基础模型每一次升级，都会让你的服务变得更快、更便宜、更难被竞争对手取代。"
          },
          {
            "type": "p",
            "text": "一家企业可能每年花 1 万美元买 QuickBooks 记账软件，却花 12 万美元雇会计把账做平。下一代伟大公司不会再卖记账软件，而是直接替客户把账做平。"
          }
        ]
      },
      {
        "heading": "智力执行 vs 经验判断（Intelligence vs Judgement）",
        "blocks": [
          {
            "type": "p",
            "text": "写代码主要是智力执行（Intelligence），决定下一步该做什么则是经验判断（Judgement）。"
          },
          {
            "type": "p",
            "text": "把需求文档翻译成代码、跑测试、修漏洞，规则虽然复杂，但本质仍是规则。判断则不同，它需要多年实践积累的经验、品味与直觉，例如决定下一个优先做哪个功能、要不要背负技术债、或者何时在未尽完善前提前上线。"
          },
          {
            "type": "p",
            "text": "一年前，大多数 Cursor 用户把 AI 当作代码自动补全。今天，由 Agent 发起的任务数量已经超过人类。在所有职业中，软件工程占了 AI 工具调用量的一半以上，其余所有行业都还停留在个位数。原因很简单：软件工程以智力执行为主，AI 已经跨过门槛，能够自主完成大部分智力执行工作，把判断留给人类。软件工程只是第一个跨过门槛的行业，这一变化正在走向每一个专业领域。"
          },
          {
            "type": "figure",
            "figIndex": 3
          }
        ]
      },
      {
        "heading": "副驾驶 vs 自动驾驶（Copilots & Autopilots）与融合趋势",
        "blocks": [
          {
            "type": "p",
            "text": "副驾驶（Copilot）卖的是工具，自动驾驶（Autopilot）卖的是工作结果。"
          },
          {
            "type": "p",
            "text": "直到不久前，AI 模型的智力与判断力都还在发育，因此正确路径是先做副驾驶：把 AI 交到专业人士手里，由他们决定怎么用。Harvey 卖给律所，Rogo 卖给投行，专业人士是客户，工具帮他们提效，但最终输出仍由人类负责。"
          },
          {
            "type": "p",
            "text": "今天，模型在许多细分领域已经足够聪明，最佳切入点反而是直接做自动驾驶。Crosby 直接面向需要起草保密协议的企业，而不是卖给外部律所。WithCoverage 直接面向需要买保险的 CFO，而不是卖给保险经纪。客户直接为结果买单。在任何行业里，人力与服务预算都远大于软件工具预算，自动驾驶从第一天起就在切入工作预算。一个行业的智力执行占比越高，自动驾驶就会越早胜出。"
          },
          {
            "type": "p",
            "text": "今天的经验判断，明天也会变成规则化的智力执行。随着 AI 系统在垂直领域不断沉淀专有数据、学会什么叫好判断，能力边界会持续右移，副驾驶与自动驾驶终将汇合。多个品类已经出现从副驾驶向自动驾驶迁移的趋势，但起点依然关键，因为它决定了谁能率先拿下客户并滚动积累专有数据。"
          }
        ]
      },
      {
        "heading": "自动驾驶打法：以外包环节为楔子",
        "blocks": [
          {
            "type": "p",
            "text": "企业在软件上每花 1 美元，在专业服务上就会花掉 6 美元。"
          },
          {
            "type": "p",
            "text": "自动驾驶的终极市场是整个品类的全部人力开支（涵盖内部薪酬与外部外包），但最正确的起点是那些已经高度外包的环节。"
          },
          {
            "type": "p",
            "text": "一项工作如果已经被企业外包，说明三件事：第一，企业已经接受这项工作可以交给外部完成。第二，财务上已经有一笔现成预算可以直接替代。第三，买家原本就是按结果付费。用 AI 原生服务商替换一家传统外包商只是一次供应商切换，而替换内部编制则意味着组织架构重组。"
          },
          {
            "type": "p",
            "text": "核心打法是：从已外包、高智力执行占比的任务切入，打通分发渠道，再随着专有数据复利向上拓展至企业内部、重判断的工作环节。外包任务是楔子，内部人力预算才是长期市场天花板。Crosby 从保密协议切入正是如此：范围清晰、规则明确、绝大多数公司本就外包给外部律所，切换几乎没有摩擦。"
          }
        ]
      },
      {
        "heading": "十大专业服务机会矩阵（Opportunity Map）",
        "blocks": [
          {
            "type": "p",
            "text": "将各大专业服务赛道按「智力执行 vs 经验判断」与「外包比例 vs 自建比例」两个维度落点，就能画出一张清晰的机会优先级地图（括号内为对应人力服务市场规模）："
          },
          {
            "type": "figure",
            "figIndex": 4
          },
          {
            "type": "bullet",
            "text": "保险经纪（$1,400–2,000 亿）：榜单上规模最大的单一市场之一。标准商业险高度标准化，经纪人的核心工作是在多家保司间比价与填表，几乎是纯粹的智力执行，且渠道极度分散，WithCoverage 与 Harper 正成为新锐挑战者。"
          },
          {
            "type": "bullet",
            "text": "会计与审计（仅美国外包 $500–800 亿）：美国过去五年流失约 34 万名会计师，75% 注册会计师临近退休，结构性人力短缺正倒逼行业以最快速度接受 AI。Rillet 正在打造直接结账的 AI 原生 ERP，Basis 则从会计副驾驶起步。"
          },
          {
            "type": "bullet",
            "text": "医疗收入周期管理（美国外包 $500–800 亿）：人们听到医疗总以为全是经验判断，但账单编码层几乎是纯规则智力工作，即把病历翻译成约 7 万个标准 ICD-10 编码。该环节本就高度外包且按结果计费，Anterior 走在前列。"
          },
          {
            "type": "bullet",
            "text": "保险理赔定损（含第三方管理机构 $500–800 亿）：标准险理赔依赖对照保单条款与精算表核定赔付，定损员老龄化严重且高度外包，Pace 与 Strala 正打造 AI 原生理赔自动驾驶与 TPA。"
          },
          {
            "type": "bullet",
            "text": "税务咨询（$300–350 亿）：持牌门槛构成壁垒，但底层 80%–90% 属于规则密集型智力执行，跨司法管辖区复杂度正是中小企业外包的主因。TaxGPT、Skalar 与 Ravical 正率先切入。"
          },
          {
            "type": "bullet",
            "text": "法律交易事务（$200–250 亿）：合同起草、保密协议与合规申报规则清晰、质量可验证，Harvey 正在快速从副驾驶转向自动驾驶，Crosby 与 Lawhive 则是原生自动驾驶新玩家。"
          },
          {
            "type": "bullet",
            "text": "IT 托管服务（$1,000 亿以上）：几乎所有中小企业都将打补丁、监控、权限配置与告警分诊外包。旧软件只向托管商卖工具，却没人直接向企业交付「你的 IT 稳定运行」这一结果，Edra 与 Serval 正切入此环节。"
          },
          {
            "type": "bullet",
            "text": "供应链与采购（$2,000 亿以上）：大多数企业只重点谈判前 20% 供应商，长尾采购因人工成本过高被彻底放弃，导致 2%–5% 的合同漏损。Magentic、AskLio 与 Tacto 正切入这片原本被放弃的增量市场。"
          },
          {
            "type": "bullet",
            "text": "招聘与灵活用工（$2,000 亿以上）：招聘漏斗前端的筛选、匹配与触达属于智力执行，而终面拍板与文化契合度属于经验判断。Juicebox、Mercor 与 Jack & Jill 正从高频标准化岗位切入。"
          },
          {
            "type": "bullet",
            "text": "管理咨询（$3,000–4,000 亿）：体量庞大但高度依赖经验判断，核心看点在于 AI 能否把咨询拆解为自动化的数据采集对标层与人类保留的战略决策层。"
          },
          {
            "type": "p",
            "text": "2025 年增速最快的 AI 公司大多是副驾驶，2026 年许多公司会尝试转型自动驾驶。但它们面临典型的创新者窘境：直接卖工作结果，意味着把原本买自己工具的客户绕开。这正是纯原生自动驾驶创业公司最大的历史窗口。"
          }
        ]
      }
    ],
    "chinaContextTitle": "对国内支付体系与专业服务 AI 的启示",
    "chinaContext": [
      {
        "label": "医疗按结果付费先落地商保与院外慢病管理",
        "points": [
          "国内公立医院以医保按病种打包支付为主，缺乏美国商保的弹性定价空间。",
          "按人头订阅与按健康结果挂钩的模式，短期更适合落在高端商保、特药患者管理与体检慢病机构。"
        ]
      },
      {
        "label": "避开低单价人力替代，锁定高复杂度与出海交付",
        "points": [
          "国内初级人力外包单价远低于欧美，简单替代初级人头很难做出高毛利。",
          "真正具备溢价空间的方向在研发自动化、跨境合规审查与复杂工程外包。"
        ]
      },
      {
        "label": "从出售提效工具升级为交付端到端业务结果",
        "points": [
          "传统 SaaS 在国内长期面临客单价低与续费难问题。",
          "掌握行业私有数据与兜底能力的团队，应直接以多智能体承接明确业务指标并按结果分成。"
        ]
      }
    ],
    "sources": [
      {
        "label": "a16z: Infinite Healthcare",
        "url": "https://a16z.com/infinite-healthcare-whats-it-worth/"
      },
      {
        "label": "Sequoia: Services: The New Software",
        "url": "https://sequoiacap.com/article/services-the-new-software"
      }
    ],
    "previewLayout": "b4-combo"
  },
  {
    "id": "b5",
    "code": "B5",
    "cluster": "前沿技术路径",
    "publishDate": "2026-11-19",
    "org": "Google DeepMind Institute · 2026.11",
    "reportTitle": "What comes after AGI? From AGI to Superintelligence",
    "reportUrl": "https://institute.deepmind.com/essays/what-comes-after-agi/",
    "title": "What comes after AGI?（AGI 之后：从 AGI 到超智能）",
    "quote": "通用人工智能是一段连续演进的能力区间，而不是单一终点。即便前沿模型能力提升放缓，硬件进步、算法效率提升与算力扩建叠加仍会大幅压低认知任务成本，同时模型扩展、范式突破、多智能体协同与递归自我改进四条路径并行推进，仅靠限制单一算力环节很难阻断整体技术演进。",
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
            "text": "第 7 节回到开篇的图灵引语。作者强调：路径是否可行、摩擦有多严重，在写作之时都还不能下断语，需要具体的研究计划。他们对路径和摩擦的映射也不可能穷尽。"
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
          "技术媒体重点讨论“仅限制训练算力无法阻断进步且可能引发能力积压”对当前国际算力管制政策的实际含义。",
          "Hacker News 部分研究者则指出当前大语言模型在持续学习与因果推理上仍有本质短板，不宜把远期路径外推为既成事实。"
        ]
      }
    ],
    "chinaContextTitle": "对国内科研范式与工程路线的启示",
    "chinaContext": [
      {
        "label": "物理算力受限下，算法效率与可验证 RL 是最高杠杆",
        "points": [
          "DeepMind 测算算法效率年增 3–6 倍且不依赖单一芯片制程。",
          "上海人工智能实验室、智源研究院、DeepSeek 与通义 DeepResearch 正聚焦可验证奖励强化学习（RLVR）与测试时搜索，拉高单位算力产出。"
        ]
      },
      {
        "label": "前置建设数学、代码与科学仿真的自动验证环境",
        "points": [
          "递归自我改进将率先在可自动验证领域跑通，核心门槛在于高保真反馈环境。",
          "国内科研院所应把编译器、符号求解器与分子/物理仿真器封装为标准化验证预言机，决定合成数据与自我迭代上限。"
        ]
      },
      {
        "label": "从单模型评测迈向 AI4S 自主科研实验室闭环",
        "points": [
          "上海 AI Lab 等机构正推进假设生成、沙箱执行、实验反馈与记忆库串联的自主发现框架（ARL）。",
          "前沿团队需打破学科壁垒，将大模型研发与材料、气象、生物仿真器及湿实验设备直接打通。"
        ]
      },
      {
        "label": "同步建立长程多智能体稳定性与防篡改评测护栏",
        "points": [
          "代理跨越多天自主执行科研与算法搜索时，长程漂移与绕过评测机制成为新隐患。",
          "推进闭环策略优化的同时，必须同步建立独立不可篡改的评测基准与权限隔离机制。"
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
    "id": "b6",
    "code": "B6",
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
        "caption": "Figure 1：2027 年 AI 能力进步三种情景",
        "page": "Figure 1"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/02-figure2-p12.png",
        "caption": "Figure 2：过去几年的（历史）AI 扩展循环",
        "page": "Figure 2"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/03-figure3-p14.png",
        "caption": "Figure 3：资本开支轨迹与 Situational Awareness 原先预测相当接近",
        "page": "Figure 3"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/04-figure4-p15.png",
        "caption": "Figure 4：原随笔中的核心图，以及对算力建设的预测",
        "page": "Figure 4"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/05-figure5-p17.png",
        "caption": "Figure 5：按 Anthropic 自己的口径",
        "page": "Figure 5"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/06-figure6-p19.png",
        "caption": "Figure 6：按标价估计的 Anthropic 与 OpenAI 每位研究者的 agent 支出",
        "page": "Figure 6"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/07-figure7-p20.png",
        "caption": "Figure 7：估计 Anthropic 算力中用于内部使用 Claude 的比例",
        "page": "Figure 7"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/08-figure8-p20.png",
        "caption": "Figure 8：Anthropic 与 OpenAI 的 agent 工时相对人类工时",
        "page": "Figure 8"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/09-figure9-p21.png",
        "caption": "Figure 9：两家实验室的代码产出大幅增加",
        "page": "Figure 9"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/10-figure10-p22.png",
        "caption": "Figure 10：METR 对实验室员工的非正式调查：模型带来的提升",
        "page": "Figure 10"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/11-figure11-p23.png",
        "caption": "Figure 11：Anthropic 数据表明，Claude 正在内部推动并完成开放式工作",
        "page": "Figure 11"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/12-figure12-p24.png",
        "caption": "Figure 12：一篇论文对“研究品味”（模型在开源机器学习中提出正确实验的能力）的度量",
        "page": "Figure 12"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/13-figure13-p25.png",
        "caption": "Figure 13：若算法进步按稳定速率推进",
        "page": "Figure 13"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/14-figure14-p26.png",
        "caption": "Figure 14：SALP 对因 AI 自动化研究与工程而带来的总体 AI 进步加速的最佳猜测三角测量",
        "page": "Figure 14"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/15-figure15-p29.png",
        "caption": "Figure 15：按已有数据点与串行时间、研究品味、实验算力等瓶颈校准后的内部情形",
        "page": "Figure 15"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/16-figure16-p30.png",
        "caption": "Figure 16：SALP 对 AI 进步瞬时速率的建模",
        "page": "Figure 16"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/17-figure17-p31.png",
        "caption": "Figure 17：2027 年起的 AI 扩展循环：作者认为算法进步（约 2026/2027 起）与算力的直线将上弯",
        "page": "Figure 17"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/18-figure18-p33.png",
        "caption": "Figure 18：类似于聊天机器人到 agent 的转换",
        "page": "Figure 18"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/19-figure19-p37.png",
        "caption": "Figure 19：近期 AI 进步在局部不均衡，但跨时间看是连贯的：数学能力领先，随后是编程等",
        "page": "Figure 19"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/20-figure20-p38.png",
        "caption": "Figure 20：直到不久前，模型在更广泛的白领工作上才刚刚显现迹象，作者认为这一情况正在改变",
        "page": "Figure 20"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/21-figure21-p39.png",
        "caption": "Figure 21：Anthropic 在非编程职能上也看到生产率提升，落后于编程，但增长很快",
        "page": "Figure 21"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/22-figure22-p41.png",
        "caption": "Figure 22：AI 能力指数（Epoch Capabilities Index, ECI）与 OpenAI+Anthropic 收入的关系",
        "page": "Figure 22"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/23-figure23-p42.png",
        "caption": "Figure 23：买方收入预测所隐含的",
        "page": "Figure 23"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/24-figure24-p43.png",
        "caption": "Figure 24：用历史能力与收入拟合模型，在该拟合中，实际收入向“天花板收入”收敛，并给出半衰期",
        "page": "Figure 24"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/25-figure25-p45.png",
        "caption": "Figure 25：次年实验室收入到 $1T 的两条路径：更广泛的白领采用“可即插即用的远程工作者”",
        "page": "Figure 25"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/26-figure26-p46.png",
        "caption": "Figure 26：原",
        "page": "Figure 26"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/27-figure27-p47.png",
        "caption": "Figure 27：AI 支出占运营费用的比例",
        "page": "Figure 27"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/28-figure28-p48.png",
        "caption": "Figure 28：每月 Claude 支出相差几个数量级",
        "page": "Figure 28"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/29-figure29-p49.png",
        "caption": "Figure 29：作者估计",
        "page": "Figure 29"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/30-figure30-p50.png",
        "caption": "Figure 30：SALP 2026 年按年化计的 Claude 支出增长（约 30 人的组织）",
        "page": "Figure 30"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/31-figure31-p52.png",
        "caption": "Figure 31：实验室（Anthropic+OpenAI）每季新增的年化经常性收入（即 ARR 的一阶导）",
        "page": "Figure 31"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/32-figure32-p53.png",
        "caption": "Figure 32：拉远看，AI 能力与由此产生的收入都像平滑指数，拉近看，能力向收入的转换并不均匀",
        "page": "Figure 32"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/33-figure33-p55.png",
        "caption": "Figure 33：网络与安全事件在上升，正值第一批开源模型达到早期 Mythos 模型的水平",
        "page": "Figure 33"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/34-figure34-p58.png",
        "caption": "Figure 34：按 SALP 的 AI 能力模型给出的 Anthropic 收入：无节奏约束、有一定节奏约束、很重的节奏约束",
        "page": "Figure 34"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/35-figure35-p64.png",
        "caption": "Figure 35：做多 AI 受益方、做空 AI 受损方的篮子（高盛口径等）年内下跌",
        "page": "Figure 35"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/36-figure36-p66.png",
        "caption": "Figure 36：AI 受益方的估值倍数明显收紧",
        "page": "Figure 36"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/37-figure37-p67.png",
        "caption": "Figure 37：对冲基金对 AI 相关资产的配置，自 ChatGPT 以来首次转为偏低",
        "page": "Figure 37"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/38-figure38-p76.png",
        "caption": "Figure 38：当 Anthropic 落后于 OpenAI 时",
        "page": "Figure 38"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/39-figure39-p76.png",
        "caption": "Figure 39：随着 Anthropic 领先、模型提供更多智能，训练支出的回报改善",
        "page": "Figure 39"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/40-figure40-p77.png",
        "caption": "Figure 40：每吉瓦收入（从而利润率）随 Anthropic 领先于 OpenAI、以及 agent 带来经济贡献的台阶而上移",
        "page": "Figure 40"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/41-figure41-p78.png",
        "caption": "Figure 41：作者所描述的 Anthropic 在算力上的利润结构",
        "page": "Figure 41"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/42-figure42-p80.png",
        "caption": "Figure 42：随着 AI 进步",
        "page": "Figure 42"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/43-figure43-p81.png",
        "caption": "Figure 43：除了对前沿用例的独占，领先实验室更快的算法进步还带来成本优势（作者判断）",
        "page": "Figure 43"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/44-figure44-p83.png",
        "caption": "Figure 44：作者称，Anthropic 的算力承诺只需很低的收入增长即可覆盖",
        "page": "Figure 44"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/45-figure45-p84.png",
        "caption": "Figure 45：作者称",
        "page": "Figure 45"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/46-figure46-p87.png",
        "caption": "Figure 46：海力士股价，以及海力士在基金多头组合中的占比",
        "page": "Figure 46"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/47-figure47-p89.png",
        "caption": "Figure 47：起步时预训练占工作负载的大部分",
        "page": "Figure 47"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/48-figure48-p91.png",
        "caption": "Figure 48：随着转向强化学习和 agent，作者看到存储器强度上升，并认为这会导致存储器供给紧张",
        "page": "Figure 48"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/49-figure49-p92.png",
        "caption": "Figure 49：存储器起初只占下游边际吉瓦所创造毛利的很小一部分",
        "page": "Figure 49"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/50-figure50-p99.png",
        "caption": "Figure 50：在“旧”时期",
        "page": "Figure 50"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/51-figure51-p100.png",
        "caption": "Figure 51：原",
        "page": "Figure 51"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/52-figure52-p102.png",
        "caption": "Figure 52：作者认为",
        "page": "Figure 52"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/53-figure53-p103.png",
        "caption": "Figure 53：由 SALP 一般均衡模型给出的现货价格预测",
        "page": "Figure 53"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/54-figure54-p107.png",
        "caption": "Figure 54：在没有专门机器人训练的情况下",
        "page": "Figure 54"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/55-figure55-p109.png",
        "caption": "Figure 55：一旦机器人模型具备一般的物理智能",
        "page": "Figure 55"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/56-figure56-p115.png",
        "caption": "Figure 56：在美国非金融公司约 $77 万亿市值中",
        "page": "Figure 56"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/57-figure57-p116.png",
        "caption": "Figure 57：一个世纪以来美国股票的市净率",
        "page": "Figure 57"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/58-figure58-p117.png",
        "caption": "Figure 58：把内部与外部使用加总后",
        "page": "Figure 58"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/59-figure59-p121.png",
        "caption": "Figure 59：按 AI 下一阶段依次识别突出赢家的示意（自 ChatGPT 以来，仅为示意）",
        "page": "Figure 59"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/60-figure60-p134.png",
        "caption": "Figure 60：SALP 下一阶段的风险流程示意",
        "page": "Figure 60"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/61-figure61-p136.png",
        "caption": "Figure 61：团队合影/团队构成",
        "page": "Figure 61"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/62-figure62-p136.png",
        "caption": "Figure 62：作者称，组织扩张的重点放在非投资职能",
        "page": "Figure 62"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/63-figure63-p144.png",
        "caption": "Figure 63：SALP 2026 年按年化计的 Claude 支出增长",
        "page": "Figure 63"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/64-figure64-p145.png",
        "caption": "Figure 64：SALP 代码库新增代码行的增长",
        "page": "Figure 64"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/65-figure65-p151.png",
        "caption": "Figure 65：Fluidstack 在亚利桑那州凤凰城的制造设施（附录案例）",
        "page": "Figure 65"
      },
      {
        "src": "assets/2026-11/reports/salp-letter5/66-figure66-p152.png",
        "caption": "Figure 66：存储器与互联墙：FLOPS 的扩展远快于存储器带宽和互联带宽",
        "page": "Figure 66"
      }
    ],
    "sections": [
      {
        "heading": "开场与业绩表",
        "blocks": [
          {
            "type": "p",
            "text": "两年前景（2024 年 11 月）基金以略多于 $1 亿起步（基金设立日 11 月 1 日，显著部署自 11 月 12 日）。2026 年开市时净资产已增至略高于 $40 亿。此后到 6 月末收盘，净资产又几乎再乘了 10 倍，其中约 90% 来自损益。"
          },
          {
            "type": "p",
            "text": "7 月，相对 6 月末高点净回撤 67%。作者当时写信承认让出资人失望，责任在自己：AI 相关股票大幅下跌，基金理应经历严重回撤，但基金本身本不应陷入风险。那是他搭建基金方式的失败。此后几乎与每一位出资人谈过，感谢建议和出资人群体的支持。"
          },
          {
            "type": "p",
            "text": "尘埃在 8 月落定后，典型组合从大约 70% 公开 / 30% 私募翻成相反结构。注释说明这并不等于“公开账本”和“私募账本”分开记账，大量私募敞口其实是上半年公开利润再配置进去的，例如基金大部分 Anthropic 仓位是用上半年公开利润买的。Anthropic 上市之后，公开/私募平衡恢复到其典型状态。组合继续按已全额付清、未使用融资杠杆的方式管理。"
          },
          {
            "type": "p",
            "text": "业绩表（信中“毛回报 / 净回报”，均为基金披露口径）："
          },
          {
            "type": "table",
            "headers": [
              "季度",
              "累计（毛/净）",
              "当年至今（毛/净）",
              "当季（毛/净）"
            ],
            "rows": [
              [
                "2026 Q3",
                "691.9% / 477.6%",
                "115.2% / 88.5%",
                "-67.0% / -65.0%"
              ],
              [
                "2026 Q2",
                "2,297.5% / 1,550.5%",
                "551.5% / 438.7%",
                "338.1% / 288.6%"
              ],
              [
                "2026 Q1",
                "447.3% / 324.7%",
                "48.7% / 38.6%",
                "48.7% / 38.6%"
              ],
              [
                "2025 Q4",
                "268.0% / 206.4%",
                "247.5% / 193.3%",
                "56.1% / 49.9%"
              ],
              [
                "2025 Q3",
                "135.8% / 104.4%",
                "122.6% / 95.6%",
                "39.2% / 33.3%"
              ],
              [
                "2025 Q2",
                "69.3% / 53.3%",
                "59.9% / 46.8%",
                "81.3% / 67.2%"
              ],
              [
                "2025 Q1",
                "-6.6% / -8.3%",
                "-11.8% / -12.3%",
                "-11.8% / -12.3%"
              ],
              [
                "2024 Q4",
                "5.9% / 4.5%",
                "—",
                "5.9% / 4.5%"
              ]
            ]
          }
        ]
      },
      {
        "heading": "I. 鸿沟：市场 vs 实验室",
        "blocks": [
          {
            "type": "p",
            "text": "作者写道：他白天一半时间在和金融圈的人说话，这些人觉得 AI 已经结束，另一半时间和旧金山的人说话，这些人觉得再过一年模型就能做他们的工作。两边都预期趋势会在 2027 年折断，只是方向相反。作者说，这种分裂奇特到几乎难以向人形容。"
          },
          {
            "type": "subhead",
            "text": "Ia. RSI 的山麓"
          },
          {
            "type": "p",
            "text": "2024 年他们说过：数数量级（OOM），跟着图上的直线走。这些直线站住了，但现在开始向上弯曲。模型已经开始加速 AI 研究，并随之加速 AI 进步。他们预期 2027 年会把三年的 AI 进步压缩进一年：在当前模型之上，再完成一次从 GPT-4（高中生）到 Opus 5.5（暑期助理、L5 工程师？）量级的跳跃，并在 2027 年底到位。"
          },
          {
            "type": "p",
            "text": "过去五年的 AI 进步，大致是对数图上的直线。有效算力大约每年增长 10 倍：大约 3 倍来自扩大物理算力，大约 3 倍来自算法进步（或称“算力乘数”：架构、训练栈等创新，让同样算力能做更多事）。能力随之增长，可服务市场和收入大约每年 4 倍。为支付下一轮算力而扩大资本开支，则跟在后面。"
          },
          {
            "type": "p",
            "text": "作者认为，他们正站在递归自我改进（RSI）的山麓：实验室内部已经用模型承担越来越多的研究与工程。信中用 Anthropic 自己的自主性台阶（如 “AL4”）、内部 Claude 用量、agent 工时相对人类工时、代码产出，以及 METR 对实验室员工的非正式调查，作为“模型正在加速研究”的观察点。他们还讨论“研究品味”（提出正确实验的能力）、实验算力和串行时间等瓶颈，并用内部模型给出 2027 年起扩展循环上弯的情形。这些都是作者的校准与外推，不是已实现的 2027 年结果。"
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
            "type": "figure",
            "figIndex": 2
          },
          {
            "type": "figure",
            "figIndex": 3
          },
          {
            "type": "figure",
            "figIndex": 4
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
            "figIndex": 7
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
            "type": "figure",
            "figIndex": 12
          },
          {
            "type": "figure",
            "figIndex": 13
          },
          {
            "type": "figure",
            "figIndex": 14
          },
          {
            "type": "figure",
            "figIndex": 15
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
            "text": "过去一年的故事，是从聊天机器人跳到 agent。作者认为，接下来会出现新的范式转换：高持久多 agent（Highly Persistent Multi-Agent，HPMA）。对实验室以外的大多数人而言，当前模型仍像“虚拟实习生”，而实验室内部已经在跑的系统，更像“虚拟部门”：数百个 agent 在自己的管理者之下，持续工作数周。数学和软件工程是这一变化向更广领域扩展的先行指标。"
          },
          {
            "type": "p",
            "text": "过去三年，从 GPT-4 到 Opus 5.5，完成了从聊天机器人到 agent、从 ChatGPT 到 Claude Code / Claude Cowork、从短答案到能用工具做更长任务和工作流、从每月 $20 到每月数千美元 AI 支出的转换。作者预期，到 2027 年底，还会再走完一块同样大的进步。实验室之外，人们大多仍盯着单个窗口、等模型请示下一步，实验室之内，持久的多 agent 已经在做开放式工作。作者认为，数学能力往往领先，编程随后，更广泛的白领工作正在跟上，只是还滞后。"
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
            "type": "figure",
            "figIndex": 19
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
            "type": "p",
            "text": "作者的判断是：市场每年都把眼前这一幕当成全部故事。两年前盯着聊天机器人的可服务市场，今天又断定编程 agent 已经饱和，路走到了头。他们认为，实验室内部使用是更好的先行指标：实验室自己的模型使用已占运营费用的大部分，而早期采用的企业约 1%，平均的财富 500 强企业不到 0.1%。扩散被高估，强度被低估。他们预期，实验室将在 2027 年底以超过 $1 万亿的收入运行速率离开这一年。"
          },
          {
            "type": "p",
            "text": "信中给出的一条观察是：Anthropic 的年化经常性收入从 2025 年初的 $10 亿，增至 2026 年 10 月的 $810 亿。市场认为这一收入会在次年迅速减速，作者称，买方估计大概落在会隐含“次年只有 0.3–0.6 倍 AI 进步”的水平上。即便只是普通一年的 AI 进步，在他们的拟合里也可能对应远高于买方预测的实验室收入。他们讨论两条走到 $1 万亿的路径，其中包括：更广泛的白领以远低于实验室内部的强度，采用“可即插即用的远程工作者”。他们还强调，实验室研究者的 Claude 用量比前 1% 企业客户高出两个数量级以上，说明空间主要在“用得有多深”，而不只在“有多少人开始用”。这些收入与运行速率数字均为作者估计，应与公开披露或招股材料对照，不能直接当成已审计结果。"
          },
          {
            "type": "figure",
            "figIndex": 21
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
            "type": "figure",
            "figIndex": 25
          },
          {
            "type": "figure",
            "figIndex": 26
          },
          {
            "type": "figure",
            "figIndex": 27
          },
          {
            "type": "figure",
            "figIndex": 28
          },
          {
            "type": "figure",
            "figIndex": 29
          },
          {
            "type": "figure",
            "figIndex": 30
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
            "type": "p",
            "text": "两年前，对他们市场看法的主要风险是技术性的：扩展会不会继续？今天，风险变成政治性的，也就是 RSI 看法的另一面：即将到来的模型能力，会不会导致严重事故并引发严厉收紧？作者认为，多数道路通向一种被调节过、但仍然非凡、并且远快于市场预期的进步节奏，同时存在真实的尾部风险。"
          },
          {
            "type": "p",
            "text": "信中提到，网络与安全事件在上升，正值第一批开源模型达到早期 Mythos 模型的水平。他们用内部的 Anthropic 收入模型对照“无节奏约束 / 有一定约束 / 很重的约束 / 买方预测”四种情形，说明监管或自我约束的强度会如何改变收入轨迹。这是情景比较，不是对某一监管结果的断言。"
          },
          {
            "type": "figure",
            "figIndex": 32
          },
          {
            "type": "figure",
            "figIndex": 33
          }
        ]
      },
      {
        "heading": "Ie. 不对称的市场摆布",
        "blocks": [
          {
            "type": "p",
            "text": "作者认为，做出激进预测的是市场，而不是他们。市场给出的定价，相当于次年只有约 0.3–0.6 倍的 AI 进步：存储器厂商被按大约一年利润来定价，数据中心被按已经签下的合同来定价，对冲基金则在离开。你不必相信他们“一年三年货”的预测，你只需要相信，2027 年不是 AI 进步的终点。"
          },
          {
            "type": "p",
            "text": "他们用“AI 受益方 / 受损方”篮子的回撤、受益方估值倍数的明显收紧，以及对冲基金自 ChatGPT 以来首次对 AI 相关资产配置偏低，来支持“这是 ChatGPT 以来市场最看空 AI 的时刻”这一判断。这些都是对资产价格与配置位置的陈述，用来说明他们所看到的不对称，而不是对院内读者的交易建议。"
          },
          {
            "type": "figure",
            "figIndex": 34
          },
          {
            "type": "figure",
            "figIndex": 35
          },
          {
            "type": "figure",
            "figIndex": 36
          }
        ]
      },
      {
        "heading": "II. 投资奇点",
        "blocks": [
          {
            "type": "p",
            "text": "两年前，早期出资人问：为什么不直接买英伟达？他们当时的回答是：要恰当投资超智能，需要的是一系列依次展开的下注，而不是单一公司。本章回顾过去两年，并给出他们认为接下来会看到的若干线索。"
          },
          {
            "type": "subhead",
            "text": "IIa. 最大私募仓位 Anthropic：从 $600 亿到“世界上最有价值（也最赚钱？）的公司”"
          },
          {
            "type": "p",
            "text": "两年前的共识是：模型会被商品化，实验室会烧掉现金，Anthropic 只是跟跑者。作者认为图景正在变得更清楚：实验室更像喷气发动机，而不是航空公司，RSI 只会扩大它们的护城河，而且 Anthropic 已经高利润。"
          },
          {
            "type": "p",
            "text": "信中用每吉瓦收入、训练支出回报、算力承诺所需的收入增长、以及“市场把该公司按百分之二十出头的增速来定价”等图，支持上述判断。作者还认为，随着 AI 进步，旧市场会被商品化，而领先实验室对新近进步打开的新市场形成寡头，更快的算法进步还会带来成本优势。这些利润、承诺和定价比较都是作者口径，上市之后应以公开披露为准。"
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
            "type": "figure",
            "figIndex": 39
          },
          {
            "type": "figure",
            "figIndex": 40
          },
          {
            "type": "figure",
            "figIndex": 41
          },
          {
            "type": "figure",
            "figIndex": 42
          },
          {
            "type": "figure",
            "figIndex": 43
          },
          {
            "type": "figure",
            "figIndex": 44
          }
        ]
      },
      {
        "heading": "IIb. SK Hynix 与存储器复合体：强化学习时代的“英伟达”",
        "blocks": [
          {
            "type": "p",
            "text": "他们买下一家当时约 $1000 亿市值的公司，并把海力士做成最大仓位，因为他们认为，强化学习和 agent 会被存储器约束，这家公司会变成万亿美元级公司。它上涨了 16 倍，随后又跌去三分之二。这一节被写成他们如何工作的案例：接到上游而不是下游，先判断技术方向及其含义，再看这如何落实到过去的几笔投资上。"
          },
          {
            "type": "p",
            "text": "起步时预训练占工作负载的大部分，但他们预见到它会变成较小份额，随着转向强化学习和 agent，存储器强度上升，供给可能紧张。存储器起初只占下游边际算力所创造毛利的很小一部分，若它成为瓶颈，利润会向其转移。7 月的大幅回撤，也与这一仓位及其对冲结构有关，细节见第 IIIa 节。"
          },
          {
            "type": "figure",
            "figIndex": 45
          },
          {
            "type": "figure",
            "figIndex": 46
          },
          {
            "type": "figure",
            "figIndex": 47
          },
          {
            "type": "figure",
            "figIndex": 48
          }
        ]
      },
      {
        "heading": "IIc. 现货算力：RSI 的微观经济学",
        "blocks": [
          {
            "type": "p",
            "text": "作者做了一个便于直觉的换算：一颗 H100 大约耗电一千瓦，处理能力大致相当于一个人脑。过去，它大约每小时挣 $1–2，随着模型变成“虚拟实习生”，这一数字到了每小时 $5–10。随着 RSI 站住、并接近超智能，他们认为这会到每小时数百美元以上。"
          },
          {
            "type": "p",
            "text": "他们看到的市场假设是：存在一块“固定的任务总量”，因此每千瓦时收入最终会崩塌。他们的看法相反：RSI 会不断打开新的、更有价值的任务，从而使现货算力的经济含义上升而不是塌掉。现货价格预测来自他们的一般均衡模型，纳入相互竞争的实验室和不同细分市场的定价动态。这是模型输出，不是已成交的市场价格。"
          },
          {
            "type": "figure",
            "figIndex": 49
          },
          {
            "type": "figure",
            "figIndex": 50
          },
          {
            "type": "figure",
            "figIndex": 51
          },
          {
            "type": "figure",
            "figIndex": 52
          }
        ]
      },
      {
        "heading": "IId. 机器人的 ChatGPT 时刻",
        "blocks": [
          {
            "type": "p",
            "text": "作者认为，通用机器人模型已经开始出现生命迹象，向数十亿机器人扩张、以替代更大规模的人类劳动，正在成为他们投资上越来越重要的焦点。信中称，即便没有专门的机器人训练，通用前沿模型已开始在一些机器人任务上超过公开的专用模型，一旦模型具备更一般的物理智能，现有硬件将使规模扩张变得更可行。这是作者对外推路径的陈述，仍取决于模型能力、硬件、部署与监管等条件。"
          },
          {
            "type": "figure",
            "figIndex": 53
          },
          {
            "type": "figure",
            "figIndex": 54
          }
        ]
      },
      {
        "heading": "IIe. 投资 ASI，而不是投资 AGI",
        "blocks": [
          {
            "type": "p",
            "text": "看向未来三年，作者认为他们在技术和经济轨迹上与市场共识的分歧，至少不小于 2024 年发表 Situational Awareness 之时。技术上，若没有监管禁令，他们预期由于 RSI，进步会远快于过去三年，经济上，技术进步会同时带来大规模的财富创造与毁灭。这种毁灭，尤其是在世界财富中相对份额的落后，可能非常广泛，覆盖包括“最高质量”企业、许多所谓“AI 赢家”，以及不少避险资产在内的金融资产。"
          },
          {
            "type": "p",
            "text": "大多数公司会在超智能使它们的大部分资产，熟练员工、知识产权和管理，过时之后，失去大部分价值。这也包括今天的许多 AI 赢家。人很容易在无意中做多 AGI、却做空 ASI。作者写道：将有超过 $500 万亿的财富被创造，也大约有 $500 万亿的财富被毁灭。应当持有的，是那些能在普遍过时到来之前就把价值以现金收回的资产，或者《蒙娜丽莎》。这些是作者的极端情景判断，不是已经发生的再分配，也不应读成具体买卖清单。"
          },
          {
            "type": "figure",
            "figIndex": 55
          },
          {
            "type": "figure",
            "figIndex": 56
          },
          {
            "type": "figure",
            "figIndex": 57
          },
          {
            "type": "figure",
            "figIndex": 58
          }
        ]
      },
      {
        "heading": "III. 基金",
        "blocks": [
          {
            "type": "p",
            "text": "他们的重点，是从毛手毛脚的创业状态走向成熟机构，以便匹配现在的运营规模和他们预期的动荡。从投资引擎到组合构造、风险管理、合规和运营，他们认为可以在下一章让自己站稳。"
          },
          {
            "type": "subhead",
            "text": "IIIa. 7 月发生了什么，以及他们在学什么"
          },
          {
            "type": "p",
            "text": "他们按照世界观里“要有紧迫感、抓住机会”的那一半行动，却没有同样认真对待“这条路会剧烈波动”的那一半。"
          },
          {
            "type": "p",
            "text": "2026 年开市时净资产略高于 $40 亿，到 6 月末收盘，又几乎乘了 10 倍，其中约 90% 来自损益（大部分来自二季度 AI 相关股票大涨）。上半年团队超负荷工作，以跟上市场机会和机构扩张。他们知道风险不会随规模线性放大，也做了一些调整：引入更宽的风险情景、降低集中度和最大仓位、更多使用期权保护。进入 7 月 1 日时，组合大约是 1.6 倍多头、1 倍空头（核心、按 delta 计的口径，不含对 7 月走势影响不大的低风险对冲仓位）。"
          },
          {
            "type": "p",
            "text": "但 7 月的波动比以往更猛。6 月末到 7 月头几周，许多 AI 相关股票回撤 50% 以上，部分最大多头下跌 60% 以上。更关键的是，多空两侧的价差剧烈逆向："
          },
          {
            "type": "bullet",
            "text": "通常应与多头大致一对一对冲的空头，例如空美光、多海力士或铠侠，跌得少得多（约 -30%，对照多头约 -55% / -65%）。作为崩盘保护买入的看跌期权，也不如预期有效：保护最少的名字跌得最狠，保护最多的名字跌得最少。注释还说，这些保护更多是按“严重的单日崩盘”来设计的，在基金更小、更灵活时，那是主要约束。到了当前规模，一场严重但更拖延的下跌就成了新的约束。"
          },
          {
            "type": "bullet",
            "text": "“AI 颠覆”方向的空头组合，他们本就知道它在 AI 因子崩盘中不会当对冲，并预算了中等逆向波动，实际逆向走了大约 +30–50%。"
          },
          {
            "type": "p",
            "text": "作者把这写成自身风险框架的失败，而不是去怪市场。对学院读者，可核对该的是机制：用高度相关的存储器或芯片价差做对冲，在因子同时坍塌时可能失效，为单日崩盘设计的保护，也未必覆盖拖延数周的下跌。"
          }
        ]
      },
      {
        "heading": "IIIb. 他们在建造什么",
        "blocks": [
          {
            "type": "p",
            "text": "标题是：要先跑完，才能跑第一。下一章保留核心引擎，同时为完全不同的韧性程度打造更好的底盘。波动可以有，即便他们彻底错了，也不应再有生存性风险。这意味着要能熬过比 7 月更糟的情况。组合保持已全额付清、未使用融资杠杆，正在建设第二线风险职能和正式的风险治理框架。机构已从三人扩张到接近 30 人，包括合规、中后台、财务、基础设施和安全等。信中用内部 Claude 支出和代码库增长，说明他们也在用自己的工具武装投研与运营。"
          },
          {
            "type": "figure",
            "figIndex": 59
          },
          {
            "type": "figure",
            "figIndex": 60
          },
          {
            "type": "figure",
            "figIndex": 61
          },
          {
            "type": "figure",
            "figIndex": 62
          },
          {
            "type": "figure",
            "figIndex": 63
          }
        ]
      },
      {
        "heading": "IV. 向前看",
        "blocks": [
          {
            "type": "p",
            "text": "“一年之后，要么是我们，要么是市场，会有非同寻常的一脸蛋液。”"
          },
          {
            "type": "p",
            "text": "收束是：他们已把“路径不可预测、奇点会剧烈波动”内化，正在建造能熬过去的有韧性组合和成熟组织。到 2028 年，除非出现监管禁令，“一个外星天才文明将会到来”，这是作者的修辞，不是可验证的时间表。旧金山已经开始感觉很奇怪，对世界其他大部分地方，2027 年或许是最后一个还勉强正常的年份。这些是作者的前瞻语气，应与第 I 部分可核对的预测（2027 年一年三年货、实验室收入运行速率、节奏情景）分开读。"
          }
        ]
      },
      {
        "heading": "附录",
        "blocks": [
          {
            "type": "p",
            "text": "附录包括其他投资案例研究、新团队成员简介，重要披露约第 165 页。案例图中可见 Fluidstack 在亚利桑那州凤凰城的设施，以及“存储器与互联墙”：浮点运算能力的扩展远快于存储器带宽和互联带宽。简介与披露未在此逐条抄录。"
          },
          {
            "type": "figure",
            "figIndex": 64
          },
          {
            "type": "figure",
            "figIndex": 65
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
          "马斯克在 X 平台直接回应 SALP Letter 5，认同 Leopold Aschenbrenner 关于“超级智能和机器人终将远超一切人类活动”的长期判断。",
          "但马斯克同时泼了一盆冷水，强调在指数级变化与剧烈波动的周期里，准确把握节奏和投入时点极其关键，不能只看终局方向。"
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
          "Tae Kim 肯定信中对实验室内部 AI 研发效率与显存瓶颈的扎实梳理，但批评其把内部代码提速直接外推为 2027 年全行业“一年三年进步”过于自信。",
          "同时指出 SALP 对部分算力产业链竞争格局的判断存在明显立场偏差，需结合一线硬件出货数据交叉核验。"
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
          "Ray Myers 指出 SALP 报告最值得关注的并不是具体的激进数字，而是它如实呈现了旧金山前沿研发一线（高度感知 Agent 研发提速）与外部观察者（担忧增长放缓）之间的巨大认知断层。"
        ]
      }
    ],
    "chinaContextTitle": "对国内科研组织与国产算力架构的启示",
    "chinaContext": [
      {
        "label": "国产算力破局转向超节点互联与低精度推理解码",
        "points": [
          "负载从预训练转向 RL 与长程 Agent 推理后，显存带宽与卡间互联取代单卡算力成为首要瓶颈。",
          "华为昇腾依托 CloudMatrix 384 与 Atlas 950 SuperPoD（UnifiedBus 全光互联最高至 8,192 芯）以系统规模对冲制程限制，并原生支持 FP8/FP4 低精度解码。"
        ]
      },
      {
        "label": "高带宽存储与存算一体成为国产供应链核心攻坚点",
        "points": [
          "长程 RL 与高并发推理需高频交换模型权重与 KV Cache，显存容量与带宽直接决定集群吞吐。",
          "国内需同步推进长鑫存储（CXMT）本土 HBM3 研发封装，并借存算一体推理芯片（如微纳核芯）与异构卸载软件栈缓解显存墙。"
        ]
      },
      {
        "label": "高校与研究院急需建设内部多智能体研发流水线",
        "points": [
          "海外前沿实验室已借多智能体把单名研究员实验并行度放大近 20 倍、人均代码产出提升数十倍。",
          "国内科研院所若仍靠人工逐项写脚本调参，即便算力接近也会在迭代速度上掉队，必须把自动化实验调度与失败归因记忆建为核心基建。"
        ]
      },
      {
        "label": "警惕通用前沿模型直接反超专用机器人小模型的拐点",
        "points": [
          "通用多模态前沿模型无需专用机器人训练已开始在操作任务上反超公开专用小模型。",
          "国内具身团队在发挥本体与供应链降本优势的同时，需提前规划对接最强通用大脑并沉淀高质量操作数据闭环。"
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
    "id": "b7",
    "code": "B7",
    "cluster": "中国大模型格局",
    "publishDate": "2026-11-03",
    "org": "Startup Research · 2026.11",
    "reportTitle": "Startup Research · 附原帖截图与 Winter Research 逐条核验",
    "reportUrl": "https://x.com/indigox/status/2118196026959863882",
    "title": "中国 LLM 讨论纪要",
    "quote": "海外头部厂商收紧反蒸馏机制抬高了模型追赶门槛，海外闭源旗舰持续降价也挤压了国产模型的提价空间。在高端训练算力受限的背景下，国内大模型产业的利润与筹码正进一步向算力基建和硬件供应链倾斜。",
    "editorNote": "",
    "figures": [
      {
        "src": "assets/2026-11/reports/china-llm-memo/01-indigox-memo-1.jpg",
        "caption": "传播配图 1/4：indigox 原帖所附纪要截图",
        "sourceUrl": "https://x.com/indigox/status/2118196026959863882"
      },
      {
        "src": "assets/2026-11/reports/china-llm-memo/02-indigox-memo-2.jpg",
        "caption": "传播配图 2/4：indigox 原帖所附纪要截图",
        "sourceUrl": "https://x.com/indigox/status/2118196026959863882"
      },
      {
        "src": "assets/2026-11/reports/china-llm-memo/03-indigox-memo-3.jpg",
        "caption": "传播配图 3/4：indigox 原帖所附纪要截图",
        "sourceUrl": "https://x.com/indigox/status/2118196026959863882"
      },
      {
        "src": "assets/2026-11/reports/china-llm-memo/04-indigox-memo-4.jpg",
        "caption": "传播配图 4/4：indigox 原帖所附纪要截图",
        "sourceUrl": "https://x.com/indigox/status/2118196026959863882"
      }
    ],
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
      },
      {
        "heading": "indigox 原帖在说什么",
        "blocks": [
          {
            "type": "p",
            "text": "indigo（@indigox，当时约 5.6 万粉丝）于 2026-11-05 12:17（北京时间）发帖，likes 579，bookmarks 576，impressions 约 12.3 万，回复 109，转发 94，引用 12。帖文不是纪要本身，而是转发者的共鸣："
          },
          {
            "type": "quote",
            "text": "今天看到公众号上的一篇文章「中国 LLM 讨论纪要」无记名的讨论笔记！结论和我自己的感知还比较一致，反蒸馏正在把国产的主要追赶路径堵死。蒸馏成本短期涨了 5–10 倍（高的到 20 倍），替代办法都不如直接蒸，前沿实验室的模型普遍 5-10T，学生太小听不懂老师，700B 蒸 3-5T。"
          },
          {
            "type": "p",
            "text": "四张截图即纪要正文，不是 280 字短帖之外另有长文 note。完整观点以纪要正文为准，不要只引用推文第一段。"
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
            "type": "figure",
            "figIndex": 2
          },
          {
            "type": "figure",
            "figIndex": 3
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
          "Winter Research 对纪要 56 条复合观点逐条核验，确认海外反蒸馏趋严有事实依据，但「蒸馏成本涨 5–20 倍」无公开可复核底稿。",
          "指出从「追赶变难」直接推导出「国产模型无长期价值」存在明显逻辑跳跃，且 AI 制药部分存在与前沿实验室科研开放计划不符的事实偏差。"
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
          "EnochForest 认为能在有限算力下摸索出高效路线的实验室，在外部规则变化后同样会快速演化出新的数据与训练方法，不应被“蒸馏失效即出局”的线性叙事束缚。"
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
          "@iDeani 指出纯蒸馏费用涨幅并非最致命瓶颈，国内更核心的短板在于高质量非公开训练数据积累。",
          "@Grok9527 认同模型容量差比费用更关键，同时也提醒「代差扩至 12 个月」的前提是海外前沿预训练规模仍能无阻扩张。"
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
          "认同算力受限直接压缩了团队并行探索的实验线数，会在反蒸馏后放大预训练功底差异。同时提醒匿名访谈往往容易放大悲观情绪，需与开源真实调用份额（中国模型占海外开源支出 89%）交叉验证。"
        ]
      }
    ],
    "chinaContextTitle": "对国内大模型竞争格局与自研路径的启示",
    "chinaContext": [
      {
        "label": "告别海外跟蒸路径，转向原生合成数据与垂直环境 RL",
        "points": [
          "海外反蒸馏趋严与参数迈向 5–10T，已使单纯跟随蒸馏的风险与成本大幅抬升。",
          "国内实验室必须彻底转回自主构建代码、数学与科学仿真等可验证环境的合成数据飞轮。"
        ]
      },
      {
        "label": "海外闭源平价化倒逼国产模型重塑差异化筹码",
        "points": [
          "海外旗舰模型持续降价后，单纯靠低价 API 已很难守住长期壁垒。",
          "结合中国开源模型占海外开源企业支出 89% 的实证，长期筹码在于国产硬件适配效率、全球开源生态影响力与本土产业场景绑定。"
        ]
      },
      {
        "label": "剥离情绪噪音，紧盯三条可观测硬指标",
        "points": [
          "跟踪国产超节点上大规模强化学习训练的集群稳定性与有效利用率。",
          "跟踪国产开源旗舰在复杂编码与长程 Agent 任务上的代差变化，以及阿里云、火山引擎企业 Agent 的真实付费增速。"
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
    "previewFigureIndices": [
      0,
      1
    ]
  },
  {
    "id": "b8",
    "code": "B8",
    "cluster": "高价值播客",
    "publishDate": "2026-11-27",
    "org": "11 月精选一线访谈 · 6 期",
    "reportTitle": "Odd Lots · Sourcery · 20VC · Tape Out · Latent Space",
    "title": "11 月高价值播客观点索引",
    "quote": "本期六场一线科学家与产业负责人对话集中指向同一条主线：芯片能效架构革新、高质量训练数据稀缺、GPU 租金背后的供给约束，以及中美算力竞争中的系统工程瓶颈。",
    "editorNote": "以下 6 期节目均来自本月已入库的一手访谈整理，涵盖芯片新范式、训练数据供应链、算力定价机制与中国半导体政策五大主题，点击标题可直达官方音视频页。",
    "contentType": "podcast-index",
    "episodes": [
      {
        "show": "Tape Out (SemiAnalysis)",
        "date": "2026-11-24",
        "title": "Naveen Rao 谈一台试图超越生物能效的下一代芯片",
        "guests": "Naveen Rao (Unconventional AI 创始人，原 Nervana、MosaicML)",
        "url": "https://www.youtube.com/watch?v=FBtUWwlaBoY",
        "takeaways": [
          "Naveen Rao 认为全球计算已首次撞上能源硬约束，未来 AI 芯片核心指标不再是峰值算力而是“每 token 焦耳”，存算分离的传统通用架构越来越不划算。",
          "他分享通过稀疏性、局部性设计及数模融合思路，探索将通用模型蒸馏到专用低能耗硬件的新路径（尚处实验与快速流片验证阶段）。"
        ]
      },
      {
        "show": "Latent Space",
        "date": "2026-11-27",
        "title": "一线揭秘：前沿大模型实验室如何采购与定价训练数据",
        "guests": "Gabe Greenberg (G2i 创始人兼 CEO)",
        "url": "https://www.youtube.com/watch?v=lCtMq8jegvo",
        "takeaways": [
          "Gabe Greenberg 还原前沿实验室采购数据的真实节奏：跳过传统长周期招标直接启动数百万美元试点，按行业专家平均处理时长计价。",
          "新需求正从常规人工标注转向构建强化学习任务环境，甚至直接收购传统企业与停运创业公司的原始业务档案数据。"
        ]
      },
      {
        "show": "Bloomberg Odd Lots",
        "date": "2026-11-21",
        "title": "AI 如何倒逼中国重塑半导体与算力产业政策",
        "guests": "Kyle Chan (Brookings 研究员)",
        "url": "https://omny.fm/shows/odd-lots/how-ai-is-forcing-china-to-reshape-industrial-policy",
        "takeaways": [
          "Kyle Chan 拆解国产 AI 芯片追赶英伟达时卡在先进晶圆产能、光刻设备与高带宽内存（HBM）的具体物理瓶颈。",
          "指出国内模型企业追求短期最强训练算力与政策追求供应链自主之间的现实张力，系统级超节点互联成为关键突围方向。"
        ]
      },
      {
        "show": "Bloomberg Odd Lots",
        "date": "2026-11-19",
        "title": "人工智能最被看好的那张 GPU 租金图有什么问题？",
        "guests": "Stanley Lee (Liquid Compute CPO)、Paul Kedrosky",
        "url": "https://omny.fm/shows/odd-lots/this-is-the-problem-with-ais-most-bullish-chart",
        "takeaways": [
          "两位嘉宾拆解 GPU 租金上涨图：即期租卡价格偏高并不单纯代表终端算力需求暴涨，很大一部分源于租户拿不到长期融资而被迫涌向短期现货市场。",
          "强调判断算力周期真伪的终极指标仍是终端 AI 应用创造的真实生产力收入，而非中游租卡价格的短期波动。"
        ]
      },
      {
        "show": "20VC",
        "date": "2026-11-21",
        "title": "算力现状：Ornn 谈 GPU 基准定价与新兴算力云格局",
        "guests": "Kush Bavaria (Ornn 联合创始人兼 CEO)",
        "url": "https://www.youtube.com/watch?v=3ZkDiDrxDeY",
        "takeaways": [
          "Kush Bavaria 介绍如何将 GPU 小时构建为类似原油的标准化定价基准，帮助算力提供方与模型实验室对冲芯片快速换代带来的价格波动。",
          "分析新兴算力云在显卡折旧周期缩短背景下的经营压力，认为标准化算力基准与二级转租市场将加速算力基础设施成熟。"
        ]
      },
      {
        "show": "Sourcery",
        "date": "2026-11-20",
        "title": "Altimeter 看前沿实验室技术周期与算力基建位置",
        "guests": "Apoorv Agrawal (Altimeter)",
        "url": "https://podcasters.spotify.com/pod/show/sourcery/episodes/Anthropics-2T-IPO-Altimeters-Apoorv-Agrawal-on-OpenAI--SpaceX--Google-e3sfj1o",
        "takeaways": [
          "Apoorv Agrawal 沿“先芯片、后基础设施、再应用”的历史技术超级周期，判断当前 AI 基建投入仍处前半程，企业级 Agent 商业化才刚起步。",
          "认为头部实验室在多芯片调度、高客户留存与持续模型迭代上正形成极难复制的综合技术壁垒。"
        ]
      }
    ],
    "sources": [
      {
        "label": "SemiAnalysis Tape Out",
        "url": "https://www.youtube.com/watch?v=FBtUWwlaBoY"
      },
      {
        "label": "Latent Space",
        "url": "https://latent.space/p/inside_the_ai_training_data_market_gabe_greenberg_g2i/"
      },
      {
        "label": "Bloomberg Odd Lots",
        "url": "https://www.bloomberg.com/oddlots"
      },
      {
        "label": "20VC (YouTube)",
        "url": "https://www.youtube.com/watch?v=3ZkDiDrxDeY"
      }
    ],
    "chinaContextTitle": "本期一线访谈对国内产业的共性启示",
    "chinaContext": [
      {
        "label": "算力扩建进入电力、资金与推理能效三重约束期",
        "points": [
          "未来两年制约 AI 扩张的核心不再只是芯片流片，而是电网并网周期、上游数据中心融资成本与单位 Token 能效。",
          "国内在物理供电确定性上具备优势，但需同步加快国产推理集群能效与异构软件栈优化。"
        ]
      },
      {
        "label": "软件价值从界面交互彻底迁往专有上下文与结果执行",
        "points": [
          "仅停留在信息展示或浅层问答的软件正快速被基础模型吞噬。",
          "国内应用团队需聚焦沉淀企业专有上下文、打通权限审批并对最终业务结果负责的代理系统。"
        ]
      },
      {
        "label": "中美竞争正演变为系统工程与产业反馈速度的全栈赛跑",
        "points": [
          "外部算力管制虽在短期内拉高高端训练集群获取门槛，但并非唯一决定变量。",
          "开源生态、算法与系统级极致优化，以及国内制造业、生物医药与超级 App 场景的快速反馈，仍是长期核心抓手。"
        ]
      }
    ]
  }
];
