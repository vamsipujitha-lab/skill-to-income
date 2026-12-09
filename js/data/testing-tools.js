// Testing tools gap fill (Dec 2026): Jenkins, REST API in depth and REST Assured for the Java track
// (Testing course + QA Automation / SDET program), and Jenkins + deeper API testing for the C# track
// (C# Automation Testing course + C# SDET program). Every line is written in our own words.
// Old topics are never renamed, so everyone's ticks stay. New modules go at the end of a level, so
// program level numbers keep working.
// A topic is written as ["Name","what it is","question 1","question 2"] (questions = practice + mock interviews).
(()=>{
const D="–";
const addMod=(k,li,m)=>{SYL[k].levels[li].modules.push({name:m.name,course:m.course,topics:m.topics.map(t=>t[0]+"|"+t[1])});
 const Q=(QBANK[k]=QBANK[k]||{full:[],prog:[],tasks:[],topics:{}}).topics;m.topics.forEach(t=>{Q[t[0]]=t.slice(2)});};
const addTopics=(k,mname,ts)=>{const m=SYL[k].levels.flatMap(L=>L.modules).find(x=>x.name===mname);
 if(!m)throw new Error("no module "+k+" › "+mname);ts.forEach(t=>{m.topics.push(t[0]+"|"+t[1]);QBANK[k].topics[t[0]]=t.slice(2)});};
const setDays=(k,n)=>{let d=1;SYL[k].levels.forEach((L,i)=>{L.days=n[i]===1?"Day "+d:"Days "+d+D+(d+n[i]-1);d+=n[i]});SYL[k].days=d-1;};
const v=(id,t,ch,len)=>yt(id,t,ch,len);
const mv=(k,mod,en,hi)=>{MODV[k+"::"+mod]={en,hi}};
const tv=(k,topic,en,hi)=>{const x={};if(en)x.en=en;if(hi)x.hi=hi;VIDEOS[k+"::"+topic]=x};

// ===================== Java track: REST API in depth (Testing › Level 5 › API basics) =====================
addTopics("testing","API basics",[
 ["Request parts: URL, path and query parameters","/users/42 points to one user (path); ?page=2&sort=name filters or sorts (query).","In GET /orders/17?status=paid, which part is the path parameter and which is the query parameter?","Write the URL to get page 3 of products, 20 per page, sorted by price."],
 ["Headers and body","Headers carry extra details (Content-Type, Authorization, Accept); the body carries the data you send or get back.","Name four request headers a tester checks often, and what each does.","Why does a POST with a JSON body fail if Content-Type is missing?"],
 ["Authentication: API key, Basic, Bearer token, OAuth 2.0","Ways an API checks who you are. OAuth 2.0 gives a short-lived token after you log in somewhere else.","What is the difference between 401 and 403?","Explain in simple words how 'Login with Google' gives an app a token without your password."],
 ["REST principles","Everything is a resource with its own URL; each request stands alone (stateless); the method says what to do.","What does 'stateless' mean for an API, and why does it help testing?","Design REST URLs and methods to list, create, update and delete books."],
 ["Safe and idempotent methods; PUT vs PATCH","GET changes nothing (safe); calling PUT or DELETE twice gives the same result (idempotent); PATCH changes only some fields.","Which HTTP methods are idempotent? Is POST?","When would you use PATCH instead of PUT?"],
 ["Pagination, rate limits and errors","Big lists come in pages; servers limit how many calls you make (429); good APIs return clear error bodies.","What does status 429 mean and how should a test handle it?","List three things to check in an API's error response."],
 ["REST vs SOAP vs GraphQL","SOAP uses XML and a strict contract; GraphQL lets the client ask for exactly the fields it needs on one URL.","Name one testing difference between a REST and a GraphQL API.","Why do banks and older enterprise systems still use SOAP?"],
 ["Reading API docs: Swagger / OpenAPI","The API's own manual: every URL, method, field and status code, often with a 'Try it out' button.","What can you test straight from a Swagger page before writing any code?","How does an OpenAPI file help you write schema checks?"]]);
tv("testing","Headers and body",v("76CcJ90Lz4U","How to use headers in REST APIs? Different types of headers, how and where to use?","sudoCODE","8:36"));
tv("testing","Authentication: API key, Basic, Bearer token, OAuth 2.0",v("xJA8tP74KD0","API Authentication: JWT, OAuth2, and More","ByteMonk","6:12"));
tv("testing","Reading API docs: Swagger / OpenAPI",v("7LQrTQTS_R0","What is Swagger? | Swagger Introduction For Beginners","ARCTutorials","4:11"));

// ===================== Java track: API automation with REST Assured (Testing › Level 5) =====================
addMod("testing",4,{name:"API automation with REST Assured (Java)",course:["REST Assured usage guide (official, free)","https://github.com/rest-assured/rest-assured/wiki/Usage"],topics:[
 ["Project setup: Maven, TestNG and REST Assured","Add the REST Assured and TestNG libraries to pom.xml and write your first test class.","Which two dependencies do you add to pom.xml for REST Assured with TestNG?","Where do you put API tests in a Maven project?"],
 ["given / when / then","given() sets up the request, when() sends it, then() checks the answer.","Write a REST Assured test that sends GET /posts/1 and checks status 200.","In which part do you put headers and query parameters?"],
 ["Checking status, headers, body and time","then().statusCode(), header(), body() with Hamcrest matchers, and time() for speed.","Write a check that the response 'title' field is not empty.","How do you fail a test if the API takes more than 2 seconds?"],
 ["Reading values with JsonPath","Pull one value out of the JSON answer, such as an id, to check it or use it in the next call.","Extract the id of the first user from a list response.","What is the JsonPath for the city of the second user's address?"],
 ["POST, PUT, PATCH and DELETE","Sending a JSON body, updating one field, and deleting, with the right checks for each.","Write a POST test that creates a booking and checks the returned name.","What status code do you expect after a successful DELETE?"],
 ["POJOs: Java classes for JSON","Turn a Java object into a request body, and a response into a Java object (with Jackson).","Why use a POJO instead of a long JSON string in the test?","Write a Booking class with name, price and dates fields."],
 ["Authentication in REST Assured","Basic auth, a Bearer token in a header, and getting a token first with a login call.","Write a test that logs in, saves the token, and uses it in the next request.","Where would you keep test passwords so they are not in the code?"],
 ["Request and response specifications","Write the base URL, headers and common checks once, and reuse them in every test.","What goes into a RequestSpecification?","How do specifications make tests shorter and easier to change?"],
 ["JSON schema checks","Check the shape of the answer (fields, types, required) so a changed API is caught at once.","What does a schema check catch that a value check misses?","Which REST Assured module checks a JSON schema?"],
 ["Data-driven API tests","Run the same test with many inputs using a TestNG DataProvider.","Write a DataProvider that sends three different users to a create-user API.","How do you test boundary values for a 'quantity' field through the API?"],
 ["Chaining calls: create, read, update, delete","One test flow that creates data, reads it back, changes it and deletes it.","Write the steps of a full CRUD test for a booking.","Why should an API test clean up the data it creates?"],
 ["Logging and reports for API tests","Log the request and response only when a test fails, and show API results in Allure.","How do you log request and response details only on failure?","What should an API test report show to a developer?"]]});
mv("testing","API automation with REST Assured (Java)",v("JJ7Tp7_fX4c","REST Assured API testing Beginner Tutorial | Part 1 - Getting Started","Automation Step by Step","44:39"),v("JaB9bq6Tr9c","API automation using Rest Assured - Zero to hero in 20 minutes in Hindi","Fun Doo Testers","20:30"));
tv("testing","given / when / then",v("vmoin6F0R1M","API automation using Rest Assured - Zero to hero in 20 minutes","Fun Doo Testers","18:02"));

// ===================== Java track: Jenkins (Testing › Level 8) =====================
addMod("testing",7,{name:"Jenkins CI for test automation",course:["Jenkins guided tour (official, free)","https://www.jenkins.io/doc/pipeline/tour/getting-started/"],topics:[
 ["What Jenkins is and why test teams use it","A free server that runs your tests by itself: after each code change, every night, or on a button press. Very common in Indian service companies.","What problem does Jenkins solve for a test team?","Name two ways a Jenkins job can start without anyone clicking 'Build'."],
 ["Install Jenkins with Docker","Run Jenkins on your own laptop in one command, then unlock it and add the suggested plugins.","Which port does Jenkins open by default?","Why is Docker an easy way to try Jenkins?"],
 ["Freestyle job: run Maven tests","The simplest job: get code from GitHub and run mvn test.","Which Maven command runs only the tests in testng.xml?","Where do you see the console output of a failed build?"],
 ["Pipeline jobs and the Jenkinsfile","The steps of the job written as code (stages: checkout, build, test, report) and saved in your repo.","Write a Jenkinsfile with checkout, test and report stages.","Why is a Jenkinsfile in Git better than a job set up by clicking?"],
 ["Run on every change: GitHub webhooks and polling","GitHub tells Jenkins about a new push, so tests start within seconds.","What is the difference between a webhook and polling?","Which tests would you run on every push, and which only at night?"],
 ["Parameters: browser, environment and test group","Let people choose Chrome or Firefox, QA or staging, smoke or regression before a run.","How do you pass a 'browser' parameter from Jenkins into your Selenium code?","Write a parameter for choosing the environment."],
 ["Nightly schedule","Run the full regression suite at a fixed time with a cron line.","What does the cron line 'H 2 * * *' mean?","Why run the long suite at night instead of on every push?"],
 ["Reports: JUnit/TestNG results, Allure and HTML","Show pass and fail counts, trends and screenshots for every build.","Which plugin shows an Allure report inside Jenkins?","What should a tester look at first when the build turns red?"],
 ["Emails and chat alerts","Tell the team when a build fails, with a link to the report.","Who should get an alert when the nightly run fails?","What would you put in a failure email?"],
 ["Credentials and secrets","Keep passwords and tokens in Jenkins credentials, never in code or the Jenkinsfile.","How do you use a stored password inside a pipeline?","What can go wrong if a password is written in the Jenkinsfile?"],
 ["Browsers in CI: headless runs and Selenium Grid","Servers have no screen, so tests run headless or on a Grid or cloud of browsers.","Why do some tests pass on your laptop but fail in Jenkins?","How do you run Chrome headless in Selenium?"],
 ["Parallel stages and agents","Split tests across machines or stages so a 2-hour suite finishes in 30 minutes.","What is a Jenkins agent?","How would you split a regression suite to run in parallel?"],
 ["Jenkins vs GitHub Actions vs Azure Pipelines","The same idea in three tools: learn one well, and the others are quick to pick up.","Name one reason a company keeps Jenkins and one reason it moves to GitHub Actions.","Which CI tool would you expect in a Microsoft-stack company?"]]});
mv("testing","Jenkins CI for test automation",v("6YZvp2GwT0A","Learn Jenkins! Complete Jenkins Course - Zero to Hero","DevOps Journey","1:08:28"),v("NVaP8qtLm6Q","Master JENKINS For Beginners In One Video [HINDI]","M Prashant","3:33:24"));
tv("testing","What Jenkins is and why test teams use it",v("hlpNgRcZyN0","Jenkins Explained in 3 minutes","DevExplain","3:12"));
tv("testing","Pipeline jobs and the Jenkinsfile",v("7KCS70sCoK0","Complete Jenkins Pipeline Tutorial | Jenkinsfile explained","TechWorld with Nana","35:06"));
tv("testing","Freestyle job: run Maven tests",v("ESQC5tH5Aow","How to run Selenium TestNG test from Jenkins | Maven Integration Plugin","Maximum Automation","13:08"));

setDays("testing",[13,15,21,12,16,19,11,13,8]);

// ===================== C# track: deeper API testing (C# course › Level 5) =====================
addTopics("csqa","API testing with C#",[
 ["Authentication: API key, Bearer token and OAuth 2.0","Get a token with a login or OAuth call, then send it in the Authorization header of every request.","Write RestSharp code that gets a token and reuses it in three tests.","What is the difference between 401 and 403?"],
 ["Reading API docs: Swagger / OpenAPI","Most .NET APIs publish a Swagger page: every URL, field and status code, with 'Try it out'.","What can you test straight from a Swagger page before writing code?","How would you use the OpenAPI file to build schema checks?"],
 ["Data-driven API tests with NUnit","Run one API test with many inputs using [TestCase] or [TestCaseSource].","Write a [TestCase] API test for three invalid emails.","Where would you keep a large list of API test inputs?"],
 ["Chaining calls: create, read, update, delete","One flow that creates data, reads it back, changes it and deletes it, cleaning up after itself.","Write the steps of a CRUD test for a booking API.","Why should API tests not depend on data made by other tests?"]]);
tv("csqa","Authentication: API key, Bearer token and OAuth 2.0",v("ZV5yTm4pT8g","OAuth 2 Explained In Simple Terms","ByteByteGo","4:32"));
tv("csqa","Reading API docs: Swagger / OpenAPI",v("oxaE0GKRZMg","API Testing | Swagger UI!","Viplove QA - SDET","8:32"));

// ===================== C# track: Jenkins for .NET tests (C# course › Level 7) =====================
addMod("csqa",6,{name:"Jenkins for .NET tests",course:["Using a Jenkinsfile (official, free)","https://www.jenkins.io/doc/book/pipeline/jenkinsfile/"],topics:[
 ["When .NET teams use Jenkins","Many banks and service companies run Jenkins even for C# code; Azure Pipelines is common in Microsoft-first teams.","Your new company uses Jenkins, not Azure DevOps. What changes in your framework?","Name one thing that stays the same in any CI tool."],
 ["Jenkins with the .NET SDK","Run Jenkins in Docker (or on Windows) with the .NET SDK so it can build and test C# code.","Which command builds and tests a .NET solution?","How do you check which .NET version the Jenkins machine has?"],
 ["A Jenkinsfile that runs dotnet test","Stages for checkout, restore, build, test and publish results, saved in your repo.","Write a Jenkinsfile with restore, build and test stages for a NUnit project.","How do you run only tests in the 'Smoke' category from Jenkins?"],
 ["Test results, Playwright traces and reports","Publish NUnit/TRX results, keep Playwright traces and screenshots of failures, show an Allure report.","Which logger makes dotnet test write a results file Jenkins can read?","Why keep Playwright traces only for failed tests?"],
 ["Parameters, nightly runs and alerts","Choose browser and environment, run regression at night, and alert the team when it fails.","Write a parameter that picks QA or staging and pass it to appsettings.","What would you put in a failure alert?"],
 ["Azure Pipelines vs Jenkins","Same steps, different file: azure-pipelines.yml vs Jenkinsfile. Know one well and read the other.","Map each stage of your azure-pipelines.yml to a Jenkinsfile stage.","Name one strength of each tool."]]});
mv("csqa","Jenkins for .NET tests",v("7KCS70sCoK0","Complete Jenkins Pipeline Tutorial | Jenkinsfile explained","TechWorld with Nana","35:06"),v("NVaP8qtLm6Q","Master JENKINS For Beginners In One Video [HINDI]","M Prashant","3:33:24"));
tv("csqa","A Jenkinsfile that runs dotnet test",v("DtrIz2N5TOw","CICD Jenkins Tutorials | Selenium | C# | Nunit - Pipeline Job","RKTestingTools","9:15"));

setDays("csqa",[10,5,15,15,10,11,12,8,8]);

// ===================== Interview questions, coding questions and practical tasks =====================
// These also feed the mock interview (Practice › Mock interview) and the course Questions tab.
QBANK.testing.full.push(
 "What is the difference between PUT and PATCH?",
 "What is the difference between 401 Unauthorized and 403 Forbidden?",
 "How does OAuth 2.0 work, in simple words?",
 "What is REST Assured, and how is given/when/then used?",
 "How do you test an API that needs a login token?",
 "What is JSON schema validation and why is it useful?",
 "What is Jenkins, and how do your tests run in it?",
 "Explain a Jenkinsfile you wrote: which stages does it have?",
 "How do you run tests on different browsers and environments from Jenkins?",
 "Tests pass on your laptop but fail in Jenkins. What do you check?");
QBANK.testing.prog.push(
 ["Write REST Assured tests for GET, POST, PUT and DELETE on Restful Booker","https://restful-booker.herokuapp.com/apidoc/index.html"],
 ["Write a REST Assured test that gets a token and updates a booking with it","https://restful-booker.herokuapp.com/apidoc/index.html"],
 ["Write a TestNG DataProvider test that creates 3 posts with different data","https://jsonplaceholder.typicode.com/"],
 ["Write a JSON schema check for the Swagger Petstore 'find pet by id' response","https://petstore.swagger.io/"],
 "Write a Jenkinsfile that checks out your repo, runs mvn test and publishes TestNG results");
QBANK.testing.tasks.push(
 "Install Jenkins with Docker and run your Selenium suite from a pipeline job",
 "Add a nightly schedule, a browser parameter and an Allure report to your Jenkins job",
 "Build a REST Assured framework: specs, POJOs, auth, schema checks and a CRUD flow");
QBANK.csqa.full.push(
 "What is the difference between 401 and 403, and how do you test each?",
 "How do you handle an OAuth token in RestSharp tests?",
 "Your company uses Jenkins, not Azure DevOps. How do you run your C# tests there?",
 "What does your Jenkinsfile or azure-pipelines.yml do, step by step?");
QBANK.csqa.prog.push(
 ["Write RestSharp tests that get a token and update a booking on Restful Booker","https://restful-booker.herokuapp.com/apidoc/index.html"],
 "Write a Jenkinsfile that runs dotnet test and publishes the NUnit results");
QBANK.csqa.tasks.push(
 "Run your Playwright C# tests from a Jenkins pipeline with a nightly schedule and a report");

// ===================== Programs: tasks, interview rounds and task links =====================
const P=PROGRAMS.sdet,PC=PROGRAMS.sdetcs;
P.role="Tests software and builds automation frameworks (Selenium, Playwright, REST Assured, Appium) that run in CI such as Jenkins; increasingly uses AI and MCP tools.";
P.interview=["Testing concepts and test design","Automation framework design","Live coding (Java/Python, easy DSA)","API (REST, Postman, REST Assured) and SQL questions","CI/CD: Jenkins pipelines and reports","HR round"];
P.phases[2].tasks.splice(1,0,"REST Assured API framework: auth, schema checks and a full CRUD flow");
P.phases[3].tasks.splice(0,0,"Run your Selenium suite in a Jenkins pipeline every night, with reports");
PC.interview=PC.interview.map(x=>x==="API, SQL and Azure DevOps pipeline questions"?"API, SQL and CI pipeline questions (Azure DevOps or Jenkins)":x);
PC.phases[2].tasks.push("Optional: run the same tests from a Jenkinsfile (many service companies use Jenkins)");
Object.assign(TASKLINKS,{
 "REST Assured API framework: auth, schema checks and a full CRUD flow":[["Testing course: REST Assured","#testing:4"],["Restful Booker practice API","https://restful-booker.herokuapp.com/apidoc/index.html"]],
 "Run your Selenium suite in a Jenkins pipeline every night, with reports":[["Testing course: Jenkins","#testing:7"],["Jenkins guided tour","https://www.jenkins.io/doc/pipeline/tour/getting-started/"]],
 "Optional: run the same tests from a Jenkinsfile (many service companies use Jenkins)":[["C# course: Jenkins for .NET","#csqa:6"],["Using a Jenkinsfile","https://www.jenkins.io/doc/book/pipeline/jenkinsfile/"]]});

// ===================== "How to study this phase" boxes: name the new parts =====================
const row=(g,from,to)=>{const r=g.rows.find(x=>x[0]===from);if(!r)throw new Error("no guide row "+from);r[0]=to};
const tip=(g,from,to)=>{if(!g.tip.includes(from))throw new Error("no tip text "+from);g.tip=g.tip.replace(from,to)};
const RB=["Restful Booker (free practice API)","https://restful-booker.herokuapp.com/apidoc/index.html"];
let g=P.phases[2].guide;row(g,"API testing (Testing level 5)","API testing: REST, Postman and REST Assured (Testing level 5)");
tip(g,"Most time: Appium. Least: API basics.","Most time: Appium, then REST Assured. Least: API basics.");g.practice.splice(1,0,RB);
g=P.phases[3].guide;row(g,"Advanced skills: CI/CD, AI and MCP (Testing level 8)","Advanced skills: Jenkins, CI/CD, AI and MCP (Testing level 8)");
tip(g,"In order: CI/CD and MCP,","In order: Jenkins and CI/CD (put your Selenium suite in a nightly pipeline), then MCP,");
g=PC.phases[2].guide;row(g,"Azure DevOps (C# level 7)","Azure DevOps, and Jenkins for .NET (C# level 7)");
tip(g,"put your web and API tests in an Azure pipeline","put your web and API tests in an Azure pipeline (and a Jenkinsfile if your target companies use Jenkins)");g.practice.splice(1,0,RB);
})();
