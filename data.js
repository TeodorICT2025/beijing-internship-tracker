// 北京 · AI 推理方向暑期实习目标公司 数据文件
// 说明：每天解锁 5 家（按顺序）。本文件会被每日定时任务自动追加新公司。
window.COMPANY_META = {
  startDate: "2026-12-29",
  perDay: 5,
  updatedAt: "2026-12-30",
  title: "北京 · AI 推理方向暑期实习目标公司",
  author: "为 Teodor Melega 定制",
  note: "创始人联系方式仅收录公开可核查渠道；详情与来源见每张卡片。"
};

window.COMPANY_DATA = JSON.parse(`[
  {
    "name_en": "SiliconFlow",
    "name_zh": "硅基流动（北京硅基流动科技股份有限公司）",
    "city": "北京（总部，海淀区）",
    "founded_year": "2023",
    "category": "AI 推理基础设施",
    "founders": [
      { "name": "袁进辉（Jinhui Yuan）", "title": "创始人、董事长兼 CEO", "contact": "未公开", "contact_note": "官方招聘邮箱 talent@siliconflow.cn、商务邮箱 contact@siliconflow.cn（官网/公众号公开）；清华计算机博士，师从张钹院士，曾任微软亚洲研究院主管研究员、一流科技(OneFlow)创始人" }
    ],
    "goal": "打造开放、独立的大模型词元(Token)供应平台与 AI 基础设施，通过算法、系统与硬件协同创新提供开箱即用的高性能推理服务，加速 AGI 普惠化。",
    "alignment": "硅基流动的业务核心正是 AI 推理底层基础设施——自研推理引擎 SiliconLLM、OneDiff、SGLang 生态、CUDA/Triton 算子优化、模型量化与投机采样，以及十余款芯片（含昇腾等国产芯片）的适配与低延迟高吞吐部署，与 Teodor「AI/ML 改进信号处理并在小型设备上低延迟低功耗做边缘 AI 推理」的研究兴趣几乎无缝对接。他的竞赛级 C++/Python 与强数学背景直接支撑算子/量化/投机采样等算法与系统工程；电路板设计、Arduino 时序电路、SDR 接收机与噪声滤波经历则契合公司软硬协同、异构硬件适配的方向。导师 Gene Wen 在清华的 AI 推理研究背景也能帮他快速切入该领域。",
    "fit_reasons": [
      "推理引擎/算子优化岗要求扎实的 C++/Python 底层系统能力，与 Teodor 的竞赛编程和数学金牌背景高度匹配，利于量化、投机采样、算子等算法研发",
      "公司专注低延迟高吞吐推理加速（SiliconLLM/OneDiff/SGLang），与 Teodor 小设备低延迟低功耗边缘推理的研究兴趣直接契合",
      "公司在多硬件平台（昇腾、国产芯片等十余款）做推理适配与软硬协同，正需电路板设计、Arduino、电路仿真与调试背景的复合人才",
      "2027 届校园招聘与实习通道已开启（投递 talent@siliconflow.cn），与 Teodor 2027 暑期北京实习时间点完全匹配"
    ],
    "reasoning": "硅基流动是国内领先的 AI 推理基础设施公司，2026 年连续完成多轮融资、冲刺港股 IPO，大量开放推理引擎与芯片适配岗位；其「低延迟高吞吐推理 + 异构硬件适配」方向与 Teodor 的 EE + 信号处理 + 数学竞赛 + 边缘 AI 推理兴趣高度重合。",
    "sources": [
      "https://stcn.com/article/detail/4310314.html",
      "https://www.siliconflow.cn/news/91919bed-fa3d-41d5-b473-1c4ef6afa03e",
      "https://finance.eastmoney.com/a/202609213879795630.html",
      "https://app.mokahr.com/social-recruitment/siliconflow/151750"
    ]
  },
  {
    "name_en": "Infinigence AI",
    "name_zh": "无问芯穹（上海无问芯穹智能科技股份有限公司）",
    "city": "总部上海（徐汇区），北京有研发中心（海淀区）",
    "founded_year": "2023",
    "category": "AI 推理基础设施",
    "founders": [
      { "name": "汪玉 (Yu Wang)", "title": "发起人/创始人，清华大学电子工程系长聘教授、IEEE Fellow", "contact": "未公开", "contact_note": "公司统一招聘邮箱 hr@infini-ai.com（官网『联系我们』页）" },
      { "name": "夏立雪", "title": "联合创始人兼 CEO", "contact": "未公开", "contact_note": "见官网团队介绍页及公开报道" },
      { "name": "戴国浩", "title": "联合创始人兼首席科学家", "contact": "未公开", "contact_note": "见官网团队介绍页" },
      { "name": "李伯勋", "title": "首席技术官（CTO）", "contact": "未公开", "contact_note": "见官网团队介绍页" }
    ],
    "goal": "释放无穹智能，让 AGI 触手可及——以自主式 AI 基础设施底座让 AI 成本万倍下降、普惠千行百业。",
    "alignment": "Teodor 的电气与系统工程、信号处理（SDR 接收机）、数学竞赛金牌、C++/Python 与电路板/FPGA 级软硬协同能力，正好落在无问芯穹「软硬协同 + 多元异构」的核心技术区。公司由清华电子系教授汪玉发起，本质是电子工程 × AI 推理优化的产物；其产品围绕大模型推理全链路优化（FlashDecoding++、FPGA 推理 IP FlightLLM、开源端侧全模态模型 Megrez-3B-Omni 等），与 Teodor 想做的「AI 改进信号处理 + 边缘 AI 低延迟低功耗推理」高度重合，而其竞赛数学功底在算子优化、量化剪枝与调度算法中非常受用。",
    "fit_reasons": [
      "方向契合：公司专注大模型推理优化与端侧/边缘推理（开源端侧模型 Megrez-3B-Omni、FPGA 推理 IP FlightLLM），与 Teodor 的边缘 AI 低延迟低功耗推理研究兴趣直接对口",
      "软硬协同背景：核心是「M 种模型 × N 种芯片」的软硬协同优化，正需 Teodor 的电路板设计、Arduino、硬件调试与 C++/Python 工程能力",
      "学术基因 + 数学竞赛：由清华电子系汪玉教授发起，重视算子级/算法级优化，Teodor 的数奥 4 金在量化、剪枝、调度与编译优化中极具优势",
      "北京有研发中心且招实习生：公司在海淀区设办公室，公开招募北京地区技术类实习生"
    ],
    "reasoning": "无问芯穹是清华系、以异构算力调度与 AI 推理优化为核心的头部 AI 基础设施公司，同时命中 Teodor 的电子工程+信号处理技能、数学竞赛强项与边缘 AI 推理兴趣，且北京有办公室并招实习生。",
    "sources": [
      "https://www.infinigence-ai.com/about-us.html",
      "https://www.infinigence-ai.com/contact-us.html",
      "https://www.stcn.com/article/detail/4212949.html"
    ]
  },
  {
    "name_en": "HPC-AI Technology (Colossal-AI)",
    "name_zh": "北京潞晨科技有限公司（潞晨科技 / HPCAI）",
    "city": "总部北京（大兴区），另设上海、新加坡办公室",
    "founded_year": "2021",
    "category": "AI 基础设施（大模型训练与推理加速）",
    "founders": [
      { "name": "尤洋 (Yang You)", "title": "创始人兼董事长，新加坡国立大学计算机系校长青年教授", "contact": "https://www.comp.nus.edu.sg/~youy/", "contact_note": "官网「关于我们」团队页链接的创始人个人主页（新加坡国立大学）" }
    ],
    "goal": "解放 AI 生产力，打造世界级的大模型开发、部署与应用平台，通过高效分布式训练与推理加速，帮助企业低成本落地大模型。",
    "alignment": "Teodor 的电气工程 + 信号处理 + 强数学竞赛 + C++/Python 工程能力，恰好命中潞晨科技「大模型分布式训练与推理加速」的核心：公司招聘明确把「获得过编程竞赛奖项」列为加分项，Teodor 的罗马尼亚数奥 4 金与竞赛编程正是其算子/并行优化岗位所需；他「AI/ML 改进信号处理并在小型设备低延迟低功耗运行」的兴趣，与其推理优化主线（SGLang/vLLM 调度、KV Cache、GPU Kernel 优化、低 TTFT 高吞吐）高度对口；其 Arduino、电路板与 SDR 硬件功底又契合公司「国产芯片 AI 基础设施与异构芯片适配」方向。",
    "fit_reasons": [
      "数学竞赛 + 信号处理背景契合算子/并行优化：招聘明确把编程竞赛奖项列为加分项，数奥 4 金 + C++/Python 竞赛编程正是核心能力",
      "边缘 AI 推理兴趣与「推理加速」主线直接对口：官方有「大模型推理优化实习生」岗位（Base 北京大兴区）",
      "电气/硬件功底契合国产芯片与异构硬件适配：Arduino、电路板设计与 SDR 经验在推理部署侧价值独特",
      "总部就在北京且官方明确招实习生，与 2027 暑期北京实习目标完全吻合"
    ],
    "reasoning": "潞晨科技是国内少数以「大模型分布式训练与推理加速」为内核、总部在北京且明确招实习生的 AI 基础设施公司，与 Teodor 的数学竞赛、信号处理、C++/Python 与边缘 AI 推理兴趣高度契合。",
    "sources": [
      "https://www.luchentech.com/",
      "https://www.luchentech.com/join",
      "https://www.luchentech.com/team",
      "https://www.comp.nus.edu.sg/~youy/",
      "https://cn.technode.com/post/2026-12-09/hpc-ai-tech-funding-valuation-seven-billion-yuan/"
    ]
  },
  {
    "name_en": "ModelBest",
    "name_zh": "面壁智能（北京面壁智能科技股份有限公司）",
    "city": "北京（总部，海淀区清华科技园）",
    "founded_year": "2022",
    "category": "大模型与推理（高效端侧/边缘小模型）",
    "founders": [
      { "name": "刘知远 (Zhiyuan Liu)", "title": "联合创始人、首席科学家（清华计算机系长聘教授）", "contact": "未公开", "contact_note": "招聘邮箱 career@modelbest.cn（官网公开）" },
      { "name": "李大海 (Dahai Li)", "title": "联合创始人、董事长兼 CEO", "contact": "未公开", "contact_note": "career@modelbest.cn（官网公开）" },
      { "name": "曾国洋 (Guoyang Zeng)", "title": "联合创始人、CTO（NOI 金牌、清华计算机系）", "contact": "未公开", "contact_note": "career@modelbest.cn（官网公开）" }
    ],
    "goal": "以「智周万物」为愿景，专注高效端侧大模型（MiniCPM 系列）的全栈研发、产业应用与开源生态，让大模型跑进手机、汽车、IoT、机器人等终端。",
    "alignment": "面壁智能的核心方向——高效端侧小模型与边缘 AI 推理，正好落在 Teodor 的研究与兴趣交叉点：公司专注让大模型在手机、汽车、IoT、机器人等资源受限终端上低延迟低功耗运行，与 Teodor「用 AI/ML 改进信号处理、并在小型设备上低延迟低功耗推理」的目标高度一致。他的电气工程背景（电路板设计、Arduino、电路仿真、SDR、噪声滤波）对口面壁端侧智能硬件（松果派 Pinea、AI Box、EdgeClaw Box）落地对软硬结合人才的需求；数奥 4 金的竞赛功底与 C++/Python 契合模型量化、压缩、推理优化（CPM.cu、BitCPM 三值化、密度定律）。CTO 曾国洋本人即 NOI 金牌出身，与导师 Gene Wen 的清华 AI 推理背景同源。",
    "fit_reasons": [
      "方向高度契合：面壁专注高效端侧小模型（MiniCPM）与边缘 AI 推理，正对 Teodor『小型设备上低延迟低功耗运行 AI 推理』的研究兴趣",
      "硬件+算法复合背景对口：松果派 Pinea、AI Box 等端侧硬件落地需要电路/嵌入式（Arduino、SDR）与算法结合的人才",
      "数学与底层系统能力受重视：模型量化/压缩/推理优化（CPM.cu、BitCPM）偏数学与 C++/Python，契合数学金牌与竞赛编程背景",
      "清华系学术脉络相通：CTO 曾国洋为 NOI 金牌 + 清华计算机，与导师 Gene Wen 的清华 AI 推理背景同源，易获前沿指导"
    ],
    "reasoning": "面壁智能是端侧大模型/边缘 AI 推理方向的头部独角兽（清华系，估值超 200 亿并已启动 A 股 IPO），MiniCPM「小钢炮」正是 Teodor 兴趣所在的「小模型 + 边缘推理」赛道，总部在北京清华科技园并公开招实习生。",
    "sources": [
      "https://modelbest.cn",
      "https://modelbest.cn/baike",
      "https://modelbest.cn/en"
    ]
  },
  {
    "name_en": "Horizon Robotics",
    "name_zh": "地平线（北京地平线机器人技术研发有限公司）",
    "city": "北京（总部，海淀区）",
    "founded_year": "2015",
    "category": "边缘 AI 芯片 / 智能驾驶计算方案",
    "founders": [
      { "name": "余凯 (Kai Yu)", "title": "创始人、董事长兼 CEO", "contact": "未公开", "contact_note": "公司简历投递邮箱 dream@horizon.auto（官网 careers 页）及招聘公众号「地平线招聘」" },
      { "name": "黄畅 (Chang Huang)", "title": "联合创始人、CTO、执行董事", "contact": "未公开", "contact_note": "职务见港交所招股书披露" },
      { "name": "陶斐雯 (Feiwen Tao)", "title": "联合创始人、前 COO", "contact": "未公开", "contact_note": "见港交所中期报告披露" }
    ],
    "goal": "赋能智能汽车和机器人，让人类生活更安全、更美好——以征程系列边缘 AI 芯片（BPU）为机器人时代提供算力基础设施。",
    "alignment": "地平线的核心产品（征程系列车载智能计算芯片、HSD 全场景辅助驾驶、舱驾一体及具身智能/机器人推理）与 Teodor 的背景高度契合：他的电气与系统工程训练（电路板设计、Arduino 时序电路、电路仿真）直接对应地平线芯片-硬件-算法协同落地需求；SDR 接收机项目涉及的信号处理、数学建模与噪声滤波，正是地平线感知/信号处理链的关键能力；他研究「AI/ML 改进信号处理并在小型设备低延迟低功耗运行」，与地平线「把深度神经网络放进芯片、做机器人时代大脑」的使命一致；数奥 4 金与竞赛级 C++/Python 匹配其算法/软件/推理优化的底层强度。",
    "fit_reasons": [
      "边缘 AI 推理正是地平线主业：征程系列 BPU 把深度神经网络部署到车端/机器人端，契合其低延迟低功耗推理方向",
      "信号处理 + 硬件背景对口：SDR 接收机、电路板设计与制造、Arduino 时序电路经验匹配芯片-算法-硬件协同岗位",
      "强数学与编程基础：数奥 4 金与竞赛级 C++/Python 可胜任算法、推理优化、工具链类实习",
      "公司北京设研发中心并开放面向本硕博的日常实习（城市含北京）"
    ],
    "reasoning": "地平线是中国市场领先的边缘 AI 芯片与智能驾驶计算方案公司，核心业务与 Teodor 的「边缘 AI 推理 + 信号处理 + 硬件」兴趣完全同向，北京总部提供与清华相关导师网络契合的实习机会。",
    "sources": [
      "https://www.horizon.auto/about",
      "https://www1.hkexnews.hk/listedco/listconews/sehk/2024/1024/11413066/sehk24100801099.pdf",
      "https://epaper.chinadaily.com.cn/a/202512/15/WS693f64c8a310ec22b1fd128d.html"
    ]
  },
  {
    "name_en": "Cambricon Technologies Corporation Limited",
    "name_zh": "寒武纪（中科寒武纪科技股份有限公司）",
    "city": "北京（总部，海淀区知春路）",
    "founded_year": "2016",
    "category": "AI 芯片（云边端一体、训练推理融合）",
    "founders": [
      { "name": "陈天石 (Chen Tianshi)", "title": "联合创始人、CEO（董事长/法定代表人）", "contact": "未公开", "contact_note": "校园招聘邮箱 campus@cambricon.com（官网公开）或官方公众号" },
      { "name": "陈云霁 (Chen Yunji)", "title": "联合创始人、首席科学家（中科院计算所研究员）", "contact": "未公开", "contact_note": "个人联系方式未公开，可经官网联系" }
    ],
    "goal": "让机器更好地理解和服务人类，成为持续创新的智能时代领导者。",
    "alignment": "寒武纪专注 AI 核心处理器芯片（MLU），覆盖云、边、端三端且强调训练推理融合与边缘端低功耗推理，与 Teodor「AI/ML 改进信号处理、在小型设备低延迟低功耗做边缘 AI 推理」的研究方向高度一致；其边缘端思元 220/270 芯片、软件栈（NeuWare、MagicMind）与底层算子优化需要扎实的 C++/Python 工程能力与数学建模功底，正契合他竞赛级 C++/Python、电路板设计/仿真与 4 枚国家数学奥赛金牌背景。",
    "fit_reasons": [
      "研究方向精准契合：云边端一体、训练推理融合，边缘端思元 220/270 强调低功耗低延迟推理，对应『边缘 AI 推理 + 信号处理』方向",
      "技术栈匹配：编译器、算子优化与软件栈大量使用 C++/Python，与竞赛编程和数学建模能力高度匹配",
      "硬件背景加分：公司做芯片+板卡+系统，需要电路设计与仿真、信号处理理解，SDR 项目是独特优势",
      "数学功底契合底层研发：AI 芯片的量化、算子与推理优化强依赖数学，4 枚国家数学奥赛金牌是硬核加分项"
    ],
    "reasoning": "寒武纪是中国最具代表性的国产 AI 芯片龙头，在北京海淀总部设大型研发中心，对边缘 AI 推理与底层软件/算子研发需求旺盛，正契合 Teodor 信号处理 + 边缘推理 + 数学/硬件的复合背景。",
    "sources": [
      "https://www.cambricon.com/",
      "https://stcn.com/article/detail/3675033.html",
      "https://www.21jingji.com/article/20260921/herald/59222c3ac43a53a54930c22de4a1d0e7.html"
    ]
  },
  {
    "name_en": "Moore Threads Technology Co., Ltd.",
    "name_zh": "摩尔线程智能科技（北京）股份有限公司",
    "city": "北京（总部，海淀区）",
    "founded_year": "2020",
    "category": "全功能 GPU 与 AI 算力/推理基础设施",
    "founders": [
      { "name": "张建中 (James Zhang)", "title": "创始人、董事长兼 CEO（前英伟达全球副总裁、中国区总经理）", "contact": "未公开", "contact_note": "招聘邮箱 hr@mthreads.com（官网『联系我们』页）" },
      { "name": "张钰勃", "title": "联合创始人、董事、副总经理（主导 GPU 芯片研发）", "contact": "未公开", "contact_note": "联合创始人身份见证券时报报道" }
    ],
    "goal": "以自研全功能 GPU（MUSA 统一系统架构）为核心，提供计算加速基础设施与一站式解决方案，「为美好世界加速」，成为国际竞争力的全功能 GPU 领军企业。",
    "alignment": "摩尔线程的「云边端全栈」全功能 GPU 路线与 Teodor 的背景高度契合：其电路设计、Arduino 时序电路、电路板制造与仿真、实验室调试能力，直接对应 GPU 架构/系统与边缘芯片研发岗位所需的硬件与信号链功底；SDR 接收机项目（噪声滤波、数学建模）与信号处理研究方向，和公司「AI 推理 + 边缘计算/具身智能」方案相衔接；数奥 4 金的算法功底与 C++/Python 竞赛编程，正好用于 MUSA SDK、PyTorch 推理优化与算子/模型部署；其「低延迟低功耗边缘 AI 推理」兴趣正是公司 AI 推理套件与边缘芯片持续投入的方向。",
    "fit_reasons": [
      "信号处理与硬件功底契合芯片架构/系统岗：SDR 的电路板设计、时序电路、噪声滤波与电路仿真，正是 GPU 架构与边缘芯片研发需要的能力",
      "数学竞赛 + C++/Python 契合算法与推理软件栈：可用于 MUSA SDK、PyTorch 推理优化与算子/模型部署",
      "边缘 AI 推理兴趣契合公司方向：对应摩尔线程 AI 推理套件与具身智能/边缘计算解决方案",
      "北京总部 + 高速扩张期：2025 年登陆科创板、2026 上半年营收同比 +147%，硬件/软件/算法实习生需求旺盛"
    ],
    "reasoning": "摩尔线程是国内稀缺的全功能 GPU 公司，总部在北京、正处 AI 算力高速扩张期，其「云边端全栈 + 边缘 AI 推理」布局与 Teodor 的信号处理、数学竞赛与低功耗边缘推理背景高度契合。",
    "sources": [
      "https://mthreads.com/about",
      "https://paper.cnstock.com/html/2025-11/24/content_2149301.htm",
      "https://finance.people.com.cn/n1/2026/0821/c1004-40783720.html"
    ]
  },
  {
    "name_en": "Kunlunxin (Beijing) Technology Co., Ltd.",
    "name_zh": "昆仑芯（北京）科技股份有限公司",
    "city": "北京（总部）",
    "founded_year": "2011（2021 年从百度独立运营）",
    "category": "AI 推理基础设施（通用 AI 芯片 / 云端训练+推理）",
    "founders": [
      { "name": "欧阳剑", "title": "创始人、CEO、法定代表人（原百度芯片首席架构师）", "contact": "未公开", "contact_note": "业务邮箱 marketing@kunlunxin.com（官网公开）" },
      { "name": "侯震宇", "title": "董事长", "contact": "未公开", "contact_note": "个人联系方式未公开" },
      { "name": "李彦宏", "title": "实际控制人（百度创始人）", "contact": "未公开", "contact_note": "百度持股 57.67%" }
    ],
    "goal": "让计算更智能：打造具备强大通用性、易用性与高性能的通用 AI 芯片，覆盖从云端训练到推理的全场景 AI 算力。",
    "alignment": "昆仑芯是国内最早布局 AI 加速计算的通用 AI 芯片厂商（百度控股），正处科创板 IPO 辅导期，业务重心之一是推理（大模型推理、推理引擎与模型部署）。Teodor 的电气工程背景（电路板设计与制造、Arduino 时序电路、电路仿真、实验室调试）可直接对接其硬件研发岗（数字 IC 设计/验证/后端、DFT、芯片硅后验证、驱动开发）；SDR 项目与「AI/ML 改进信号处理、低延迟低功耗边缘推理」研究正好落在其推理芯片核心场景；数奥 4 金与 C++/Python 匹配其算法、AI Infra/推理框架、算子优化、编译器等岗位。昆仑芯「潜星计划」明确面向 2027 届及以后在校生（含大二）。",
    "fit_reasons": [
      "硬件研发对口：数字 IC 设计/验证/后端、芯片硅后验证、驱动开发等岗位需要电路板设计、时序、仿真与调试能力，直接匹配 EE 与 Arduino/电路技能",
      "推理方向契合：重点投入大模型推理、推理引擎与模型部署，与边缘 AI 低延迟低功耗推理方向一致",
      "强数学与编程背景：算法、算子优化、AI Infra、编译器等岗看重竞赛数学与 C++/Python，4 枚奥赛金牌是显著加分项",
      "2027 暑期实习窗口：官方「潜星计划」面向 2027 届及以后学生，北京+上海双地点，匹配大二背景"
    ],
    "reasoning": "昆仑芯是百度系国产 AI 芯片头部公司，正处快速扩张与 IPO 冲刺期，2027 暑期大量开放推理/芯片软硬件岗位，与 Teodor 的硬件+信号处理+边缘 AI 推理复合背景高度匹配。",
    "sources": [
      "https://www.kunlunxin.com/",
      "https://kunlunxin1.zhiye.com/",
      "https://finance.eastmoney.com/news/1354,202605083731308921.html"
    ]
  },
  {
    "name_en": "Tsing Micro",
    "name_zh": "清微智能（北京清微智能科技股份有限公司）",
    "city": "北京（总部，中关村）",
    "founded_year": "2018",
    "category": "边缘 AI 芯片 / 可重构计算（CGRA/RPU）",
    "founders": [
      { "name": "王博 (Wang Bo)", "title": "创始人、董事长兼 CEO", "contact": "未公开", "contact_note": "校招邮箱 wangyaxin@tsingmicro.com / 校招平台 tsingmicro.zhiye.com/campus" },
      { "name": "尹首一 (Yin Shouyi)", "title": "联合创始人、首席科学家（清华集成电路学院院长、IEEE Fellow）", "contact": "未公开", "contact_note": "清华集成电路学院官网有教师主页" },
      { "name": "欧阳鹏 (Ouyang Peng)", "title": "联合创始人、CTO、Thinker 芯片主架构师", "contact": "未公开", "contact_note": "个人联系方式未公开" }
    ],
    "goal": "打造「CGRA+」可重构通用计算生态，让可重构 AI 芯片进入每一个计算节点，成为「非 GPU」新型架构 AI 芯片的领导者。",
    "alignment": "清微智能做可重构（CGRA/RPU）边缘到云端 AI 芯片与软件栈，技术主线恰好是「用架构创新把 AI 推理做到高能效、低功耗、低延迟」，与 Teodor 正在研究的方向（AI/ML 改进音频/无线电/传感器信号处理，并评估能否在小型设备低延迟低功耗运行）高度重合。他的电路板设计与制造、SDR 接收机（Arduino 时序电路、数学建模、噪声滤波）和实验室调试经验，可直接用于芯片板级验证、系统集成与底层固件调试；数奥 4 金加 C++/Python 竞赛编程，对应清微在招的推理框架开发、算子优化、数学建模类岗位。公司清华系背景与其导师 Gene Wen 的清华 AI 推理研究经历同源。",
    "fit_reasons": [
      "边缘 AI + 可重构推理主线：专注高能效低功耗可重构 AI 芯片，契合『AI 改进信号处理、小型设备低延迟低功耗边缘推理』方向",
      "硬件工程能力对口：电路板设计制造、SDR（Arduino 时序电路、噪声滤波）与调试经验，契合芯片板级验证、系统集成需求",
      "强数学与算法背景：数奥 4 金 + C++/Python 竞赛编程，满足推理框架开发、算子优化与数学建模岗位要求",
      "清华系背景同源：首席科学家尹首一为清华集成电路学院院长，与导师 Gene Wen 的清华研究经历同源"
    ],
    "reasoning": "清微智能是全球最早实现可重构计算芯片大规模商用的企业，2025 年底完成超 20 亿元 C 轮融资并启动 IPO 辅导，正处边缘 AI 与大模型适配扩张期；其「边缘 AI + 推理」主线与 Teodor 的电气工程、信号处理、数学竞赛复合背景高度重合。",
    "sources": [
      "https://www.tsingmicro.com/",
      "https://www.ee.tsinghua.edu.cn/info/1076/4919.htm",
      "https://finance.sina.com.cn/roll/2026-06-16/doc-inicqhix7759093.shtml"
    ]
  },
  {
    "name_en": "VirtAI Tech",
    "name_zh": "趋动科技（北京趋动科技有限公司）",
    "city": "北京（总部，海淀区中关村东升科技园）",
    "founded_year": "2019",
    "category": "AI 推理基础设施（GPU 虚拟化与算力池化）",
    "founders": [
      { "name": "王鲲（Wang Kun）", "title": "创始人兼 CEO", "contact": "wangkun@virtaitech.com（企业年报公示邮箱）", "contact_note": "来源：天眼查 2025 年报公示邮箱；官网商务邮箱 BD@virtaitech.com、招聘邮箱 HR@virtaitech.com" },
      { "name": "陈飞（Chen Fei）", "title": "联合创始人兼 CTO", "contact": "未公开", "contact_note": "可通过招聘邮箱 HR@virtaitech.com 联系" }
    ],
    "goal": "让计算更简单：成为「GPU 生态之上的 VMware」，通过软件定义 AI 算力（GPU 虚拟化与算力池化）帮企业提升 AI 资源利用率、降低 TCO。",
    "alignment": "趋动科技聚焦 GPU 虚拟化与 AI 算力池化这一「系统软件 + 性能优化」赛道，研发岗（系统开发、CUDA 性能优化、高性能 RPC）大量依赖 C/C++、算法与计算机体系结构能力。Teodor 的数奥 4 金与竞赛级 C++ 功底正对应底层系统与性能优化的核心要求；电气工程专业、Arduino/电路板设计与 SDR 项目赋予其硬件与系统底层直觉，有助于理解 GPU、驱动与算力调度；他「AI/ML 改进信号处理、边缘端低延迟低功耗推理」的研究方向，与趋动「支持 AI 算力池化的边缘计算方案」直接呼应。",
    "fit_reasons": [
      "系统级研发（CUDA、GPU 虚拟化、高性能 RPC）高度看重 C/C++ 与算法，竞赛编程 C++ 与数奥 4 金正是核心要求",
      "GPU 虚拟化/算力池化属底层系统与体系结构方向，与电气工程、电路板设计与 SDR 硬件背景高度契合",
      "公司提供『支持 AI 算力池化的边缘计算方案』，直接对应边缘 AI 推理（低延迟低功耗）兴趣",
      "产品涉及 CUDA 与 AI 推理优化，可将 Python/C++ 与推理知识落地到算力优化工作"
    ],
    "reasoning": "趋动科技是国内 AI 算力池化/GPU 虚拟化细分赛道的领导厂商，北京总部设大量系统开发与性能优化类研发岗，对 C++/算法/体系结构的需求与 Teodor 的数学竞赛、电气工程及边缘 AI 推理兴趣高度吻合。",
    "sources": [
      "https://www.virtaitech.com/en",
      "https://virtaitech.com/company/about",
      "https://www.tmtpost.com/8228438.html"
    ]
  },
  {
    "name_en": "Zhipu AI (Z.ai)",
    "name_zh": "智谱AI（北京智谱华章科技有限公司）",
    "city": "北京（总部，海淀区清华科技园）",
    "founded_year": "2019",
    "category": "大模型与推理（基础模型 / 通往 AGI）",
    "founders": [
      { "name": "唐杰 (Jie Tang)", "title": "创始人、首席科学家（清华大学计算机系教授）", "contact": "未公开", "contact_note": "公开招聘邮箱 talent@zhipuai.cn（清华就业网/招聘公众号公开）" },
      { "name": "李涓子 (Li Juanzi)", "title": "联合创始人（清华大学教授、知识工程实验室背景）", "contact": "未公开", "contact_note": "招聘邮箱 talent@zhipuai.cn 为公开渠道" },
      { "name": "张鹏 (Zhang Peng)", "title": "联合创始人、CEO", "contact": "未公开", "contact_note": "招聘邮箱 talent@zhipuai.cn 为公开渠道" }
    ],
    "goal": "让机器像人一样思考，打造认知智能大模型，通向通用人工智能（AGI）。",
    "alignment": "智谱AI 自研 GLM 大模型体系并持续强化推理(reasoning)能力，同时布局 GLM-Edge 端侧/边缘推理，与 Teodor 的核心方向高度重合：他在电气工程、信号处理（SDR 的电路板设计、Arduino 时序、数学建模、噪声滤波）上的硬工程底子，加上数奥 4 金的强数学/算法思维与 C++/Python 竞赛编程，正好覆盖大模型推理优化、端侧低延迟低功耗推理、以及用 AI/ML 改进信号处理这条主线。",
    "fit_reasons": [
      "强数学与算法背景契合大模型推理/RL 方向：4 枚国家奥数金牌 + 竞赛级 C++/Python，适合推理模型、强化学习、算法优化类实习岗",
      "边缘 AI 推理兴趣对口 GLM-Edge 端侧技术：公司有明确端侧/边缘部署方向，与小型设备低延迟低功耗推理研究直接相关",
      "信号处理 + AI/ML 交叉：SDR 与噪声滤波项目契合用大模型/ML 改进信号处理的方向",
      "北京总部实习地点明确、招聘渠道公开：办公地在海淀清华科技园，官方招聘邮箱 talent@zhipuai.cn"
    ],
    "reasoning": "智谱是国内大模型与推理能力的第一梯队公司（港股「大模型第一股」），明确布局端侧/边缘推理，既匹配 Teodor 的 AI 推理兴趣，又提供扎实的工程落地场景。",
    "sources": [
      "https://www.zhipuai.cn",
      "https://www.ncsti.gov.cn/kjdt/yqdy/yqdt/202601/t20260108_234716.html",
      "https://www.stcn.com/article/detail/3578099.html"
    ]
  },
  {
    "name_en": "Moonshot AI",
    "name_zh": "月之暗面（北京月之暗面科技股份有限公司）",
    "city": "北京（总部，海淀区知春路）",
    "founded_year": "2023",
    "category": "大模型与推理（AGI）",
    "founders": [
      { "name": "杨植麟 (Yang Zhilin)", "title": "创始人、董事长兼 CEO", "contact": "未公开", "contact_note": "官网 moonshot.ai（页脚 PR 邮箱 globalpr@moonshot.ai）、招聘 careers.kimi.ai" },
      { "name": "周昕宇 (Zhou Xinyu)", "title": "联合创始人、算法团队负责人", "contact": "未公开", "contact_note": "可经官网 moonshot.ai 或 careers.kimi.ai 联系" },
      { "name": "吴育昕 (Wu Yuxin)", "title": "联合创始人（跨模态、计算机视觉方向）", "contact": "未公开", "contact_note": "可经官网 moonshot.ai 或 careers.kimi.ai 联系" }
    ],
    "goal": "专注攻克 AGI「难而正确」的硬核难题，寻求将能源转化为智能的最优解，最终让 AGI 普惠全世界。",
    "alignment": "月之暗面以 AGI 大模型与推理为核心，与 Teodor 的画像高度契合：他对 AI 推理的浓厚兴趣直接对接 Kimi 系列复杂推理、长上下文与 Agent 方向；4 枚罗马尼亚数学奥赛金牌与 GPA 3.74 提供算法与理论硬实力；Python/C++ 竞赛编程及 SDR（PCB 设计、Arduino 时序电路、噪声滤波、数学建模）等电气工程+信号处理能力，可支撑模型训练/推理效率优化与边缘 AI 低延迟低功耗推理部署；总部在北京海淀（清华旁），招聘通道开放北京/上海实习与校招岗。",
    "fit_reasons": [
      "研究方向高度契合：聚焦 AGI 大模型与推理（Kimi 主打长上下文、复杂推理与 Agent），正对应 AI 推理兴趣",
      "数学硬实力受重视：4 枚数学奥赛金牌 + GPA 3.74，契合『底层算法创新、难而正确』的技术路线",
      "工程与边缘计算技能互补：Python/C++、PCB/Arduino/SDR 信号处理，可与效率优化及端侧低延迟推理部署形成互补",
      "地点与通道匹配：总部北京海淀（清华旁），常年招募北京/上海实习与校招岗"
    ],
    "reasoning": "月之暗面是中国 AGI 大模型与推理领域头部公司，总部就在目标城市北京，常年招募北京/上海算法与工程实习生，与 Teodor 的数学竞赛背景、信号处理/边缘推理工程能力和 AI 推理兴趣高度重合。",
    "sources": [
      "https://www.moonshot.ai/",
      "https://www.moonshot.ai/about",
      "https://careers.kimi.ai/"
    ]
  },
  {
    "name_en": "Baichuan AI",
    "name_zh": "百川智能（北京百川智能科技有限公司）",
    "city": "北京（总部，海淀区中关村）",
    "founded_year": "2023",
    "category": "大模型与推理（AI 医疗）",
    "founders": [
      { "name": "王小川", "title": "创始人兼 CEO", "contact": "未公开", "contact_note": "官网 www.baichuan-ai.com 及校招邮箱 campus@baichuan-inc.com" },
      { "name": "茹立云", "title": "联合创始人", "contact": "未公开", "contact_note": "信息来源为公开报道" }
    ],
    "goal": "构建中国最优秀的大模型底座，持续探索能理解、推理和行动的 AI 系统，并推动技术在医疗等真实场景创造价值。",
    "alignment": "Teodor 的电气工程与信号处理背景（SDR 电路板设计、Arduino 时序电路、数学建模与噪声滤波）、4 枚数学奥赛金牌、C++/Python 竞赛编程，恰好落在百川两条技术主线上：一是「能理解、推理和行动的 AI 系统」（推理/推理优化，直接对应 AI inference 兴趣）；二是 All in 医疗后对生理信号、传感器数据的处理与低延迟边缘推理需求，可复用其信号处理与边缘 AI 推理的工程直觉。",
    "fit_reasons": [
      "百川以「能理解、推理和行动的 AI 系统」为核心方向，与 AI 推理（inference/reasoning）研究兴趣高度一致",
      "All in 医疗：医疗/传感器信号处理与低延迟边缘推理需求，契合 SDR、电路设计、噪声滤波与边缘推理背景",
      "4 枚国家数学奥赛金牌 + C++/Python 竞赛编程，匹配大模型算法、训练与推理优化岗位",
      "「源点计划」实习岗面向 2027 及以后毕业在校生，与 2027 暑期实习时间线完全匹配"
    ],
    "reasoning": "百川智能是王小川创办的北京大模型独角兽，正转向「理解、推理、行动」的 AI 系统并 All in 医疗，其推理方向与医疗信号场景能同时用上 Teodor 的数学、C++/Python、信号处理和边缘推理背景。",
    "sources": [
      "https://www.baichuan-ai.com",
      "https://careers.baichuan-inc.com/origin-program",
      "https://career.cic.tsinghua.edu.cn/xsglxt/f/jyxt/anony/showZwxx?zpxxid=563738215"
    ]
  },
  {
    "name_en": "01.AI (Lingyi Wanwu)",
    "name_zh": "零一万物（北京）",
    "city": "北京（总部，海淀区）",
    "founded_year": "2023",
    "category": "大模型与推理（企业级/产业 AI）",
    "founders": [
      { "name": "李开复 (Kai-Fu Lee)", "title": "创始人兼 CEO", "contact": "https://www.linkedin.com/in/kaifulee/", "contact_note": "公开 LinkedIn 主页；招聘咨询邮箱 talent@01.ai（官网招聘页公开）" },
      { "name": "马杰 (Jeffrey Ma)", "title": "联合创始人，负责 AI+ 战略业务", "contact": "未公开", "contact_note": "官网『管理团队』页展示，可通过 talent@01.ai 联系" }
    ],
    "goal": "让 AI 真正落地产业、普惠企业与个人——通过企业级 AI 平台、行业智能体及模型训练/推理部署，助力企业数字化转型与创收。",
    "alignment": "零一万物已从 Yi 大模型转为企业级/产业 AI，业务重心在行业模型训练微调、企业智能体与本地化推理部署。Teodor 的数奥背景 + C++/Python 竞赛编程，匹配其大模型算法、推理优化与评测岗；「用 AI 改进音频/无线电/传感器信号处理」的研究与电气工程 + Arduino/SDR 的软硬件落地能力，契合其模型微调、低延迟低功耗推理部署；边缘 AI 推理兴趣则对应其端侧/本地化推理需求。",
    "fit_reasons": [
      "数奥 4 金 + C++/Python 竞赛编程，扎实算法基础匹配大模型算法与推理优化岗位",
      "AI/ML 改进信号处理的研究方向，契合行业模型训练、微调与推理部署业务",
      "电气工程 + Arduino/电路板/SDR 的软硬件结合能力，契合『模型+算力+部署』一体化产业落地打法",
      "边缘 AI 推理（低延迟低功耗）兴趣，对应端侧/本地化模型推理需求"
    ],
    "reasoning": "零一万物是中国头部 AI 独角兽，正从大模型转向企业级/产业 AI，北京设办公室并开放大量实习岗，其模型训练 + 推理 + 部署业务与 Teodor 的数学算法、信号处理与边缘推理背景高度契合。",
    "sources": [
      "https://www.01.ai/about.html",
      "https://www.lingyiwanwu.com/about.html",
      "https://01ai.jobs.feishu.cn/index/"
    ]
  },
  {
    "name_en": "MiniMax",
    "name_zh": "稀宇科技（上海稀宇科技有限公司）",
    "city": "总部上海（徐汇区），北京有研发中心（海淀区）",
    "founded_year": "2021",
    "category": "大模型与推理（全模态 AGI）",
    "founders": [
      { "name": "闫俊杰（Junjie Yan）", "title": "创始人兼 CEO（前商汤科技副总裁）", "contact": "未公开", "contact_note": "招聘邮箱 joinus@minimaxi.com（官网 careers 页）或公司 LinkedIn" },
      { "name": "杨斌（Yang Bin）", "title": "联合创始人 / 技术负责人", "contact": "未公开", "contact_note": "可通过 joinus@minimaxi.com 联系" },
      { "name": "周彧聪（Zhou Yucong）", "title": "联合创始人 / 法定代表人（算法与训练平台）", "contact": "未公开", "contact_note": "可通过官网 careers 页联系" }
    ],
    "goal": "以「Intelligence with Everyone / 与所有人共创智能」为使命，打造融合视觉、语音、文本与推理的全模态 AGI，践行「Minimize the Cost, Maximize the Intelligence」。",
    "alignment": "MiniMax 的核心赛道（大语言模型推理与全模态 AGI）恰好落在 Teodor 的兴趣与背景交集上：数奥 4 金与 C++ 竞赛编程，正是模型训练、推理优化与算法工程岗最看重的基础；他对「边缘 AI 低延迟低功耗推理」的兴趣与 MiniMax「以最低成本实现最高智能」的技术路线高度同频；SDR 项目中的信号处理、噪声滤波与电路板设计经验，可迁移到 MiniMax 的语音/音频多模态模型与实时推理系统。北京（海淀区）设研发办公室，2027 届实习招聘地点含北京。",
    "fit_reasons": [
      "强数学与算法背景契合：数奥 4 金 + C++ 竞赛编程，正对应大模型推理/训练优化岗核心能力要求",
      "边缘 AI 推理兴趣同频：强调「以最低成本实现最高智能」，与低延迟低功耗边缘推理方向一致",
      "信号处理/电路背景可迁移：SDR、噪声滤波与电路设计经验契合语音/音频多模态模型与实时推理系统",
      "地点与时间匹配：北京海淀区有研发办公室，2027 届实习招聘覆盖北京"
    ],
    "reasoning": "MiniMax 是国内大模型与推理赛道头部公司（2026 年港股上市），其全模态 AGI 与低成本高效推理路线和 Teodor 的数学竞赛、C++/Python 及边缘 AI 推理兴趣高度契合，北京有研发办公室并有 2027 届实习生计划。",
    "sources": [
      "https://www.minimaxi.com/careers",
      "https://www.minimax.io/news/minimax-at-humanx-2026",
      "https://www.cna.com.tw/news/acn/202601090225.aspx"
    ]
  },
  {
    "name_en": "DP Technology",
    "name_zh": "深势科技（北京深势科技有限公司）",
    "city": "北京（总部，海淀区中关村）",
    "founded_year": "2018",
    "category": "AI for Science（分子动力学）",
    "founders": [
      { "name": "孙伟杰 (Weijie Sun)", "title": "创始人兼 CEO", "contact": "未公开", "contact_note": "官网招聘邮箱 dpzhaopin@dp.tech 或 hr@dp.tech（Contact/Careers 页）" },
      { "name": "张林峰 (Linfeng Zhang)", "title": "创始人兼首席科学家 CSO", "contact": "未公开", "contact_note": "可通过 dpzhaopin@dp.tech 联系" },
      { "name": "鄂维南 (Weinan E)", "title": "首席科学顾问", "contact": "未公开", "contact_note": "官网 General info@dp.tech（Contact 页）" }
    ],
    "goal": "加速科学发现、释放科学价值，打造能够自主进行科学探索的 AI 科学家与智能系统。",
    "alignment": "深势科技做「AI for Science」：以 DeePMD「深度势能」分子模拟为核心，用机器学习+物理建模+高性能计算求解微观科学问题，与 Teodor 的强项高度同构——数奥 4 金带来的数学建模功底正是其算法岗最看重的底层能力；C++（竞赛编程）与 Python 可对接其大模型算法、Agent/多模态算法等岗位；SDR 项目（电路板设计、Arduino 时序电路、噪声滤波）体现硬件到算法再到数学建模的全栈工程能力；「AI/ML 改进信号处理并在小设备低延迟低功耗运行」方向可延伸到 Trisol 训练与推理平台及微尺度器件高效计算。总部北京海淀中关村，2027 暑期可直接入职。",
    "fit_reasons": [
      "数学与建模强项契合 AI for Science 方法论：DeePMD 本质是机器学习+物理建模+高性能计算，数奥 4 金是算法岗最看重的底层能力",
      "编程与工程能力对口：大模型算法、Agent/多模态算法等岗，C++/Python 及电路板设计经验可无缝衔接",
      "边缘 AI 推理兴趣可落地：与 Trisol 训练与推理平台及微尺度器件高效计算方向相通",
      "地点与国际化匹配：总部北京海淀中关村，英文流利 + 中文中级适配国际化团队"
    ],
    "reasoning": "深势科技是「AI for Science」赛道头部公司，总部就在北京，底层是数学建模+机器学习+高性能计算，与 Teodor 的数学竞赛、C++/Python 及边缘 AI 推理研究兴趣高度对口。",
    "sources": [
      "https://www.dp.tech/en/about",
      "https://www.dp.tech/en/contact",
      "https://siliconangle.com/2025/12/24/dp-technology-raises-114m-accelerate-chinas-ai-science-industry/"
    ]
  },
  {
    "name_en": "SoundAI",
    "name_zh": "声智科技（北京声智科技有限公司）",
    "city": "北京（总部）",
    "founded_year": "2016",
    "category": "声学 AI / 边缘智能硬件（音频信号处理 + AI）",
    "founders": [
      { "name": "陈孝良 (Chen Xiaoliang)", "title": "创始人兼董事长/CEO", "contact": "官网 www.soundai.com / 微信公众号「声智科技」", "contact_note": "公司官方渠道；招聘邮箱 hr@soundai.com 见官方招聘简章" },
      { "name": "李智勇 (Li Zhiyong)", "title": "联合创始人兼副总裁", "contact": "未公开", "contact_note": "企业信用信息平台仅披露职务" }
    ],
    "goal": "让万物互联更智能——专注声学计算与人工智能交叉领域，以「AI 算法 + AI 硬件 + AI 订阅」模式让机器更智能。",
    "alignment": "声智科技的核心是远场声学信号处理与边缘 AI 的交叉地带，恰好落在 Teodor 两个最强主轴之间：其一，他的 SDR 接收机项目（电路板设计、Arduino 时序电路、数学建模、噪声滤波）与声智的麦克风阵列、噪声抑制/回声消除等声学算法高度同源；其二，他研究的「AI/ML 改进信号处理并在小型设备低延迟低功耗运行」，正对应声智自研壹元大模型 AzeroGPT 的 MoE 动态路由、端侧听觉模型以及边缘 SDK 部署（NVIDIA Jetson/FPGA 等）。数奥 4 金加 C++/Python 竞赛编程，让他在语音唤醒、模型量化与推理优化岗位具备稀缺优势。",
    "fit_reasons": [
      "声学信号处理高度对口：SDR 接收机（电路板设计、数学建模、噪声滤波）与远场声学算法、噪声抑制/回声消除同源",
      "边缘 AI 推理兴趣契合：端侧听觉模型与边缘 SDK 部署（NVIDIA Jetson/FPGA），对应低延迟低功耗边缘推理方向",
      "强数学 + 编程背景：4 枚数学奥赛金牌与 C++/Python 竞赛编程，契合算法/模型训练（语音唤醒、MoE 动态路由）岗位",
      "硬件与 EE 能力互补：Arduino、电路板设计与制造、调试经验，契合『AI 算法 + AI 硬件』中的声学芯片与智能终端方向"
    ],
    "reasoning": "声智科技是中科院声学所背景的声学 AI 龙头，恰好横跨 Teodor 最强的信号处理/硬件功底与他最想深入的边缘 AI 推理方向，北京总部能提供 2027 暑期实习场景。",
    "sources": [
      "https://shop.soundai.com/about-us-2/",
      "https://www.gsm.pku.edu.cn/case/info/1048/2369.htm",
      "https://www.leiphone.com/category/industrynews/BR3JOLn2BaMPJgn9.html"
    ]
  },
  {
    "name_en": "Langboat Technology",
    "name_zh": "澜舟科技（北京澜舟科技有限公司）",
    "city": "北京（总部，海淀区中关村）",
    "founded_year": "2021",
    "category": "大模型与推理（NLP 大模型 / 可信智能体）",
    "founders": [
      { "name": "周明 (Ming Zhou)", "title": "创始人、CEO（前微软亚洲研究院副院长）", "contact": "hr@langboat.com", "contact_note": "公司招聘邮箱，公开于官网招聘页" },
      { "name": "李京梅 (Jingmei Li)", "title": "合伙人、联席 CEO", "contact": "未公开", "contact_note": "官网『关于我们-核心团队』页有公开简介" }
    ],
    "goal": "以全栈自研的孟子大模型和可信智能体技术体系为核心，打造企业级认知智能平台，让企业拥有可信的 AI 数字员工。",
    "alignment": "澜舟科技专注大模型与可信智能体，并在智能会议/语音等场景有真实的音频信号处理需求，与 Teodor 的电气工程与信号处理背景直接对口；他在 SDR 接收机、噪声滤波、电路板设计上的动手经验，可迁移到语音降噪、VAD、端侧推理等落地方向。公司设博士后科研工作站、长期招研究型实习生并深耕轻量化模型与本地化部署，正好契合他「在小型设备低延迟低功耗做 AI 推理」的研究兴趣；扎实的数学竞赛功底与 C++/Python 能力，正是大模型算法研究与推理优化所需的核心基础。",
    "fit_reasons": [
      "信号处理/语音背景契合：澜舟智会（智能会议助手）涉及降噪、语音激活检测(VAD)、ASR 等，SDR 接收机、噪声滤波经验可直接迁移",
      "数学竞赛金牌契合研究岗：重视科研人才（博士后工作站、研究型实习生），强数学背景在推理算法研究中有优势",
      "边缘 AI 推理兴趣契合：深耕轻量化模型与本地化部署，与『小型设备低延迟低功耗推理』方向高度吻合",
      "C++/Python 技能契合：训练/推理优化与智能体工程需要 Python 与 C++，竞赛编程功底正对口"
    ],
    "reasoning": "澜舟是中国最早以大模型为创业目标的企业之一，由 NLP 泰斗周明（前微软亚洲研究院副院长）创办，既有大模型算法研究平台，又有语音/信号处理相关落地场景，与 Teodor 的工程+数学+边缘推理复合背景高度匹配。",
    "sources": [
      "https://www.langboat.com/en/about",
      "https://www.langboat.com/about/resume",
      "https://hub.baai.ac.cn/view/48951"
    ]
  },
  {
    "name_en": "SenseTime",
    "name_zh": "商汤科技（商汤集团股份有限公司）",
    "city": "香港（全球总部），北京有研发中心（海淀区）",
    "founded_year": "2014",
    "category": "大模型与多模态 AI（视觉 + 生成式 AI + 推理）",
    "founders": [
      { "name": "汤晓鸥 (Tang Xiao'ou)", "title": "创始人 / 香港中文大学教授（2023 年逝世）", "contact": "未公开", "contact_note": "官网设「致敬创始人」专页 sensetime.com/xo" },
      { "name": "徐立 (Xu Li)", "title": "联合创始人、董事会执行主席、CEO", "contact": "未公开", "contact_note": "校园招聘邮箱 hr.campus@sensetime.com" },
      { "name": "徐冰 (Xu Bing)", "title": "联合创始人、执行董事", "contact": "未公开", "contact_note": "见港交所年报董事会信息" }
    ],
    "goal": "坚持原创，让 AI 引领人类进步。",
    "alignment": "商汤以计算机视觉与多模态大模型为核心，正把推理能力下沉到国产芯片与端侧设备（绝影 Sage 端侧大模型、SenseNova Flash 系列聚焦国产芯片推理）。Teodor 的电气工程背景（电路板设计、SDR、Arduino 时序电路、噪声滤波与数学建模）与商汤端侧/边缘 AI 推理及算力基础设施优化方向天然契合；数奥 4 金与竞赛级 C++/Python 对应其大模型数学推理、强化学习算法与工程优化岗位；他「用 AI/ML 改进信号处理并在小设备低延迟低功耗运行」的兴趣，与商汤国产芯片推理、端侧模型部署方向高度一致。",
    "fit_reasons": [
      "强数学背景：4 枚数学奥赛金牌契合大模型数学推理/强化学习算法岗位，『无限原力』人才计划面向在读学生招实习",
      "信号处理 + 硬件背景：SDR、电路板设计与 Arduino 时序电路契合端侧/边缘 AI 推理与国产芯片适配优化方向",
      "C++/Python 竞赛编程契合大装置 SenseCore 与推理系统工程岗位",
      "研究兴趣契合：『AI/ML 改进信号处理并在小设备低延迟低功耗运行』正是国产芯片推理与端侧模型发力点"
    ],
    "reasoning": "商汤是中国计算机视觉与多模态大模型龙头，2026 年持续发力大模型推理（国产芯片万亿级 Token 负载、端侧模型），北京设研发中心并面向在读学生招 2027 暑期实习。",
    "sources": [
      "https://www.sensetime.com/cn",
      "https://www.sensetime.com/cn/investor",
      "https://hr-jobs.sensetime.com/edu"
    ]
  },
  {
    "name_en": "4Paradigm (Phancy)",
    "name_zh": "第四范式（北京第四范式智能技术股份有限公司）",
    "city": "北京（总部，海淀区上地）",
    "founded_year": "2014",
    "category": "AI 推理基础设施 / 大模型与端侧推理（企业级 AI 平台）",
    "founders": [
      { "name": "戴文渊 (Dai Wenyuan)", "title": "创始人、董事长兼 CEO（中国首位 ACM 程序设计世界冠军）", "contact": "未公开", "contact_note": "招聘邮箱 zhaopei@4paradigm.com 或 aicampus@4paradigm.com" },
      { "name": "陈雨强 (Chen Yuqiang)", "title": "联合创始人、执行董事兼首席研究科学家", "contact": "未公开", "contact_note": "可经官网 careers 页联系" },
      { "name": "杨强 (Qiang Yang)", "title": "联合创始人 / 首席 AI 科学家（港科大教授）", "contact": "未公开", "contact_note": "个人邮箱未公开" }
    ],
    "goal": "以「AI for Everyone」为使命，打造全球高效、规模化的「Token 工厂」，让 AI 能力以标准化、规模化和可持续的方式被生产、交付和使用。",
    "alignment": "Teodor 的电气与系统工程背景、信号处理研究（SDR、噪声滤波、数学建模）以及对边缘 AI 推理的兴趣，与第四范式大力布局的端侧大模型推理（ModelHub AIoT）和基于 OpenHarmony + 海思芯片的 AI 智能硬件方向高度重合；公司需要同时具备硬件设计、Arduino/嵌入式、电路仿真与算法建模能力的交叉型人才。创始人戴文渊是中国首位 ACM 程序设计世界冠军，公司普遍看重算法与竞赛编程，Teodor 的数奥 4 金、C++/Python 竞赛编程与之天然同频。",
    "fit_reasons": [
      "端侧/边缘 AI 推理方向直接对口：ModelHub AIoT 可在端侧离线部署 DeepSeek R1、Qwen 等小尺寸模型，主打低时延、低功耗，契合小型设备低延迟低功耗推理目标",
      "硬件 + AI 交叉岗位稀缺且匹配：基于 OpenHarmony + 海思芯片打造 AI 智能硬件，电路板设计、Arduino、SDR、电路仿真能力正好覆盖",
      "强算法竞赛基因与创始人同频：创始人戴文渊是中国首位 ACM 世界冠军，重视算法工程，数学/编程特长高度匹配",
      "北京总部 + 可投递通道：总部北京海淀区，招聘渠道公开（zhaopei@4paradigm.com 等）"
    ],
    "reasoning": "第四范式既是企业级 AI/大模型推理基础设施平台，又正重点布局端侧 AI 推理与 AI 智能硬件，与 Teodor 的电气工程、信号处理和边缘 AI 推理兴趣高度重叠；创始人竞赛背景与其数学/编程特长同频。",
    "sources": [
      "https://phancy.ai/about/",
      "https://en.4paradigm.com/about/team.html",
      "https://stcn.com/article/detail/1656112.html"
    ]
  },
  {
    "name_en": "ByteDance (Doubao / Seed)",
    "name_zh": "字节跳动（豆包大模型 / Seed 研究）",
    "city": "北京（总部，海淀区）",
    "founded_year": "2012",
    "category": "大模型与推理（豆包 / Seed 基础研究）",
    "founders": [
      { "name": "张一鸣", "title": "创始人", "contact": "未公开", "contact_note": "官方招聘官网 jobs.bytedance.com（实习/校招入口）" },
      { "name": "梁汝波", "title": "现任 CEO", "contact": "未公开", "contact_note": "官方招聘官网 jobs.bytedance.com" }
    ],
    "goal": "「激发创造，丰富生活」；豆包是国内用户规模领先的 AI 助手，Seed 团队专注大模型基础研究与推理，持续探索 AGI。",
    "alignment": "豆包/Seed 的推理优化、强化学习、模型效率与端侧部署方向，正需要数学建模与 C++/Python 底层能力；字节北京有大量面向在校生的算法/工程实习岗，对国际背景与英文流利的学生友好，是「想学写 AI 代码」最实战的平台之一。",
    "fit_reasons": [
      "数奥 4 金 + C++/Python 竞赛编程，匹配大模型推理、RL 与算法优化岗的核心要求",
      "端侧/边缘推理方向（豆包端侧小模型）契合「小设备低延迟低功耗推理」研究兴趣",
      "北京总部实习岗密集、流程成熟，对英文流利的国际背景学生友好",
      "可同时接触推理引擎、评测与模型效率优化，是把数学/工程能力落地的实战场景"
    ],
    "reasoning": "字节是北京 AI 人才需求最旺盛的大厂之一，豆包/Seed 在推理与端侧方向投入巨大，实习岗多、含金量高，是最务实的暑期目标之一。",
    "sources": [
      "https://jobs.bytedance.com/",
      "https://seed.bytedance.com/",
      "https://www.doubao.com/"
    ]
  },
  {
    "name_en": "Baidu (ERNIE / PaddlePaddle)",
    "name_zh": "百度（文心大模型 / 飞桨）",
    "city": "北京（总部，海淀区）",
    "founded_year": "2000",
    "category": "大模型与推理（文心 ERNIE / 飞桨深度学习平台）",
    "founders": [
      { "name": "李彦宏", "title": "创始人、董事长兼 CEO", "contact": "未公开", "contact_note": "校招官网 talent.baidu.com（实习/校招入口）" }
    ],
    "goal": "「用科技让复杂的世界更简单」；以文心大模型与飞桨深度学习平台，提供从训练到推理的全栈 AI 能力。",
    "alignment": "飞桨(PaddlePaddle)推理引擎、文心大模型推理优化与算子开发需要扎实的 C++/Python 与数学功底；百度深度学习技术及应用国家工程研究中心在北京，实习岗覆盖推理引擎、模型压缩与国产硬件适配，与 Teodor 的数学/工程/边缘推理背景高度契合。",
    "fit_reasons": [
      "飞桨推理引擎与算子优化需要 C++/Python 与数学建模，匹配竞赛编程 + 数奥 4 金",
      "模型压缩/量化与端侧部署方向，契合「小设备低延迟低功耗推理」研究兴趣",
      "北京总部 + 成熟校招/实习体系（talent.baidu.com），流程清晰",
      "可接触国产硬件（昆仑芯等）适配，复用硬件与信号处理背景"
    ],
    "reasoning": "百度是北京 AI 基础设施与文心大模型的代表性大厂，推理与深度学习平台岗位对口且实习体系成熟，是稳妥的高价值目标。",
    "sources": [
      "https://talent.baidu.com/",
      "https://wenxin.baidu.com/",
      "https://www.paddlepaddle.org.cn/"
    ]
  },
  {
    "name_en": "Huawei (Noah's Ark Lab / Ascend)",
    "name_zh": "华为（诺亚方舟实验室 / 昇腾 AI）",
    "city": "深圳（总部），北京设研究所（海淀区）",
    "founded_year": "1987",
    "category": "AI 推理基础设施 / 大模型（昇腾 NPU / 诺亚方舟研究）",
    "founders": [
      { "name": "任正非", "title": "创始人", "contact": "未公开", "contact_note": "校招官网 career.huawei.com（实习/校招入口）" }
    ],
    "goal": "昇腾提供「芯片 + 推理引擎 MindSpore + 全栈」的 AI 计算底座，诺亚方舟实验室专注 AI 前沿研究与推理效率。",
    "alignment": "昇腾推理引擎、MindSpore 算子优化与诺亚方舟的推理/效率研究，需要体系结构 + 数学 + C++/Python 的复合背景；Teodor 的电气工程、电路/信号处理与竞赛数学功底，正适合其「软硬协同、国产芯片推理优化」的岗位方向，北京研究所提供实习机会。",
    "fit_reasons": [
      "昇腾/MindSpore 算子与推理优化需要 C++/Python + 体系结构，匹配竞赛编程与 EE 背景",
      "软硬协同 + 国产芯片推理适配，契合电路/信号处理与边缘 AI 推理兴趣",
      "诺亚方舟实验室的推理效率研究方向，与「让模型跑得更快更省」目标一致",
      "北京研究所岗位多，实习对硬件/算法/软件方向学生友好"
    ],
    "reasoning": "华为昇腾 + 诺亚方舟是国产 AI 推理底座的核心力量，软硬协同方向与 Teodor 的电气工程 + 数学 + 边缘推理背景高度匹配。",
    "sources": [
      "https://career.huawei.com/",
      "https://www.hiascend.com/",
      "https://www.mindspore.cn/"
    ]
  },
  {
    "name_en": "Tencent (Hunyuan)",
    "name_zh": "腾讯（混元大模型）",
    "city": "深圳（总部），北京设总部办公室/研发中心（海淀区）",
    "founded_year": "1998",
    "category": "大模型与推理（混元 Hunyuan）",
    "founders": [
      { "name": "马化腾", "title": "创始人、董事会主席兼 CEO", "contact": "未公开", "contact_note": "校招官网 join.qq.com（实习/校招入口）" }
    ],
    "goal": "「用户为本，科技向善」；混元大模型覆盖文本、多模态与推理能力，服务腾讯全线产品与开放平台。",
    "alignment": "混元大模型的推理优化、Agent 与多模态方向需要数学 + 编程功底；腾讯北京办公室有大量 AI 研究与工程实习岗，对国际背景与英文流利的学生友好，是兼顾「大模型推理」与「稳定实习」的选择。",
    "fit_reasons": [
      "混元推理优化与 Agent 方向需要 C++/Python + 数学，匹配竞赛编程与数奥 4 金",
      "端侧/轻量化模型方向，契合「小设备低延迟低功耗推理」研究兴趣",
      "北京办公室实习岗多、体系成熟，对英文流利的国际学生友好",
      "可接触大模型评测、推理引擎与多模态，拓宽 AI 工程视野"
    ],
    "reasoning": "腾讯混元是主流大厂的大模型团队，北京岗位充足、实习体系成熟，与 Teodor 的推理兴趣和数学/编程背景匹配，是务实的备选目标。",
    "sources": [
      "https://join.qq.com/",
      "https://hunyuan.tencent.com/"
    ]
  },
  {
    "name_en": "Mobvoi",
    "name_zh": "出门问问（出门问问信息科技有限公司）",
    "city": "北京（总部）",
    "founded_year": "2012",
    "category": "大模型与语音交互 / AI 硬件",
    "founders": [
      { "name": "李志飞", "title": "创始人、董事长兼 CEO（前 Google 科学家）", "contact": "未公开", "contact_note": "官网 www.mobvoi.com 及招聘渠道公开" }
    ],
    "goal": "定义下一代人机交互，以语音交互 + 大模型（序列猴子）打造 AI 软硬件产品。",
    "alignment": "出门问问「语音信号处理 + AI + 硬件」的定位，直接命中 Teodor 最强的信号处理/硬件功底与他最想深入的 AI 方向：SDR 的电路设计、噪声滤波经验可迁移到语音前端处理与端侧模型部署，竞赛数学与 C++/Python 契合其语音识别、模型量化与推理优化岗位，是「硬件 + AI」交叉的稀缺匹配。",
    "fit_reasons": [
      "语音信号处理 + AI + 硬件定位，直接命中 SDR/信号处理 + 边缘 AI 兴趣",
      "电路设计、噪声滤波经验可迁移到语音前端与端侧模型部署",
      "数奥 4 金 + C++/Python 契合语音识别、模型量化与推理优化岗",
      "北京总部，AI 软硬件结合方向稀缺且匹配"
    ],
    "reasoning": "出门问问是北京少数「AI + 语音 + 硬件」一体化的公司，能把 Teodor 的信号处理与边缘 AI 推理兴趣同时用上，是差异化明显的高契合目标。",
    "sources": [
      "https://www.mobvoi.com/",
      "https://zh.wikipedia.org/wiki/%E5%87%BA%E9%97%A8%E9%97%AE%E9%97%AE"
    ]
  },
  {
    "name_en": "Pony.ai",
    "name_zh": "小马智行（北京小马智行科技有限公司）",
    "city": "北京（总部，另有广州/硅谷/上海等研发中心）",
    "founded_year": "2016",
    "category": "自动驾驶 / 端侧 AI 推理",
    "founders": [
      { "name": "彭军 (James Peng)", "title": "联合创始人、CEO（前百度自动驾驶首席架构师、前 Google）", "contact": "未公开", "contact_note": "官网 pony.ai 招聘/团队页公开" },
      { "name": "楼天城 (Lou Tiancheng)", "title": "联合创始人、CTO（连续 11 年 TopCoder 中国区冠军、两届 Google Code Jam 全球冠军）", "contact": "未公开", "contact_note": "官网 pony.ai 团队页公开" }
    ],
    "goal": "让自动驾驶触手可及，打造全球领先的自动驾驶与移动出行技术。",
    "alignment": "自动驾驶是「边缘 AI 推理」的极致场景——车载芯片上实时低延迟做感知/规划推理，并融合摄像头、雷达等传感器信号。这直接命中 Teodor 的 EE + 信号处理 + 边缘推理兴趣；而联合创始人楼天城是竞赛传奇（TopCoder/Code Jam 世界冠军、清华），与 Teodor 的数学奥赛 4 金 + 竞赛编程背景天然同频，是「竞赛背景 + 边缘 AI」双重契合的稀缺标的。",
    "fit_reasons": [
      "楼天城为 TopCoder/Google Code Jam 世界冠军，与 Teodor 的数学奥赛 4 金 + 竞赛编程背景高度同频",
      "自动驾驶 = 车载芯片实时低延迟边缘推理 + 传感器信号融合，直接命中 EE + 信号处理 + 边缘 AI 兴趣",
      "C++/Python 底层系统与感知算法岗需求旺盛，匹配竞赛编程能力",
      "北京总部 + 大量实习/校招岗，对国际背景学生友好"
    ],
    "reasoning": "小马智行把 Teodor 最强的两个标签——竞赛数学/编程 与 边缘 AI 推理——同时命中，且创始团队（楼天城）本身就是竞赛出身，是最「对口」的自动驾驶/端侧推理目标。",
    "sources": [
      "https://pony.ai/story",
      "https://pony.ai/about"
    ]
  },
  {
    "name_en": "Unisound",
    "name_zh": "云知声（北京云知声信息技术有限公司）",
    "city": "北京（总部）",
    "founded_year": "2012",
    "category": "语音 AI / 端侧智能芯片 / 大模型（智慧医疗 + 智慧生活）",
    "founders": [
      { "name": "黄伟 (Huang Wei)", "title": "创始人兼 CEO（博士，前摩托罗拉）", "contact": "未公开", "contact_note": "官网 unisound.com 及港交所披露（AGI 第一股）公开" }
    ],
    "goal": "在中国生产智能，让全球共享智能——语音识别 + 自然语言理解 + AI 芯片 + 多模态大模型，服务智慧医疗与智慧生活。",
    "alignment": "云知声从语音识别起步，自研 AI 语音芯片累计出货超一亿颗，端侧智能积累深厚；其远场语音、降噪与信号处理技术，与 Teodor 的 SDR（噪声滤波、电路设计、数学建模）高度同源；端侧芯片 + 低功耗推理直接命中「小设备低延迟低功耗边缘 AI 推理」兴趣，是「信号处理 + 硬件 + AI」三合一的高契合标的。",
    "fit_reasons": [
      "远场语音、降噪等信号处理技术，与 SDR 的噪声滤波/电路设计/数学建模直接同源",
      "自研 AI 语音芯片（端侧出货超一亿颗）+ 低功耗推理，命中「小设备低延迟低功耗边缘推理」兴趣",
      "语音识别、NLU、模型量化与推理优化岗需要 C++/Python + 数学，匹配竞赛编程 + 数奥 4 金",
      "北京总部，港交所上市企业，实习/校招体系成熟"
    ],
    "reasoning": "云知声是「信号处理 + AI 芯片 + 大模型」一体化的北京语音 AI 龙头，能把 Teodor 的信号处理、硬件与边缘推理兴趣同时用上，方向契合度极高。",
    "sources": [
      "https://unisound.com/news/183",
      "https://news.qq.com/rain/a/20260518A06Q6500"
    ]
  },
  {
    "name_en": "DeepLang AI",
    "name_zh": "深言科技（北京深言科技有限责任公司）",
    "city": "北京（总部，清华系）",
    "founded_year": "2022",
    "category": "NLP 大模型 / 文本智能引擎（低幻觉、结构化可验证）",
    "founders": [
      { "name": "岂凡超 (Qi Fanchao)", "title": "创始人（清华自然语言处理实验室 THUNLP + 智源研究院背景）", "contact": "未公开", "contact_note": "清华电子系/官网公开报道" }
    ],
    "goal": "打造基于大规模预训练模型的新一代智能文本信息处理引擎，聚焦「低幻觉、结构化可验证」的语言模型训练与落地。",
    "alignment": "深言科技孵化自清华 NLP 实验室（THUNLP）与智源研究院，与导师 Gene Wen 的清华 AI 背景同源；其「低幻觉、结构化可验证」的语言模型与推理方向，需要数学建模 + Python/C++ 工程；语言建模、语义理解与知识结构化的底层能力，正契合 Teodor 的数学竞赛功底与 AI reasoning 兴趣，是清华系研究型实习的优质入口。",
    "fit_reasons": [
      "清华系 NLP 大模型（THUNLP + 智源孵化），与导师 Gene Wen 的清华 AI 推理背景同源，易获研究型指导",
      "「低幻觉、结构化可验证」的推理方向，契合 AI reasoning 兴趣与数学建模能力",
      "语言建模/语义理解/知识结构化岗需要 Python/C++ + 数学，匹配竞赛编程 + 数奥 4 金",
      "北京总部，研究型实习机会（面向在读学生）"
    ],
    "reasoning": "深言科技是清华系 NLP 大模型公司，学术脉络与 Teodor 导师的清华 AI 背景直接相通，且方向落在「结构化可验证的推理」，是研究型实习的理想入口。",
    "sources": [
      "https://www.ee.tsinghua.edu.cn/info/1076/4940.htm",
      "http://mp.weixin.qq.com/s?__biz=MzUxODI3MTcwNQ==&mid=2247571152&idx=1&sn=c19f833aa9e62d890cdeaff0b489deb2"
    ]
  },
  {
    "name_en": "OrionStar",
    "name_zh": "猎户星空（北京猎户星空科技有限公司）",
    "city": "北京（总部）",
    "founded_year": "2016",
    "category": "服务机器人 / 企业级大模型 / 端侧推理",
    "founders": [
      { "name": "傅盛 (Fu Sheng)", "title": "创始人、董事长（猎豹移动董事长兼 CEO）", "contact": "未公开", "contact_note": "官网 orionstar.com / 猎豹移动公开渠道" }
    ],
    "goal": "打造「真有用」的 AI 机器人与企业应用大模型（Orion 系列），让大模型在企业与终端场景真正落地。",
    "alignment": "猎户星空发布的 Orion-14B 大模型强调「140 亿参数实现千亿参数效果、可在千元显卡上运行」，本质是「小模型 + 高效端侧/低成本推理」，直接命中 Teodor 的「小设备低延迟低功耗边缘 AI 推理」兴趣；服务机器人「硬件 + AI」的定位，与他的 EE、电路/信号处理背景契合；模型蒸馏/量化/推理优化岗需要数学 + C++/Python，匹配其竞赛功底。",
    "fit_reasons": [
      "Orion-14B「千元显卡可运行」的小模型高效推理路线，直接命中「低延迟低功耗边缘推理」兴趣",
      "服务机器人「硬件 + AI」一体化，契合 EE、电路/信号处理与嵌入式背景",
      "模型蒸馏/量化/推理优化岗需要数学 + C++/Python，匹配竞赛编程 + 数奥 4 金",
      "北京总部，企业级大模型 + 机器人双赛道，实习场景务实"
    ],
    "reasoning": "猎户星空把「端侧高效推理」和「机器人硬件 + AI」结合在一起，与 Teodor 的边缘推理兴趣和硬件背景双向契合，是差异化明显的目标。",
    "sources": [
      "https://pitchhub.36kr.com/project/1679634092675842",
      "https://huggingface.co/OrionStarAI/Orion-14B-Base"
    ]
  },
  {
    "name_en": "Megvii",
    "name_zh": "旷视科技（北京旷视科技有限公司）",
    "city": "北京（总部，海淀区）",
    "founded_year": "2011",
    "category": "计算机视觉 / 边缘 AI / 大模型（AI 四小龙之一）",
    "founders": [
      { "name": "印奇 (Yin Qi)", "title": "联合创始人（清华姚班；2026 年初转任阶跃星辰 CEO）", "contact": "未公开", "contact_note": "官网 megvii.com 公开" },
      { "name": "唐文斌", "title": "联合创始人、CTO（清华）", "contact": "未公开", "contact_note": "官网 megvii.com 公开" },
      { "name": "杨沐", "title": "联合创始人（清华）", "contact": "未公开", "contact_note": "官网 megvii.com 公开" }
    ],
    "goal": "用人工智能造福人类——计算机视觉、边缘计算与深度学习框架（天元 MegEngine），推动 AI 在物联与边缘端落地。",
    "alignment": "旷视是中国「AI 四小龙」之一，深耕 CV、边缘 AI 与端侧部署（天元 MegEngine 框架、端侧推理），与 Teodor 的「边缘 AI 推理 + 信号处理」方向契合；其算法量产与工程化需要扎实的 C++/Python；清华姚班创始团队与导师 Gene Wen 的清华 AI 背景同源，便于建立学术/人脉联系。",
    "fit_reasons": [
      "边缘 AI 与端侧部署（天元 MegEngine、端侧推理）契合「小设备低延迟低功耗推理」兴趣",
      "CV/信号处理 + 算法量产，契合 EE、信号处理与 C++/Python 工程背景",
      "清华姚班创始团队，与导师 Gene Wen 的清华 AI 背景同源",
      "北京总部（海淀），AI 四小龙之一，实习体系成熟"
    ],
    "reasoning": "旷视是北京 CV 与边缘 AI 的头部公司，端侧推理方向与 Teodor 的边缘推理兴趣契合，清华系背景也与导师网络相通，是经典的高匹配目标（注：联合创始人印奇 2026 年初已转任阶跃星辰）。",
    "sources": [
      "https://wap.stockstar.com/detail/IG2026012600034536",
      "https://www.tmtpost.com/7857596.html"
    ]
  }
]`);
