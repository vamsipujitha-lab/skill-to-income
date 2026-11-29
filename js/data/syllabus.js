// Original 5 sections: trading, testing, ai, claude, tools
const VARSITY="https://zerodha.com/varsity/modules/";
const SYL = {
trading:{name:"Trading for Beginners to Pro",short:"Trading",color:"var(--l-trading)",days:60,perDay:"1.5 hr",
 forWho:"Anyone who has never traded. No finance or maths background needed.",
 outcome:["Read any stock chart and company report","Understand futures and options, and why most option buyers lose","Control risk with position size and stop loss","Test a trading idea on old data with Python, before risking money"],
 cert:"Varsity Certified exam (optional)",
 note:"<strong>Education only.</strong> No tips or buy/sell calls. SEBI's FY26 study found 87.7% of individual F&amp;O traders lost money. Practise with paper trades until you finish Level 6. Price examples use data at least 30 days old.",
 levels:[
 {name:"Foundations",days:"Days 1–11",goal:"Know what the market is and how a trade happens.",modules:[
  {name:"Money basics",course:["Zerodha Varsity – Module 1",VARSITY],topics:[
   "Why invest|Savings lose value to inflation; investing helps money grow.",
   "Inflation|Why ₹100 today buys less next year.",
   "Compounding|How returns earn more returns over time.",
   "Risk and return|Higher possible return always comes with higher risk.",
   "Asset types|Shares, bonds, gold, fixed deposits, mutual funds compared."]},
  {name:"Stock market basics",course:["Zerodha Varsity – Module 1",VARSITY],topics:[
   "What a share is|Owning a small part of a company.",
   "IPO|How a company first sells shares to the public.",
   "NSE and BSE|India's two stock exchanges and what they do.",
   "SEBI|The regulator that protects investors.",
   "Indices: Nifty and Sensex|One number that shows how the market moved.",
   "Brokers, demat and trading account|The three accounts you need and why.",
   "Market timings and holidays|When you can and cannot trade."]},
  {name:"Orders and costs",course:["Zerodha Varsity – Module 1",VARSITY],topics:[
   "Market, limit and stop-loss orders|The order types and when to use each.",
   "Delivery vs intraday|Holding shares vs buying and selling the same day.",
   "T+1 settlement|When shares and money actually move.",
   "Charges|Brokerage, STT, GST, stamp duty and how they eat profit.",
   "Contract note|Reading the bill your broker sends."]}]},
 {name:"Reading charts",days:"Days 12–24",goal:"Read price charts and spot trend, levels and signals.",modules:[
  {name:"Chart basics",course:["Zerodha Varsity – Module 2",VARSITY],topics:[
   "Line, bar and candlestick charts|Three ways to draw price.",
   "OHLC|Open, high, low, close: the four prices in every candle.",
   "Timeframes|5-minute, daily and weekly charts tell different stories.",
   "Volume|How many shares traded and why it matters."]},
  {name:"Candlestick patterns",course:["Zerodha Varsity – Module 2",VARSITY],topics:[
   "Marubozu, doji, spinning top|Single candles and what they suggest.",
   "Hammer and shooting star|Possible turning-point candles.",
   "Engulfing patterns|Two-candle reversal signals.",
   "Morning star and evening star|Three-candle reversal signals.",
   "Why patterns fail|Patterns are probabilities, not promises."]},
  {name:"Trend and levels",course:["Zerodha Varsity – Module 2",VARSITY],topics:[
   "Trend|Higher highs, lower lows, and sideways markets.",
   "Support and resistance|Prices where buying or selling often appears.",
   "Breakouts and fake breakouts|When price crosses a level, and when it traps you.",
   "Gaps|Why price jumps overnight.",
   "Dow theory|The oldest idea about how trends move."]},
  {name:"Indicators",course:["Zerodha Varsity – Module 2",VARSITY],topics:[
   "Moving averages|Smoothing price to see the trend.",
   "RSI|Measures if price moved too far, too fast.",
   "MACD|Trend and momentum in one indicator.",
   "Bollinger Bands|How wide price usually swings.",
   "ATR|Average daily move, used to set stop loss.",
   "VWAP|Average price weighted by volume, used intraday."]}]},
 {name:"Company analysis",days:"Days 25–33",goal:"Judge if a company is strong and fairly priced.",modules:[
  {name:"Financial statements",course:["Zerodha Varsity – Module 3",VARSITY],topics:[
   "Profit and loss statement|How much the company earned and spent.",
   "Balance sheet|What the company owns and owes.",
   "Cash flow statement|Where real cash came from and went.",
   "Annual report|Where to find these and what else to read."]},
  {name:"Ratios and value",course:["Fundamental investment checklist","https://zerodha.com/varsity/chapter/fundamental-investment-checklist/"],topics:[
   "EPS and P/E|Profit per share and how much you pay for it.",
   "P/B, ROE, ROCE|How well the company uses its money.",
   "Debt to equity|How much borrowing the company has.",
   "Margins and growth|Is profit growing, and how fast?",
   "Intrinsic value basics|Estimating what a company is really worth."]},
  {name:"Economy and news",course:["Zerodha Varsity modules",VARSITY],topics:[
   "Interest rates and RBI policy|Why rate changes move markets.",
   "Inflation and crude oil|How prices and oil affect companies.",
   "FII and DII flows|Big investors buying or selling.",
   "Results season|How quarterly results move stocks."]}]},
 {name:"Futures and options",days:"Days 34–45",goal:"Understand derivatives, their payoffs and their risks.",modules:[
  {name:"Futures",course:["Zerodha Varsity – Module 4",VARSITY],topics:[
   "What a futures contract is|An agreement to buy or sell later at a fixed price.",
   "Lot size and margin|Why futures need less money up front, and the danger in that.",
   "Mark-to-market|Daily profit and loss settled in your account.",
   "Expiry and rollover|What happens at month end.",
   "Hedging|Using futures to protect a portfolio."]},
  {name:"Options basics",course:["Zerodha Varsity – Module 5",VARSITY],topics:[
   "Call and put|The right to buy or to sell.",
   "Strike price and premium|The agreed price and the cost of the option.",
   "ITM, ATM, OTM|Where the strike sits against today's price.",
   "Intrinsic and time value|What the premium is made of.",
   "Buyer vs seller payoff|Who wins in which situation."]},
  {name:"Greeks and volatility",course:["Zerodha Varsity – Module 5",VARSITY],topics:[
   "Delta|How much the option moves when price moves.",
   "Theta|How the option loses value each day.",
   "Vega and implied volatility|How fear and calm change option prices.",
   "Gamma|How fast delta changes near expiry.",
   "Open interest and PCR|Reading what option traders are doing."]},
  {name:"Option strategies",course:["Zerodha Varsity – Module 6",VARSITY],topics:[
   "Covered call and protective put|Simple strategies with stock.",
   "Bull and bear spreads|Limiting both risk and reward.",
   "Straddle and strangle|Trading big moves or no moves.",
   "Iron condor|A range-bound strategy.",
   "Why most option buyers lose|Time decay, costs and probability, with SEBI data."]}]},
 {name:"Risk and mindset",days:"Days 46–52",goal:"Protect your capital and your decisions.",modules:[
  {name:"Risk management",course:["SEBI trader study (Aug 2026)","https://www.sebi.gov.in/reports-and-statistics/research/aug-2026/study-trading-behaviour-of-individual-traders-in-the-equity-derivatives-segment-fy25-fy26-_103836.html"],topics:[
   "Position sizing|Risk only 1–2% of capital on one trade.",
   "Stop loss|Decide your exit before you enter.",
   "Risk-reward|Is the possible gain worth the possible loss?",
   "Maximum daily loss|A rule to stop trading for the day.",
   "Drawdown|How deep losses can go, and how hard recovery is."]},
  {name:"Psychology and journal",course:["Varsity – Innerworth","https://zerodha.com/varsity/module/innerworth/"],topics:[
   "Fear and greed|The two emotions behind most mistakes.",
   "FOMO and revenge trading|Chasing moves and trying to win losses back.",
   "Overtrading|More trades usually means more losses.",
   "Trading journal|Writing every trade and reviewing it weekly."]},
  {name:"Rules, tax and safety",course:["Zerodha Varsity modules",VARSITY],topics:[
   "Spotting scams|Tip groups, guaranteed returns, dabba trading.",
   "Checking SEBI registration|How to verify an advisor before you trust them.",
   "Tax on trading|Short and long term gains, and F&O as business income.",
   "What SEBI data says|Why 9 in 10 F&O traders lose."]}]},
 {name:"Automation with Python",days:"Days 53–60",goal:"Test ideas on old data and build a practice bot.",modules:[
  {name:"Python for market data",course:["Algorithmic trading with Python (freeCodeCamp)","https://www.freecodecamp.org/news/algorithmic-trading-using-python-course/"],topics:[
   "Python setup and Colab|Run code in the browser for free.",
   "pandas basics|Tables of prices in Python.",
   "Loading historical data|Getting old prices from NSE archives.",
   "Plotting price and indicators|Drawing your own charts."]},
  {name:"Backtesting",course:["Algo trading with Kite Connect (Quantra, free)","https://quantra.quantinsti.com/course/algo-trading-zerodha-kite"],topics:[
   "Writing a simple strategy|Rules a computer can follow.",
   "Including costs and slippage|Why backtests look better than real life.",
   "Overfitting|When a strategy only works on the past.",
   "Results: win rate, drawdown, Sharpe|How to judge a backtest honestly."]},
  {name:"Broker APIs and paper trading",course:["Algo trading with Kite Connect (Quantra, free)","https://quantra.quantinsti.com/course/algo-trading-zerodha-kite"],topics:[
   "What a broker API is|Placing orders with code.",
   "SEBI algo rules 2026|Algo-ID, static IP, and the 10 orders-per-second limit.",
   "Paper trading bot|Running your strategy without real money.",
   "Logging and alerts|Knowing what your bot did and why."]}]}
 ],
 repos:[["nickmccullum/algorithmic-trading-python","https://github.com/nickmccullum/algorithmic-trading-python","Code for the freeCodeCamp algo trading course."]]
},

testing:{name:"Manual Tester to Automation + AI Tester",short:"Testing",color:"var(--l-testing)",days:115,perDay:"2 hr",
 forWho:"Manual testers and freshers. Basic computer use is enough; coding is taught from zero.",
 outcome:["Automate web apps with Playwright and Selenium","Automate Android and iOS apps with Appium","Design and build a full hybrid framework (UI + API + mobile)","Use AI and MCP to plan, write and fix tests faster, and earn from testing"],
 cert:"Postman API Fundamentals Student Expert badge (free)",
 levels:[
 {name:"Testing foundations",days:"Days 1–13",goal:"Strong manual testing base that automation builds on.",modules:[
  {name:"Testing basics",course:["Software testing tutorial (Guru99, free)","https://www.guru99.com/software-testing.html"],topics:[
   "SDLC and STLC|Where testing fits in building software.",
   "Types of testing|Functional, regression, smoke, sanity, UAT.",
   "Writing test cases|Clear steps, data and expected results.",
   "Bug life cycle|From found to fixed to closed.",
   "Writing a good bug report|Title, steps, actual vs expected, evidence.",
   "Agile, Scrum and Jira|How teams plan and track work.",
   "Waterfall, V-model and Agile|Different ways teams build software, and where testing sits in each.",
   "Verification vs validation|Building the product right vs building the right product."]},
  {name:"Test design techniques",course:["ISTQB Foundation syllabus (free PDF)","https://www.istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/"],topics:[
   "Black-box, white-box, gray-box|Testing with and without seeing the code.",
   "Equivalence partitioning|Group inputs that behave the same; test one from each group.",
   "Boundary value analysis|Most bugs hide at the edges, like 0, 1 and the maximum.",
   "Decision tables and state transitions|Testing rules and screens that change state.",
   "Exploratory testing|Learning and testing at the same time, without a script.",
   "Risk-based prioritisation|Test what would hurt most if it broke.",
   "Test plan and strategy|What to test, how, by whom, and when it is enough.",
   "Test data management|Creating safe, realistic data for tests.",
   "Root cause analysis|Finding why a bug happened, not just where."]},
  {name:"Test levels and tools",course:["ISTQB Foundation syllabus (free PDF)","https://www.istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/"],topics:[
   "Unit, integration, system, acceptance|The four levels of testing.",
   "Test management tools|Keeping test cases in Jira with Zephyr or Xray, or TestRail.",
   "TDD and BDD|Writing tests first; Gherkin and Cucumber in plain English."]}]},
 {name:"Coding base",days:"Days 14–28",goal:"Enough coding for Playwright (TypeScript) and Selenium/Appium (Java).",modules:[
  {name:"Git and GitHub",course:["Introduction to GitHub","https://github.com/skills/introduction-to-github"],topics:[
   "What version control is|Saving every change safely.",
   "Repos, commits, branches|The core Git ideas.",
   "Pull requests|Asking to merge your changes.",
   "Your portfolio repo|Showing your work to clients."]},
  {name:"Web basics for testers",course:["JavaScript full course (freeCodeCamp)","https://www.freecodecamp.org/news/full-javascript-course-for-beginners/"],topics:[
   "HTML and the DOM|How a web page is built.",
   "CSS selectors and XPath|Finding elements on a page.",
   "Browser DevTools|Inspecting elements and network calls."]},
  {name:"JavaScript and TypeScript",course:["TypeScript for beginners","https://www.freecodecamp.org/news/learn-typescript-beginners-guide/"],topics:[
   "Variables and data types|Storing values.",
   "Conditions and loops|Making decisions and repeating steps.",
   "Functions|Reusable blocks of code.",
   "Arrays and objects|Lists and records of data.",
   "Async and await|Waiting for pages and APIs.",
   "TypeScript basics|Types that catch mistakes early."]},
  {name:"Java for testers",course:["Java Full Course (Bro Code)","https://www.youtube.com/watch?v=xk4_1vDrzzo"],topics:[
   "Java setup, JDK and IntelliJ|Getting ready to code.",
   "Classes and objects|The building blocks of Java tests.",
   "Inheritance and interfaces|Reusing code in a framework.",
   "Collections|Lists, maps and sets.",
   "Exceptions|Handling errors cleanly.",
   "Maven|Managing libraries and running tests."]}]},
 {name:"Playwright with AI and MCP",days:"Days 29–49",goal:"Modern web automation, powered by AI.",modules:[
  {name:"Playwright core",course:["Playwright + AI (TestGuild, free)","https://testguild.com/mastering-web-automation-with-ai-course/"],topics:[
   "Install and first test|Setting up Playwright in VS Code.",
   "Locators|getByRole, getByText and other ways to find elements.",
   "Actions|Click, type, select, upload.",
   "Assertions|Checking the page shows what it should.",
   "Auto-waiting|Why Playwright tests are less flaky.",
   "Codegen and UI mode|Recording and debugging tests.",
   "Fixtures and hooks|Setup and cleanup for each test.",
   "Screenshots, video and trace|Evidence when a test fails.",
   "Parallel and cross-browser|Chrome, Firefox and Safari at once.",
   "Network mocking|Faking API responses to test edge cases."]},
  {name:"Playwright + AI + MCP",course:["Playwright test agents (official docs)","https://playwright.dev/docs/test-agents"],topics:[
   "What MCP means for testers|A standard way for AI assistants to use tools like a browser.",
   "Playwright MCP server|Letting an AI assistant open pages, click and read results.",
   "Playwright test agents|Official planner, generator and healer agents.",
   "Planning tests with AI|Turning a feature into a test plan, then reviewing it.",
   "Generating tests with AI|Getting a first draft of a test, then cleaning it up.",
   "Healing broken tests|Fixing changed locators, and knowing when a failure is a real bug.",
   "Reviewing AI-written tests|Checking assertions, data and coverage yourself."]}]},
 {name:"Selenium with AI and MCP",days:"Days 50–61",goal:"The tool many companies and interviews still use.",modules:[
  {name:"Selenium WebDriver (Java)",course:["Selenium documentation","https://www.selenium.dev/documentation/"],topics:[
   "Selenium architecture|WebDriver, browser drivers and Selenium Manager.",
   "Locators: id, CSS, XPath|Writing locators that do not break.",
   "Waits|Implicit, explicit and fluent waits.",
   "TestNG or JUnit|Running, grouping and prioritising tests.",
   "Handling alerts, frames, windows|Tricky page parts.",
   "Page Object Model and Page Factory|Clean, reusable page classes.",
   "Selenium Grid and parallel runs|Many browsers at once.",
   "Selenium vs Playwright|When each is used."]},
  {name:"Selenium + AI + MCP",course:["MCP server for Selenium (community)","https://github.com/angiejones/mcp-selenium"],topics:[
   "AI-generated page objects|Drafting page classes from a page, then reviewing.",
   "Self-healing locators|Tools that find an element after the page changes.",
   "Selenium MCP server|Letting an AI assistant drive Selenium.",
   "AI for flaky test triage|Grouping failures and spotting patterns."]}]},
 {name:"API testing",days:"Days 62–70",goal:"Test the backend that every app depends on.",modules:[
  {name:"API basics",course:["Postman Academy","https://academy.postman.com/"],topics:[
   "What an API is|How apps talk to servers.",
   "HTTP methods|GET, POST, PUT, DELETE.",
   "Status codes|200, 400, 401, 404, 500 and what they mean.",
   "JSON|The data format APIs use."]},
  {name:"Postman and code",course:["Postman Student Expert badge","https://academy.postman.com/postman-api-fundamentals-student-expert-certification-1"],topics:[
   "Collections and environments|Organising requests.",
   "Writing tests in Postman|Checking responses automatically.",
   "Authentication and tokens|Testing secure APIs.",
   "Newman|Running Postman tests from the command line.",
   "API tests in Playwright|UI and API tests in one framework.",
   "REST Assured (Java)|API tests in the Selenium/Appium Java stack."]}]},
 {name:"Mobile testing with Appium, AI and MCP",days:"Days 71–89",goal:"Automate Android and iOS apps.",modules:[
  {name:"Mobile testing basics",course:["Appium documentation","https://appium.io/docs/en/latest/"],topics:[
   "Native, hybrid and mobile web apps|Three kinds of mobile apps.",
   "Android vs iOS testing|Differences that change your tests.",
   "Emulators, simulators, real devices|Where to run tests.",
   "Android Studio, adb and Xcode setup|Tools you need.",
   "Manual mobile checks|Install, interrupts, network, rotation, permissions."]},
  {name:"Appium automation",course:["Appium documentation","https://appium.io/docs/en/latest/"],topics:[
   "Appium 2 architecture|Server, drivers and client libraries.",
   "UiAutomator2 and XCUITest drivers|Android and iOS engines.",
   "Appium Inspector|Finding elements on a phone screen.",
   "Mobile locators|Accessibility id, id, XPath and their trade-offs.",
   "Gestures|Tap, swipe, scroll and long press with W3C actions.",
   "App states, permissions, deep links|Controlling the app from tests.",
   "Hybrid apps and webviews|Switching contexts between native and web.",
   "Screen objects|The Page Object Model for mobile.",
   "Parallel devices and device clouds|BrowserStack and Sauce Labs device farms.",
   "Practice app|Sauce Labs My Demo App for Android and iOS."]},
  {name:"Appium + AI + MCP",course:["Appium MCP server (official)","https://github.com/appium/appium-mcp"],topics:[
   "Appium MCP server|Letting an AI assistant drive a phone through Appium.",
   "Mobile MCP servers|Other MCP servers for Android and iOS devices.",
   "AI-generated mobile tests|First drafts from a screen, then reviewed.",
   "AI visual checks|Catching layout problems on many screen sizes.",
   "Limits of AI on mobile|Gestures, timing and device differences to verify yourself."]}]},
 {name:"Framework design and implementation",days:"Days 90–100",goal:"Build a framework a team can use for years.",modules:[
  {name:"Architecture",course:["Playwright course (Mukesh Otwani)","https://classcentral.com/course/youtube-playwright-automation-tutorial-for-beginners-from-scratch-412487"],topics:[
   "Framework layers|Tests, pages/screens, API clients, utilities, config.",
   "Design patterns|Page Object, Screenplay, Factory, Singleton driver, Builder.",
   "Configuration and environments|Dev, QA, staging without code changes.",
   "Test data strategy|Builders, fixtures and cleaning up after tests.",
   "Logging and reporting|Allure and HTML reports people actually read.",
   "Retries and flaky tests|When to retry, and when to fix.",
   "Hybrid framework|UI, API and mobile tests sharing one core.",
   "BDD layer|Cucumber on top of your framework.",
   "Running in Docker and CI|Same results on every machine.",
   "Code reviews and standards|Keeping the framework clean.",
   "Quality metrics|Pass rate, flakiness, run time, coverage."]}]},
 {name:"Advanced skills",days:"Days 101–107",goal:"Skills that raise your pay.",modules:[
  {name:"CI/CD and tools",course:["Test with Actions (GitHub Skills)","https://github.com/skills/test-with-actions"],topics:[
   "GitHub Actions|Tests run on every code change.",
   "Docker basics|Same test setup on any machine.",
   "Performance testing intro|Checking speed under load with k6 or JMeter.",
   "Accessibility testing|Making apps usable for everyone, with tools like axe and Lighthouse.",
   "Security testing basics|The OWASP Top 10 risks every tester should check.",
   "Compatibility and responsive testing|Different browsers, phones and screen sizes.",
   "Web performance checks|Page speed with Lighthouse.",
   "Logs and monitoring|Using logs to find what went wrong in production.",
   "Cypress overview|Another popular web automation tool, compared with Playwright."]},
  {name:"AI and MCP for testers",course:["Playwright test agents (official docs)","https://playwright.dev/docs/test-agents"],topics:[
   "Using AI to write test ideas|Faster test design, checked by you.",
   "Connecting AI assistants to tools with MCP|Browser, device, cloud and tracker servers.",
   "Device cloud MCP|Running tests on BrowserStack from an AI assistant.",
   "Testing AI chatbots|Accuracy, safety and consistency checks.",
   "Evals for AI apps|A fixed set of examples run after every change, with scorers and a model judge you have checked; the build fails when quality drops.",
   "Testing AI for prompt injection|Attack examples hidden in documents and pages, and why passing them does not prove the app is safe.",
   "Privacy when using AI|Never paste real customer data.",
   "Limits of AI in testing|What you must still verify yourself."]}]},
 {name:"Career and earning",days:"Days 108–115",goal:"Turn the skill into income.",modules:[
  {name:"Get hired or get clients",course:["Upwork","https://www.upwork.com"],topics:[
   "Portfolio and README|Making your GitHub easy to judge.",
   "Resume and LinkedIn|Showing automation and AI skills clearly.",
   "Interview questions|Playwright, Selenium, Appium, API and framework questions.",
   "Paid testing sites|UI feedback sites vs bug-finding sites.",
   "Upwork and Fiverr profiles|Writing a profile that wins work.",
   "Proposals and pricing|What to charge and how to pitch."]}]}
 ],
 earn:true,
 repos:[["AutomationPanda/awesome-web-testing-playwright","https://github.com/AutomationPanda/awesome-web-testing-playwright","Practice project for Playwright web testing."],["microsoft/playwright-mcp","https://github.com/microsoft/playwright-mcp","Official Playwright MCP server."],["appium/appium-mcp","https://github.com/appium/appium-mcp","Official Appium MCP server."],["saucelabs/my-demo-app-android","https://github.com/saucelabs/my-demo-app-android","Practice Android app for Appium."],["saucelabs/my-demo-app-ios","https://github.com/saucelabs/my-demo-app-ios","Practice iOS app for Appium."]]
},


ai:{name:"AI with Projects",short:"AI",color:"var(--l-ai)",days:140,perDay:"2 hr",
 forWho:"Anyone curious about AI. School-level maths is enough; Python is taught from zero.",
 outcome:["Write Python and work with data","Understand how machine learning and LLMs work inside","Build generative AI apps such as chat-with-your-PDF","Build AI agents that use tools","Build 8 portfolio projects (RAG, agent, MCP, evals, tracing, fine-tuning, AI security, model routing) that you can measure and explain in an interview"],
 cert:"Hugging Face Agents Course certificate (free); CS50P certificate (free)",
 levels:[
 {name:"Foundations",days:"Days 1–18",goal:"Python, GitHub and the big picture of AI.",modules:[
  {name:"What AI is",course:["Generative AI for Beginners","https://github.com/microsoft/generative-ai-for-beginners"],topics:[
   "AI, ML, deep learning, GenAI|How these words relate.",
   "What LLMs can and cannot do|Strengths, mistakes and limits.",
   "Real uses of AI|Examples from work and daily life."]},
  {name:"Python",course:["CS50's Python (Harvard)","https://cs50.harvard.edu/python"],topics:[
   "Variables and types|Storing numbers and text.",
   "Conditions and loops|Decisions and repetition.",
   "Functions|Reusable code.",
   "Lists and dictionaries|Collections of data.",
   "Files and errors|Reading files and handling problems.",
   "Libraries and virtual environments|Installing and using packages.",
   "Classes|Grouping data and behaviour."]},
  {name:"Git and GitHub",course:["GitHub Skills","https://skills.github.com"],topics:[
   "Commits and branches|Saving your work safely.",
   "Your first public repo|Sharing a project."]}]},
 {name:"Data skills",days:"Days 19–29",goal:"Load, clean and chart data.",modules:[
  {name:"Data tools",course:["Kaggle Learn: pandas","https://www.kaggle.com/learn/pandas"],topics:[
   "Jupyter and Google Colab|Free notebooks in the browser.",
   "NumPy|Fast maths on lists of numbers.",
   "pandas|Working with tables of data.",
   "matplotlib|Drawing charts.",
   "Cleaning data|Missing values, wrong types, duplicates."]},
  {name:"Maths you need",course:["Khan Academy: linear algebra","https://www.khanacademy.org/math/linear-algebra"],topics:[
   "Vectors and matrices|Lists and tables of numbers.",
   "Probability basics|Chance and averages.",
   "The idea of a derivative|How a small change affects a result."]}]},
 {name:"Machine learning",days:"Days 30–47",goal:"Train and judge simple models.",modules:[
  {name:"ML basics",course:["Google Machine Learning Crash Course","https://developers.google.com/machine-learning/crash-course"],topics:[
   "Supervised and unsupervised learning|Learning with and without answers.",
   "Regression|Predicting a number.",
   "Classification|Predicting a category.",
   "Train and test split|Checking the model on unseen data.",
   "Accuracy, precision, recall|Measuring how good a model is.",
   "Overfitting|When a model memorises instead of learns.",
   "scikit-learn project|Your first full ML project."]}]},
 {name:"Deep learning and LLMs",days:"Days 48–64",goal:"See how neural networks and LLMs work inside.",modules:[
  {name:"Neural networks",course:["Neural Networks: Zero to Hero","https://karpathy.ai/zero-to-hero.html"],topics:[
   "Neurons and layers|The building blocks.",
   "Backpropagation|How a network learns from mistakes.",
   "PyTorch basics|The main deep learning library.",
   "Embeddings|Turning words into numbers with meaning."]},
  {name:"Transformers and LLMs",course:["Hugging Face LLM course","https://huggingface.co/learn/llm-course"],topics:[
   "Attention and transformers|The idea behind modern AI.",
   "Tokens|How text is split for a model.",
   "Pretraining, fine-tuning, RLHF|How chat models are made.",
   "Using open models|Running models from Hugging Face."]}]},
 {name:"Generative AI",days:"Days 65–82",goal:"Build useful GenAI apps.",modules:[
  {name:"Prompting and APIs",course:["Prompt Engineering for Developers","https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/"],topics:[
   "Prompt engineering|Clear instructions, examples, roles.",
   "Zero-shot and few-shot prompts|Asking with no examples vs with a few examples.",
   "Chain of thought|Asking the model to work step by step.",
   "Temperature and top-p|Settings that make answers more creative or more consistent.",
   "Hallucinations|Why models invent facts and how to reduce it.",
   "Context engineering|Giving the model the right information at the right time.",
   "Calling an LLM API|Your first AI app in code.",
   "Streaming responses|Showing the answer word by word.",
   "Structured output|Getting JSON back reliably.",
   "Tokens and cost|Keeping AI apps cheap."]},
  {name:"Choosing and running models",course:["Hugging Face LLM course","https://huggingface.co/learn/llm-course"],topics:[
   "Open vs closed models|Trade-offs in cost, privacy and quality.",
   "Choosing the right model|Speed, price and quality for your task.",
   "Running models on your laptop|Local models with Ollama or LM Studio.",
   "Multimodal AI|Models that understand images, audio and video.",
   "Speech to text and text to speech|Voice in and voice out.",
   "Model routing and AI gateways|Send easy tasks to a cheaper model and hard ones to a stronger model, with a fallback if a call fails."]},
  {name:"RAG: chat with your documents",course:["Generative AI for Beginners","https://github.com/microsoft/generative-ai-for-beginners"],topics:[
   "Embeddings and vector databases|Searching by meaning.",
   "Chunking documents|Splitting PDFs for search.",
   "Retrieval-augmented generation|Answers grounded in your files.",
   "Evaluating answers|Checking accuracy and sources."]},
  {name:"More GenAI",course:["Hugging Face LLM course","https://huggingface.co/learn/llm-course"],topics:[
   "Image generation basics|How text-to-image works.",
   "Fine-tuning basics (LoRA)|Teaching a model your style cheaply.",
   "When not to fine-tune|If facts change often, or better prompts or RAG would do, fine-tuning is the wrong tool. Prove the need with a baseline first.",
   "Responsible AI|Bias, privacy and safety."]}]},
 {name:"Agentic AI",days:"Days 83–96",goal:"Build agents that plan and use tools.",modules:[
  {name:"Agent fundamentals",course:["Hugging Face Agents Course","https://huggingface.co/learn/agents-course"],topics:[
   "What an AI agent is|An LLM that can take steps and use tools.",
   "Tool use and function calling|Letting AI call your code.",
   "Planning and ReAct|Think, act, observe, repeat.",
   "The agent loop and stopping rules|How an agent keeps going and when it must stop.",
   "Short-term and long-term memory|Remembering within a task and across sessions.",
   "Human in the loop|Asking a person before risky steps."]},
  {name:"Safety, evaluation and monitoring",course:["AI Agents for Beginners","https://github.com/microsoft/ai-agents-for-beginners"],topics:[
   "Prompt injection and jailbreaks|How attackers trick AI apps, and defences.",
   "Tool permissions and sandboxing|Limiting what an agent is allowed to do.",
   "Protecting private data|Removing personal details before sending to AI.",
   "Evaluating RAG and agents|Measuring quality with tools like Ragas and DeepEval.",
   "Tracing and observability|Seeing every step with Langfuse or LangSmith.",
   "Cost and speed monitoring|Tracking spend and response time in production.",
   "Evals as a regression suite|Run a fixed test set after every change and fail the build when quality drops.",
   "OWASP Top 10 for LLM apps|The most common risks in AI apps, starting with prompt injection."]},
  {name:"Frameworks and protocols",course:["AI Agents for Beginners","https://github.com/microsoft/ai-agents-for-beginners"],topics:[
   "smolagents|Hugging Face's simple agent library.",
   "LangGraph|Agents as step-by-step graphs.",
   "MCP|A standard way to connect AI to tools and data.",
   "Multi-agent systems|Several agents working together.",
   "Guardrails and evaluation|Keeping agents safe and correct."]},
  {name:"Deploy your app",course:["Streamlit: get started","https://docs.streamlit.io/get-started"],topics:[
   "Streamlit or Gradio UI|A simple web page for your app.",
   "FastAPI|Serving your AI as an API.",
   "Hugging Face Spaces|Free hosting for demos."]},
  {name:"AI coding assistants",course:["Claude Academy","https://academy.claude.com"],topics:[
   "What a coding agent is|AI that reads, writes and runs code for you.",
   "Using Claude Code or Cursor|Building faster with an AI pair programmer.",
   "Reviewing AI-written code|Checking, testing and owning what the AI wrote."]}]},
 {name:"Project lab 1: build the core apps",days:"Days 97–116",goal:"Build, measure and explain four AI apps. Each project is done when it passes the done-when checklist (Level 8).",modules:[
  {name:"Project 1: research assistant (RAG)",course:["Generative AI for Beginners","https://github.com/microsoft/generative-ai-for-beginners"],topics:[
   "Project 1: chat with your PDFs|Build: take 20–50 documents you know well, split them into chunks, embed and index them, retrieve and rerank the best passages, and answer with the source of every claim.",
   "Research assistant: measure it|Write 20 test questions with known answers. Measure retrieval hit rate, faithfulness to the sources, correct citations and speed.",
   "Research assistant: failure cases|Wrong chunk size, answers with no source, an old index after files change, and questions the documents cannot answer: it must say it does not know."]},
  {name:"Project 2: test-case or support agent (agents)",course:["Hugging Face Agents Course","https://huggingface.co/learn/agents-course"],topics:[
   "Project 2: test-case writer agent|Build: an agent with 3–5 tools with typed inputs (read a feature spec, look up existing tests, save a draft), a step limit, a cost limit and a log of every step. Or a support agent that looks up an order and sends refunds above a limit to a person.",
   "Agent project: measure it|Tasks finished, wrong tool calls, steps per task and cost per finished task.",
   "Agent project: failure cases|Endless loops, made-up tool inputs, and actions without approval. Put the controls in code (schemas, limits, approvals), not only in the prompt."]},
  {name:"Project 3: developer tools server (MCP)",course:["Model Context Protocol docs","https://modelcontextprotocol.io/docs/getting-started/intro"],topics:[
   "MCP server: build it|Pick the server SDK for your language and offer 2–3 tools (read a repo file, list open issues, run tests in a sandbox) with clear names, descriptions and input schemas. Read-only by default; ask before any write.",
   "MCP server: measure it|Tool calls that succeed, clear error messages, time per call, and how often the client picks the right tool.",
   "MCP server: failure cases|Vague tool descriptions, tools that can write by default, and secrets leaking into results."]},
  {name:"Project 4: AI regression suite (evals)",course:["anthropics/courses (prompt evaluations)","https://github.com/anthropics/courses"],topics:[
   "Eval suite: build it|Collect 30–50 real examples with expected results. Write scorers (exact match, a model judge with a clear rubric, tool-call checks), run them after every prompt, model or code change, and save each run.",
   "Eval suite: measure it|Pass rate per scorer, change between two versions, and how often the model judge agrees with your own review.",
   "Eval suite: failure cases|Tiny datasets, a model judge nobody checked, and tests that never fail. Make the build fail when a key score drops."]}]},
 {name:"Project lab 2: production skills and portfolio",days:"Days 117–140",goal:"Make your apps observable, cheaper and safer, then publish all of them.",modules:[
  {name:"Project 5: tracing and dashboards (LLMOps)",course:["OpenTelemetry: what it is","https://opentelemetry.io/docs/what-is-opentelemetry/"],topics:[
   "Observability: build it|Add a trace id to every request of an earlier project. Record prompts, tool calls, tokens, time and cost per step, send them to a tracing tool, build a dashboard and set one alert you have tested.",
   "Observability: measure it|Response time of the slowest 5% (p95), error rate, cost per finished task, and share of requests with a full trace.",
   "Observability: failure cases|Logging passwords or personal data, traces you cannot link to a request, and a dashboard nobody watches. When a user reports a bad answer, find its trace and add the case to your eval suite."]},
  {name:"Project 6: small model for one task (fine-tuning)",course:["Hugging Face LLM course","https://huggingface.co/learn/llm-course"],topics:[
   "Fine-tuning: build it|Pick a narrow task with a clear right answer (for example sorting support tickets). Make a clean training set and a separate test set, tune a small open model with LoRA, and compare it with a prompted bigger model.",
   "Fine-tuning: measure it|Test accuracy against the prompted baseline, cost per 1,000 requests, speed, and results on rare cases.",
   "Fine-tuning: failure cases|Test data leaking into training, overfitting, and tuning when better prompts or RAG would do."]},
  {name:"Project 7: prompt-injection guard (AI security)",course:["OWASP Top 10 for LLM apps","https://owasp.org/www-project-top-10-for-large-language-model-applications/"],topics:[
   "Injection guard: build it|A layer in front of an agent that treats documents, web pages and emails as data, never as instructions. Allow-list the tools, ask approval for sensitive actions, flag instruction-like text and log blocked attempts.",
   "Injection guard: measure it|Write 20 attack examples and add them to your eval suite. Count attacks caught, normal content wrongly blocked, and sensitive actions that reached approval.",
   "Injection guard: failure cases|Trusting retrieved text and tools with broad access. Passing your tests does not prove it is safe: assume some attacks get through and limit what the agent can do."]},
  {name:"Project 8: AI gateway (model routing)",course:["LiteLLM proxy docs","https://docs.litellm.ai/docs/simple_proxy"],topics:[
   "AI gateway: build it|One API in front of two or more models (for example with the open-source LiteLLM). Send simple tasks to a cheaper model and hard ones to a stronger one, with timeouts, retries and a fallback model.",
   "AI gateway: measure it|Cost per task, quality score per route (from your eval suite), how often the fallback is used, and p95 response time.",
   "AI gateway: failure cases|Routing on guesses without a quality check, one provider as a single point of failure, and no spending limit."]},
  {name:"Build and publish",course:["GitHub Skills","https://skills.github.com"],topics:[
   "Done-when checklist|A project is done when it runs end to end on real examples, has a number that shows how well it works, you know three ways it fails and what you did about each, the README explains your choices, and you can explain it in two minutes.",
   "Project 3: news summariser|Optional warm-up: a daily summary of market news (education only).",
   "README and demo video|Making projects easy to understand.",
   "Sharing on LinkedIn|Posting your work to get noticed."]}]}
 ],
 repos:[["microsoft/generative-ai-for-beginners","https://github.com/microsoft/generative-ai-for-beginners","21 lessons with code."],["microsoft/ai-agents-for-beginners","https://github.com/microsoft/ai-agents-for-beginners","Agent lessons with code and videos."],["huggingface/agents-course","https://github.com/huggingface/agents-course","Code for the free certified agents course."],["karpathy/nn-zero-to-hero","https://github.com/karpathy/nn-zero-to-hero","Notebooks for the Zero to Hero lectures."]]
},

claude:{name:"Claude: Beginner to Power User",short:"Claude",color:"var(--l-claude)",days:50,perDay:"45 min",
 forWho:"Anyone. Weeks 1–5 (Everyone lane) need no coding: stop there if you do not code. Weeks 6–10 (Builders lane) need basic Python.",
 outcome:["Use Claude well for daily work and study","Know where AI is strong and where it goes wrong","Hand real tasks to Claude and check the result","Build with Claude Code, agents, MCP and the Claude API","Finish the official free Claude Academy courses in the right order"],
 cert:"Free completion badge for each Claude Academy course (not a certification)",
 note:"Two lanes. Everyone (weeks 1–5, about 16 hours of official lessons) and Builders (weeks 6–10, about 34 hours in all). All courses are free on Claude Academy (academy.claude.com); names change, so search the title there. Finish one course before starting the next. Skip unless it is your job: Enterprise rollout (for admins), AI-native SDLC playbook (for engineering leads), Claude Tag (for teams using it in Slack), and the Amazon Bedrock and Google Cloud copies of the API course (take only one). A course badge is not a certification: Claude certification exams are paid and open only to people at Claude Partner Network companies. Claude Code needs a paid Claude plan.",
 levels:[
 {name:"Everyone · Week 1: Getting started",days:"Days 1–5",goal:"Use Claude confidently every day.",modules:[
  {name:"Claude 101",course:["Claude Academy: Claude 101","https://academy.claude.com"],topics:[
   "What Claude is|An AI assistant made by Anthropic.",
   "Free and paid plans|What each plan includes.",
   "Your first chats|Asking clear questions and following up.",
   "Uploading files and images|Asking about your own documents.",
   "Projects|Keeping files and chats for one topic together.",
   "Privacy settings|Controlling memory and data use."]}]},
 {name:"Everyone · Week 2: AI Fluency and prompting",days:"Days 6–10",goal:"Work with AI well, beyond writing one good prompt.",modules:[
  {name:"AI Fluency: Framework and foundations",course:["Claude Academy: AI Fluency: Framework & Foundations","https://academy.claude.com"],topics:[
   "The 4D framework|Delegation, Description, Discernment and Diligence: four habits for working with AI.",
   "Delegation|Deciding what to give the AI and what to keep for yourself.",
   "Discernment|Judging whether an answer is good enough to use.",
   "Diligence|Being honest and responsible about how you used AI."]},
  {name:"Prompt skills",course:["Prompt engineering guide","https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview"],topics:[
   "Be clear and specific|Say the goal, audience and format.",
   "Give context|Background that changes the answer.",
   "Use examples|Show good and bad samples.",
   "Ask for step-by-step thinking|Better answers on hard problems.",
   "Structure with tags and lists|Organising long prompts.",
   "Improve by iterating|Refining a prompt in rounds.",
   "Your prompt library|Saving prompts that work."]}]},
 {name:"Everyone · Week 3: Strengths, limits and real work",days:"Days 11–15",goal:"Know when to trust Claude and save real hours.",modules:[
  {name:"AI capabilities and limitations",course:["Claude Academy: AI Capabilities and Limitations","https://academy.claude.com"],topics:[
   "What AI does well|Drafting, summarising, explaining and coding help.",
   "Where AI goes wrong|Made-up facts, old information and maths slips, said with confidence.",
   "Checking an answer|Ask for sources, test the claim, compare with a trusted reference."]},
  {name:"Claude for everyday work",course:["Claude Academy: Claude 101","https://academy.claude.com"],topics:[
   "When to trust and when to check|Spotting mistakes.",
   "Research with web search|Answers with sources.",
   "Documents, sheets and slides|Making and editing work files.",
   "Analysing data|Questions about a spreadsheet.",
   "Writing test cases and bug reports|Uses for testers.",
   "Connecting your apps|Using Claude with Drive, email and more."]}]},
 {name:"Everyone · Week 4: AI Fluency for your field",days:"Days 16–20",goal:"Apply AI to your own study or job, and work with agents.",modules:[
  {name:"Your AI Fluency version",course:["Claude Academy: AI Fluency (pick one version)","https://academy.claude.com"],topics:[
   "Pick one version|There are nine: students, educators, K-12 educators, training the trainer, builders, creative work, facilitators, nonprofits and small businesses. Take only the one closest to you.",
   "Use it on a real task|Try the habits on one piece of your own study or work."]},
  {name:"Human-agent teams",course:["Claude Academy: Building effective human-agent teams","https://academy.claude.com"],topics:[
   "What to hand to an agent|Tasks an AI agent can run on its own, and ones that need you.",
   "Reviewing an agent's work|Checking, correcting and staying responsible for the result."]}]},
 {name:"Everyone · Week 5: Hand real tasks to Claude",days:"Days 21–25",goal:"Let Claude do whole tasks on your computer. Non-coders finish here.",modules:[
  {name:"Claude Cowork",course:["Claude Academy: Introduction to Claude Cowork","https://academy.claude.com"],topics:[
   "What Cowork is|Claude working on whole tasks with your files on your computer.",
   "Handing over a task|Give the goal, the files and what \"done\" looks like.",
   "Checking what it made|Review the result before you use or send it."]},
  {name:"Finish and share",course:["Claude Academy","https://academy.claude.com"],topics:[
   "Download certificates|Each finished course gives a completion badge. It is not a Claude certification: say \"completed Claude Academy courses\" on your CV, not \"certified\".",
   "Add to LinkedIn|Making them visible to employers.",
   "Share one project|Proof beyond a certificate."]}]},
 {name:"Builders · Week 6: Claude Code",days:"Days 26–30",goal:"Hand coding work to Claude from your terminal.",modules:[
  {name:"Claude Code",course:["Claude Academy: Claude Code 101 + Claude Code in Action","https://academy.claude.com"],topics:[
   "What a coding agent is|Claude reads, edits and runs code in your project.",
   "Install and first session|Starting Claude Code in a project folder.",
   "CLAUDE.md project memory|A file that tells Claude your project's rules.",
   "Plan mode|Agree the plan before any code changes.",
   "Permissions and safety|Choosing what Claude may do without asking.",
   "Slash commands|Shortcuts such as clearing or compacting the conversation.",
   "Managing context|Keeping long sessions focused and cheaper.",
   "Connecting tools with MCP|Giving Claude Code access to other tools.",
   "Subagents|Splitting big work into focused helpers.",
   "Skills|Reusable instructions for repeated tasks.",
   "Hooks|Running your own checks before or after Claude acts.",
   "Git, worktrees and GitHub Actions|Using Claude Code with branches and CI.",
   "Usage and cost|Plans, limits and ways to use fewer tokens."]}]},
 {name:"Builders · Week 7: Agents, skills and the Platform",days:"Days 31–35",goal:"Split work between agents and reuse instructions.",modules:[
  {name:"Subagents and agent skills",course:["Claude Academy: Introduction to subagents + Introduction to agent skills","https://academy.claude.com"],topics:[
   "Designing subagents|Giving each helper one clear job and only the tools it needs.",
   "Writing an agent skill|A folder of instructions Claude loads when a task needs it."]},
  {name:"Claude Platform 101",course:["Claude Academy: Claude Platform 101","https://academy.claude.com"],topics:[
   "Choosing a model|Bigger models for hard work, smaller ones for speed and cost.",
   "Platform features|The Console, workspaces, usage limits and billing at a glance."]}]},
 {name:"Builders · Week 8: Model Context Protocol",days:"Days 36–40",goal:"Connect Claude to outside tools and data.",modules:[
  {name:"MCP",course:["Claude Academy: Introduction to Model Context Protocol","https://academy.claude.com"],topics:[
   "Introduction to MCP|Connecting Claude to tools and data.",
   "MCP hosts, clients and servers|The three parts and what each does.",
   "Build a small MCP server|Example: read a CSV file."]},
  {name:"MCP: Advanced topics",course:["Claude Academy: Model Context Protocol: Advanced Topics","https://academy.claude.com"],topics:[
   "Resources and prompts|Sharing data and ready-made prompts, not only tools.",
   "Local and remote servers|Running a server on your computer or hosting one others can use."]}]},
 {name:"Builders · Week 9: Build with the Claude API",days:"Days 41–45",goal:"Make your own Claude-powered app.",modules:[
  {name:"Claude API",course:["Claude Academy: Building with the Claude API","https://academy.claude.com"],topics:[
   "API keys and the console|Getting set up.",
   "Messages API|Sending a prompt from code.",
   "System prompts|Setting rules for your app.",
   "Tool use|Letting Claude call your functions.",
   "Evaluating prompts|Testing quality before launch.",
   "Cost basics|Tokens, caching and batches."]}]},
 {name:"Builders · Week 10: Catch up and build",days:"Days 46–50",goal:"Finish what slipped, then build one small real project.",modules:[
  {name:"Your project",course:["anthropics/courses (free notebooks)","https://github.com/anthropics/courses"],topics:[
   "Catch up|Finish any course badge you left half done.",
   "One small real project|For example a test-case writer, a study helper or an MCP server for your own files. Put it on GitHub.",
   "Share your work|Add the project and your finished courses to LinkedIn and your resume."]}]}
 ],
 repos:[["anthropics/courses","https://github.com/anthropics/courses","Notebook courses: API basics, prompting, evaluations, tool use."]]
},

tools:{name:"AI Tools Hub",short:"AI Tools",color:"var(--l-tools)",days:24,perDay:"45 min",
 forWho:"Anyone who wants to use AI tools for study, work or a side business.",
 outcome:["Pick the right AI tool for each job","Use AI safely without leaking private data","Do research, writing, design and coding faster","Build AI automations and agents with n8n, no coding needed","Earn from automation work for small businesses"],
 cert:"No certificate (use Claude Academy for one)",
 levels:[
 {name:"Basics",days:"Days 1–3",goal:"Use chat assistants safely.",modules:[
  {name:"Chat assistants",course:["Claude Academy","https://academy.claude.com"],topics:[
   "What AI chat tools do|Claude, ChatGPT, Gemini, Copilot compared.",
   "Safe use|Never paste passwords, bank or personal ID details.",
   "Checking answers|AI can be confidently wrong.",
   "Prompting for any tool|The same habits work everywhere."]}]},
 {name:"Tools by job",days:"Days 4–8",goal:"The best tool for each task.",modules:[
  {name:"Pick by task",course:["Generative AI for Beginners","https://github.com/microsoft/generative-ai-for-beginners"],topics:[
   "Research with sources|Perplexity and web search in chat tools.",
   "Study from your notes|NotebookLM for PDFs and notes.",
   "Writing and email|Drafting, rewriting, summarising.",
   "Design and images|Canva for posters and thumbnails.",
   "Coding help|GitHub Copilot and chat tools.",
   "Building with models|Google AI Studio and Hugging Face."]}]},
 {name:"Automation basics",days:"Days 9–12",goal:"Let tools do repeated work for you.",modules:[
  {name:"Workflows",course:["n8n: choose how to use n8n","https://docs.n8n.io/choose-how-to-use-n8n"],topics:[
   "What workflow automation is|Trigger, steps, result.",
   "Free ways to run n8n|The free trial on n8n Cloud, or the free community edition on your own computer with Docker.",
   "Your first n8n flow|Form to sheet to email.",
   "Triggers and webhooks|Start a flow from a form, a schedule, a new email or another app.",
   "Connecting your apps|Google Sheets, Gmail and Telegram, with saved logins (credentials).",
   "Adding an AI step|Auto-reply and sorting messages."]}]},
 {name:"AI agents in n8n",days:"Days 13–17",goal:"Build agents that use tools and remember, without writing code.",modules:[
  {name:"Agents in n8n",course:["n8n docs: AI Agent node","https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent"],topics:[
   "The AI Agent node|A model, tools and memory together in one step.",
   "Giving an agent tools|Let it search, read a sheet or send an email only when needed.",
   "Memory and context|Remembering the conversation across messages.",
   "Chat with your documents in n8n|A simple document Q&A flow with a vector store.",
   "A team of agents|One manager agent handing work to specialist agents.",
   "Errors, limits and testing|Error workflows, retries, step and cost limits, and test runs before going live.",
   "Safe automations|A person approves payments and outgoing emails; no passwords in prompts; keep a log."]}]},
 {name:"Automation projects and earning",days:"Days 18–24",goal:"Build three real automations and start earning from them.",modules:[
  {name:"Three projects",course:["n8n workflow templates","https://docs.n8n.io/workflows/templates"],topics:[
   "Project: lead form auto-reply|A website form saves the lead to a sheet, AI writes a polite reply and the owner gets an alert.",
   "Project: invoice reader|Read PDF or photo invoices from email, pull out the amount and date, and add them to a sheet.",
   "Project: FAQ support bot|A chat bot that answers from a business's FAQ and hands hard questions to a person."]},
  {name:"Selling your work",course:["n8n workflow templates","https://docs.n8n.io/workflows/templates"],topics:[
   "Selling automations|Small businesses that pay for this.",
   "Pricing and proposals|Price the problem you solve, show a short demo, and agree what support you give after.",
   "Finding clients|Local shops and clinics, freelancing sites, and freelance openings on Get hired."]},
  {name:"Keep learning free",course:["FutureTools (AI news)","https://www.futuretools.io"],topics:[
   "Follow AI news weekly|For example Matt Wolfe's channel and FutureTools: 30 minutes a week is enough.",
   "Learn from full builds|Channels like Nate Herk, Cole Medin and David Ondrej build complete automations. Check the date: n8n screens change often."]}]}
 ],
 hub:true,repos:[]
}
};
