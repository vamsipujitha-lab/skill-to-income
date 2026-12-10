// Video refresh (10 Dec 2026): a check of every video in the C# Automation Testing, AI in Testing and Claude courses.
// All 215 videos were checked on YouTube (still online, allowed on other sites, upload date, views). This file:
// - swaps videos that were for the wrong language (JavaScript on a C# topic), for an old tool version (SpecFlow,
//   RestSharp before v107, Playwright before GetByRole), very old, or no longer playable on our site;
// - fills topics that had no video, using Anthropic's own AI Fluency and Claude videos first.
// Every new video was checked as playable and embeddable on 10 Dec 2026. Videos belong to their creators.
(()=>{
const v=(id,t,ch,len)=>yt(id,t,ch,len);
const topic=(k,name,en)=>{VIDEOS[k+"::"+name]=Object.assign({},VIDEOS[k+"::"+name]||{},{en})};
const mod=(k,name,en)=>{MODV[k+"::"+name]=Object.assign({},MODV[k+"::"+name]||{},{en})};

// C# Automation Testing: Playwright (C#, current API)
topic("csqa","Locators: GetByRole, GetByText, CSS and XPath",v("FkOr6nuOByQ","Playwright C# .NET Tutorial | Locators CodeGen Tracing Reports (Part 2)","Automation Step by Step","31:22"));
topic("csqa","Web-first assertions and auto-waiting",v("1mAqVJAAOkw","Playwright C# Assertions","CommitQuality","10:24"));
topic("csqa","Retries and handling flaky tests",v("CwfohDaRpig","3 Reasons for Playwright Flaky Tests (and How To Fix It)","Artem Bondar","10:41"));
// Framework: Reqnroll (not SpecFlow), current RestSharp, current Selenium C#
mod("csqa","BDD with Reqnroll",v("UQDQZ1aANdU","Introduction to BDD with Reqnroll using C# .NET (2025 Course)","Execute Automation","17:41"));
mod("csqa","API testing with C#",v("cnJ7POHNRTg","API Testing with RestSharp in C# .NET - Getting started","Execute Automation","53:46"));
topic("csqa","Data-driven API tests with NUnit",v("XgoPKM1_2Xk","Data Driven Testing in NUnit for Playwright with C# .NET","Execute Automation","12:10"));
mod("csqa","Selenium with C#",v("f6qDkR8iB2Y","Selenium C# Automation Testing from scratch for beginners","Test Automation 101","1:07:24"));
topic("csqa","Alerts, frames and windows",v("xjSpQcf5jXc","How to Handle IFrames and Frames using Selenium C# (2024)","Testing Tutorialspoint","19:47"));
// Appium (2025 setup) and Azure DevOps (current Boards UI)
topic("csqa","Appium 2 setup and drivers",v("Whn8v7kNIYQ","Appium Installation On Windows In 2025","AUTOMATION WITH PRIYANKA","27:53"));
topic("csqa","Azure Repos and Boards",v("rXwUSCDH59Y","Complete Azure DevOps Boards Training for Beginners","Dani Kahil","1:20:23"));

// Claude course: Anthropic's own AI Fluency lessons and Claude videos
topic("claude","The 4D framework",v("W4Ua6XFfX9w","The 4D Framework | AI Fluency: Framework & Foundations","Anthropic","5:20"));
topic("claude","Delegation",v("EljzyfdYkrc","A closer look at Delegation | AI Fluency","Anthropic","5:49"));
topic("claude","Discernment",v("Y0KidGr9Z2Y","A closer look at Discernment | AI Fluency","Anthropic","5:23"));
topic("claude","Diligence",v("QbLf2zb3oPc","A closer look at Diligence | AI Fluency","Anthropic","6:51"));
topic("claude","Be clear and specific",v("DmgujoZ1mmk","A closer look at Description | AI Fluency","Anthropic","4:21"));
topic("claude","Ask for step-by-step thinking",v("2YCaBqP8muw","Effective prompting techniques (Deep Dive) | AI Fluency","Anthropic","11:54"));
topic("claude","Structure with tags and lists",v("OfUn6HjwXhI","Behind the prompt: Prompting tips for Claude.ai","Anthropic","3:36"));
topic("claude","Improve by iterating",v("ysPbXH0LpIE","Prompting 101 | Code w/ Claude","Anthropic","24:52"));
topic("claude","What AI does well",v("RyvXxApfHkk","What is generative AI? (Deep Dive) | AI Fluency","Anthropic","6:21"));
topic("claude","Where AI goes wrong",v("W5cga7xipRI","Capabilities & limitations | AI Fluency","Anthropic","7:20"));
topic("claude","Checking an answer",v("Y0KidGr9Z2Y","A closer look at Discernment | AI Fluency","Anthropic","5:23"));
topic("claude","When to trust and when to check",v("4szRHy_CT7s","Why do we need AI Fluency? | AI Fluency","Anthropic","6:22"));
topic("claude","Connecting your apps",v("_jjSS0qGFbI","Getting started with connectors in Claude.ai","Anthropic","3:43"));
topic("claude","Privacy settings",v("t07ID6pxnKs","How to Manage Claude Privacy Settings","Learn AI Tools","2:43"));
topic("claude","What Cowork is",v("qMUf-jwSpMo","Claude Cowork and chat are now one Claude","Claude","1:11"));
topic("claude","Handing over a task",v("Lbml7IuGJYw","Getting started with Claude Cowork","Claude","4:16"));
topic("claude","Checking what it made",v("YYr7hw5EAtk","How to Use Claude Cowork (Step-by-Step Tutorial)","Kevin Stratvert","9:41"));
topic("claude","Designing subagents",v("DNGxMX7ym44","Claude Code Sub Agents in 7 Minutes","Developers Digest","6:53"));
topic("claude","Writing an agent skill",v("fOxC44g8vig","Claude Agent Skills Explained","Anthropic","3:14"));
topic("claude","Choosing a model",v("tRi9g3urhyE","Claude Haiku vs Sonnet vs Opus vs Fable Clearly Explained","Eliot Prince","18:36"));
topic("claude","Messages API",v("ba_vrnfalYE","Claude API Crash Course #2 - Sending a Message","Net Ninja","9:43"));
topic("claude","Evaluating prompts",v("KIGBsQqZcNA","Evaluate prompts in the Anthropic Console","Anthropic","3:20"));
topic("claude","Resources and prompts",v("XXh-lrWTMeQ","MCP: Tools, Resources, Prompts. Do you know the difference?","J-HAYER","19:26"));
topic("claude","What to hand to an agent",v("EljzyfdYkrc","A closer look at Delegation | AI Fluency","Anthropic","5:49"));
topic("claude","Reviewing an agent's work",v("QbLf2zb3oPc","A closer look at Diligence | AI Fluency","Anthropic","6:51"));
topic("claude","Tool use",v("aiakReECX-o","Tool Use in the Claude API: Function Calling and Agentic Loops Explained","Cognitive Capital","4:57"));
topic("claude","Local and remote servers",v("wlerSyHzoCI","Local vs Remote MCP Servers","Tom Dohnal","4:55"));

// Claude Cowork is now part of the main Claude app: say so in the topic (names stay, so ticks stay).
const cw=SYL.claude.levels.flatMap(L=>L.modules).find(m=>m.name==="Claude Cowork");
if(cw)cw.topics=cw.topics.map(t=>t.startsWith("What Cowork is|")?"What Cowork is|Claude working on whole tasks with your files. Since 2026 Cowork and chat are one Claude app.":t);
})();
