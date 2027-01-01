// QA curriculum gap fill (15 Dec 2026). We compared our testing roadmaps with three paid course outlines
// (C# Playwright, AI testing, SDET) and added only the topics we did not teach yet. Every line is written
// in our own words; nothing is copied, and the course sellers are not named or linked.
// Old topics are never renamed and new topics go at the end of a module, so everyone's ticks stay.
// A topic is ["Name","what it is","question 1","question 2"] (questions = practice + mock interviews).
(()=>{
const D="–";
const addMod=(k,li,m)=>{SYL[k].levels[li].modules.push({name:m.name,course:m.course,topics:m.topics.map(t=>t[0]+"|"+t[1])});
 const Q=(QBANK[k]=QBANK[k]||{full:[],prog:[],tasks:[],topics:{}}).topics;m.topics.forEach(t=>{Q[t[0]]=t.slice(2)});};
const addTopics=(k,mname,ts)=>{const m=SYL[k].levels.flatMap(L=>L.modules).find(x=>x.name===mname);
 if(!m)throw new Error("no module "+k+" › "+mname);ts.forEach(t=>{m.topics.push(t[0]+"|"+t[1]);QBANK[k].topics[t[0]]=t.slice(2)});};
const v=(id,t,ch,len)=>yt(id,t,ch,len);
const tv=(k,topic,en)=>{if(!SYL[k].levels.some(L=>L.modules.some(m=>m.topics.some(t=>t.split("|")[0]===topic))))throw new Error("no topic "+k+" › "+topic);VIDEOS[k+"::"+topic]={en}};
const setDays=(k,n)=>{let d=1;SYL[k].levels.forEach((L,i)=>{L.days=n[i]===1?"Day "+d:"Days "+d+D+(d+n[i]-1);d+=n[i]});SYL[k].days=d-1;};

// ===================== Playwright: page interactions we had missed (C# and JavaScript tracks) =====================
const PW=lang=>[
 ["Mouse, keyboard and drag-and-drop","Hover to open a menu, right-click, double-click, press keys or shortcuts, and drag one item onto another"+(lang==="cs"?" (HoverAsync, DblClickAsync, Keyboard.PressAsync, DragToAsync).":" (hover, dblclick, keyboard.press, dragTo)."),
  "How do you test a menu that only appears when the mouse is over it?","Write the steps to drag a card from the 'To do' column to 'Done' and check it moved."],
 ["Shadow DOM elements","Some parts of a page live inside a web component's own hidden tree (shadow DOM). Playwright's normal locators reach inside open shadow DOM; XPath does not.",
  "Why might a Selenium XPath fail on an element that Playwright finds easily?","How would you check in DevTools that an element is inside a shadow root?"],
 ["Cookies, storage and saved login","Read and set cookies and local storage, and save a logged-in state to a file once so other tests start already signed in"+(lang==="cs"?" (StorageStateAsync).":" (storageState)."),
  "How does saving the login state make a test suite faster?","What should you never commit to Git when you save a login state file, and why?"],
 ["Mobile view, device emulation and geolocation","Run the same web test as an iPhone or Android screen size, with touch, a different language, time zone or a fake GPS location.",
  "What can device emulation in a desktop browser not catch that a real phone can?","Write a test idea that needs a fake location, and say what you would check."]];
addTopics("csqa","Real-world web scenarios",PW("cs"));
addTopics("testing","Playwright core",PW("js"));

// ===================== Testing basics: shift-left =====================
addTopics("testing","Test design techniques",[
 ["Shift-left testing","Test earlier: review requirements, write test cases before the code, add unit and API tests, and run them on every change, so bugs are cheaper to fix.",
  "Name three things a tester can do before any code is written.","Why is a bug found in the requirements cheaper than one found in production?"]]);

// ===================== Advanced SDET: testing systems made of many services (Testing › Level 7) =====================
addMod("testing",6,{name:"Testing distributed systems",course:["Pact contract testing docs (official, free)","https://docs.pact.io/"],topics:[
 ["Microservices and integration testing","An app split into small services (login, cart, payment) that talk over APIs. Test each service alone, then the calls between them.",
  "What can break between two services even when both pass their own tests?","How would you test an order flow that goes through cart, payment and stock services?"],
 ["Contract testing with Pact","The service that calls an API and the service that provides it agree on a contract; each side tests against it, so a change that breaks the other side is caught early.",
  "What is the difference between a contract test and an end-to-end test?","Who writes the contract in consumer-driven contract testing?"],
 ["Message queue testing (Kafka)","Services also talk by sending messages to a queue. Check the message is sent, has the right fields, is read once, and errors go to a dead-letter queue.",
  "How do you test that an 'order placed' event reaches the email service?","What should happen to a message that cannot be processed?"],
 ["NoSQL database testing (MongoDB)","Data stored as JSON-like documents instead of tables. Check the saved document, its fields and indexes after an API call.",
  "How is checking data in MongoDB different from checking a SQL table?","Write a test idea that checks the database after a 'create user' API call."]]});

// ===================== Tools: Linux for testers =====================
addTopics("testing","CI/CD and tools",[
 ["Linux commands for testers","Test servers and CI machines run Linux. Move around (cd, ls), read logs (cat, tail -f, grep), check processes and disk, and connect with ssh.",
  "Which command shows the last lines of a log as new lines are written?","How do you find every line containing 'ERROR' in a log file?"]]);

// ===================== AI for testers =====================
addTopics("aitest","AI basics for testers",[
 ["Tokens and the context window","AI reads text as tokens and can only see a limited number at once. Long chats cost more and forget early details, so keep prompts focused and start fresh chats.",
  "Why might an AI forget an instruction you gave at the start of a long chat?","Give two ways to use fewer tokens when asking AI for test cases."],
 ["Step-by-step (chain-of-thought) prompts","Ask the AI to think through the steps before it answers, such as listing the rules first and then the test cases, so you can check its thinking.",
  "When does asking AI to 'work step by step' help in testing?","How do you check the steps an AI shows you?"],
 ["Test plan and strategy with AI","Give AI the requirements and let it draft a test plan, a strategy (what to test at unit, API and UI level) and the risks. You check and own the result.",
  "What must you give the AI so its test plan fits your project?","What would you change in an AI-written test strategy before sharing it?"]]);
addTopics("aitest","AI coding assistants",[
 ["Copilot modes: ask, edit, agent and plan","Ask answers questions, Edit changes the files you pick, Agent makes changes across the project and runs commands, Plan writes the steps first for you to approve.",
  "Which mode would you use to understand a failing test without changing code?","Why read the plan before letting an agent change many files?"],
 ["Copilot coding agent and custom agents","Give a GitHub issue to Copilot and it works in the cloud and opens a pull request; custom agents follow your own instructions for one kind of job.",
  "What should a tester check in a pull request written by an AI agent?","Write the instructions for a custom agent that only writes API tests."],
 ["Model classes from JSON with AI","Paste a sample JSON response and ask AI to write the matching C# or Java classes, then use them for request bodies and checks.",
  "What can go wrong if AI guesses field types from one sample response?","Why are model classes easier to maintain than long JSON strings in tests?"],
 ["API tests and SQL queries with AI","Give AI the Swagger/OpenAPI file and ask for API tests, or describe the tables and ask for SQL to check data. Run and read every query before trusting it.",
  "What would you check in an AI-written SQL query before running it on a shared database?","How does an OpenAPI file help AI write better API tests?"]]);
addTopics("aitest","Agents and MCP",[
 ["Build a test agent with MCP tools","Connect an AI agent to tools through MCP, such as a browser, a database, an API client and local files, so it can run real testing tasks and report back.",
  "Which tools would a test agent need to check an order end to end?","What limits would you set on an agent that can query a database?"],
 ["n8n workflows for QA","n8n is a free, open-source tool for drag-and-drop workflows. Build one that reads new bugs from a sheet, asks AI to sort them, and creates Jira tickets.",
  "What QA task would you automate first with a workflow tool, and why?","Where would you keep the Jira and AI keys used by the workflow?"],
 ["Call Claude's API from a test","Send a prompt to the Claude API from your test code to create test data or judge an answer. Keep the key in an environment variable, never in code.",
  "Why must the API key never be written in the test code or the repo?","How would you keep the cost of AI calls in a test suite under control?"]]);

// ===================== Claude: Claude in Chrome =====================
addTopics("claude","Claude Cowork",[
 ["Claude in Chrome","A browser extension that lets Claude read pages and click, type and navigate in your own Chrome, with your permission for each site.",
  "Which kind of website task would you hand to Claude in Chrome?","Why should you check what Claude is about to submit before it sends a form?"]]);

// ===================== 20 Dec 2026: more gaps from a second course outline =====================
addTopics("testing","Testing basics",[
 ["Jira for testers: sprints, backlog and boards","Find your stories in the backlog, follow the sprint board (To do, In progress, Done), link bugs to stories, and filter your own work. Scrum uses sprints; Kanban uses a flowing board.",
  "Where in Jira would you check what is planned for this sprint?","How do you link a bug to the story it was found in, and why does it matter?"]]);
addTopics("testing","Test levels and tools",[
 ["Component testing (Angular and React)","Test one part of a page on its own, such as a form or a card, before the full app runs. Angular and React apps have their own test tools, and Playwright can test components too.",
  "How is a component test different from an end-to-end test?","Which bugs are cheaper to find with component tests?"]]);
addTopics("testing","JavaScript and TypeScript",[
 ["Unit tests in JavaScript with Jest","Write small tests for one function: describe, test, expect. Run them with one command; Vitest works the same way.",
  "Write a Jest test for a function that adds GST to a price.","What is the difference between a unit test and a Playwright test?"]]);
addTopics("testing","Java for testers",[
 ["JUnit 5 for unit tests","@Test, @BeforeEach, assertions and parameterised tests for checking one Java class at a time.",
  "What does @BeforeEach do in JUnit 5?","When would you pick JUnit and when TestNG?"],
 ["Mocking with Mockito","Replace a slow or outside part, like a payment service or database, with a fake that returns what you choose, so you test only your own code.",
  "Why mock a payment service in a unit test?","What does verify() check in Mockito?"]]);
addTopics("aitest","Python quick start",[
 ["Playwright for Python","The same Playwright, written in Python with pytest-playwright: install, first test, locators and assertions.",
  "How do you install Playwright for Python and its browsers?","What is the same and what is different from Playwright in JavaScript?"]]);
setDays("testing",[15,18,23,12,16,19,17,19,8]); // Jan 2027: +2 days for Cucumber BDD, +5 for data/ETL, SAP, Salesforce, Robot Framework and Gatling
setDays("aitest",[7,10,12,7,12,13,4]);

// ===================== Videos (each checked on YouTube on 15 Dec 2026: plays, embeddable, length) =====================
tv("csqa","Mouse, keyboard and drag-and-drop",v("1QOI9WVeAxY","How to Drag and Drop in Playwright C# Dotnet","CommitQuality","6:14"));
tv("csqa","Shadow DOM elements",v("nyNc7VUiJWU","Playwright: How to Handle Iframes and Shadow DOM (A Simple Guide)","QA and Dev Tips","7:01"));
tv("csqa","Cookies, storage and saved login",v("D5GVH1MY2GM","Playwright Storage State: Login Once, Test Forever","Artem Bondar","7:56"));
tv("csqa","Mobile view, device emulation and geolocation",v("l3zjOCZwRhI","Playwright - Emulate devices AND Much more!!","CommitQuality","9:39"));
tv("testing","Mouse, keyboard and drag-and-drop",v("reTvKhBpwtM","Playwright with Javascript | Mouse Drag And Drop Action","SDET- QA","9:40"));
tv("testing","Shadow DOM elements",v("znIAwglNVvw","Playwright with JavaScript - Shadow DOM","JS Testing Academy","11:05"));
tv("testing","Cookies, storage and saved login",v("QJL6uV7z-8I","Playwright Tutorial: Re-use state & Re-use Authentication","CommitQuality","16:33"));
tv("testing","Mobile view, device emulation and geolocation",v("NkzHlYm98-w","How to Run Playwright Tests on Mobile Devices (iPhone & Android)","Script and Execute","11:10"));
tv("testing","Shift-left testing",v("JtoN-_UFzfc","What is Shift Left Testing | Shift Left Testing Approach in Agile","Software Testing Mentor","10:06"));
tv("testing","Microservices and integration testing",v("cJoXDp3i8Tc","How software testers can test microservices","Traffic Parrot","25:55"));
tv("testing","Contract testing with Pact",v("IetyhDr48RI","Contract testing and how Pact works","PactFlow","10:29"));
tv("testing","Message queue testing (Kafka)",v("pJ8W2AQg5s4","Kafka test Automation - Basic of Kafka, its components and architecture","Test Automation with Atul Sharma","10:53"));
tv("testing","NoSQL database testing (MongoDB)",v("ofme2o29ngU","MongoDB Crash Course","Web Dev Simplified","29:58"));
tv("testing","Linux commands for testers",v("LxrKRkCyRwU","Unix/Linux for Testers | File Commands","SDET- QA","25:17"));
tv("aitest","Tokens and the context window",v("nKSk_TiR8YA","Most devs don't understand how LLM tokens work","Matt Pocock","10:57"));
tv("aitest","Step-by-step (chain-of-thought) prompts",v("Fp-ue4UCE3s","What Is Chain-of-Thought Prompting in Generative AI?","Eye on Tech","3:05"));
tv("aitest","Test plan and strategy with AI",v("h1DBjOGwa2k","Claude AI for Software Testers: Create New Test Plan Skill","QA Revolution","19:22"));
tv("aitest","Copilot modes: ask, edit, agent and plan",v("hr-5hsqJG0M","GitHub Copilot Modes Explained: Ask vs Edit vs Agent vs Plan","I am Tech Arch","5:30"));
tv("aitest","Copilot coding agent and custom agents",v("1GVBRhDI5No","How the GitHub Copilot coding agent works","GitHub","6:58"));
tv("aitest","Model classes from JSON with AI",v("DHKGRw93_AU","Convert JSON to C# Classes in Visual Studio and VS Code","Mohammad Sahebhonar","2:03"));
tv("aitest","API tests and SQL queries with AI",v("RVYtfKZNYNM","Use ChatGPT To Write SQL Queries From Scratch","Maven Analytics","9:01"));
tv("aitest","Build a test agent with MCP tools",v("eur8dUO9mvE","What is MCP? Integrate AI Agents with Databases & APIs","IBM Technology","3:46"));
tv("aitest","n8n workflows for QA",v("2S3ClQC03vI","How to Automate JIRA Bug Creation with n8n and AI","Ocean of Testing","9:07"));
tv("aitest","Call Claude's API from a test",v("oH00h-zpfTE","How to Use Claude AI API with Python","United Top Tech","7:23"));
tv("claude","Claude in Chrome",v("rBJnWMD0Pho","Let Claude handle work in your browser","Anthropic","1:36"));

// Jan 2027: Cucumber BDD goes here, after "Testing distributed systems", so that module keeps its address #testing:6:1.
addMod("testing",6,{name:"BDD with Cucumber (Java)",course:["Cucumber 10-minute tutorial (official, free)","https://docs.cucumber.io/guides/10-minute-tutorial"],topics:[
 ["Gherkin: Feature, Scenario, Given / When / Then","A feature file describes behaviour in plain English: Given sets the start, When is the action, Then is the expected result.","Write a Gherkin scenario for a wrong password on a login page.","What is the difference between And and But in Gherkin?"],
 ["Step definitions in Java","Each Gherkin line is matched to a Java method with @Given, @When or @Then. Parameters like {string} and {int} pass values in.","Write the step definition for: When I log in as \"priya\" with password \"secret\".","What happens when a Gherkin step has no matching step definition?"],
 ["Scenario Outline and Examples","Run the same scenario many times with a table of values, one row for each run.","Turn three login scenarios (good, bad, locked user) into one Scenario Outline.","When is a Scenario Outline the wrong choice?"],
 ["Data tables, tags and hooks","Data tables pass a list or table into one step; tags (@smoke) pick which scenarios run; @Before and @After hooks set up and clean up.","How do you run only the scenarios tagged @smoke?","Where would you open and close the browser in a Cucumber project?"],
 ["Running Cucumber with JUnit or TestNG, and reports","A runner class links Cucumber to JUnit or TestNG; plugins write HTML or JSON reports for CI.","What goes in a Cucumber runner class?","How do you make Cucumber write an HTML report?"],
 ["Writing good BDD scenarios","Describe what the user wants, not button clicks. Keep each scenario short and about one behaviour, and write it with the team before coding.","Rewrite this scenario so it describes behaviour, not clicks: Given I click the menu, When I click Login, Then I type my name.","Why should product owners and testers write scenarios together?"]]});

// ===================== Days (each new topic adds study time) =====================
setDays("csqa",[10,5,17,15,10,11,12,8,8]);
})();
