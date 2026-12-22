// Official free courses (added 22 Dec 2026): free videos and courses hosted by the people who make the tool or teach the subject,
// not on YouTube: Google, Microsoft, Anthropic, Oracle (owner of Java, created by Sun), Cisco, MIT, NPTEL (Govt of India),
// the Linux Foundation and the Playwright team.
// Linked, never copied or downloaded. Every one is free to watch; some need a free sign-up; NPTEL's certificate exam is optional and paid.
// Row: [title, link, who made it, one line on what you get]. Key: "course::module name". Shown in the module as "Official free course".
const OFFV={};
(()=>{
const CC=["Claude Code in Action (Anthropic Academy)","https://anthropic.skilljar.com/claude-code-in-action","Anthropic","About 1 hour of video lessons and a quiz. Free: sign up with your email."];
const MCP=["MCP: Build Rich-Context AI Apps with Anthropic","https://learn.deeplearning.ai/courses/mcp-build-rich-context-ai-apps-with-anthropic","DeepLearning.AI with Anthropic","11 video lessons with code. Free to watch with a free account."];
const GAI=["Introduction to Generative AI","https://www.skills.google/course_templates/536","Google","45-minute video course with a quiz and badge. Free with a Google account."];
const PWV=["Playwright learn videos (official)","https://playwright.dev/community/learn-videos","Playwright team (Microsoft)","Short official videos: install, run tests, VS Code, test agents. Free, no sign-in."];
const add=(k,...rows)=>{OFFV[k]=(OFFV[k]||[]).concat(rows)};
add("testing::Testing basics",["Software Testing (NPTEL, IIIT Bangalore)","https://nptel.ac.in/courses/106101163","NPTEL (IITs and IISc, Govt of India)","Full university course in about 58 videos. Free to watch; the certificate exam is optional and paid."]);
add("testing::Test design techniques",["Software Testing (NPTEL, IIT Kharagpur, Prof. Rajib Mall)","https://nptel.ac.in/courses/106105150","NPTEL (IITs and IISc, Govt of India)","Black-box and white-box test design in depth. Free to watch; the certificate exam is optional and paid."]);
add("testing::Playwright core",PWV);
add("csqa::Playwright for .NET",PWV);
add("csqa::C# for testers",["C# for Beginners","https://learn.microsoft.com/en-us/shows/csharp-for-beginners/what-is-csharp-csharp-for-beginners","Microsoft (.NET team)","19 short videos with Scott Hanselman and David Fowler, from Hello World to LINQ. Opens part 1; the next parts are listed on the page. Free, no sign-in."]);
add("aitest::AI basics for testers",GAI);
add("aitest::AI coding assistants",CC);
add("aitest::Agents and MCP",["Playwright live streams: testing with Playwright MCP","https://playwright.dev/dotnet/community/live-streams","Playwright team (Microsoft)","Official live demos of AI testing with Playwright MCP. Free, no sign-in."],MCP);
add("ai::What AI is",GAI);
add("ai::Transformers and LLMs",["Introduction to Large Language Models","https://www.skills.google/course_templates/539","Google","Short video course on what LLMs are and how prompting works. Free with a Google account."]);
add("ai::AI coding assistants",CC);
add("claude::Claude Code",CC);
add("claude::MCP",MCP);
add("python::Python basics",["Python for Beginners","https://learn.microsoft.com/shows/intro-to-python-development/python-for-beginners-1-of-44-programming-with-python","Microsoft","44 short videos, most under 5 minutes. Opens part 1; the next parts are listed on the page. Free, no sign-in."]);
add("sql::DDL and DML",["Database Management System (NPTEL, IIT Kharagpur)","https://nptel.ac.in/courses/106105175","NPTEL (IITs and IISc, Govt of India)","ER model, table design, normalisation and transactions. Free to watch; the certificate exam is optional and paid."]);
add("dsa::Basics and complexity",["Introduction to Algorithms 6.006 (MIT OpenCourseWare)","https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/video_galleries/lecture-videos/","MIT","Full lecture videos with notes and problem sets. Free, no sign-in."]);
add("devops::Kubernetes",["Introduction to Kubernetes (LFS158)","https://training.linuxfoundation.org/training/introduction-to-kubernetes/","The Linux Foundation","Free course with video demos and a free badge after the final exam."]);
add("cyber::Core concepts",["Introduction to Cybersecurity (Cisco Networking Academy)","https://www.netacad.com/courses/introduction-to-cybersecurity","Cisco","About 6 hours, self-paced, with a badge. Free with a Cisco Networking Academy account."]);
// Oracle (Java was created by Sun Microsystems; Oracle has owned it since 2010) and Cisco Networking Academy.
const NA=(slug,t,note)=>[t+" (Cisco Networking Academy)","https://www.netacad.com/courses/"+slug,"Cisco",note+" Free with a Cisco Networking Academy account."];
add("java::Java fundamentals",["Oracle Java Foundations (Java Explorer learning path)","https://mylearn.oracle.com/ou/learning-path/oracle-java-foundations/79726","Oracle (owner of Java)","About 7 hours of video lessons: text and numbers, arrays, loops, classes, exceptions, interfaces. Free, with a Java Explorer badge after the test. Needs a free Oracle account."]);
add("sql::Getting started",["Databases for Developers: Foundations (Oracle Dev Gym)","https://devgym.oracle.com/devgym/database-for-developers.html","Oracle","Free 12-part class: short videos, SQL you run in the browser, and quizzes. Needs a free Oracle account."]);
add("sql::Advanced",["Databases for Developers: Next Level (Oracle Dev Gym)","https://devgym.oracle.com/pls/apex/dg/class/databases-for-developers-next-level.html","Oracle","Free 10-part class after Foundations: videos, SQL in the browser and quizzes. Needs a free Oracle account."]);
add("python::Python basics",NA("python-essentials-1","Python Essentials 1","Self-paced course of about 30 hours with labs, quizzes and a badge."));
add("testing::Web basics for testers",NA("javascript-essentials-1","JavaScript Essentials 1","Self-paced JavaScript from zero, with labs and a badge."));
add("devops::Linux",NA("linux-unhatched","Linux Unhatched","Short start-from-scratch Linux course: the command line, files and users."));
add("devops::Networking",NA("networking-basics","Networking Basics","Self-paced course of about 22 hours: how networks, IP addresses and routers work."));
add("cyber::Systems and networks",NA("networking-basics","Networking Basics","Self-paced course of about 22 hours: how networks, IP addresses and routers work."));
add("ai::What AI is",NA("introduction-to-modern-ai","Introduction to Modern AI","About 6 hours: using AI day to day, prompting, computer vision and translation."));
add("data::Analysis methods",NA("introduction-data-science","Introduction to Data Science","About 6 hours: what data science is and how analysts work with data."));
})();
