// C# Automation Testing and AI in Testing: two courses, the C# QA program, and AI added to the Java QA program
// (added 3 Dec 2026). Java and C# testers now follow different programs: "sdet" (Java) and "sdetcs" (C#).
// Videos were found by YouTube search and picked by title, channel, views and date; every video was checked to exist
// and allow embedding. English only. Paid-training companies were left out.
(()=>{const v=(id,t,ch,len)=>yt(id,t,ch,len),p=(id,t,ch)=>ypl(id,t,ch),G=r=>"https://github.com/"+r;
SYL.csqa={name:"C# Automation Testing (.NET, Playwright, Azure DevOps)",short:"C# Testing",color:"var(--l-csqa)",days:90,perDay:"2 hr",group:"Testing and quality",
 forWho:"Manual testers and freshers who want automation jobs in .NET companies (banks, insurance, healthcare and Microsoft-stack product teams). Do Testing level 1 first if you are new to testing.",
 outcome:["Write clean C# for test automation","Build a Playwright + NUnit framework with page objects, config, logs, reports and BDD","Test APIs with HttpClient and RestSharp, and mobile apps with Appium","Run everything in Azure DevOps pipelines and show results in Test Plans"],
 cert:"Foundational C# with Microsoft (free, freeCodeCamp), then ISTQB Foundation",
 note:"<strong>Java or C#?</strong> Both lead to the same QA automation and SDET jobs. Pick C# if the companies you want use .NET and Azure DevOps (many banks, insurance, healthcare and Microsoft-stack teams); pick Java (the main Testing course) for the larger number of openings in service companies. Check 10 job posts in your city first. Do not learn both at the start.",
 see:"https://playwright.dev/dotnet/docs/intro",
 levels:[
 {name:"C# for testers",days:"Days 1–10",goal:"Only the C# a tester needs: enough to read and write automation code with confidence.",modules:[
  {name:"C# for testers",course:["Learn to code C# (Microsoft, free, with freeCodeCamp certificate)","https://dotnet.microsoft.com/en-us/learntocode"],topics:[
   "Install .NET SDK, VS Code and Visual Studio|Set up the tools and run your first console program.",
   "Variables, types and strings|int, double, bool, string, var and string interpolation.",
   "Conditions and loops|if, switch, for, foreach and while.",
   "Methods and parameters|Small reusable methods with inputs and return values.",
   "Classes, objects and properties|Model a page or a user as a class.",
   "Inheritance and interfaces|Base test classes and shared behaviour.",
   "Lists, dictionaries and LINQ basics|Work with collections of test data.",
   "Exceptions and using|try, catch, finally and cleaning up resources.",
   "async and await|Why every Playwright call is awaited.",
   "NuGet packages and the dotnet CLI|Add libraries and build, run and test from the terminal."]}
 ]},
 {name:"NUnit test framework",days:"Days 11–15",goal:"Write, organise and run tests the way .NET teams do.",modules:[
  {name:"NUnit essentials",course:["NUnit documentation (free)","https://docs.nunit.org/"],topics:[
   "Create a test project and the first test|dotnet new nunit, [Test] and running tests.",
   "SetUp, TearDown and OneTimeSetUp|Run code before and after each test or each class.",
   "Assertions with Assert.That|The constraint model: Is.EqualTo, Does.Contain, Has.Count.",
   "Data-driven tests: TestCase and TestCaseSource|Run one test with many inputs.",
   "Categories, filters and dotnet test|Run only smoke tests, or one class, from the CLI.",
   "Parallel tests in NUnit|Parallelizable, LevelOfParallelism and test isolation.",
   "xUnit and MSTest: what's different|Read tests written in the other .NET frameworks."]}
 ]},
 {name:"Web automation with Playwright for .NET",days:"Days 16–30",goal:"Automate modern web apps with Playwright in C#.",modules:[
  {name:"Playwright for .NET",course:["Playwright for .NET: official docs (free)","https://playwright.dev/dotnet/docs/intro"],topics:[
   "Install Playwright for .NET|Microsoft.Playwright.NUnit and installing browsers.",
   "First test with PageTest|The ready base class that gives you a Page.",
   "Locators: GetByRole, GetByText, CSS and XPath|Find elements the way users see them.",
   "Actions: click, fill, select and upload|Do what a user does.",
   "Web-first assertions and auto-waiting|Expect(...).ToBeVisibleAsync and why sleeps are not needed.",
   "Codegen and the Inspector|Record a test, then clean it up.",
   "Trace Viewer, screenshots and video|See exactly why a test failed.",
   "Browser contexts and login once|Save the login state and reuse it.",
   "Network mocking and waiting for responses|Fake an API reply or wait for a call.",
   "Parallel and cross-browser runs|Chromium, Firefox and WebKit, in parallel."]},
  {name:"Real-world web scenarios",course:["Playwright for .NET: pages, popups and new tabs","https://playwright.dev/dotnet/docs/pages"],topics:[
   "Frames, popups and new tabs|Work across iframes and windows.",
   "Tables, dropdowns and dynamic lists|Read and check data on the page.",
   "File downloads and uploads|Check files the app gives and takes.",
   "Flaky tests: causes and fixes|Timing, test data and shared state."]}
 ]},
 {name:"Framework design",days:"Days 31–45",goal:"Build a clean, reusable framework your whole team can add tests to.",modules:[
  {name:"Build the framework",course:["Framework video series: Playwright with C# .NET (Execute Automation, free playlist)","https://www.youtube.com/playlist?list=PL6tu16kXT9PoUv6HwexX5LPBzzv7QkI9W"],topics:[
   "Framework layers and folder structure|Tests, pages, utilities, config and data in their own places.",
   "Page Object Model in C#|One class per page; tests read like steps.",
   "Base test class and fixtures|Shared setup, browser and teardown in one place.",
   "Configuration with appsettings.json|URLs and settings per environment, not in code.",
   "Test data from JSON and Excel|Keep data outside the tests.",
   "Logging with Serilog|Clear logs that explain each step.",
   "Reports with Allure and ExtentReports|Pass/fail reports managers can read.",
   "Retries and handling flaky tests|Retry wisely and fix the real cause.",
   "Code review checklist for test code|What to look for before merging."]},
  {name:"BDD with Reqnroll",course:["Reqnroll quickstart (official docs, free)","https://docs.reqnroll.net/latest/quickstart/index.html"],topics:[
   "Gherkin: Given, When, Then|Write tests in plain English.",
   "Feature files and step definitions|Connect each sentence to C# code.",
   "Hooks and context injection|Share the browser and data between steps.",
   "Reqnroll with Playwright|BDD on top of your Playwright framework.",
   "Moving from SpecFlow to Reqnroll|Why SpecFlow was replaced and how to switch."]}
 ]},
 {name:"API testing in C#",days:"Days 46–53",goal:"Test the APIs behind the screens: faster and more stable than UI tests.",modules:[
  {name:"API testing with C#",course:["RestSharp documentation (free)","https://restsharp.dev/docs/intro"],topics:[
   "HTTP and REST refresher|Methods, status codes, headers and JSON.",
   "HttpClient basics|Send requests with the built-in .NET client.",
   "RestSharp requests and authentication|GET, POST, tokens and headers.",
   "JSON with System.Text.Json|Turn responses into C# objects and check them.",
   "Schema and contract checks|Catch breaking changes in a response.",
   "Playwright API testing|APIRequestContext for API calls in the same framework.",
   "Set up test data through the API|Create data by API, then test the UI.",
   "Mock services with WireMock.Net|Fake a slow or broken dependency."]}
 ]},
 {name:"Mobile automation with Appium",days:"Days 54–64",goal:"Automate Android (and iOS) apps from C#.",modules:[
  {name:"Appium with C#",course:["Appium quickstart (official docs, free)","https://appium.io/docs/en/latest/quickstart/"],topics:[
   "Appium 2 setup and drivers|Server, UiAutomator2 and XCUITest drivers.",
   "Android emulator and adb|Run apps on a virtual phone.",
   "Appium Inspector and mobile locators|Find ids, accessibility ids and XPath.",
   "First Android test in C#|Appium.WebDriver with NUnit.",
   "Gestures, scrolling and waits|Swipe, scroll and wait for elements.",
   "Screen Object pattern|POM for mobile screens.",
   "iOS basics with XCUITest|What changes on iPhone.",
   "Real devices and device clouds|BrowserStack and Sauce Labs basics."]}
 ]},
 {name:"CI/CD with Azure DevOps",days:"Days 65–74",goal:"Run every test automatically and show the results where the team works.",modules:[
  {name:"Azure DevOps for testers",course:["Azure Pipelines documentation (Microsoft Learn, free)","https://learn.microsoft.com/en-us/azure/devops/pipelines/"],topics:[
   "Git branches and pull requests for test code|Work safely with the team's repository.",
   "Azure Repos and Boards|Code, user stories and bugs in one place.",
   "Azure Test Plans: cases, suites and runs|Manage manual and automated tests.",
   "Azure Pipelines YAML basics|Triggers, jobs, steps and agents.",
   "Run dotnet test in a pipeline|Build and run your tests on every change.",
   "Publish test results and reports|See pass/fail and Allure reports in Azure DevOps.",
   "Scheduled, PR and nightly runs|When each kind of test should run.",
   "GitHub Actions for .NET tests|The same idea on GitHub."]},
  {name:"Quality extras",course:["Grafana k6 documentation (free)","https://grafana.com/docs/k6/latest/"],topics:[
   "Check results in the database with SQL|Read the database from a test.",
   "Performance basics with k6 or JMeter|Load tests in simple steps.",
   "Accessibility checks with axe|Find missing labels and contrast problems.",
   "Visual comparison testing|Spot UI changes with screenshots."]}
 ]},
 {name:"Selenium WebDriver with C#",days:"Days 75–82",goal:"The older tool many Indian companies and interviews still use.",modules:[
  {name:"Selenium with C#",course:["Selenium documentation (free)","https://www.selenium.dev/documentation/"],topics:[
   "Selenium setup in C#|Selenium.WebDriver and Selenium Manager.",
   "Locators and explicit waits|By, FindElement and WebDriverWait.",
   "Page Object Model with Selenium|Same pattern, Selenium style.",
   "Alerts, frames and windows|Switch to what is on top.",
   "Selenium Grid and parallel runs|Many browsers at once.",
   "Selenium vs Playwright|Which to choose, and how to answer in interviews."]}
 ]},
 {name:"Get hired",days:"Days 83–90",goal:"Show your work and prepare for .NET automation interviews.",modules:[
  {name:"Portfolio and interviews",course:["GitHub Skills (free hands-on courses)","https://skills.github.com"],topics:[
   "Framework on GitHub with a clear README|A project recruiters can run in 5 minutes.",
   "C# coding questions for testers|String, array and dictionary programs.",
   "Framework design interview questions|Explain your framework in 2 minutes.",
   "Resume for .NET automation roles|Keywords and projects that get shortlisted.",
   "ISTQB and other certificates|Which certificate helps, and when."]}
 ]}
 ],
 repos:[["microsoft/playwright-dotnet",G("microsoft/playwright-dotnet"),"Official Playwright for .NET: read its tests and samples."],["reqnroll/Reqnroll",G("reqnroll/Reqnroll"),"The open-source BDD tool used in level 4."],["restsharp/RestSharp",G("restsharp/RestSharp"),"The API client used in level 5."],["appium/dotnet-client",G("appium/dotnet-client"),"Official Appium client for C#."]],
 next:["AI in Testing course (agents, MCP and testing LLM apps)","ISTQB Test Automation Engineering (CTAL-TAE)","Performance testing in depth with k6 or JMeter"]};
SYL.csqa.branch=["any"];
SYL.aitest={name:"AI in Testing (AI tools, agents and testing AI apps)",short:"AI in Testing",color:"var(--l-aitest)",days:59,perDay:"2 hr",group:"Testing and quality",
 forWho:"Testers who already know basic automation in any language (Java, C#, TypeScript or Python). Used in both the Java and the C# QA programs.",
 outcome:["Use AI safely to write test cases, data, bug reports and automation code","Run AI agents with MCP to explore apps and write, fix and heal tests","Test chatbots, RAG apps and agents with Promptfoo, DeepEval and RAGAS","Check AI in production: retrieval metrics, agent steps, OWASP risks, regressions, drift and cost","Add AI evals to CI and explain AI testing in interviews"],
 cert:"ISTQB AI Testing (CT-AI) or Testing with Generative AI (CT-GenAI)",
 note:"<strong>Two skills, one course.</strong> Levels 1–3 teach you to <em>test with AI</em> (assistants and agents). Levels 4–6 teach you to <em>test AI apps</em> (chatbots, RAG and agents) and run them reliably in production, which is the newer skill job posts now ask for. Never paste company code, customer data, passwords or keys into a public AI tool.",
 see:"https://playwright.dev/docs/test-agents",
 levels:[
 {name:"AI basics for testers",days:"Days 1–6",goal:"Use AI safely to plan and write tests faster.",modules:[
  {name:"AI basics for testers",course:["Prompt engineering guide (Anthropic docs, free)","https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"],topics:[
   "How LLMs work, simply|Tokens, context and why AI can be confidently wrong.",
   "Prompting for testing|Role, context, examples and the format you want.",
   "Test cases from user stories|User story in; test cases and edge cases out.",
   "Test data with AI|Valid, invalid and boundary data in seconds.",
   "Bug reports and summaries with AI|Clear reports from rough notes and logs.",
   "Company AI policy, privacy and secrets|Never paste passwords, customer data or keys.",
   "Checking what AI gives you|Verify every test case, step and number."]}
 ]},
 {name:"AI coding assistants for test code",days:"Days 7–14",goal:"Let AI write and fix automation code, and review it like a senior.",modules:[
  {name:"AI coding assistants",course:["GitHub Copilot documentation (free plan available)","https://docs.github.com/en/copilot"],topics:[
   "Claude Code and GitHub Copilot setup|Assistants that read your repository.",
   "Manual test cases to automation code|Turn steps into Playwright tests.",
   "Page objects and tests with AI|Generate a page class and its tests.",
   "Explain and fix failing tests|Share the error and trace; get the cause.",
   "Refactor a framework with AI|Clean duplicated code safely.",
   "Reviewing AI-written test code|Check locators, waits and asserts before you commit.",
   "Project instructions: CLAUDE.md and Copilot instructions|Teach the assistant your framework's rules."]}
 ]},
 {name:"Agentic testing with MCP",days:"Days 15–24",goal:"AI agents that open the app, explore it and write tests.",modules:[
  {name:"Agents and MCP",course:["Playwright test agents (official docs)","https://playwright.dev/docs/test-agents"],topics:[
   "What MCP is|How AI connects to browsers, devices and tools.",
   "Playwright MCP: AI drives the browser|Claude or Copilot clicks through your app.",
   "Playwright test agents: planner, generator, healer|Plan, write and repair tests with agents.",
   "Exploratory testing with an AI agent|Let the agent find bugs, then check them.",
   "Self-healing locators|Tests that survive a changed button.",
   "AI visual testing|Applitools-style visual checks.",
   "AI failure triage|Read logs and traces; group failures by cause.",
   "Mobile MCP and Appium agents|AI driving phones and emulators.",
   "Limits and risks of AI agents|Cost, flakiness, security and false confidence."]}
 ]},
 {name:"Python for AI testers",days:"Days 25–30",goal:"Just enough Python to run AI test tools.",modules:[
  {name:"Python quick start",course:["The Python Tutorial (official, free)","https://docs.python.org/3/tutorial/"],topics:[
   "Python setup and basics|Install Python, variables, if and loops.",
   "Functions, lists and dictionaries|The building blocks of every script.",
   "pytest basics|Write and run tests in Python.",
   "Call an LLM API from Python|Send a prompt and read the answer.",
   "Virtual environments and pip|Keep each project's packages separate."]}
 ]},
 {name:"Testing LLM and AI apps",days:"Days 31–42",goal:"Test chatbots, RAG apps and agents: the new skill companies are hiring for.",modules:[
  {name:"Testing AI systems",course:["Promptfoo docs: LLM evals and red teaming (free, open source)","https://www.promptfoo.dev/docs/intro"],topics:[
   "How AI apps fail|Hallucination, inconsistency, unsafe and biased answers.",
   "Test strategy for an AI feature|What to test, how often, and what 'pass' means.",
   "Golden datasets and expected behaviour|A fixed set of questions with good answers.",
   "Promptfoo: evals in YAML|Compare prompts and models with simple configs.",
   "LLM-as-a-judge and its biases|One AI scores another; know its blind spots.",
   "DeepEval: pytest-style AI tests|Answer relevancy, faithfulness and more in CI.",
   "RAGAS: testing RAG answers|Did the answer use the right documents?",
   "Red teaming and prompt injection|Try to trick the AI, safely.",
   "Bias, safety and toxicity checks|Fair and safe answers for every user.",
   "Testing AI agents and tool calls|Check the steps an agent takes, not just its answer.",
   "AI evals in CI|Run AI tests on every prompt or model change."]}
 ]},
 {name:"AI reliability and agent evaluation",days:"Days 43–55",goal:"Test AI the way companies run it in production: controls, retrieval, agents, security, regressions and monitoring.",modules:[
  {name:"Reliability and agent evals",course:["Evaluating AI Agents (DeepLearning.AI, free short course)","https://www.deeplearning.ai/short-courses/evaluating-ai-agents/"],topics:[
   "Temperature, top-p and seeds|Why answers change, and how to make AI tests repeatable.",
   "Structured outputs and function calling|Check JSON shape and tool arguments with exact asserts.",
   "Embeddings, chunking and vector databases|How a RAG app finds text, and where it goes wrong.",
   "Retrieval metrics: Recall@K, Precision@K, MRR, NDCG|Measure the search part of RAG with numbers.",
   "Agent trajectory evaluation|Check every step and tool call an agent made, not just the answer.",
   "Multi-turn conversation testing|Simulate a whole chat, not one question.",
   "OWASP Top 10 for LLM apps and excessive agency|The ten big AI risks, and why agents need least privilege.",
   "Red-team tools: PyRIT and Garak|Automated attack scanners for AI apps.",
   "Multimodal AI testing|Images, audio and text together: new ways to fail.",
   "Prompt and model versioning, regression and go/no-go|Catch quality drops between versions and decide if a release can ship.",
   "Production monitoring: drift, latency, cost and traces|Watch AI in production with tools like LangSmith.",
   "Synthetic test data and privacy|Generate test questions with AI, safely, without real customer data.",
   "Classic ML metrics: precision, recall, F1|The confusion matrix, still asked in AI QA interviews."]}
 ]},
 {name:"AI QA career",days:"Days 56–59",goal:"Show AI testing skills that hiring managers ask for.",modules:[
  {name:"AI QA portfolio and interviews",course:["ISTQB AI Testing (CT-AI) syllabus (free)","https://istqb.org/certifications/artificial-inteligence-tester/"],topics:[
   "AI QA portfolio project|Test a small chatbot end to end and publish the report.",
   "System design basics for test engineers|Caching, queues, scaling and observability: what AI reliability roles ask.",
   "AI testing interview questions|What companies ask AI QA engineers.",
   "ISTQB AI certificates: CT-AI and CT-GenAI|Testing AI and testing with generative AI."]}
 ]}
 ],
 repos:[["microsoft/playwright-mcp",G("microsoft/playwright-mcp"),"Playwright MCP server: lets an AI drive the browser."],["promptfoo/promptfoo",G("promptfoo/promptfoo"),"Open-source LLM evals and red teaming (level 5)."],["confident-ai/deepeval",G("confident-ai/deepeval"),"Open-source pytest-style LLM tests (level 5)."],["explodinggradients/ragas",G("explodinggradients/ragas"),"Open-source RAG evaluation (level 5)."]],
 next:["Agentic AI and RAG apps (AI course on this site)","ISTQB CT-AI or CT-GenAI","Security testing basics (OWASP Top 10 for LLMs)"]};
SYL.aitest.branch=["any"];
CAP.csqa=[
 {lv:"Beginner",t:"NUnit + Playwright starter suite",b:"Twenty Playwright tests in C# for the Sauce Demo shop: login, cart and checkout, with web-first assertions, a trace on failure and a clean README.",c:["C#","NUnit","Playwright for .NET","Locators","Assertions"],s:["Create an NUnit project and add Microsoft.Playwright.NUnit","Write login tests with valid and invalid users","Add cart and checkout tests","Turn on tracing for failed tests","Push to GitHub with a README that shows how to run it"],r:["microsoft/playwright-dotnet",G("microsoft/playwright-dotnet")]},
 {lv:"Intermediate",t:"Playwright C# framework with Azure Pipelines",b:"A real framework for a demo app: page objects, a base test, appsettings per environment, JSON test data, Serilog logs, Allure reports and an Azure DevOps YAML pipeline that runs on every pull request and every night.",c:["Page Object Model","appsettings.json","Serilog","Allure","Azure Pipelines","Parallel runs"],s:["Design the folder structure and base test","Write page objects for 4 pages","Move URLs and users into appsettings and JSON","Add Serilog logs and Allure reports","Write azure-pipelines.yml with PR and nightly triggers","Publish test results to Azure DevOps"],r:["microsoft/playwright-dotnet",G("microsoft/playwright-dotnet")]},
 {lv:"Advanced",t:"Hybrid UI + API + BDD framework",b:"Extend the framework with RestSharp API tests, API-created test data for UI tests, WireMock.Net mocks and Reqnroll feature files that business people can read.",c:["RestSharp","System.Text.Json","WireMock.Net","Reqnroll","Test data builders"],s:["Add an API client layer with RestSharp","Create test users through the API before UI tests","Mock a slow payment service with WireMock.Net","Write 5 Reqnroll features on top of your page objects","Run UI, API and BDD tests in one pipeline"],r:["reqnroll/Reqnroll",G("reqnroll/Reqnroll")]},
 {lv:"Advanced",t:"Appium C# mobile suite",b:"Android tests in C# for the Sauce Labs My Demo App with screen objects, gestures and waits, running on an emulator locally and on a free device-cloud trial in CI.",c:["Appium 2","UiAutomator2","Screen objects","Gestures","Device cloud"],s:["Set up Appium 2, the UiAutomator2 driver and an emulator","Find locators with Appium Inspector","Write screen objects for login, catalogue and cart","Add swipe and scroll tests","Run on a device cloud trial and save the report"],r:["appium/dotnet-client",G("appium/dotnet-client")]}];
CAP.aitest=[
 {lv:"Beginner",t:"AI-assisted test pack",b:"Take one real feature (for example a signup form), use AI to draft test cases, test data and bug reports, then review and correct every item and show what you changed and why.",c:["Prompting","Test design","Test data","Reviewing AI output"],s:["Write the user story and acceptance criteria yourself","Prompt for test cases and boundary data","Mark each AI case as kept, fixed or removed","Run the tests and write 5 bug reports with AI help","Publish a short report: time saved and mistakes caught"],r:["microsoft/playwright-mcp",G("microsoft/playwright-mcp")]},
 {lv:"Intermediate",t:"AI agent vs hand-written tests",b:"Use Playwright MCP and the planner, generator and healer agents to build tests for a demo app, then compare them with your own suite: coverage, bugs found, flaky runs and review time.",c:["Playwright MCP","Test agents","Claude Code or Copilot","Metrics"],s:["Connect an AI assistant to Playwright MCP","Generate a test plan and tests with the agents","Review and fix the generated code","Break the UI on purpose and see what the healer does","Write up the comparison with numbers"],r:["microsoft/playwright-mcp",G("microsoft/playwright-mcp")]},
 {lv:"Advanced",t:"Test a RAG chatbot end to end",b:"Build or pick a small open-source RAG chatbot and test it: a golden dataset of 50 questions, Promptfoo and DeepEval checks, RAGAS scores, prompt-injection tests and an eval job in GitHub Actions that fails when quality drops.",c:["Golden dataset","Promptfoo","DeepEval","RAGAS","Red teaming","CI"],s:["Write 50 questions with expected answers and sources","Add Promptfoo tests for format and safety","Add DeepEval relevancy and faithfulness tests","Measure context precision and recall with RAGAS","Run 20 prompt-injection attempts and log results","Run evals in CI with a pass threshold"],r:["promptfoo/promptfoo",G("promptfoo/promptfoo")]}];
CERTS.csqa=[
 C_("Co","TestMu AI Selenium C# 101","TestMu AI (formerly LambdaTest)","Entry","Free","https://www.testmuai.com/certifications/selenium-c-sharp-101/",["Certificate page","https://www.testmuai.com/certifications/selenium-c-sharp-101/"],["All TestMu AI certificates","https://www.testmuai.com/certifications/"],"Free vendor certificate: 40 MCQs in 45 minutes, then a 36-hour automation assignment; 70% to pass. Push the assignment to GitHub with a README."),
 C_("Free","Foundational C# with Microsoft","freeCodeCamp and Microsoft","Entry","Free","https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft/",["Free course and exam","https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft/"],["Microsoft Learn C# modules (free)","https://dotnet.microsoft.com/en-us/learntocode"],"Free certificate that proves your C# basics."),
 C_("Intl","ISTQB Certified Tester Foundation Level (CTFL v4.0)","ISTQB","Entry","Paid exam","https://istqb.org/certifications/certification-list",["Official syllabus (free download)","https://istqb.org/certifications/certification-list"],["Official Sample Exam A (free PDF)","https://www.istqb.org/wp-content/uploads/sdm-uploads/ISTQB_CTFL_v4.0_Sample-Exam-A-Questions_v1.7.pdf"],"The most asked-for testing certificate in Indian job posts."),
 C_("Intl","ISTQB Test Automation Engineering (CTAL-TAE v2)","ISTQB","Advanced","Paid exam","https://istqb.org/certifications/certification-list",["Official syllabus","https://istqb.org/certifications/certification-list"],["Official sample exams on the ISTQB site","https://istqb.org/certifications/certification-list"],"Matches the framework design level of this course."),
 C_("Co","Azure DevOps Engineer Expert (AZ-400)","Microsoft","Advanced","Paid exam","https://learn.microsoft.com/en-us/credentials/",["Free Microsoft Learn path","https://learn.microsoft.com/en-us/training/"],["Free practice assessment on Microsoft Learn","https://learn.microsoft.com/en-us/credentials/"],"Only after a year or two of pipeline work; the free Learn modules help much earlier.")];
CERTS.aitest=[
 C_("Co","TestMu AI: AI Testing and Agent Testing certificates","TestMu AI (formerly LambdaTest)","Advanced","Free","https://www.testmuai.com/certifications/ai-testing/",["AI Testing certificate page","https://www.testmuai.com/certifications/ai-testing/"],["Agent Testing certificate (30 MCQs, 45 min)","https://www.testmuai.com/certifications/agent-testing/"],"Free vendor certificates. AI Testing: 40 MCQs in 45 minutes plus a 36-hour automation assignment; 70% to pass. Some material uses their own KaneAI tool."),
 C_("Intl","ISTQB AI Testing (CT-AI)","ISTQB","Specialist","Paid exam","https://istqb.org/certifications/artificial-inteligence-tester/",["Official syllabus (free)","https://istqb.org/certifications/artificial-inteligence-tester/"],["Official sample exams on the ISTQB site","https://istqb.org/certifications/certification-list"],"Testing AI-based systems. Needs the Foundation Level."),
 C_("Intl","ISTQB Testing with Generative AI (CT-GenAI)","ISTQB","Specialist","Paid exam","https://atsqa.org/assets/documents/CT-GenAI-Syllabus-v1.0.pdf",["CT-GenAI syllabus v1.0 (free PDF)","https://atsqa.org/assets/documents/CT-GenAI-Syllabus-v1.0.pdf"],["Official sample exams on the ISTQB site","https://istqb.org/certifications/certification-list"],"Using generative AI in testing: prompting, risks and tools. Needs the Foundation Level."),
 C_("Free","Hugging Face Agents Course certificate","Hugging Face","Intermediate","Free","https://huggingface.co/learn/agents-course",["Course (free)","https://huggingface.co/learn/agents-course"],["Graded assignments in the course","https://huggingface.co/learn/agents-course"],"Helps you understand the agents you will be testing.")];
COURSE_PRACTICE.csqa=[["Test Automation Playground (QATools)","https://playground.qatools.dev/","Free, no signup: a dummy shop, clinic and bank, 30+ tricky widgets, an API playground, a locator game and challenges."],["Sauce Demo","https://www.saucedemo.com","A practice shop made for automation."],["The Internet (practice site)","https://the-internet.herokuapp.com","Frames, alerts, uploads, tables and more."],["Playwright for .NET docs","https://playwright.dev/dotnet/docs/intro","Every API with C# examples."],["Azure DevOps (free for small teams)","https://azure.microsoft.com/en-us/products/devops/","Free plan with pipelines for practice projects."]];
COURSE_PRACTICE.aitest=[["Promptfoo","https://www.promptfoo.dev/docs/intro","Free, open-source evals and red teaming."],["Playwright test agents","https://playwright.dev/docs/test-agents","Official guide to the planner, generator and healer."],["Gandalf prompt-injection game","https://gandalf.lakera.ai/","Practise prompt injection safely, level by level."],["OWASP Top 10 for LLM Applications","https://genai.owasp.org/llm-top-10/","The risks to test for in AI apps."]];
QBANK.csqa={
 full:["Walk me through the framework you built in C#.","Why did you choose Playwright over Selenium for a .NET project?","How do you run only the smoke tests in a pipeline?","How do you handle test data across QA and staging environments?","What is the difference between SetUp and OneTimeSetUp, and when do you use each?","How do you make tests safe to run in parallel?","How do you handle a flaky test that fails once in ten runs?","How do you test an API and its UI together in one flow?","Explain page objects with an example from your project.","What does your Azure DevOps pipeline do, step by step?","How do you share login across tests without logging in every time?","How do you test a feature that depends on a slow or broken third-party service?","What is BDD, and when is it worth the extra work?","How do you report results so managers can read them?","What do you check when you review a teammate's test code?"],
 prog:["Reverse a string in C# without Reverse()","Count the occurrences of each character with a Dictionary","Find duplicates in an integer array using LINQ","Check whether a string is a palindrome, ignoring case and spaces","Read a JSON file of users into a List of objects with System.Text.Json","Sort a list of products by price and print the top 3 with LINQ","Write an NUnit TestCaseSource test that reads data from a JSON file","Write a Playwright C# test that checks a table column is sorted"],
 tasks:["Automate login, cart and checkout on saucedemo.com with Playwright and NUnit","Add page objects and a base test class to your Sauce Demo tests","Move URLs and users to appsettings.json and switch environments with one setting","Add Serilog logs and an Allure report to your framework","Write RestSharp tests for the reqres.in API with positive and negative cases","Write an azure-pipelines.yml that runs your tests on every pull request","Convert 3 of your tests to Reqnroll feature files","Write an Appium C# test that logs in to the Sauce Labs demo app"]};
QBANK.aitest={
 full:["How do you use AI in your daily testing work?","How do you check that AI-written test cases are correct?","What should never be pasted into a public AI tool at work?","What is MCP, and how does Playwright MCP help testers?","What do the Playwright planner, generator and healer agents do?","What are the risks of self-healing tests?","How would you test a customer-support chatbot?","What is a golden dataset, and how do you build one?","What is LLM-as-a-judge, and what are its weaknesses?","How do you test a RAG app for faithfulness?","What is prompt injection, and how would you test for it?","How do you test an AI agent that calls tools?","How do you add AI evals to a CI pipeline?","Why can the same prompt give different answers, and how do you test that?","Which AI testing tools have you used, and what did you find?"],
 prog:["Write a Python function that calls an LLM API and returns the answer text","Write a pytest test that checks an LLM answer contains a required phrase","Write a Promptfoo config that compares two prompts on 5 test questions","Write a DeepEval test for answer relevancy with a threshold of 0.7","Write a Python script that runs 20 prompt-injection attempts and logs which ones worked","Write a Python script that reads a golden dataset from CSV and reports the pass rate","Write a CLAUDE.md for a test framework with 5 clear rules","Write a prompt that turns a user story into test cases in a fixed table format"],
 tasks:["Generate 20 test cases for a signup form with AI and review each one","Generate boundary and invalid test data for 5 form fields with AI","Connect Claude Code or Copilot to Playwright MCP and let it explore a demo shop","Use the Playwright planner and generator agents on a demo app and review the tests","Break a locator on purpose and see what the healer agent changes","Write a golden dataset of 30 questions for a small chatbot","Run Promptfoo and DeepEval on the same chatbot and compare results","Add an AI eval job with a pass threshold to GitHub Actions"]};
// Java and C# testers follow different programs. Both use the AI in Testing course.
Object.assign(PROGRAMS.sdet,{name:"QA Automation / SDET: Java track (with AI)",
 forWho:"Students and manual testers who like finding problems and improving quality, aiming at companies that use Java (most service companies). Working in a .NET company? Take the C# track instead."});
PROGRAMS.sdet.phases.forEach((ph,i)=>{ph.pro=["Weeks 1–4","Weeks 5–8","Weeks 9–11","Weeks 12–16"][i]});
{const P=PROGRAMS.sdet.phases;
 P[1].courses.push("aitest");P[1].parts.aitest=[1,2];P[1].tasks.push("Write tests faster with an AI assistant, then review every line","Follow a full framework build video series (Java)");
 P[3].courses.splice(1,0,"aitest");P[3].parts.aitest=[3,7];P[3].tasks.splice(1,0,"Test a chatbot with Promptfoo and DeepEval","Add an AI eval gate to CI that fails on quality drops","Free TestMu AI certificate: Playwright 101, Selenium Java 101 or AI Testing");}
PROGRAMS.sdetcs={name:"QA Automation / SDET: C# and .NET track (with AI)",color:"var(--l-csqa)",role:"Tests software and builds C# automation frameworks with Playwright, NUnit and Azure DevOps; uses AI agents and tests AI features.",
 forWho:"Manual testers and freshers aiming at .NET companies: banks, insurance, healthcare and Microsoft-stack product teams. Check job posts in your city: if most ask for C#, Azure DevOps or .NET, this is your track; if they ask for Java, take the Java track.",
 hires:"Banks and insurance companies, GCCs (global capability centres) on the Microsoft stack, healthcare and product companies. Titles: QA Automation Engineer (C#), SDET (.NET), Test Engineer (Playwright/C#).",
 phases:[
  {name:"Testing basics, C# and NUnit",two:"Months 1–4",one:"Months 1–2",pro:"Weeks 1–3",courses:["testing","csqa","sql","aitest"],parts:{testing:[1,1],csqa:[1,2],sql:[1,2],aitest:[1,1]},pick:"Testing level 1 gives the manual-testing base. Then C# and NUnit from the C# course, SQL for test data, and AI basics so you use AI safely from day one. Skip what you already know.",tasks:["ISTQB Foundation exam","Foundational C# with Microsoft (free certificate)","Write 20 small C# programs (strings, lists, dictionaries)"],milestone:"Write good test cases and bug reports; comfortable with C#, NUnit and SQL."},
  {name:"Web automation and your framework",two:"Months 5–9",one:"Months 3–5",pro:"Weeks 4–7",courses:["csqa","aitest"],parts:{csqa:[3,4],aitest:[2,2]},tasks:["Follow the full framework build video series (C#)","Playwright C# framework on GitHub with page objects, config, logs and reports","Use an AI assistant to write and fix tests, then review every line"],milestone:"A Playwright C# framework with BDD on GitHub that anyone can run."},
  {name:"API, mobile and Azure DevOps",two:"Months 10–15",one:"Months 6–8",pro:"Weeks 8–11",courses:["csqa","aitest"],parts:{csqa:[5,7],aitest:[3,3]},tasks:["RestSharp API tests in the same framework","Appium C# tests for an Android demo app","Azure Pipelines: tests on every pull request and every night","Explore and test a demo app with Playwright MCP and test agents"],milestone:"One UI + API + mobile framework running in Azure DevOps, with AI agents in your toolkit."},
  {name:"Testing AI apps and AI reliability",two:"Months 16–20",one:"Months 9–10",pro:"Weeks 12–14",courses:["aitest"],parts:{aitest:[4,7]},tasks:["Test a chatbot with Promptfoo and DeepEval","Add an AI eval gate to CI that fails on quality drops","AI QA portfolio project with a public report"],milestone:"Can test chatbots, RAG apps and agents, and run AI evals in CI."},
  {name:"Selenium and get hired",two:"Months 21–24",one:"Months 11–12",pro:"Weeks 15–16",courses:["csqa","placement"],parts:{csqa:[8,9],placement:[[1,1],[3,5]]},tasks:["Selenium C# version of 5 of your tests","Free TestMu AI certificate: Selenium C# 101 or AI Testing","Framework design interview practice","Mock interviews"],milestone:"Interview-ready for C# automation, SDET (.NET) and AI QA roles."}],
 interview:["Testing concepts and test design","C# coding (strings, collections, LINQ)","Framework design: explain your Playwright C# framework","API, SQL and Azure DevOps pipeline questions","AI in testing questions","HR round"],
 branch:["cse","ece","eee","mech","civil"]};
PORDER.splice(PORDER.indexOf("sdet")+1,0,"sdetcs");
Object.assign(TASKLINKS,{
 "Add an AI eval gate to CI that fails on quality drops":[["AI reliability and agent evaluation","#aitest:5"],["DeepEval in CI (docs)","https://deepeval.com/docs/getting-started"]],
 "Free TestMu AI certificate: Selenium C# 101 or AI Testing":[["Certificates for this course","#csqa:certs"],["TestMu AI certificates (free)","https://www.testmuai.com/certifications/"]],
 "Free TestMu AI certificate: Playwright 101, Selenium Java 101 or AI Testing":[["Certificates for the Testing course","#testing:certs"],["TestMu AI certificates (free)","https://www.testmuai.com/certifications/"]],
 "Write tests faster with an AI assistant, then review every line":[["AI in Testing: AI coding assistants","#aitest:1"],["Reviewing AI-written test code","#aitest:1:0"]],
 "Follow a full framework build video series (Java)":[["Framework design level","#testing:6"],["Selenium Java POM framework from scratch (video)","https://www.youtube.com/watch?v=Ktjt-pebRoc"]],
 "Test a chatbot with Promptfoo and DeepEval":[["AI in Testing: testing LLM and AI apps","#aitest:4"],["Promptfoo docs","https://www.promptfoo.dev/docs/intro"]],
 "Foundational C# with Microsoft (free certificate)":[["C# for testers level","#csqa:0"],["freeCodeCamp: Foundational C# with Microsoft","https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft/"]],
 "Write 20 small C# programs (strings, lists, dictionaries)":[["C# interview programs","#csqa:questions"],["Exercism C# track (free)","https://exercism.org/tracks/csharp"]],
 "Follow the full framework build video series (C#)":[["Build the framework module","#csqa:3"],["Playwright with C# .NET series (Execute Automation)","https://www.youtube.com/playlist?list=PL6tu16kXT9PoUv6HwexX5LPBzzv7QkI9W"],["Playwright C# series (CommitQuality)","https://www.youtube.com/playlist?list=PLXgRgGX8-5UWj3GoCY5XqJkOrMzzWwMqr"]],
 "Playwright C# framework on GitHub with page objects, config, logs and reports":[["Intermediate project: framework with Azure Pipelines","#csqa:projects"],["Sauce Demo (practice shop)","https://www.saucedemo.com"]],
 "Use an AI assistant to write and fix tests, then review every line":[["AI in Testing: AI coding assistants","#aitest:1"],["Playwright test agents","https://playwright.dev/docs/test-agents"]],
 "RestSharp API tests in the same framework":[["API testing in C#","#csqa:4"],["ReqRes (free practice API)","https://reqres.in"]],
 "Appium C# tests for an Android demo app":[["Mobile automation with Appium","#csqa:5"],["Appium quickstart","https://appium.io/docs/en/latest/quickstart/"]],
 "Azure Pipelines: tests on every pull request and every night":[["CI/CD with Azure DevOps","#csqa:6"],["Azure Pipelines docs","https://learn.microsoft.com/en-us/azure/devops/pipelines/"]],
 "Explore and test a demo app with Playwright MCP and test agents":[["Agentic testing with MCP","#aitest:2"],["Intermediate project: AI agent vs hand-written tests","#aitest:projects"]],
 "AI QA portfolio project with a public report":[["Advanced project: test a RAG chatbot","#aitest:projects"],["AI QA career level","#aitest:6"]],
 "Selenium C# version of 5 of your tests":[["Selenium WebDriver with C#","#csqa:7"],["The Internet (practice site)","https://the-internet.herokuapp.com"]],
 "Framework design interview practice":[["C# Testing interview questions","#csqa:questions"],["Get hired level","#csqa:8"]]});
// Free practice site added 4 Dec 2026 (linked, not copied: the site has no open licence).
if(!COURSE_PRACTICE.testing.some(x=>/qatools/.test(x[1])))COURSE_PRACTICE.testing.unshift(["Test Automation Playground (QATools)","https://playground.qatools.dev/","Free, no signup: a dummy shop, clinic and bank, 30+ tricky widgets, an API playground, a locator game and challenges for Playwright, Selenium or Cypress."]);
// Free vendor certificates for the main Testing course (checked 4 Dec 2026).
CERTS.testing.splice(5,0,C_("Co","TestMu AI Manual Testing, Playwright 101 and Selenium 101","TestMu AI (formerly LambdaTest)","Entry","Free","https://www.testmuai.com/certifications/",["All TestMu AI certificates","https://www.testmuai.com/certifications/"],["Playwright 101 certificate","https://www.testmuai.com/certifications/playwright-101/"],"Free vendor certificates. Manual Testing: 20 MCQs in 30 minutes. Playwright and Selenium 101: 40 MCQs in 45 minutes plus a 36-hour automation assignment, 70% to pass."));
// Where to apply: a free map of Bengaluru startups with their open roles.
{const b=APPLY.sections.find(s=>s.id==="boards");if(b&&!b.items.some(x=>/bangalorestartupmap/.test(x[1])))b.items.push(["Bangalore Startup Map (Bengaluru only)","https://www.bangalorestartupmap.com/","Free map of about 900 Bengaluru startups and VC firms by area, stage and sector, with links to open roles. No login.",["it"]]);}
// The main Testing course points C# testers to the new course.
SYL.testing.note=(SYL.testing.note?SYL.testing.note+" ":"")+"<strong>Work in a .NET company?</strong> This course teaches TypeScript and Java. For C#, NUnit, Playwright for .NET and Azure DevOps, take the <a href=\"#csqa\">C# Automation Testing</a> course and the <a href=\"#job-sdetcs\">C# QA program</a>. For deeper AI skills, add <a href=\"#aitest\">AI in Testing</a>.";

// "How to study this phase": what comes first, what runs side by side, time a day and total hours (3 Dec 2026).
// Row: [what, link, way, levels]. way: first | then | side | last | skip (freshers only) | opt (optional). levels: "course:from-to" (1-based), several joined by ";"
// ("placement:1,4" = levels 1 and 4). Hours come from the course data (level days × hours a day), and the page divides them
// by the length of the phase in the plan the student picked, so the time a day always matches the plan.
{const G=(k,o)=>{PROGRAMS[k].phases.forEach((ph,i)=>{if(o[i])ph.guide=o[i]})};
G("sdetcs",[
 {rows:[["C# for testers (C# level 1)","#csqa:0","first","csqa:1"],["NUnit (C# level 2)","#csqa:1","then","csqa:2"],["AI basics for testers","#aitest:0","side","aitest:1"],["SQL levels 1–2","#sql:0","side","sql:1-2"],["Testing foundations","#testing:0","skip","testing:1"]],
  tip:"In order: C#, then NUnit (NUnit uses the classes and methods you just learned). Side by side: AI basics and SQL are separate skills, so a short session each day works well. Most time: C#. Least: AI basics. Already a tester? Skip Testing foundations and only tick what you know.",
  practice:[["C# interview programs and topic questions","#csqa:questions"],["Exercism C# track (free)","https://exercism.org/tracks/csharp"],["SQL practice questions","#sql:questions"],["AI basics questions","#aitest:questions"],["Testing questions (for freshers)","#testing:questions"]]},
 {rows:[["Playwright for .NET (C# level 3)","#csqa:2","first","csqa:3"],["Framework design and Reqnroll (C# level 4)","#csqa:3","then","csqa:4"],["AI coding assistants","#aitest:1","side","aitest:2"]],
  tip:"In order: Playwright first, then build the framework (a framework is made of Playwright tests). Watch the framework video series while you build your own, one part a day. Side by side: AI coding assistants, used on the same tests. Most time: the framework (about half of this phase). Least: Reqnroll.",
  practice:[["Our Test Lab: widgets, shop, challenges","lab/"],["Test Automation Playground (free)","https://playground.qatools.dev/"],["Sauce Demo (practice shop)","https://www.saucedemo.com"],["The Internet (practice pages)","https://the-internet.herokuapp.com"],["C# Testing questions","#csqa:questions"],["Framework design questions","#practice:qa"],["Framework project","#csqa:projects"]]},
 {rows:[["API testing in C# (C# level 5)","#csqa:4","first","csqa:5"],["Appium (C# level 6)","#csqa:5","then","csqa:6"],["Azure DevOps (C# level 7)","#csqa:6","side","csqa:7"],["Agentic testing with MCP","#aitest:2","side","aitest:3"]],
  tip:"In order: API first (fast, and it gives test data for UI tests), then Appium. Side by side: put your web and API tests in an Azure pipeline while you set up Appium, and try Playwright MCP on the same app. Most time: Appium (emulator and driver setup is slow, so keep extra days). Least: API testing.",
  practice:[["ReqRes (free practice API)","https://reqres.in"],["C# Testing questions","#csqa:questions"],["MCP and agent questions","#aitest:questions"],["Mobile and hybrid projects","#csqa:projects"],["AI agent project","#aitest:projects"]]},
 {rows:[["Python for AI testers","#aitest:3","first","aitest:4"],["Testing LLM and AI apps","#aitest:4","then","aitest:5"],["AI reliability and agent evaluation","#aitest:5","then","aitest:6"],["AI QA career","#aitest:6","last","aitest:7"],["Keep your framework running","#csqa:6","side",""]],
  tip:"In order: Python, then testing AI apps (Promptfoo, DeepEval and RAGAS need basic Python), then AI reliability (retrieval metrics, agent steps, OWASP risks, monitoring), then the AI QA portfolio. Side by side: keep your C# framework green in the pipeline. Most time: Testing LLM and AI apps, then AI reliability. Least: AI QA career.",
  practice:[["AI in Testing questions","#aitest:questions"],["Test a RAG chatbot project","#aitest:projects"],["Gandalf prompt-injection game","https://gandalf.lakera.ai/"],["Promptfoo (free)","https://www.promptfoo.dev/docs/intro"],["OWASP Top 10 for LLM apps","https://genai.owasp.org/llm-top-10/"]]},
 {rows:[["Selenium with C# (C# level 8)","#csqa:7","first","csqa:8"],["Get hired (C# level 9)","#csqa:8","side","csqa:9"],["Placements: Interviews level","#placement:4","side","placement:5"],["Placements: aptitude and company tests","#placement:0","skip","placement:1,4"]],
  tip:"In order: Selenium in week 1 (quick, because the ideas are the same as Playwright). Side by side: README, resume and interview practice every day. Most time: interview practice. Least: Selenium. Working testers skip aptitude; freshers in campus drives do it.",
  practice:[["Framework design questions","#practice:qa"],["Mock interview","#interview"],["Weekly mock tests","#practice:mock"],["HR questions","#practice:hr"],["C# Testing questions","#csqa:questions"]]}]);
G("sdet",[
 {rows:[["Java levels 1–3","#java:0","first","java:1-3"],["Testing level 2: Git, web basics, JS/TS","#testing:1","side","testing:2"],["SQL levels 1–2","#sql:0","side","sql:1-2"],["Testing foundations","#testing:0","skip","testing:1"]],
  tip:"This phase is heavy on the 16-week plan. In order: Java basics, then OOP, then core APIs. Side by side: Git and web basics (CSS selectors, XPath, DevTools) and SQL. Most time: Java. Least: Git. Working testers: skip Testing foundations and finish Java level 3 in phase 2 if needed.",
  practice:[["Java questions","#java:questions"],["Exercism Java track (free)","https://exercism.org/tracks/java"],["SQL practice questions","#sql:questions"],["Testing questions (for freshers)","#testing:questions"]]},
 {rows:[["Playwright with AI and MCP (Testing level 3)","#testing:2","first","testing:3"],["Selenium with AI and MCP (Testing level 4)","#testing:3","then","testing:4"],["AI basics and AI coding assistants","#aitest:0","side","aitest:1-2"]],
  tip:"In order: Playwright, then Selenium (the same ideas, older tool). Side by side: AI basics and AI coding assistants, used on these tests. Most time: Playwright. Least: AI basics.",
  practice:[["Our Test Lab: widgets, shop, challenges","lab/"],["Test Automation Playground (free)","https://playground.qatools.dev/"],["Sauce Demo (practice shop)","https://www.saucedemo.com"],["The Internet (practice pages)","https://the-internet.herokuapp.com"],["Testing questions","#testing:questions"],["Framework design questions","#practice:qa"]]},
 {rows:[["API testing (Testing level 5)","#testing:4","first","testing:5"],["Mobile with Appium (Testing level 6)","#testing:5","then","testing:6"],["Framework design (Testing level 7)","#testing:6","side","testing:7"]],
  tip:"In order: API, then Appium. Side by side: framework design, because you add API and mobile to the same framework as you go. Most time: Appium. Least: API basics.",
  practice:[["ReqRes (free practice API)","https://reqres.in"],["Testing questions","#testing:questions"],["Hybrid framework project","#testing:projects"],["Framework design questions","#practice:qa"]]},
 {rows:[["Advanced skills: CI/CD, AI and MCP (Testing level 8)","#testing:7","first","testing:8"],["Agentic testing with MCP","#aitest:2","then","aitest:3"],["Python, testing AI apps and AI reliability","#aitest:3","then","aitest:4-7"],["DSA levels 1–2 (product companies only)","#dsa:0","opt","dsa:1-2"],["Career, interviews and placements","#testing:8","last","testing:9;placement:5"]],
  tip:"The biggest phase. In order: CI/CD and MCP, then Python and testing AI apps, then interviews. Optional: easy DSA (30 minutes a day) only if you target product companies. Working testers skip aptitude and CS core in Placements. Most time: testing AI apps. Least: career.",
  practice:[["AI in Testing questions","#aitest:questions"],["DSA 300-problem plan","#practice:dsa"],["Framework design questions","#practice:qa"],["Mock interview","#interview"],["HR questions","#practice:hr"]]}]);}

// Module videos (one full video or playlist per module; the framework modules link the full framework-building series)
Object.entries({
 "csqa::C# for testers":v("GhQdlIFylQ8","C# Tutorial - Full Course for Beginners","freeCodeCamp.org","4:31:08"),
 "csqa::NUnit essentials":v("m863B7Eb6I4","C# Unit Testing - Full Course - Write Unit Tests in C# like a pro","tutorialsEU - C#","1:22:12"),
 "csqa::Playwright for .NET":v("EYH19kRWoSo","Playwright C# .NET Tutorial / Learn Automation Testing from Scratch (Part 1)","Automation Step by Step","1:16:01"),
 "csqa::Real-world web scenarios":p("PLXgRgGX8-5UWj3GoCY5XqJkOrMzzWwMqr","Playwright C# (playlist)","CommitQuality"),
 "csqa::Build the framework":p("PL6tu16kXT9PoUv6HwexX5LPBzzv7QkI9W","Playwright with C# .NET (playlist)","Execute Automation"),
 "csqa::BDD with Reqnroll":v("7xPcalwU76c","SpecFlow Selenium C# Tutorial Full Course","Testers Talk","2:59:25"),
 "csqa::API testing with C#":v("Y2L6rOJGu6w","RestSharp: REST APIs Testing using C# RestSharp and Json.Net - Part 1","Learn Test Automation","1:15:52"),
 "csqa::Appium with C#":v("bu_7YCDa4YA","Appium 2.0 Full Course for Beginners / Real Device + Emulator + BrowserStack","Vinoth Rathinam","8:08:10"),
 "csqa::Azure DevOps for testers":v("7dy0SFsWyuU","Complete QA Guide in Azure DevOps / ADO Test Management for Beginners","Digitalab","1:07:10"),
 "csqa::Selenium with C#":v("utfaE9Nv1FY","Selenium C# Full Course by Bakkappa N","Testers Talk","4:58:34"),
 "csqa::Portfolio and interviews":v("28mX8Xn_Big","How To Explain Test Automation Framework In Interviews For Selenium","Mukesh otwani","13:42"),
 "aitest::AI basics for testers":v("blmnQN7YY00","Generative AI For Testers / What is AI Agent? / LLM Vs AI Agents","SDET- QA","22:51"),
 "aitest::AI coding assistants":v("Xur-HZbRfJU","GitHub Copilot Masterclass for QA","The Testing Academy","1:37:18"),
 "aitest::Agents and MCP":v("bAiBtxa6j0I","Playwright MCP Master Class / Playwright + TypeScript + GitHub Copilot","SDET- QA","1:40:39"),
 "aitest::Python quick start":v("K5KVEU3aaeQ","Python Full Course for Beginners","Programming with Mosh","2:02:20"),
 "aitest::Testing AI systems":v("a3SMraZWNNs","How to Systematically Setup LLM Evals (Metrics, Unit Tests, LLM-as-a-Judge)","Dave Ebbelaar","55:02"),
 "aitest::AI QA portfolio and interviews":v("jydYq7oAtD8","Software Testing Course – Playwright, E2E, and AI Agents","freeCodeCamp.org","1:03:30"),
 "aitest::Reliability and agent evals":v("TL527yTpxlk","Complete Beginner's Course on AI Evaluations in 50 Minutes (with Aman Khan)","Peter Yang","51:48")
}).forEach(([k,en])=>{MODV[k]={en}});
// Topic videos
Object.entries({
 "csqa::Install .NET SDK, VS Code and Visual Studio":v("ZVGutgqBMUM","Getting Started with C# & .NET in VS Code (Official Beginner Guide)","Visual Studio Code","9:49"),
 "csqa::Variables, types and strings":v("IxBMVztdlr4","C# variables","Bro Code","8:44"),
 "csqa::Conditions and loops":v("RRgZIPk5hCA","C# Looping Statements / while, do-while, for & forEach loop","Learn Coding","14:41"),
 "csqa::Methods and parameters":v("IPpEefuFiVM","C# methods","Bro Code","6:04"),
 "csqa::Classes, objects and properties":v("-ETZ0nOCU14","Classes & Objects / C# / Tutorial 25","Giraffe Academy","13:24"),
 "csqa::Inheritance and interfaces":v("4sxyDXt1igs","Inheritance vs Interfaces in C#: Object Oriented Programming","IAmTimCorey","49:41"),
 "csqa::Lists, dictionaries and LINQ basics":v("4ro5UCqU0P4","Language Integrated Query (LINQ) and IEnumerable / C# for Beginners","dotnet","11:17"),
 "csqa::Exceptions and using":v("QqWfw_CFR6Q","C# exception handling","Bro Code","5:01"),
 "csqa::async and await":v("il9gl8MH17s","C# Async/Await/Task Explained (Deep Dive)","Raw Coding","24:22"),
 "csqa::NuGet packages and the dotnet CLI":v("N_SBf3BRp5A","Introduction to .NET Package Management using NuGet","dotnet","4:59"),
 "csqa::Create a test project and the first test":v("24ytq8JP2jI","Getting Started with Unit Testing in Visual Studio 2022 - nUnit","CuriousDrive","16:01"),
 "csqa::SetUp, TearDown and OneTimeSetUp":v("osZEujBOVFY","NUnit TestFixture & Hooks in Playwright / Setup and Teardown","Codecaf","19:02"),
 "csqa::Data-driven tests: TestCase and TestCaseSource":v("XgoPKM1_2Xk","Data Driven Testing in NUnit for Playwright with C# .NET","Execute Automation","12:10"),
 "csqa::Parallel tests in NUnit":v("5Q0yxvErcCw","How To Perform NUnit Parallel Execution In C#","TestMu AI (Formerly LambdaTest)","7:27"),
 "csqa::xUnit and MSTest: what's different":v("JD2ZMxCPnqc","xUnit or NUnit? Picking the Right Testing Library","Nick Chapsas","9:59"),
 "csqa::Install Playwright for .NET":v("TBeds-Qd2Ao","Playwright C# - Installation, Introduction & Setup","CommitQuality","10:21"),
 "csqa::First test with PageTest":v("f6DYnl6EoBo","Playwright.NUnit for a more streamlined Playwright TestRunner for C# .NET","Execute Automation","11:57"),
 "csqa::Locators: GetByRole, GetByText, CSS and XPath":v("vPO581LeJts","Understanding and working with Locators in Playwright with C#.NET","Execute Automation","9:24"),
 "csqa::Actions: click, fill, select and upload":v("yRs-159zVd0","Playwright Element Interactions Tutorial / Click, Fill, Dropdown & Upload","Test Automation 101","12:57"),
 "csqa::Web-first assertions and auto-waiting":v("hYNOFle3zic","Playwright Beginner Tutorial 9 / Assertions","Automation Step by Step","29:49"),
 "csqa::Codegen and the Inspector":v("cvQFtzj8Qmo","No code automation testing - Playwright Codegen tutorial","MailSlurp","7:15"),
 "csqa::Trace Viewer, screenshots and video":v("lfxjs--9ZQs","Viewing Playwright traces","Playwright","5:32"),
 "csqa::Browser contexts and login once":v("D5GVH1MY2GM","Playwright Storage State: Login Once, Test Forever","Artem Bondar","7:56"),
 "csqa::Network mocking and waiting for responses":v("zX1AiNF3USM","How to Mock API Requests in Playwright","Testers Talk","13:22"),
 "csqa::Parallel and cross-browser runs":v("Tpzvq0mxdgc","Playwright Cross-Browser Testing Tutorial / Chromium, Firefox & WebKit","Test Automation 101","9:41"),
 "csqa::Frames, popups and new tabs":v("Kgg5n5QE63w","Handling Multiple Windows in Playwright (New Tab & Popup Handling)","MasterQAAutomation","9:46"),
 "csqa::Tables, dropdowns and dynamic lists":v("figC5tpEgRw","How to Handle Web Tables in Playwright: Rows, Columns & Filtering","TestMu AI (Formerly LambdaTest)","29:15"),
 "csqa::File downloads and uploads":v("yfCpGIz0T7c","How to upload files using Playwright C#","CommitQuality","5:19"),
 "csqa::Flaky tests: causes and fixes":v("CwfohDaRpig","3 Reasons for Playwright Flaky Tests (and How To Fix It)","Artem Bondar","10:41"),
 "csqa::Assertions with Assert.That":v("x1anVV4KigE","How to Write Unit Tests in C# Using NUnit 3 / Step-by-Step","Wpf World","13:30"),
 "csqa::Categories, filters and dotnet test":v("QLRcGkvieVw","Working with NUnit TestFixture, TestCase, Category and running in command line","Execute Automation","11:26"),
 "csqa::Framework layers and folder structure":v("P8LbgNCdAb8","How to Develop a Test Automation Framework From Scratch","The Testing Academy","8:42"),
 "csqa::Page Object Model in C#":v("qynpSIONo2U","Page Object Model in Playwright C#","CommitQuality","16:03"),
 "csqa::Base test class and fixtures":v("k4YHw2e3a2g","Playwright with NUnit in C#.NET - Easiest way to get started","Execute Automation","12:05"),
 "csqa::Configuration with appsettings.json":v("J5V6mnBSdu8",".NET Configuration and Appsettings.json Explained","Jono Williams","9:49"),
 "csqa::Test data from JSON and Excel":v("6fG10fYDxpQ","Automated Data-Driven Testing with Selenium C# / Read from CSV, Excel & JSON","Test Automation 101","12:23"),
 "csqa::Logging with Serilog":v("x-s-52kj4n8","Structured Logging with Serilog - Serilog C# Tutorial","Coding Droplets","5:58"),
 "csqa::Reports with Allure and ExtentReports":v("twpn9vBUCko","C# NUnit Allure Reporting","Learn New Technology","15:34"),
 "csqa::Retries and handling flaky tests":v("DUZN6j0W0UU","How To Retry Failed Test Cases / Retries and Test Flakiness","SDET- QA","13:10"),
 "csqa::Code review checklist for test code":v("O4lmnG4fhPk","How to perform Test Automation Code Reviews?","Testing Talks with Faisal Khatri","14:46"),
 "csqa::Gherkin: Given, When, Then":v("Twx4MtrfuSg","Intro to Gherkin / How To Write A Test In Gherkin","QA Underground","4:27"),
 "csqa::Feature files and step definitions":v("UQDQZ1aANdU","Introduction to BDD with Reqnroll using C# .NET (2025 Course)","Execute Automation","17:41"),
 "csqa::Hooks and context injection":v("c06ao_jf6R4","Working with BDD Scenarios in Reqnroll using C# .NET (2025 Course)","Execute Automation","21:25"),
 "csqa::Moving from SpecFlow to Reqnroll":v("I1wjZDNVZBg","Migrate from SpecFlow to Reqnroll (a new C# BDD tool)","CommitQuality","8:52"),
 "csqa::HTTP and REST refresher":v("lsMQRaeKNDk","What is a REST API?","IBM Technology","9:12"),
 "csqa::HttpClient basics":v("cwgck1k0YKU","Using HttpClient in .NET Core to Connect to APIs in C#","IAmTimCorey","45:02"),
 "csqa::RestSharp requests and authentication":v("cnJ7POHNRTg","API Testing with RestSharp in C# .NET - Getting started","Execute Automation","53:46"),
 "csqa::JSON with System.Text.Json":v("isdfIIYGH-E","Serializing and Deserializing JSON in C# with System.Text.Json","Ivan Kahl","7:08"),
 "csqa::Schema and contract checks":v("X072eKtOIio","JSON Schema Validation: How to Validate JSON Schema with Postman?","The Testing Academy","11:49"),
 "csqa::Playwright API testing":v("o60VrO8-ACE","Introduction and Getting started with REST API Testing in Playwright C#.NET","Execute Automation","12:31"),
 "csqa::Mock services with WireMock.Net":v("IC1lMYuPd4Y","Mocking Bearer Token Authentication using WireMock.NET","Execute Automation","7:11"),
 "csqa::Appium 2 setup and drivers":v("gWz0V9DDPVI","Installation of Appium CLI server / UIAutomator2 / XCUITest Driver","Automation In Detail","12:02"),
 "csqa::Android emulator and adb":v("HSeEbPGtKMM","Commonly used ADB commands for Software Testers","Knowledge Spike","17:08"),
 "csqa::Appium Inspector and mobile locators":v("S3wDYhnxDh0","Appium Step by Step / How to setup and use Appium Inspector","Automation Step by Step","48:34"),
 "csqa::Gestures, scrolling and waits":v("xCcKfKn97VQ","Swipe Gesture / Scroll Gesture / How to Swipe and Scroll in Appium","Testing Mini Bytes","8:49"),
 "csqa::Screen Object pattern":v("7olpGSAk_Lk","Page Object Model for Appium with C#","Execute Automation","4:11"),
 "csqa::iOS basics with XCUITest":v("hKHHGZq82Bk","Setup appium for iOS Real Device and Simulator","Appium Explained","17:20"),
 "csqa::Real devices and device clouds":v("gRUIv6BYeWg","Run Appium tests on BrowserStack using BrowserStack SDK / Android & iOS","qavbox","19:15"),
 "csqa::Git branches and pull requests for test code":v("oa1wXWeH1IQ","Git + GitHub Branches, Forks, and Pull Requests","Caleb Curry","15:37"),
 "csqa::Azure Repos and Boards":v("SbFKi6Hflc0","Plan your work with Azure Boards","Microsoft Visual Studio","6:04"),
 "csqa::Azure Test Plans: cases, suites and runs":v("xjRfWldHaps","Azure Test Plans / Azure DevOps Zero to Hero Full Course (Day 6)","Tech Tutorials with Piyush","29:24"),
 "csqa::Azure Pipelines YAML basics":v("Nc_jITa2qYE","Create Your First Azure Pipeline using YAML","An IT Professional","12:15"),
 "csqa::Run dotnet test in a pipeline":v("hfcR3Kxr-lU","How to Run Playwright Tests using Azure DevOps Pipeline","Testers Talk","7:43"),
 "csqa::Publish test results and reports":v("ihmZyYDMaeA","Publish Test Results in Azure DevOps Pipeline","Testers Talk","6:26"),
 "csqa::Scheduled, PR and nightly runs":v("RlZ31mAS_DA","Schedule your Pipelines with Azure DevOps","CoderDave","8:24"),
 "csqa::GitHub Actions for .NET tests":v("DxoetYt8Bc8","GitHub Actions for .NET: Build, Test, Publish in ONE ci.yml","Mohamad Lawand","20:51"),
 "csqa::First Android test in C#":v("oMBgwJdiQls","Appium Explained: Mobile Test Automation Made Simple for Android & iOS","GeekyAnts","36:28"),
 "csqa::Reqnroll with Playwright":v("zm_fEof6S3o","How to convert Playwright to Reqnroll BDD tests (Including SpecFlow)","CommitQuality","12:30"),
 "csqa::Check results in the database with SQL":v("6owEkqf9WNw","SQL For Software Testing (QA) - How We Use SQL In Software Testing","Super SQA","12:39"),
 "csqa::Performance basics with k6 or JMeter":v("ghuo8m7AXEM","How to do Performance Testing with k6","Alex Hyett","9:55"),
 "csqa::Accessibility checks with axe":v("LE1DqB5NIm4","Playwright Accessibility Testing in Detail","CommitQuality","24:24"),
 "csqa::Visual comparison testing":v("qaOHkqFVLm4","Visual Regression Testing with Playwright: Catch Every UI Change","I Code It","10:03"),
 "csqa::Selenium setup in C#":v("f6qDkR8iB2Y","Selenium C# Automation Testing from scratch for beginners","Test Automation 101","1:07:24"),
 "csqa::Locators and explicit waits":v("upDhIhDezxQ","Implicit, Explicit & Fluent Wait in Selenium (Step by Step with Demo)","The Testing Academy","15:05"),
 "csqa::Page Object Model with Selenium":v("lc-RWjiIRdM","Writing Page Object Model code for Selenium with C# .NET","Execute Automation","12:32"),
 "csqa::Alerts, frames and windows":v("rySdLwwsa48","Handling alerts, frames and windows in Selenium in C#.Net","Sagar S (Vishal)","11:25"),
 "csqa::Selenium Grid and parallel runs":v("b9s5bhoXlyo","How to setup Selenium Grid 4 in Standalone mode / Run tests in parallel","Maximum Automation","16:32"),
 "csqa::Selenium vs Playwright":v("M_hxCS7D6l4","Selenium vs Playwright: Which Is Better for Automation Testing in 2026?","Mukesh otwani","5:34"),
 "csqa::Framework on GitHub with a clear README":v("rCt9DatF63I","How to create a Professional GitHub Readme (Step By Step)","Cloud Champ","8:28"),
 "csqa::C# coding questions for testers":v("ipaJBv7Tz2A","C# Coding Interview Questions","Interview Happy","20:39"),
 "csqa::Framework design interview questions":v("FdTfbGlrPIk","How To Explain Test Automation Framework To The Interviewer (With 2 Examples)","The Testing Academy","12:25"),
 "csqa::Resume for .NET automation roles":v("tJp2ob1BUcY","ATS Friendly Resume Format / SDET Resume","Naveen AutomationLabs","23:43"),
 "csqa::ISTQB and other certificates":v("glTqtjUY-9Q","Should You get an ISTQB Certificate in 2026?","The Testing Academy","5:36"),
 "aitest::How LLMs work, simply":v("LPZh9BOjkQs","Large Language Models explained briefly","3Blue1Brown","7:58"),
 "aitest::Prompting for testing":v("Mr1pduDKlv0","Generative AI For Testers / Prompt Engineering / Prompt Types","SDET- QA","14:10"),
 "aitest::Test cases from user stories":v("x432efxE6QA","Create Test Cases using AI / Use Generative AI in Software Testing","Software Testing Mentor","8:53"),
 "aitest::Test data with AI":v("GZdWybRG2lw","Generate Test Data using AI / Real Examples + Demo","Automation Step by Step","4:54"),
 "aitest::Bug reports and summaries with AI":v("sia6-FGbuAQ","How to Write Bug Reports Using Claude in Minutes","Automation Test Crew","9:24"),
 "aitest::Company AI policy, privacy and secrets":v("N82TgjKU9yE","How Safe Is Your Data? (AI and Privacy Explained)","365 Data Science","5:01"),
 "aitest::Checking what AI gives you":v("hYzyfCsZhpo","Introduction to AI in Testing (Step-by-Step) / Real QA Use Case Demo","Automation Step by Step","8:17"),
 "aitest::Claude Code and GitHub Copilot setup":v("ntDIxaeo3Wg","Claude Code - Full Tutorial for Beginners","Tech With Tim","35:48"),
 "aitest::Manual test cases to automation code":v("vHmE_xPic2Q","Playwright MCP - How to use AI for Manual Testing","Codemify","26:30"),
 "aitest::Page objects and tests with AI":v("AaCj939XIQ4","How to Generate Playwright Tests using MCP + Copilot","Playwright","3:07"),
 "aitest::Explain and fix failing tests":v("Ec_3h5Q8RHY","Debug Playwright Tests with AI – Fix Failures Instantly","Playwright","2:58"),
 "aitest::Refactor a framework with AI":v("C2GpeepcmYs","Claude Code Crash Course For Developers","Traversy Media","1:03:23"),
 "aitest::Reviewing AI-written test code":v("X0UI0O8YzJM","How Developers Secure AI-Generated Code: 5 Security Best Practices","IBM Technology","11:27"),
 "aitest::Project instructions: CLAUDE.md and Copilot instructions":v("O0FGCxkHM-U","The CLAUDE.md file","Claude","3:01"),
 "aitest::What MCP is":v("eur8dUO9mvE","What is MCP? Integrate AI Agents with Databases & APIs","IBM Technology","3:46"),
 "aitest::Playwright MCP: AI drives the browser":v("QCR7WXzQRN0","Playwright MCP Explained / Automate Your Browser Using AI","Java Techie","14:15"),
 "aitest::Playwright test agents: planner, generator, healer":v("Vs7Lg3dzSso","Playwright Test Agents Masterclass / Planner, Generator & Healer","SDET- QA","59:34"),
 "aitest::Exploratory testing with an AI agent":v("IixdI2bTR1g","Let AI Explore Your Site & Write Tests with Playwright MCP!","Playwright","4:50"),
 "aitest::Self-healing locators":v("wl6ORZBXGis","AI-Powered Test Automation: Self-Healing + Visual Testing","Execute Automation","11:08"),
 "aitest::AI visual testing":v("iabKypI3lhU","Visual Testing with Applitools: A Step-by-Step Setup Guide","Bondar Academy","19:24"),
 "aitest::AI failure triage":v("Xqz8QHDFAzA","AI for QA Engineer / AI for Failure Analysis & Root cause investigation","InHand Automation","16:43"),
 "aitest::Mobile MCP and Appium agents":v("jgwNTCuCk9E","Appium + MCP Server: Automate Mobile Tests with Plain English","Software Testing Trends","7:13"),
 "aitest::Limits and risks of AI agents":v("3qDq5Za5_30","AI in Software Testing: What Testers Need to Know","Testing Talks with Faisal Khatri","14:53"),
 "aitest::Python setup and basics":v("kqtD5dpn9C8","Python for Beginners - Learn Coding with Python in 1 Hour","Programming with Mosh","1:00:06"),
 "aitest::Functions, lists and dictionaries":v("daefaLgNkw0","Python Tutorial for Beginners 5: Dictionaries","Corey Schafer","9:59"),
 "aitest::pytest basics":v("EgpLj86ZHFQ","Please Learn How To Write Tests in Python • Pytest Tutorial","Tech With Tim","33:09"),
 "aitest::Call an LLM API from Python":v("czvVibB2lRA","The OpenAI (Python) API / Introduction & Example Code","Shaw Talebi","23:46"),
 "aitest::Virtual environments and pip":v("Y21OR1OPC9A","Python Virtual Environments - Full Tutorial for Beginners","Tech With Tim","9:05"),
 "aitest::How AI apps fail":v("uz5BEadZwLc","The Easiest Way to Test LLMs & AI Agents","Execute Automation","18:48"),
 "aitest::Test strategy for an AI feature":v("Pv4mkG2K_s8","How to Evaluate LLM Applications: The Complete Workflow","CampusX","17:00"),
 "aitest::Golden datasets and expected behaviour":v("u12MxA-LPSY","What are Golden Datasets? (And Why You Need One for AI Testing)","TestinGil - Gil Zilberfeld","4:16"),
 "aitest::Promptfoo: evals in YAML":v("7Z6_7XkXwj0","Start with PromptFoo in under 10 min.","Jason Koo","8:47"),
 "aitest::LLM-as-a-judge and its biases":v("trfUBIDeI1Y","LLM as a Judge: Scaling AI Evaluation Strategies","IBM Technology","6:08"),
 "aitest::DeepEval: pytest-style AI tests":v("ZHiJ12MhfQ8","DeepEval Tutorial: Unit Testing LLM AI applications","Coders Academy","20:42"),
 "aitest::RAGAS: testing RAG answers":v("7_LTU0LA374","RAG Evaluation: Precision, Recall, Faithfulness, RAGAS Explained Clearly","Logical Lenses","12:19"),
 "aitest::Red teaming and prompt injection":v("jrHRe9lSqqA","What Is a Prompt Injection Attack?","IBM Technology","10:57"),
 "aitest::Bias, safety and toxicity checks":v("dAE7OFm9oek","Can You Trust an AI to Judge Fairly? Exploring LLM Biases","IBM Technology","7:32"),
 "aitest::Testing AI agents and tool calls":v("vuBvf7ZRKTA","How to evaluate agents in practice","Google Cloud Tech","10:53"),
 "aitest::AI evals in CI":v("hz0iLL4lmxs","Your LLM Has No Tests. Here's the CI/CD Pipeline That Fixes It.","tokensandtraces","18:43"),
 "aitest::AI QA portfolio project":v("syW-11fvCSE","Build a QA Portfolio in One Weekend (No Experience Needed)","QA Launchpad Labs","6:12"),
 "aitest::AI testing interview questions":v("Ldugx_7WC24","Gen AI & Agentic AI Interview Questions for QA Testers","Rahul Shetty Academy","28:45"),
 "aitest::ISTQB AI certificates: CT-AI and CT-GenAI":v("BsyTJK6Zd4Q","ISTQB CT-GenAI Full Course / Testing with Generative AI","Daily IT Academy","9:01"),
 "csqa::Set up test data through the API":v("EEjyLfp6DoQ","Playwright API Testing Demo for Beginners","Automation Step by Step","34:31"),
 "aitest::Temperature, top-p and seeds":v("MkaazQttbpc","The Secret Controls for your LLM: Temperature, Top-K, Top-P","Gary Explains","14:51"),
 "aitest::Structured outputs and function calling":v("h8gMhXYAv1k","What is Tool Calling? Connecting LLMs to Your Data","IBM Technology","4:56"),
 "aitest::Embeddings, chunking and vector databases":v("PByDzuOrkek","Embeddings, Vector database, Agents, RAG & MCP: How Modern AI Systems Work","ByteMonk","10:03"),
 "aitest::Retrieval metrics: Recall@K, Precision@K, MRR, NDCG":v("-dIm4EyUrrM","RAG Retrieval Evaluation Metrics Explained: Recall@K, Precision@K, MRR, MAP, NDCG","Praveen Reddy Learnings","11:19"),
 "aitest::Agent trajectory evaluation":v("FCKjETgr54U","How to evaluate agent trajectories with AgentEvals","LangChain","11:52"),
 "aitest::Multi-turn conversation testing":v("2mRmiuyFRGc","Simulating & Evaluating Multi-turn Conversations","LangChain","6:37"),
 "aitest::OWASP Top 10 for LLM apps and excessive agency":v("gUNXZMcd2jU","OWASP's Top 10 Ways to Attack LLMs: AI Vulnerabilities Exposed","IBM Technology","25:11"),
 "aitest::Red-team tools: PyRIT and Garak":v("cEHTxmpAgjA","Automating AI Red Teaming with PyRIT / AI Red Teaming 101","Microsoft Developer","8:11"),
 "aitest::Multimodal AI testing":v("J51oZYcNvP8","What is Multimodal AI? How LLMs Process Text, Images, and More","IBM Technology","9:15"),
 "aitest::Prompt and model versioning, regression and go/no-go":v("rFuUfGJTXDE","LLM Regression Testing Explained","NeuralCanvas","6:35"),
 "aitest::Production monitoring: drift, latency, cost and traces":v("KPcEhLoh-Wc","LangSmith explained in 5 minutes","LangChain","5:32"),
 "aitest::Synthetic test data and privacy":v("wumOIGtZyCM","DeepEval: Generating Synthetic Evaluation Datasets","vijai sundaram","51:58"),
 "aitest::Classic ML metrics: precision, recall, F1":v("Kdsp6soqA7o","Machine Learning Fundamentals: The Confusion Matrix","StatQuest with Josh Starmer","7:12"),
 "aitest::System design basics for test engineers":v("BTjxUS_PylA","8 Most Important System Design Concepts You Should Know","ByteByteGo","6:04")
}).forEach(([k,en])=>{if(!VIDEOS[k])VIDEOS[k]={en}});
QBANK.csqa.topics={"Install .NET SDK, VS Code and Visual Studio":["Which command shows the installed .NET SDK version?","What is the difference between the .NET SDK and the .NET runtime?"],"Variables, types and strings":["What is the difference between var and a written type like string?","Write a C# string interpolation that prints a user's name and age."],"Conditions and loops":["When would you use foreach instead of for?","Write a switch statement that maps a browser name to a browser type."],"Methods and parameters":["What is the difference between a void method and a method that returns a value?","What are optional parameters in C#?"],"Classes, objects and properties":["What is a property in C#, and how is it different from a field?","Write a LoginPage class with two properties."],"Inheritance and interfaces":["Why do test frameworks use a base test class?","What is the difference between an abstract class and an interface?"],"Lists, dictionaries and LINQ basics":["How do you find all failed results in a List using LINQ?","When would you use a Dictionary in a test framework?"],"Exceptions and using":["What does a using statement do?","Why should a test not swallow exceptions with an empty catch?"],"async and await":["Why must you await Playwright calls in C#?","What happens if you forget to await an async method?"],"NuGet packages and the dotnet CLI":["Which command adds a NuGet package to a project?","What does dotnet test do?"],"Create a test project and the first test":["Which command creates a new NUnit test project?","What does the [Test] attribute do?"],"SetUp, TearDown and OneTimeSetUp":["What is the difference between SetUp and OneTimeSetUp?","Where would you close the browser: TearDown or OneTimeTearDown? Why?"],"Assertions with Assert.That":["Write an Assert.That that checks a list has 3 items.","Why is Assert.That preferred over the old classic asserts?"],"Data-driven tests: TestCase and TestCaseSource":["When would you use TestCaseSource instead of TestCase?","Write a TestCase test for a login with two sets of data."],"Categories, filters and dotnet test":["How do you run only tests in the Smoke category?","How do you run one test class from the command line?"],"Parallel tests in NUnit":["What does the Parallelizable attribute do?","What can go wrong when tests share static data and run in parallel?"],"xUnit and MSTest: what's different":["What is the xUnit name for an NUnit [Test]?","How does xUnit do setup without a SetUp attribute?"],"Install Playwright for .NET":["Which NuGet package gives Playwright tests for NUnit?","How do you install the browsers after building the project?"],"First test with PageTest":["What does the PageTest base class give you?","How is PageTest different from ContextTest?"],"Locators: GetByRole, GetByText, CSS and XPath":["Why does Playwright recommend GetByRole first?","When is a CSS locator still a good choice?"],"Actions: click, fill, select and upload":["How do you select an option in a dropdown with Playwright C#?","What is the difference between FillAsync and PressSequentiallyAsync?"],"Web-first assertions and auto-waiting":["Why do you not need Thread.Sleep in Playwright?","Write an Expect assertion that waits for a success message."],"Codegen and the Inspector":["Which command opens Playwright codegen for .NET?","Why should recorded code be cleaned up before you commit it?"],"Trace Viewer, screenshots and video":["How do you start tracing in a Playwright C# test?","What can you see in the Trace Viewer?"],"Browser contexts and login once":["What is a browser context?","How does storage state help you skip login in every test?"],"Network mocking and waiting for responses":["How do you mock an API response with RouteAsync?","How do you wait for a specific network response?"],"Parallel and cross-browser runs":["How do you choose the browser in a .runsettings file?","Why is each test given a new browser context?"],"Frames, popups and new tabs":["How do you work inside an iframe with Playwright?","How do you get the new page when a link opens a new tab?"],"Tables, dropdowns and dynamic lists":["How do you read all cell texts of one table column?","How would you check a list is sorted on the page?"],"File downloads and uploads":["How do you wait for a download and save the file?","How do you upload a file with SetInputFilesAsync?"],"Flaky tests: causes and fixes":["Name three common causes of flaky UI tests.","Why is a retry not a fix for a flaky test?"],"Framework layers and folder structure":["Name the main folders of a test automation framework.","Why should tests not contain locators directly?"],"Page Object Model in C#":["What belongs in a page object, and what does not?","Should a page object contain assertions? Explain."],"Base test class and fixtures":["What would you put in a base test class?","How do you share one browser across tests safely?"],"Configuration with appsettings.json":["How do you read a base URL from appsettings.json?","How do you switch between QA and staging settings?"],"Test data from JSON and Excel":["Why keep test data outside the test code?","How would you read a JSON file of users into C# objects?"],"Logging with Serilog":["What is structured logging?","Where should a framework write its logs?"],"Reports with Allure and ExtentReports":["What does an Allure report show that the console does not?","How do you attach a screenshot to a failed test in a report?"],"Retries and handling flaky tests":["How do you add a retry to an NUnit test?","How do you track flaky tests over time?"],"Code review checklist for test code":["Name four things you check when reviewing a test.","Why are hard-coded waits a review comment?"],"Gherkin: Given, When, Then":["Write a Given-When-Then scenario for login.","What is a Scenario Outline?"],"Feature files and step definitions":["How does Reqnroll match a step to a C# method?","What happens if a step has no step definition?"],"Hooks and context injection":["What is the difference between BeforeScenario and BeforeFeature hooks?","How does context injection share data between step classes?"],"Reqnroll with Playwright":["Where do you start and close the browser in a Reqnroll project?","How do page objects fit into step definitions?"],"Moving from SpecFlow to Reqnroll":["Why did teams move from SpecFlow to Reqnroll?","What changes when you migrate a SpecFlow project?"],"HTTP and REST refresher":["What is the difference between PUT and PATCH?","What do status codes 401 and 403 mean?"],"HttpClient basics":["Why should you not create a new HttpClient for every request?","How do you send a POST request with JSON using HttpClient?"],"RestSharp requests and authentication":["How do you add a bearer token to a RestSharp request?","How do you read the status code from a RestSharp response?"],"JSON with System.Text.Json":["How do you turn a JSON string into a C# object?","How do you handle a JSON property name that differs from the C# name?"],"Schema and contract checks":["What does a JSON schema check catch?","What is contract testing?"],"Playwright API testing":["What is APIRequestContext used for?","Why mix API calls and UI steps in one test?"],"Set up test data through the API":["Why create test data with an API before a UI test?","How do you clean up data a test created?"],"Mock services with WireMock.Net":["When would you mock a dependency instead of calling it?","How do you make WireMock.Net return a 500 error?"],"Appium 2 setup and drivers":["What is an Appium driver, such as UiAutomator2?","Which command installs the UiAutomator2 driver?"],"Android emulator and adb":["Which adb command lists connected devices?","How do you install an APK with adb?"],"Appium Inspector and mobile locators":["Which mobile locator is most stable: id, accessibility id or XPath?","What are desired capabilities?"],"First Android test in C#":["Which NuGet package gives the Appium client for C#?","Write the capabilities needed to start an Android app."],"Gestures, scrolling and waits":["How do you scroll to an element in Appium?","Why are waits more important in mobile tests?"],"Screen Object pattern":["How is a screen object different from a web page object?","How can one screen object support both Android and iOS?"],"iOS basics with XCUITest":["What do you need to run iOS tests that you do not need for Android?","What is a simulator, and how is it different from a real device?"],"Real devices and device clouds":["Why use a device cloud like BrowserStack?","What changes in your capabilities to run on a device cloud?"],"Git branches and pull requests for test code":["Why should test code go through pull requests?","How do you fix a merge conflict?"],"Azure Repos and Boards":["How do you link a bug in Azure Boards to a commit?","What is the difference between a user story and a task in Azure Boards?"],"Azure Test Plans: cases, suites and runs":["What is the difference between a test plan and a test suite?","How do you link an automated test to a test case?"],"Azure Pipelines YAML basics":["What are a trigger, a job and a step in Azure Pipelines?","Where does the azure-pipelines.yml file live?"],"Run dotnet test in a pipeline":["Which task runs dotnet test in Azure Pipelines?","How do you install Playwright browsers in a pipeline?"],"Publish test results and reports":["Which task publishes test results in Azure DevOps?","How do you keep the HTML report as a pipeline artifact?"],"Scheduled, PR and nightly runs":["Which tests should run on every pull request, and which nightly?","Write a cron schedule that runs at 2 AM every night."],"GitHub Actions for .NET tests":["Which action sets up .NET in a GitHub workflow?","How do you upload a test report as an artifact in GitHub Actions?"],"Check results in the database with SQL":["Write a SQL query to check an order was saved with the right status.","Why should a test not change shared database data?"],"Performance basics with k6 or JMeter":["What is the difference between load and stress testing?","What do p95 response times tell you?"],"Accessibility checks with axe":["Name two problems axe can find automatically.","Why is automated accessibility testing not enough on its own?"],"Visual comparison testing":["What is a visual baseline?","How do you avoid false failures from dynamic content in screenshots?"],"Selenium setup in C#":["What does Selenium Manager do?","How do you start Chrome with Selenium in C#?"],"Locators and explicit waits":["What is the difference between implicit and explicit waits?","Write a WebDriverWait that waits for an element to be clickable."],"Page Object Model with Selenium":["How is a Selenium page object different from a Playwright one?","Why should page methods return the next page object?"],"Alerts, frames and windows":["How do you accept a JavaScript alert in Selenium C#?","How do you switch to a new window in Selenium?"],"Selenium Grid and parallel runs":["What does Selenium Grid do?","What are the hub and the node in Selenium Grid?"],"Selenium vs Playwright":["Give two reasons a team might choose Playwright over Selenium.","When is Selenium still the better choice?"],"Framework on GitHub with a clear README":["What should a framework README contain?","Why add a CI badge and a sample report to your repository?"],"C# coding questions for testers":["Write a C# program to reverse a string without Reverse().","Write a C# program to count each character in a string using a Dictionary."],"Framework design interview questions":["Explain your framework in two minutes.","Which design patterns did you use in your framework, and why?"],"Resume for .NET automation roles":["Which keywords should a .NET automation resume include?","How do you show a project's impact on your resume?"],"ISTQB and other certificates":["Which ISTQB certificate should a fresher take first?","Do certificates matter more than a GitHub framework? Explain."]};
QBANK.aitest.topics={"How LLMs work, simply":["What is a token?","Why can an LLM give a confident but wrong answer?"],"Prompting for testing":["What four parts make a good testing prompt?","Rewrite 'write test cases for login' as a better prompt."],"Test cases from user stories":["What must you add to a user story before asking AI for test cases?","How do you check AI-generated test cases cover edge cases?"],"Test data with AI":["Ask AI for boundary test data for an age field from 18 to 60: what should you get?","Why should AI-generated personal data be fake?"],"Bug reports and summaries with AI":["What parts of a bug report should you always check after AI writes it?","How can AI help summarise a long test run?"],"Company AI policy, privacy and secrets":["Name three things you must never paste into a public AI tool.","Why do companies have their own AI usage policy?"],"Checking what AI gives you":["How do you verify an AI-written test step is correct?","What is a hallucination in a test case?"],"Claude Code and GitHub Copilot setup":["What is the difference between an AI chat window and a coding agent in your repository?","Why should an AI assistant see your framework's code?"],"Manual test cases to automation code":["What should you give the AI along with the manual steps?","What do you check first in the generated test code?"],"Page objects and tests with AI":["How do you make AI follow your existing page object style?","What is a risk of letting AI create new locators?"],"Explain and fix failing tests":["What information helps AI find why a test failed?","How do you confirm the AI's fix is the real cause and not a hidden wait?"],"Refactor a framework with AI":["Why run the full suite before and after an AI refactor?","Give an example of a safe refactor to ask AI for."],"Reviewing AI-written test code":["Name four things you check in AI-written test code.","Why can AI-written tests pass but test nothing?"],"Project instructions: CLAUDE.md and Copilot instructions":["What would you put in a CLAUDE.md for a test framework?","How do project instructions improve AI output?"],"What MCP is":["What problem does the Model Context Protocol solve?","What is an MCP server?"],"Playwright MCP: AI drives the browser":["How does Playwright MCP let an AI see a page?","Give one good and one bad use of Playwright MCP in testing."],"Playwright test agents: planner, generator, healer":["What does each of the planner, generator and healer agents do?","Why must a human review the healer's changes?"],"Exploratory testing with an AI agent":["How would you guide an AI agent to explore a checkout page?","How do you confirm a bug the agent reports is real?"],"Self-healing locators":["How does a self-healing locator work?","What risk does self-healing add?"],"AI visual testing":["How is AI visual testing different from pixel comparison?","When would AI visual testing miss a real bug?"],"AI failure triage":["How can AI group 200 failures by cause?","What data would you give AI to triage a failed nightly run?"],"Mobile MCP and Appium agents":["How can an AI agent drive a mobile app?","What is harder for AI agents on mobile than on web?"],"Limits and risks of AI agents":["Name three risks of AI agents in testing.","Why are AI-generated tests not proof of good coverage?"],"Python setup and basics":["How do you check the installed Python version?","Write a Python loop that prints numbers 1 to 5."],"Functions, lists and dictionaries":["Write a Python function that returns the longest string in a list.","How do you read a value from a dictionary safely if the key may be missing?"],"pytest basics":["How does pytest find test files and test functions?","What is a pytest fixture?"],"Call an LLM API from Python":["Where should you keep an API key when calling an LLM from Python?","What does the temperature setting change?"],"Virtual environments and pip":["Why use a virtual environment for each project?","What does a requirements.txt file do?"],"How AI apps fail":["Name four ways an AI chatbot can fail.","Why can the same question give different answers?"],"Test strategy for an AI feature":["How is testing an AI feature different from testing a normal feature?","What does 'pass' mean for an AI answer?"],"Golden datasets and expected behaviour":["What is a golden dataset?","How many examples would you start with, and how do you grow them?"],"Promptfoo: evals in YAML":["What do providers, prompts and tests mean in a Promptfoo config?","How do you compare two prompts with Promptfoo?"],"LLM-as-a-judge and its biases":["What is LLM-as-a-judge?","Name two biases an AI judge can have."],"DeepEval: pytest-style AI tests":["What does the answer relevancy metric check?","How does DeepEval fit into a pytest run?"],"RAGAS: testing RAG answers":["What is faithfulness in RAG evaluation?","What is the difference between context precision and context recall?"],"Red teaming and prompt injection":["What is a prompt injection attack?","How would you test a chatbot for indirect prompt injection?"],"Bias, safety and toxicity checks":["How do you test a chatbot for biased answers?","What is a toxicity check?"],"Testing AI agents and tool calls":["Why check an agent's steps and not just its final answer?","How do you test that an agent called the right tool with the right inputs?"],"AI evals in CI":["When should AI evals run in a pipeline?","How do you set a pass threshold for an eval score?"],"Temperature, top-p and seeds":["What does temperature 0 change, and what does it not guarantee?","How would you make an AI test repeatable enough to run in CI?"],"Structured outputs and function calling":["How do you test that an LLM always returns valid JSON?","How do you check that the model called the right function with the right arguments?"],"Embeddings, chunking and vector databases":["What is an embedding, in one sentence?","How can a bad chunk size make a RAG answer wrong?"],"Retrieval metrics: Recall@K, Precision@K, MRR, NDCG":["What is the difference between Recall@K and Precision@K?","If the first relevant document is at position 3, what is the reciprocal rank?"],"Agent trajectory evaluation":["What is an agent trajectory?","Why can an agent reach the right answer and still fail a trajectory test?"],"Multi-turn conversation testing":["Why is testing one question not enough for a chatbot?","How would you simulate a user who changes their mind in a conversation?"],"OWASP Top 10 for LLM apps and excessive agency":["Name four risks from the OWASP Top 10 for LLM applications.","What is excessive agency, and how do you test for it?"],"Red-team tools: PyRIT and Garak":["What does an automated red-team scanner do?","Why must you only scan AI apps you have permission to test?"],"Multimodal AI testing":["Give two ways a model can fail when it reads an image and text together.","How would you build test data for an image-captioning feature?"],"Prompt and model versioning, regression and go/no-go":["Why should prompts be versioned like code?","What are three go/no-go rules you would set before releasing a new model?"],"Production monitoring: drift, latency, cost and traces":["What is drift for an AI app?","Which four numbers would you put on an AI app's monitoring dashboard?"],"Synthetic test data and privacy":["How can you use AI to generate test questions safely?","Why must synthetic data still be reviewed by a person?"],"Classic ML metrics: precision, recall, F1":["Explain precision and recall with a spam-filter example.","When is F1 a better measure than accuracy?"],"System design basics for test engineers":["How does a cache change what you need to test?","What would you test in a system that uses a message queue?"],"AI QA portfolio project":["What would you include in an AI testing portfolio project?","How do you show your eval results to a recruiter?"],"AI testing interview questions":["How do you test a chatbot? Answer step by step.","How do you use AI in your daily testing work?"],"ISTQB AI certificates: CT-AI and CT-GenAI":["What is the difference between CT-AI and CT-GenAI?","Do you need the Foundation Level before these certificates?"]};
})();
