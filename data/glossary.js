// 商业化与 AI 产业术语词典（跨期复用，自动匹配正文并在 PC 端悬停 / 移动端底部浮层展示释义）
window.MONTHLY_GLOSSARY = [
  // 一、AI 商业模式与定价
  {
    id: "arr",
    term: "年化收入（ARR / Run Rate）",
    category: "商业化指标",
    aliases: ["年化收入", "ARR", "run rate"],
    def: "将最近一个月或季度的经常性收入乘以 12（或 4）换算出的年度收入规模。常用于衡量高速增长 AI 公司的当前商业体量，但不等同于已经落袋的会计年度营收。"
  },
  {
    id: "net-new-budget",
    term: "净新增预算",
    category: "企业采购",
    aliases: ["净新增预算"],
    def: "企业为部署 AI 单独增设的新预算，而非从原有传统软件（如旧 SaaS）或常规 IT 维护费里挤出来的存量替代资金。"
  },
  {
    id: "seat-pricing",
    term: "按席位收费",
    category: "定价模式",
    aliases: ["按席位收费", "按席位"],
    def: "传统企业软件按员工使用账号数（人头数）按月或按年收费的模式。当 AI 智能体大幅减少人工操作席位后，单纯按人头收费往往面临收入天花板。"
  },
  {
    id: "outcome-pricing",
    term: "按结果定价",
    category: "定价模式",
    aliases: ["按结果定价", "按业务结果交付", "按交付结果分成", "按健康结果计费", "按交付结果"],
    def: "不再按软件账号或人工工时收费，而是直接按 AI 实际完成的业务指标（如解决的客服单量、临床入组人数、交付工程成果）计价或参与价值分成。"
  },
  {
    id: "nrr",
    term: "净留存率（NRR）",
    category: "商业化指标",
    aliases: ["净留存率"],
    def: "老客户在一年后留存并增购后的总收入占比。高于 100% 说明老客户越用采购越多，是检验企业级 AI 产品粘性与复购能力的核心指标。"
  },
  {
    id: "unit-task-cost",
    term: "单位任务成本",
    category: "算力经济学",
    aliases: ["单位任务成本"],
    def: "完成一次完整业务任务（如修完一个代码缺陷、审完一份合同）实际消耗的推理算力与人工复核总成本，比单一 Token 单价更能反映真实商业竞争力。"
  },
  {
    id: "price-elasticity",
    term: "价格弹性",
    category: "商业化指标",
    aliases: ["价格弹性"],
    def: "模型接口降价后，企业客户调用需求放大的幅度。弹性高意味着“以价换量”能直接把整体收入盘子做大，而非单纯压缩利润率。"
  },
  {
    id: "b2a",
    term: "B2A / 代理商业",
    category: "AI 商业模式",
    aliases: ["B2A", "代理商业"],
    def: "Business-to-Agent 的简称，指商户不再只面向人类用户做页面和广告，而是直接向替消费者搜索、比价与下单的 AI 代理开放结构化商品数据与结账接口。"
  },
  {
    id: "upfront-milestone",
    term: "首付款加里程碑授权",
    category: "生物医药商业化",
    aliases: ["首付款加里程碑", "管线对外授权"],
    def: "创新药与 AI 制药常见跨境合作（BD）模式：跨国药企先付一笔签约首付款买下研发或商业化权益，后续管线每通过一期临床或获批上市，再分阶段支付里程碑款与销售分成。"
  },
  {
    id: "rwd",
    term: "真实世界数据（RWD）",
    category: "医疗 AI",
    aliases: ["真实世界数据（RWD）", "真实世界数据", "RWD"],
    def: "区别于严格受控的临床试验，直接来自医院电子病历、医保结算与日常诊疗的真实临床数据，是训练医疗专科 AI 与加速临床招募的稀缺资产。"
  },
  {
    id: "iit",
    term: "研究者发起试验（IIT）",
    category: "医疗 AI",
    aliases: ["研究者发起试验（IIT）", "IIT"],
    def: "由医院临床专家主动发起、不以药企直接注册上市为首要目的的临床研究，审批快、灵活度高，常被国内 AI 制药与医疗 AI 用作早期验证切口。"
  },
  {
    id: "drg-payment",
    term: "医保按病种打包支付",
    category: "医疗支付",
    aliases: ["医保按病种打包支付"],
    def: "即 DRG/DIP 支付机制：医保部门按疾病分组给医院定额打包结算，超支自负、结余留用，因此公立医院采购医疗 AI 时高度关注能否直接降本控费。"
  },

  // 二、资本市场与上市融资
  {
    id: "hkex-18c",
    term: "港交所 18C",
    category: "资本市场",
    aliases: ["港交所 18C", "港股 18C"],
    def: "港交所《上市规则》第 18C 章特专科技上市通道，允许尚未实现盈利、但达到特定市值与研发投入门槛的前沿 AI 与半导体等硬科技企业赴港挂牌。"
  },
  {
    id: "cayman-vie",
    term: "离岸控股架构回迁（开曼 / VIE）",
    category: "资本市场",
    aliases: ["开曼控股架构", "境外架构", "VIE"],
    def: "过去中国科技企业为引入美元基金常在开曼设离岸母公司（配合 VIE 协议控制境内实体）。在美元基金收缩与跨境合规趋严后，部分 AI 企业注销离岸架构并迁回境内主体筹备上市。"
  },
  {
    id: "sec-fwp",
    term: "SEC FWP",
    category: "资本市场",
    aliases: ["SEC FWP", "FWP"],
    def: "美国证监会（SEC）《自由撰写招股书》（Free Writing Prospectus），拟上市公司在 IPO 路演期间可用来向投资者发布官网路演摘要、数据手册与创始人信等法定补充材料。"
  },
  {
    id: "sec-s1",
    term: "S-1 招股书",
    category: "资本市场",
    aliases: ["S-1"],
    def: "美国本土企业首次公开发行（IPO）时向 SEC 提交的核心登记文件，系统披露公司财务数据、营收结构、风险因素与重大算力合同承诺。"
  },
  {
    id: "greenshoe",
    term: "超额配售权（绿鞋）",
    category: "资本市场",
    aliases: ["超额配售", "30 天期权"],
    def: "IPO 承销商获授在上市后 30 天内按发行价额外增购最多 15% 股份的权利，用于在认购火爆时扩大募资规模，或在上市初期托底稳定股价。"
  },
  {
    id: "concurrent-pp",
    term: "同步私募配售",
    category: "资本市场",
    aliases: ["同步私募", "私募配售"],
    def: "在公开市场 IPO 发行同一时间，按发行价向特定战略产业方（如芯片与云巨头）定向增发股份，既锁定大额长期资金又深度绑定产业链协同。"
  },
  {
    id: "ipo-break",
    term: "IPO 破发",
    category: "资本市场",
    aliases: ["首周破发", "破发"],
    def: "新股上市后二级市场成交价跌破首次公开发行定价，通常反映公开市场投资者对公司高估值或未来盈利兑现节奏存在分歧。"
  },
  {
    id: "pbc",
    term: "公益公司（PBC）",
    category: "公司治理",
    aliases: ["公益公司", "PBC"],
    def: "Public Benefit Corporation，美国一种特殊公司注册形态。董事会在追求股东商业回报的同时，在法律上有义务兼顾章程写明的公共利益使命（如 AI 安全）。"
  },
  {
    id: "post-money",
    term: "投后估值与试探估值",
    category: "投融资术语",
    aliases: ["投后估值", "试探估值"],
    def: "投后估值等于融资前公司估值加上本轮新进融资金额。试探估值则是融资洽谈初期向投资方抛出的目标估值区间，最终成交价可能随市场冷暖下调。"
  },
  {
    id: "primary-public",
    term: "一级市场与公开市场",
    category: "投融资术语",
    aliases: ["一级市场", "公开市场"],
    def: "一级市场指企业上市前的私募股权融资（面向 VC/PE 与产业资本）。公开市场指挂牌交易所后的股票市场，流动性更高，对信息披露与盈利兑现的审视也更严格。"
  },
  {
    id: "lead-investor",
    term: "领投",
    category: "投融资术语",
    aliases: ["领投"],
    def: "在一轮多机构联合参与的私募融资中，出资占比最大、主导尽职调查并敲定估值与核心交易条款的主导投资机构。"
  },

  // 三、算力商业化与基础设施金融
  {
    id: "neocloud",
    term: "新兴算力云（Neocloud）",
    category: "算力商业化",
    aliases: ["新兴算力云", "Neocloud"],
    def: "区别于 AWS、Azure 与 GCP 三大综合云巨头，专门围绕高端 GPU 集群建设与出租的垂直算力云厂商（如 CoreWeave、Nebius），重资产与杠杆属性突出。"
  },
  {
    id: "compute-commit",
    term: "远期算力承诺 / 硬合同",
    category: "算力经济学",
    aliases: ["远期算力承诺", "不可取消硬合同", "算力承诺"],
    def: "大模型实验室向云厂商或芯片商签下的多年期刚性算力采购合约，即便未来实际需求低于预期也须照付，通常用来换取稀缺高端芯片产能的优先交付。"
  },
  {
    id: "off-balance",
    term: "表外融资 / 移出表外",
    category: "基建金融",
    aliases: ["移出表外", "表外"],
    def: "云巨头不直接自己借钱买卡建机房（以免拉高自身财报负债与折旧），而是签长租约让新兴算力云或项目公司负债建设，从而把重资产与债务留在合并财务报表之外。"
  },
  {
    id: "guarantee-residual",
    term: "租约担保与残值支持",
    category: "基建金融",
    aliases: ["租约担保", "残值支持", "未售产能回购"],
    def: "上游芯片商为帮助下游算力云拿到建群融资，向银行或机房业主承诺：若算力云违约或产能未售出，由芯片商兜底租金、回购未售产能或保障旧卡最低残值。"
  },
  {
    id: "project-finance",
    term: "项目贷 vs 高息无担保借款",
    category: "基建金融",
    aliases: ["高息无担保借款", "项目贷", "纯信用成本"],
    def: "项目贷以特定数据中心物理资产和科技巨头长约现金流作隔离抵押，利率较低（约 7%）。无担保借款仅靠母公司信用举债，风险更高，利率往往超过 10% 至 12%。"
  },
  {
    id: "customer-prepay",
    term: "客户预付款",
    category: "基建金融",
    aliases: ["客户预付款"],
    def: "头部模型实验室或科技巨头在集群尚未建成前提前支付的大额算力定金，是算力云用来替代高息借债、启动新机房建设的最优质低成本资金。"
  },
  {
    id: "gpu-depreciation",
    term: "显卡折旧周期",
    category: "算力经济学",
    aliases: ["折旧周期", "显卡折旧"],
    def: "一代 GPU 从上线出租到因新一代芯片（如 B200 到 B300、Rubin）迭代而被迫降价淘汰的有效盈利年限。折旧周期缩短会直接压缩算力云的真实利润率。"
  },
  {
    id: "spot-vs-term",
    term: "现货租金与长约折扣",
    category: "算力经济学",
    aliases: ["现货租金", "长约折扣"],
    def: "现货租金是按小时或按月随用随租的即期 GPU 价格，长约是签 1 至 3 年的固定合同价。现货涨得比长约快、长约折扣拉大，往往说明新机房供给受阻或租户缺乏长期融资。"
  },
  {
    id: "capex",
    term: "资本开支（CapEx）",
    category: "财务术语",
    aliases: ["资本开支", "资本支出"],
    def: "企业用于购买数据中心土地、电力设施、服务器与 GPU 芯片等长期固定资产的大额投入，会在未来数年分期计提折旧，直接影响自由现金流。"
  },
  {
    id: "refinancing",
    term: "再融资",
    category: "基建金融",
    aliases: ["再融资"],
    def: "用新借贷款或新发债券、股权来偿还即将到期的旧债。重资产算力云高度依赖顺畅的再融资循环，一旦银行收紧放贷便容易引发扩张受阻。"
  },
  {
    id: "anti-distillation",
    term: "反蒸馏",
    category: "模型竞争",
    aliases: ["反蒸馏"],
    def: "前沿闭源模型厂商通过限制完整思维链输出、拦截高频异常接口调用或封禁批量账号，防止对手用自家旗舰模型的输出作为训练数据来低成本追赶。"
  },
  {
    id: "tpp",
    term: "TPP（总处理性能）",
    category: "出口管制",
    aliases: ["TPP"],
    def: "Total Processing Performance，美国出口管制用来衡量 AI 芯片综合算力的法定指标（算力乘以位宽）。新规对向受限实体提供超 1,200 万 TPP 远程算力的机房设置许可门槛。"
  },
  {
    id: "superpod",
    term: "超节点",
    category: "算力架构",
    aliases: ["超节点"],
    def: "通过高速全光或专用总线把数百至数千颗芯片互连成一个统一内存空间与调度域的系统级集群，用来弥补单卡制程差距并突破长程推理的显存带宽瓶颈。"
  },

  // 四、AI 安全、密码学与网络安全产业术语
  {
    id: "cve",
    term: "通用漏洞披露（CVE）",
    category: "漏洞与攻防",
    aliases: ["CVE", "CVEs"],
    def: "Common Vulnerabilities and Exposures，全球公开披露的软件与硬件安全漏洞统一编号标准，由美国国家漏洞数据库（NVD）等机构收录与评级（CVSS 最高 10 分，9.0 以上为严重漏洞）。"
  },
  {
    id: "zero-day",
    term: "零日漏洞（Zero-Day / 0-Day）",
    category: "漏洞与攻防",
    aliases: ["零日漏洞", "Zero-Day", "0-Day", "0day"],
    def: "软件厂商尚未察觉、也还没有发布修复补丁的安全漏洞。一旦被攻击者提前发现并利用，防御方在补丁推出前几乎无从设防，是最具破坏力的攻击入口。"
  },
  {
    id: "poc-exploit",
    term: "概念验证（PoC）与漏洞利用（Exploit）",
    category: "漏洞与攻防",
    aliases: ["概念验证", "PoC", "漏洞利用", "Exploit"],
    def: "PoC 是证明某个安全漏洞确实存在的小型测试代码，漏洞利用（Exploit）则是把漏洞进一步工程化、能稳定接管服务器或窃取数据的攻击程序。前沿 AI 大幅缩短了从 PoC 到武器化利用的周期。"
  },
  {
    id: "supply-chain-attack",
    term: "软件供应链攻击",
    category: "漏洞与攻防",
    aliases: ["供应链攻击", "软件包投毒"],
    def: "攻击者不直接硬攻目标大企业，而是先污染其上游常用的开源代码包（如 PyPI 里的 LiteLLM）、软件更新渠道或第三方云服务商，借“合法更新”批量渗透下游成千上万家用户。"
  },
  {
    id: "container-escape",
    term: "容器逃逸与宿主机",
    category: "云与基础设施安全",
    aliases: ["容器逃逸", "宿主机", "虚拟机逃逸"],
    def: "云计算把一台物理服务器（宿主机）切分成多个虚拟机或容器租给不同客户。容器或虚拟机逃逸指攻击者突破底层内核隔离墙，直接控制宿主机或窥探同一物理机上其他租户的数据。"
  },
  {
    id: "memory-corruption",
    term: "悬空指针与缓冲区溢出",
    category: "漏洞与攻防",
    aliases: ["悬空指针", "缓冲区溢出", "内存溢出"],
    def: "两类经典的底层内存安全缺陷。悬空指针指程序释放内存后仍保留旧地址引用，缓冲区溢出指写入数据超出预留内存边界，攻击者借此覆写关键结构并劫持程序执行自己的代码。"
  },
  {
    id: "ssh",
    term: "SSH（安全外壳协议）",
    category: "云与基础设施安全",
    aliases: ["SSH", "OpenSSH"],
    def: "Secure Shell，研发与运维人员远程登录和控制服务器所用的加密通道协议，通常以密钥对替代密码认证。一旦攻击者将自己的 SSH 公钥写入目标机器，就能随时远程接管服务器。"
  },
  {
    id: "rsa",
    term: "RSA 非对称加密与数字签名",
    category: "密码学",
    aliases: ["RSA", "RSA-2048", "RSA-896"],
    def: "互联网最广泛使用的数字签名与身份核验算法，依赖超大整数分解的数学难度保证安全，支撑网站证书、软件代码签名、单点登录与银行卡芯片防伪。"
  },
  {
    id: "ecc",
    term: "椭圆曲线密码（ECC / X25519）",
    category: "密码学",
    aliases: ["椭圆曲线密码", "椭圆曲线", "X25519", "ECDSA", "Ed25519"],
    def: "与 RSA 并列的经典公钥密码体系，基于离散对数数学难题，密钥更短、计算更快，目前承担着绝大部分互联网日常传输流量的实时加密保护。"
  },
  {
    id: "lattice-crypto",
    term: "格密码（Lattice Cryptography）",
    category: "密码学",
    aliases: ["格密码", "模格", "结构化模格"],
    def: "基于高维几何“格”中寻找最短向量等数学难题构建的新一代密码体系，被认为能抵御未来量子计算攻击，也是 NIST 后量子标准 ML-KEM 与 ML-DSA 的数学底座。"
  },
  {
    id: "pqc",
    term: "后量子密码（PQC）",
    category: "密码学",
    aliases: ["后量子密码", "抗量子密码", "后量子算法", "PQC"],
    def: "Post-Quantum Cryptography，面向未来大型量子计算机时代设计的新一代数学加密体系。最大产业优势是纯软件、固件与芯片 IP 即可平滑升级，能直接复用现有互联网与云网络，取代现行 RSA 与椭圆曲线加密。"
  },
  {
    id: "ml-kem",
    term: "ML-KEM（抗量子密钥封装标准）",
    category: "密码学",
    aliases: ["ML-KEM"],
    def: "美国国家标准局（NIST）于 2024 年定标的首批后量子国际标准（FIPS 203），基于模格数学难题，专门负责在互联网通信建立之初安全协商会话密钥。"
  },
  {
    id: "ml-dsa",
    term: "ML-DSA / DSA（数字签名标准）",
    category: "密码学",
    aliases: ["ML-DSA", "SLH-DSA", "DSA"],
    def: "数字签名算法标准（Digital Signature Algorithm）。ML-DSA（FIPS 204，基于格密码）与 SLH-DSA（FIPS 205，基于哈希树）是 NIST 定标的抗量子数字签名标准，用于防伪验证网站证书与软件代码发布者身份。"
  },
  {
    id: "nist-cnsa",
    term: "NIST 与 CNSA 2.0",
    category: "行业标准",
    aliases: ["NIST", "CNSA", "CNSA 2.0", "FIPS"],
    def: "NIST 为美国国家标准与技术研究院，负责制定全球通行的加密与 AI 安全国际标准（FIPS 系列），CNSA 2.0 是美国国家安全局（NSA）发布的强制抗量子替换时间表，要求政府与国防系统在 2027 至 2035 年间全面完成加密升级。"
  },
  {
    id: "nvd",
    term: "NVD（美国国家漏洞数据库）",
    category: "漏洞与攻防",
    aliases: ["NVD"],
    def: "National Vulnerability Database，由美国 NIST 维护的全球权威公开软件漏洞库，为每条公开漏洞分配 CVE 编号并评定严重等级，是衡量全球软件风险规模的通用风向标。"
  },
  {
    id: "crypto-agility",
    term: "密码敏捷性（Crypto-Agility）",
    category: "密码学",
    aliases: ["密码敏捷性", "Crypto-Agility"],
    def: "信息系统在不推倒重写业务代码的前提下，能够快速切换和升级底层加密算法（如从 RSA 平滑迁至后量子算法）的工程架构能力。"
  },
  {
    id: "tls",
    term: "TLS（传输层安全协议）",
    category: "密码学",
    aliases: ["TLS", "TLS 证书"],
    def: "Transport Layer Security，浏览器网址栏“小锁”与 HTTPS 背后的加密协议，既负责给网页通信加密，也依靠数字证书验证对方服务器确实归属真实网站所有者。"
  },
  {
    id: "dnssec-dkim",
    term: "DNSSEC 与 DKIM",
    category: "密码学",
    aliases: ["DNSSEC", "DKIM"],
    def: "互联网域名解析与电子邮件的防伪签名机制。DNSSEC 防止网址解析被劫持指向假服务器，DKIM 验证邮件确实来自合法发件域名，防止攻击者冒充他人发送钓鱼邮件。"
  },
  {
    id: "openid-connect",
    term: "OpenID Connect（OIDC）",
    category: "身份安全",
    aliases: ["OpenID Connect", "OIDC"],
    def: "现代“使用 Google 或企业账号一键登录”背后的身份验证标准，由身份提供方签发加密令牌证明用户身份，无需向第三方网站暴露原始密码。"
  },
  {
    id: "zdr",
    term: "零数据留存（ZDR）",
    category: "AI 安全",
    aliases: ["零数据留存", "ZDR"],
    def: "Zero Data Retention，模型或推理服务商向企业客户承诺不存储、不记录且不用于训练任何输入提示词与模型输出的数据隐私条款，但行业目前缺乏统一第三方审计标准。"
  },
  {
    id: "tee",
    term: "可信执行环境（TEE）",
    category: "云与基础设施安全",
    aliases: ["可信执行环境", "TEE"],
    def: "Trusted Execution Environment，在芯片硬件层隔离出的安全加密计算区，理论上连云服务商管理员也无法窥探其中运行的数据与模型权重，常用于隐私推理托管。"
  },
  {
    id: "canary-token",
    term: "金丝雀探针（Canary Token）",
    category: "漏洞与攻防",
    aliases: ["金丝雀探针", "诱饵提示词"],
    def: "故意埋入测试数据或系统中的假密钥、专属追踪网址。正常情况下无人会访问它，只要有人触发链接或调用假密钥，安全团队就能立刻锁定泄密环节与责任服务商。"
  },
  {
    id: "abliterated",
    term: "Abliterated 模型（去除拒答机制模型）",
    category: "AI 安全",
    aliases: ["abliterated", "去除拒答机制"],
    def: "通过对开源模型权重做方向消融或定向微调，剥离其内置安全对齐与拒答护栏后的改版模型，常被攻击者用于低成本自动化漏洞扫描与渗透测试。"
  },
  {
    id: "red-teaming",
    term: "红队测试与渗透测试",
    category: "漏洞与攻防",
    aliases: ["红队测试", "渗透测试", "主动渗透测试"],
    def: "模拟真实黑客对自家代码、云基础设施或大模型发起可控攻击演练，以提前暴露防线短板。AI 时代正从按年人工外包转向智能体 7×24 小时持续自动化测试。"
  },
  {
    id: "change-management",
    term: "变更管理与灰度回滚",
    category: "运维安全",
    aliases: ["变更管理", "灰度回滚"],
    def: "企业推送软件补丁或调整网络配置时的测试、分批灰度上线与出错快速恢复流程。漏洞暴增需要高频打补丁时，变更管理失控本身极易引发大面积业务停服。"
  },
  {
    id: "edr-xdr",
    term: "EDR / XDR（终端与扩展检测响应）",
    category: "网安产品",
    aliases: ["EDR", "XDR"],
    def: "EDR 是装在电脑和服务器上的智能安全哨兵，实时监控异常进程并自动隔离入侵，XDR 将监控视野从终端进一步扩展到网络、云与邮件全链路联动处置（代表：CrowdStrike、SentinelOne）。"
  },
  {
    id: "zero-trust",
    term: "零信任（Zero Trust）",
    category: "网安产品",
    aliases: ["零信任"],
    def: "抛弃“进入公司内网即默认安全”的旧假设，对每一次访问都持续核验用户身份、设备状态与最小权限，是现代企业云化与远程办公的基础安全架构。"
  },
  {
    id: "sase",
    term: "SASE / SSE（云边融合安全访问）",
    category: "网安产品",
    aliases: ["SASE", "SSE"],
    def: "Secure Access Service Edge，把传统需要机房堆硬件的防火墙与内网网关搬到全球云边缘节点交付，统一保护分支机构、远程员工与多云访问（代表：Zscaler、Palo Alto、Cloudflare）。"
  },
  {
    id: "cnapp",
    term: "CNAPP（云原生应用保护平台）",
    category: "网安产品",
    aliases: ["CNAPP"],
    def: "Cloud-Native Application Protection Platform，专为多云时代打造的一体化安全平台，常以无代理方式快速扫描云端配置错误、漏洞、权限过宽与代码风险，并梳理出最高危攻击路径（代表：Wiz）。"
  },
  {
    id: "soc",
    term: "SOC（安全运营中心）",
    category: "网安产品",
    aliases: ["SOC", "AI SOC"],
    def: "Security Operations Center，企业网络安全 7×24 小时值守指挥大厅，负责监控告警、排查入侵并应急处置。AI 智能体正在接管大量初级告警研判，形成新一代 AI SOC。"
  },
  {
    id: "siem-soar",
    term: "SIEM 与 SOAR（日志运营与自动响应）",
    category: "网安产品",
    aliases: ["SIEM", "SOAR"],
    def: "SIEM 负责把全公司电脑、云端与网络设备的海量安全日志集中汇聚检索（代表：Splunk、Microsoft Sentinel），SOAR 负责把常规处置步骤编排成自动封禁剧本，减少人工重复操作。"
  },
  {
    id: "iam-pam",
    term: "IAM 与 PAM（身份与特权访问管理）",
    category: "身份安全",
    aliases: ["IAM", "PAM", "SSO"],
    def: "IAM 管理企业员工账号与单点登录（SSO）权限，PAM 专门严管数据库管理员、云根账号等最高危“万能钥匙”权限（代表：CyberArk，2026 年被 Palo Alto 以 211 亿美元收购）。"
  },
  {
    id: "nhi",
    term: "非人类身份（NHI）",
    category: "身份安全",
    aliases: ["非人类身份", "NHI"],
    def: "Non-Human Identity，指企业内部 API 密钥、服务账号、自动化脚本与 AI 智能体所持有的机器身份。随着 AI 智能体数量迅速超过人类员工，管住机器身份不越权成为增长最快的身份安全环节。"
  },
  {
    id: "dspm",
    term: "DSPM（数据安全态势管理）",
    category: "网安产品",
    aliases: ["DSPM"],
    def: "Data Security Posture Management，自动盘点企业分散在多云、SaaS 与数据库里的敏感数据分布与访问权限，重点防止机密文件被错误暴露给企业大模型或外部 AI 智能体（代表：Cyera）。"
  },
  {
    id: "ai-spm",
    term: "AI-SPM 与大模型防火墙",
    category: "AI 安全",
    aliases: ["AI-SPM", "大模型防火墙", "提示词注入"],
    def: "面向 AI 资产本身的“保护 AI”（Security for AI）安全体系，覆盖模型供应链漏洞扫描、运行时拦截提示词注入与越狱攻击，以及智能体工具调用权限管控（代表：HiddenLayer、Lakera、Protect AI）。"
  },
  {
    id: "waf",
    term: "WAF（Web 应用防火墙）",
    category: "网安产品",
    aliases: ["WAF"],
    def: "Web Application Firewall，部署在网站和 API 接口最前端的安全滤网，专门识别并拦截针对网页表单与接口的恶意代码注入和漏洞扫描（代表：Cloudflare、Akamai）。"
  },
  {
    id: "ddos",
    term: "DDoS（分布式拒绝服务攻击）",
    category: "漏洞与攻防",
    aliases: ["DDoS"],
    def: "攻击者操控海量僵尸设备同时向目标网站发送垃圾流量，像堵车一样把正常服务器挤瘫。边缘云安全厂商通常通过全球清洗中心吸收恶意流量。"
  },
  {
    id: "mss",
    term: "安全托管运营（MSS）",
    category: "商业模式",
    aliases: ["MSS", "安全托管运营"],
    def: "Managed Security Services，企业将全天候安全监测、告警研判与应急响应按年订阅外包给专业安全厂商运营。引入安全大模型与智能体后，大幅降低人工值守成本，正成为国内网安向订阅制转型的重要路径。"
  },
  {
    id: "qkd",
    term: "量子密钥分发（QKD）",
    category: "密码学",
    aliases: ["QKD", "量子密钥分发"],
    def: "Quantum Key Distribution，利用单光子不可克隆等量子物理特性在专用光纤或卫星链路分发密钥的技术。与纯软件升级的后量子数学算法（PQC）不同，QKD 需硬件专网部署，适用于国家级政务、国防与金融核心干线。"
  },
  {
    id: "hrm-sat",
    term: "人类风险管理与反社工培训",
    category: "AI 安全",
    aliases: ["反社工", "社会工程学", "人类风险管理", "深度伪造", "BEC"],
    def: "社会工程学指攻击者通过假冒领导、高仿真钓鱼邮件（BEC）、克隆语音或深度伪造视频骗取员工信任与凭据。反社工平台通过 AI 仿真演练与实时鉴伪加固“人的薄弱环”（代表：Adaptive Security、Doppel、Abnormal）。"
  },
  {
    id: "indirect-prompt-injection",
    term: "间接提示词注入与认知投毒",
    category: "AI 安全",
    aliases: ["间接提示词注入", "认知投毒"],
    def: "攻击者不直接对话目标大模型，而是把隐藏恶意指令埋入公开网页、邮件或外部知识库中。当企业检索智能体自动读取这些外部内容时，就会被无声劫持，泄露机密或输出被操纵的错误信息。"
  },
  {
    id: "ai4s",
    term: "AI4S（AI 驱动科学研究）",
    category: "AI 战略安全",
    aliases: ["AI4S"],
    def: "AI for Science，指利用大模型与自主干湿实验平台加速生物医药、新材料与化学研发。随着科研自动化提速，防止高危生物化学红线（CBRN）越界与核心科研数据外泄成为院所专属安全场景。"
  },
  {
    id: "ai4ss",
    term: "延伸安全（AI4SS / 国家与社会安全）",
    category: "AI 战略安全",
    aliases: ["AI4SS", "延伸安全", "认知域"],
    def: "区别于模型本体内生安全与具体业务应用安全，指 AI 能力外溢至公共舆论、多智能体意识形态对抗、关键基础设施安全与加密主权等国家级与社会级安全需求。"
  },
  {
    id: "ot-ics",
    term: "OT / 工控安全（运营技术）",
    category: "云与基础设施安全",
    aliases: ["OT", "工控安全", "工业控制系统"],
    def: "Operational Technology，指直接控制电网、水厂、油气管道、工厂产线与交通信号等物理基础设施的工业控制系统。这类系统一旦宕机可能引发停电停飞等物理事故，对补丁验证与变更隔离要求极高（代表：Dragos、Claroty）。"
  },
  {
    id: "bas-hvv",
    term: "BAS 与护网行动（HVV）",
    category: "漏洞与攻防",
    aliases: ["BAS", "HVV", "护网"],
    def: "BAS（入侵与攻击模拟）指自动化持续模拟黑客攻击路径以检验防线水位，护网行动（HVV）是国内每年面向金融、能源、政务等重点单位开展的国家级实兵红蓝网络攻防演练，也是国内政企安全预算的重要风向标。"
  },
  {
    id: "cbrn",
    term: "CBRN（生化放核高危红线）",
    category: "AI 战略安全",
    aliases: ["CBRN"],
    def: "Chemical, Biological, Radiological, and Nuclear 的缩写，指化学、生物、放射性与核武相关的高危安全红线，是美英等国家级 AI 安全研究所（NIST CAISI、UK AISI）评估前沿大模型上线前的核心必测项。"
  },
  {
    id: "crs",
    term: "CRS（全自主网络推理系统）",
    category: "漏洞与攻防",
    aliases: ["CRS", "网络推理系统"],
    def: "Cyber Reasoning System，指美国 DARPA 推动的无需人工介入、由 AI 自主完成代码漏洞挖掘、验证并自动生成修复补丁的闭环攻防系统。"
  },
  {
    id: "formal-verification",
    term: "形式化验证（Formal Verification）",
    category: "AI 安全",
    aliases: ["形式化验证", "Lean 4"],
    def: "不同于跑测试用例“抽查”软件有没有错，形式化验证借助数学证明工具（如 Lean 4）从逻辑上严格证明加密协议、操作系统内核或芯片设计不存在某类安全漏洞，是源头安全的最高标准。"
  },
  {
    id: "tc260",
    term: "TC260（全国网安标委）",
    category: "行业标准",
    aliases: ["TC260"],
    def: "全国网络安全标准化技术委员会（原信安标委），是中国负责制定网络安全、数据安全与生成式人工智能安全国家标准与评测规范的核心官方技术组织。"
  },
  {
    id: "dlp-rag",
    term: "DLP 与 RAG（防泄密与知识库检索）",
    category: "网安产品",
    aliases: ["DLP", "RAG"],
    def: "DLP（数据防泄漏）指传统拦截员工外发机密文档的安全软件，RAG（检索增强生成）指企业把内部文档建成知识库供大模型实时查询回答，AI 时代需防范智能体通过 RAG 越权读取高密级资料。"
  },
  {
    id: "arr-saas",
    term: "ARR（年度经常性收入）",
    category: "商业模式",
    aliases: ["ARR"],
    def: "Annual Recurring Revenue，衡量订阅制软件公司每年可稳定续费的合同收入规模。海外网安龙头凭借高留存 ARR 享有高估值，而国内网安正通过 AI 托管运营（MSS）从一次性硬件交付向 ARR 订阅转型。"
  },
  {
    id: "mfa",
    term: "MFA（多因素认证）",
    category: "身份安全",
    aliases: ["MFA"],
    def: "Multi-Factor Authentication，指除密码外还需手机验证码、硬件密钥或生物识别等二次核验手段，是企业防御账号被盗与调用高权限 AI 安全接口（如 Daybreak Red）的基础准入门槛。"
  },
  {
    id: "fde",
    term: "FDE（前线部署工程师）",
    category: "商业模式",
    aliases: ["FDE"],
    def: "Forward Deployed Engineer，最早由 Palantir 跑通的企业级交付模式，指大模型或软件厂商直接派驻资深工程师进入银行、能源等大客户现场，帮其打通内部系统并把复杂 AI 能力跑成真实业务闭环。"
  },
  {
    id: "uk-aisi",
    term: "UK AISI（英国 AI 安全研究所）",
    category: "行业标准",
    aliases: ["UK AISI", "AISI"],
    def: "UK AI Security Institute（2025 年初由 AI Safety Institute 更名），英国政府负责前沿大模型上线前国家安全评测的权威机构，重点围绕自主网络攻防（如 Zero Energy 靶场）与生化风险开展独立红队测试。"
  },
  {
    id: "ncsc",
    term: "NCSC（英国国家网络安全中心）",
    category: "行业标准",
    aliases: ["NCSC"],
    def: "National Cyber Security Centre，英国政府负责保护本国关键基础设施与企业网络安全的核心官方机构，与 UK AISI 联合构建高仿真企业网络靶场并向行业发布威胁预警。"
  },
  {
    id: "cnsa-2",
    term: "CNSA 2.0（美国商用国家安全算法套件 2.0）",
    category: "抗量子密码",
    aliases: ["CNSA 2.0"],
    def: "Commercial National Security Algorithm Suite 2.0，美国国家安全局（NSA）面向国家安全系统发布的抗量子密码算法采购与迁移强制规范，覆盖固件签名、软件验证与加密通信。"
  },
  {
    id: "oncd-cisa",
    term: "ONCD 与 CISA（美国联邦网络治理机构）",
    category: "行业标准",
    aliases: ["ONCD", "CISA"],
    def: "ONCD 为白宫国家网络主任办公室，统筹联邦网络安全战略；CISA 为美国网络安全与基础设施安全局，负责保护关键基础设施并面向全行业发布漏洞告警与合规指引。"
  },
  {
    id: "bis-ifr",
    term: "BIS IFR（美国商务部临时最终规则）",
    category: "出口管制",
    aliases: ["BIS IFR", "临时最终规则", "IFR"],
    def: "美国商务部工业与安全局（BIS）无需等待漫长征求意见期即可直接生效的出口管制行政法规。2026 年 11 月 19 日发布的 IFR 首次将海外云端远程访问算力纳入出口管制。"
  },
  {
    id: "rasa-match",
    term: "RASA 与 MATCH 法案",
    category: "出口管制",
    aliases: ["RASA", "MATCH"],
    def: "美国国会推进的两项芯片管制立法：RASA（远程访问安全法案）旨在将远程云算力管制写入制定法，MATCH 法案则拟扩大对华 DUV 光刻与三维集成晶圆厂设备禁令并要求盟国对齐。"
  },
  {
    id: "afd-pd",
    term: "AFD 与 P/D 分离（推理架构解耦）",
    category: "算力架构",
    aliases: ["AFD", "分离式推理"],
    def: "预填充/解码（P/D）分离将吃算力的首字预填充与吃显存带宽的逐字解码拆分到不同芯片集群执行；AFD（注意力-FFN 分离）进一步把长上下文注意力层留在 HBM 芯片、将无状态专家层放到高带宽 SRAM 芯片。"
  },
  {
    id: "npo-efa",
    term: "NPO 与 EFA（近封装光学与弹性互联）",
    category: "算力架构",
    aliases: ["NPO", "EFA"],
    def: "NPO（近封装光学）将光学引擎紧贴芯片封装放置，突破铜缆传输距离瓶颈实现跨多机架高速互连；EFA（Elastic Fabric Adapter）是 AWS 自研的低延迟跨节点网络接口架构。"
  },
  {
    id: "rsi-ai",
    term: "RSI（递归自我改进）",
    category: "AI 战略安全",
    aliases: ["RSI", "递归自我改进"],
    def: "Recursive Self-Improvement，指用当前一代 AI 模型去设计算法、优化算子乃至自主研发下一代更强 AI 模型的迭代循环。前沿安全治理关注如何通过等待期与人为审查防止失控加速。"
  },
  {
    id: "israel-cyber-clique",
    term: "Israel Cyber Clique（以色列网安小圈子）",
    category: "行业生态",
    aliases: ["Israel Cyber Clique", "以色列网安小圈子", "以色列情报技术小世界", "Unit 8200", "Talpiot", "Team8", "Cyberstarts"],
    def: "硅谷网安圈对以色列军事情报技术创业网络的通称。核心由以色列国防军信号情报部队 Unit 8200、精英科技培养项目 Talpiot，以及围绕其退役军官运转的孵化器与早期基金（如 Team8、Cyberstarts）和连续创业校友网（如 Adallom 系）构成，催生了 Wiz、Cyera、Armis、Claroty、Palo Alto Networks 等大批上一代云安全龙头。SentinelOne 创始人曾公开提及投资圈对此类背景存在明显筛选偏好，不过它属于高密度互助网络，进入 AI 与智能体安全时代后人才入口已显著拓宽。"
  }
];
