// Project Management (Agile, Scrum and Jira, plus Gantt, critical path and cost for core projects): course, job program,
// questions and videos (added 3 Dec 2026).
// Videos were found by YouTube search (India) and picked by title, channel and views. Paid-training companies were
// left out. Hindi picks are only from channels that teach in Hindi (YouTube also shows Hindi titles for English videos,
// so a Hindi title alone was never enough; each Hindi pick was checked to have Hindi speech captions). Topics without a sure Hindi video show the module video or a search.
(()=>{const v=(id,t,ch,len)=>yt(id,t,ch,len),G=r=>"https://github.com/"+r;
SYL.pm={name:"Project Management (Agile, Scrum and Jira)",short:"Project Management",color:"var(--l-pm)",days:45,perDay:"1 hr",group:"Careers",
 forWho:"Students from any branch who like planning, organising and working with people. Freshers usually start as a project coordinator, PMO analyst or associate scrum master, and become a project manager after 2–5 years.",
 outcome:["Plan a project: charter, scope, WBS, schedule, budget and risks","Find the critical path and track cost and time with earned value","Run Scrum sprints and Kanban boards in Jira","Report progress, lead meetings and handle change and conflict calmly"],
 cert:"Google Project Management Certificate (7-day free trial on Coursera; counts towards CAPM), then CAPM or Professional Scrum Master (PSM I)",
 note:"<strong>Project, product or program manager?</strong> A project manager delivers one piece of work on time and on budget. A product manager decides what to build and why. A program manager runs several related projects. This course is about projects, and works for IT (Agile, Scrum, Jira) and core engineering (Gantt, critical path, cost).",
 see:"https://www.pmi.org/learning/free-online-courses",
 levels:[
 {name:"Project basics",days:"Days 1–7",goal:"Know what a project is, how it moves from start to finish, and who does what.",modules:[
  {name:"What project managers do",course:["PMI Kickoff: project management basics in 45 minutes (free)","https://www.pmi.org/learning/free-online-courses"],topics:[
   "What is a project?|A temporary piece of work with a clear goal, a start and an end.",
   "Project life cycle|Initiating, planning, executing, monitoring and closing.",
   "Triple constraint: scope, time and cost|Changing one of them changes the others, and quality sits in the middle.",
   "Stakeholders|Everyone who affects the project or is affected by it.",
   "Roles: coordinator, project manager, scrum master, product owner|Who does what, and where freshers start.",
   "Waterfall, Agile and hybrid|Big plan first, short cycles, or a mix: choosing the right way."]}]},
 {name:"Planning a project",days:"Days 8–18",goal:"Write a full plan: scope, schedule, budget, risks and who does what.",modules:[
  {name:"Scope and schedule",course:["NPTEL Project Management, IIT Kanpur (free videos)","https://nptel.ac.in/courses/110104073"],topics:[
   "Project charter|The one-page start: goal, scope, budget, sponsor and success measures.",
   "Requirements and scope statement|Writing down what is in the project and what is out.",
   "Work breakdown structure (WBS)|Breaking big work into small, clear pieces.",
   "Estimating time and effort|Expert, analogous, bottom-up and three-point estimates.",
   "Gantt charts and milestones|The whole schedule on one page, with key dates.",
   "Critical path method (CPM)|Finding the chain of tasks that decides the end date.",
   "PERT|Planning when task times are uncertain: optimistic, likely and pessimistic."]},
  {name:"Cost, risk and quality",course:["Google Project Management Certificate (7-day free trial)","https://grow.google/intl/en_in/project-management-course/"],topics:[
   "Budget and cost estimate|Turning tasks, people and materials into money.",
   "Earned value (EV, PV, AC)|Checking if the project is on time and on budget with numbers.",
   "Risk register|What could go wrong, how likely it is, and what you will do.",
   "RACI matrix|Who is Responsible, Accountable, Consulted and Informed for each task.",
   "Communication plan|Who hears what, how and how often.",
   "Quality planning|Agreeing what 'done well' means and how you will check it."]}]},
 {name:"Agile and Scrum",days:"Days 19–28",goal:"Work in short sprints the way most IT teams do.",modules:[
  {name:"Agile and Scrum",course:["The Scrum Guide (free, 13 pages)","https://scrumguides.org/scrum-guide.html"],topics:[
   "Agile Manifesto and principles|Why teams moved from one big plan to short cycles and feedback.",
   "Scrum roles|Product owner, scrum master and developers.",
   "Scrum events|Sprint, sprint planning, daily scrum, sprint review and retrospective.",
   "Scrum artifacts|Product backlog, sprint backlog and the increment.",
   "User stories and acceptance criteria|Writing work from the user's point of view, with a clear 'done'.",
   "Story points and velocity|Estimating together and planning how much fits in a sprint.",
   "Burndown charts|Seeing sprint progress at a glance."]},
  {name:"Kanban and scaling",course:["Atlassian Agile Coach (free guides)","https://www.atlassian.com/agile"],topics:[
   "Kanban boards and WIP limits|Making work visible, and finishing before starting more.",
   "Scrum vs Kanban|When each one fits better.",
   "Scaling Agile (SAFe basics)|How many teams plan and deliver together."]}]},
 {name:"Tools of the job",days:"Days 29–36",goal:"Use the tools project teams use every day.",modules:[
  {name:"Jira and Confluence",course:["Atlassian University: free Jira and Confluence courses","https://university.atlassian.com/"],topics:[
   "Jira projects, epics and issues|How work is organised in Jira.",
   "Jira boards and sprints|Running a Scrum sprint or a Kanban board.",
   "Jira reports and dashboards|Charts and dashboards that show progress.",
   "Confluence pages and meeting notes|Plans, decisions and notes the whole team can find."]},
  {name:"Plans, trackers and AI",course:["GanttProject (free, open-source Gantt charts)","https://www.ganttproject.biz/"],topics:[
   "MS Project and GanttProject|Building a schedule with dependencies, as core and construction projects do.",
   "Excel or Google Sheets trackers|Simple task, risk and budget sheets that anyone can open.",
   "Trello and Asana basics|Light boards for small teams and college projects.",
   "Status reports and dashboards|One page each week that leaders actually read.",
   "AI tools for project managers|Meeting notes, risk lists and first drafts of plans with AI, checked by you."]}]},
 {name:"Leading and delivering",days:"Days 37–45",goal:"Lead people, keep stakeholders on side, close well and get ready for interviews.",modules:[
  {name:"People and stakeholders",course:["PMI free courses (Kickoff, Disciplined Agile Essentials)","https://www.pmi.org/learning/free-online-courses"],topics:[
   "Leading without authority|Getting work done when people don't report to you.",
   "Stakeholder management|Power-interest grid: who to keep close, who to keep informed.",
   "Running good meetings|Agenda, decisions, action items and owners.",
   "Handling conflict and change|Change requests, impact checks and calm conversations.",
   "Vendor and contract basics|Fixed price, time and materials, and working with suppliers."]},
  {name:"Closing, certificates and interviews",course:["Scrum.org open assessments (free practice tests)","https://www.scrum.org/open-assessments"],topics:[
   "Project closure and lessons learned|Handing over, celebrating and learning for next time.",
   "Project metrics and KPIs|Schedule, cost, quality, scope and team health in numbers.",
   "Certifications: CAPM, PSM I, PMP|Which one, when, what it costs, and what is free.",
   "PM interview prep|Behavioural (STAR) and scenario questions for coordinator and scrum roles."]}]}
 ],
 repos:[["opf/openproject",G("opf/openproject"),"Open-source project management software: Gantt, Agile boards and time tracking. Try it or read how it works."],["bardsoftware/ganttproject",G("bardsoftware/ganttproject"),"The free desktop Gantt chart tool used in this course."],["lorabv/awesome-agile",G("lorabv/awesome-agile"),"A curated list of free Agile and Scrum books, guides and talks."]],
 next:["Business Analyst skills (requirements and stakeholders)","PMP after 3 years of project experience","Product management basics"]};
CAP.pm=[
 {lv:"Beginner",t:"Plan a college fest or tech event",b:"Write the charter, a WBS, a Gantt chart with milestones, a simple budget and a risk register for a real college event, then track it week by week.",c:["Charter","WBS","Gantt chart","Budget","Risk register"],s:["Write a one-page charter with goal, date and budget","Break the work into a WBS of 20–40 tasks","Build the schedule in GanttProject or Google Sheets","Add a budget sheet and 10 risks with owners","Send a weekly one-page status report"],r:["bardsoftware/ganttproject",G("bardsoftware/ganttproject")]},
 {lv:"Intermediate",t:"Run a software release in Jira (IT)",b:"Set up a Scrum project in Jira for a small app (for example a library or expense app): epics, user stories with acceptance criteria, story points, two sprints, a burndown chart and a dashboard.",c:["Jira","User stories","Story points","Sprints","Dashboards"],s:["Create a free Jira site and a Scrum project","Write 3 epics and 15 user stories with acceptance criteria","Estimate with story points and plan two sprints","Run the sprints (with friends) and track the burndown","Share a dashboard and a short retrospective report"],r:["opf/openproject",G("opf/openproject")]},
 {lv:"Intermediate",t:"Schedule and cost a construction or factory project (core)",b:"Plan a small building, road stretch or production-line setup: activity list with durations, network diagram, critical path with CPM and PERT, a Gantt chart, a cost estimate and an earned value check halfway.",c:["CPM","PERT","Gantt chart","Cost estimate","Earned value"],s:["List 25–40 activities with durations and links","Draw the network and find the critical path","Add PERT estimates for 5 uncertain tasks","Build the Gantt chart in GanttProject or MS Project","Make a cost plan and calculate SV, CV, SPI and CPI at mid-point"],r:["bardsoftware/ganttproject",G("bardsoftware/ganttproject")]}];
CERTS.pm=[
 C_("Co","Google Project Management Certificate","Google (on Coursera)","Entry","7-day free trial, then monthly fee; counts towards CAPM","https://grow.google/intl/en_in/project-management-course/",["Google Project Management course page","https://grow.google/intl/en_in/project-management-course/"],["Practice activities inside the course","https://grow.google/intl/en_in/project-management-course/"],"A good first certificate for freshers. It also gives the education hours needed for CAPM."),
 C_("Intl","CAPM (Certified Associate in Project Management)","PMI","Entry","Paid exam; free PMI courses to start","https://www.pmi.org/certifications/certified-associate-capm",["PMI free courses","https://www.pmi.org/learning/free-online-courses"],["PMI Kickoff (free)","https://www.pmi.org/learning/free-online-courses"],"For freshers: no work experience needed, only 23 hours of project management education."),
 C_("Intl","Professional Scrum Master I (PSM I)","Scrum.org","Entry","Paid exam; free open assessments for practice","https://www.scrum.org/assessments/professional-scrum-master-i-certification",["The Scrum Guide (free)","https://scrumguides.org/scrum-guide.html"],["Scrum Open assessment (free)","https://www.scrum.org/open-assessments"],"No course needed: read the Scrum Guide well and practise the free open assessments."),
 C_("India","NPTEL Project Management","NPTEL, IIT Kanpur","Entry","Course free; exam fee","https://nptel.ac.in/courses/110104073",["Lecture videos (free)","https://nptel.ac.in/courses/110104073"],["Weekly assignments","https://onlinecourses.nptel.ac.in/"],"Strong on scheduling, CPM, PERT and cost: useful for core branches."),
 C_("Free","Atlassian University: Jira and Confluence","Atlassian","Entry","Free","https://university.atlassian.com/",["Free on-demand courses","https://university.atlassian.com/"],["Atlassian Agile Coach","https://www.atlassian.com/agile"],"Free courses on the tools most IT project teams use."),
 C_("Intl","PMP (Project Management Professional)","PMI","Advanced","Paid exam; needs 3–5 years of project experience","https://www.pmi.org/certifications/project-management-pmp",["PMI free courses","https://www.pmi.org/learning/free-online-courses"],["PMI Kickoff (free)","https://www.pmi.org/learning/free-online-courses"],"Not for freshers. Plan it after a few years of leading projects.")];
COURSE_PRACTICE.pm=[["Scrum.org open assessments","https://www.scrum.org/open-assessments","Free Scrum practice tests with instant results."],["Atlassian Agile Coach","https://www.atlassian.com/agile","Free guides on Scrum, Kanban, Jira and estimation."],["PMI free courses","https://www.pmi.org/learning/free-online-courses","Kickoff and other free courses from PMI."]];
// Module videos (one full video per module)
Object.entries({
 "What project managers do":[v("SJcHiiNpUds","COMPLETE Google Project Management Certificate Course in just 2 HOURS","David McLachlan","2:21:06"),v("leO-o8GOHew","Project management explained in Hindi | Part 1 - Basics","Kavita Sharma | Project & Program Leadership","36:58")],
 "Scope and schedule":[v("qb80N-HfKbk","How to Make a Project Management Plan (Complete)","David McLachlan","52:43"),v("SVf52pBl-3w","Techniques - Project Management in Hindi | PERT, CPM, Gantt Chart","Sonu Singh - PPT wale","23:05")],
 "Cost, risk and quality":[v("ZKOL-rZ79gs","Project Management Simplified: Learn The Fundamentals of PMI's Framework","Deniz Sasal","48:19")],
 "Agile and Scrum":[v("h2Xzq2fbafM","Agile Model | Agile Methodology | Scrum Process | Step By Step","SDET- QA","1:18:29"),v("Vxzdhs5qLr0","Full Scrum Course In Hindi in 4 hours","Arham Faraaz","4:20:40")],
 "Kanban and scaling":[v("HNd1_irOL5k","Scrum vs Kanban: Two Agile Teams Go Head-to-Head","Development That Pays","17:17"),v("QA1rt3j-0yM","Kanban Model","Perfect Computer Engineer","13:54")],
 "Jira and Confluence":[v("NDVSMlVYxm8","Jira for Beginners (FREE COURSE!)","Alvin the PM","1:32:30"),v("Beozx9pUajA","Jira Complete Tutorial | jira tool full course","Code Step By Step","3:53:38")],
 "Plans, trackers and AI":[v("gsh4Cj1KAGY","Learn Microsoft Project - Full Course Beginner to Master in 20 Minutes","David McLachlan","19:46"),v("mRqZ0wn15Rk","How to Prepare Construction Planning Schedule and Gantt Chart on MS Project","Factual Civil Engineering","35:57")],
 "People and stakeholders":[v("ZKOL-rZ79gs","Project Management Simplified: Learn The Fundamentals of PMI's Framework","Deniz Sasal","48:19")],
 "Closing, certificates and interviews":[v("vCkpCylPc4A","PROJECT MANAGER Interview Questions & ANSWERS!","CareerVidz","14:45")]
}).forEach(([m,[en,hi]])=>{MODV["pm::"+m]={en,hi}});
// Topic videos
const T=(m)=>Object.entries(m).forEach(([t,x])=>{const k="pm::"+t;if(!VIDEOS[k])VIDEOS[k]=x});
T({
 "What is a project?":{en:v("bw-NvGvLHtM","What is Project Management? | Explained in 10 Minutes","Max Mao","9:31"),hi:v("UXHrdOZHNLw","Project Management in Hindi | Concept, Features, Importance","Sonu Singh - PPT wale","9:20")},
 "Project life cycle":{en:v("qoY6VX_nRCs","Phases of a Project [Project Management Life Cycle Explained]","Adriana Girdler","5:27"),hi:v("ejLPZXi8MUc","Project Life Cycle in Hindi | Concept & Phases","Sonu Singh - PPT wale","8:55")},
 "Triple constraint: scope, time and cost":{en:v("JHSHOAfV-uw","What is the Iron Triangle? Time, Cost, Quality, Scope?","Online PM Courses - Mike Clayton","3:57")},
 "Stakeholders":{en:v("-tNHplQ_-hw","What is Stakeholder Management? Project Management in Under 5","Online PM Courses - Mike Clayton","5:32"),hi:v("kTPuF0Ch7QI","Who are Stakeholders? Stakeholders in Hindi","Dr. Kapil Govil","6:01")},
 "Roles: coordinator, project manager, scrum master, product owner":{en:v("h8-UIjJFB94","Project Manager vs Project Coordinator Explained","Alvin the PM","12:00"),hi:v("J8VBh3JhNDY","Project Management Roadmap for Beginners","CodeWithHarry","16:37")},
 "Waterfall, Agile and hybrid":{en:v("bLZ9MNwV2vE","Project Management: Waterfall, Agile, & Hybrid Approaches","Kandis Porter","14:45"),hi:v("OQLRZo2kB0w","Agile Model vs Waterfall Model","Perfect Computer Engineer","7:29")},
 "Project charter":{en:v("FIPeKqrvNCs","Project Charter Guide [How to Write a Project Management Charter]","Adriana Girdler","10:28")},
 "Requirements and scope statement":{en:v("QDLk2QIuJkg","Project Scope Statement [In 4 Easy Steps]","Adriana Girdler","10:27"),hi:v("4tKdmoxxrlQ","Project Scope Management (Hindi)","Wisdom Speaks","5:59")},
 "Work breakdown structure (WBS)":{en:v("BVcd9uy9kuQ","Work Breakdown Structure [WBS Explained]","Adriana Girdler","5:42"),hi:v("rC2TF6BTjj4","WBS in Hindi | What is Work Breakdown Structure","TechMoodly","18:12")},
 "Estimating time and effort":{en:v("k8j6kpp6BJI","Project Estimating Techniques - Key Concepts in Project Management","David McLachlan","5:02")},
 "Gantt charts and milestones":{en:v("fB0wsdmV3Sw","Project Management in Under 5: What is a Gantt Chart?","Online PM Courses - Mike Clayton","5:22"),hi:v("SVf52pBl-3w","Techniques - Project Management in Hindi | PERT, CPM, Gantt Chart","Sonu Singh - PPT wale","23:05")},
 "Critical path method (CPM)":{en:v("-TDh-5n90vk","Project Scheduling - PERT/CPM | Finding Critical Path","Joshua Emmanuel","6:57"),hi:v("kj-CxhG7XBw","Critical Path Method in Operation Research | In Hindi","Start Practicing","35:23")},
 "PERT":{en:v("2124ZV4wbQ8","Project Scheduling 2 - Calculating variance and probabilities - PERT/CPM","Joshua Emmanuel","4:09"),hi:v("J1WwNKDdDC0","Program Evaluation And Review Technique In Hindi | PERT","Start Practicing","28:49")},
 "Budget and cost estimate":{en:v("YQ2Wi3Jh3X0","How to Estimate Project Costs: A Method for Cost Estimation","Online PM Courses - Mike Clayton","11:44")},
 "Earned value (EV, PV, AC)":{en:v("sAZZ5av9kk0","What is Earned Value Management - EVM? PM in Under 5","Online PM Courses - Mike Clayton","5:53")},
 "Risk register":{en:v("X8ctOX2mEw4","A Project Manager's Guide to Creating a Risk Register","Adriana Girdler","10:35")},
 "RACI matrix":{en:v("dyoOIIaACcE","What is a RACI Matrix? [Clear Breakdown]","Adriana Girdler","5:23"),hi:v("jK4lgduLEYM","RACI Matrix in Project Management (Hindi)","Digital E-Learning","8:41")},
 "Communication plan":{en:v("DUE2GqpZbpw","Project Management: Creating a Communications Plan","ProjectManager","6:09")},
 "Quality planning":{en:v("gWCITCvYjfU","How to Create a Project Quality Management Plan","Adriana Girdler","7:37"),hi:v("0viDDeGLODs","Quality Assurance vs Quality Control / QA vs QC in Hindi","Wisdom India","3:53")},
 "Agile Manifesto and principles":{en:v("2r86OA-umXg","12 Agile Principles | Explained in 5 minutes","JOGO Agile Coaching","5:37"),hi:v("pceiWq0GbpY","Agile Manifesto | Agile Values | Agile Methodology (Hindi)","Lotusamaze","8:42")},
 "Scrum roles":{en:v("9TycLR0TqFA","Introduction to Scrum - 7 Minutes","Uzility","7:52"),hi:v("xVi3lgyD080","Scrum Explained in Hindi","5 Minutes Engineering","9:09")},
 "Scrum events":{en:v("ZRMwR5NnHXY","A Guide to Scrum Ceremonies: What You Need to Know!","Hubstaff","5:18"),hi:v("xef_bCjoRCk","SCRUM Model in Software Engineering | Agile Technology","Gate Smashers","7:58")},
 "Scrum artifacts":{en:v("SWDhGSZNF9M","Scrum in 20 mins... (with examples)","Codex Community","19:36"),hi:v("9pNyoo-KM2I","What is Scrum Artifacts in Agile methodology in Hindi","Amit Technologies","11:25")},
 "User stories and acceptance criteria":{en:v("q26147zlcMU","User Stories and Acceptance Criteria Example (Agile Story Tutorial)","The Business Analysis Doctor","11:56"),hi:v("0R2CjA3SeH4","Agile Terms User Story, Feature & Task Explained (In Hindi)","TechieRathore","6:35")},
 "Story points and velocity":{en:v("VsSaolMtkKU","What Are Story Points in Agile? (Agile Estimation Explained)","Mountain Goat Software","6:18"),hi:v("GDKAt-P9AZk","What is Story Points in Agile in Hindi","Amit Technologies","21:27")},
 "Burndown charts":{en:v("2K84aZn9AY8","What are a Burndown Chart, a Burnup Chart, and Velocity?","Online PM Courses - Mike Clayton","7:19"),hi:v("D8NRWrCYk8w","Jira tutorial in Hindi #25 Sprint Burndown Chart","Code Step By Step","9:48")},
 "Kanban boards and WIP limits":{en:v("CjmX2yielpw","How to Calculate Work In Progress (WIP) Limits On A Kanban Board","Everyday Agile","3:23"),hi:v("QA1rt3j-0yM","Kanban Model","Perfect Computer Engineer","13:54")},
 "Scrum vs Kanban":{en:v("rIaz-l1Kf8w","Scrum vs Kanban - What's the Difference?","Development That Pays","5:08")},
 "Scaling Agile (SAFe basics)":{en:v("aW2m-BtCJyE","SAFe Explained in Five Minutes","Scaled Agile, Inc.","5:29"),hi:v("qc5uduOU6-U","Introduction to SAFe (Scaled Agile Framework)","Amit Technologies","16:30")},
 "Jira projects, epics and issues":{en:v("GPOWZSxEslU","Jira Tutorial for Beginners - Learn Jira in 20 Minutes","Kevin Stratvert","19:34"),hi:v("HzJzB0nQYlk","JIRA Tutorial in Hindi (Project, Epic, User Story, Create Sprint)","Amit Technologies","28:38")},
 "Jira boards and sprints":{en:v("8jWKwiIcWPI","Ultimate Jira Tutorial for Beginners","Stewart Gauld","16:16"),hi:v("3Oad3AFElGk","Jira tutorial in Hindi #11 | create sprint | backlogs | board","Code Step By Step","10:51")},
 "Jira reports and dashboards":{en:v("VswPTqLQzqA","How to Create a Jira Dashboard in Under 10 Minutes","Modus Create","8:25"),hi:v("uGNRAjk5_Bg","Jira tutorial in Hindi #19 Create dashboard","Code Step By Step","12:26")},
 "Confluence pages and meeting notes":{en:v("t7WC-pv1Qkw","How to Use Confluence (Beginner Tutorial)","Kevin Stratvert","17:11")},
 "MS Project and GanttProject":{en:v("5FukJpd_VNs","GanttProject Tutorial","Ben Brouse","23:30"),hi:v("mRqZ0wn15Rk","How to Prepare Construction Planning Schedule and Gantt Chart on MS Project","Factual Civil Engineering","35:57")},
 "Excel or Google Sheets trackers":{en:v("fTIupIVKbEM","10 Best Practices for Project Management Spreadsheets!","Jeff Su","8:17")},
 "Trello and Asana basics":{en:v("en3z928rwus","Trello Tutorial in Ten Minutes","Kevin Stratvert","8:59")},
 "Status reports and dashboards":{en:v("8C1PBSs_cMI","Project Management Status Reports [What to Include]","Adriana Girdler","12:35")},
 "AI tools for project managers":{en:v("NodcUIt5Qnw","Intro to Using AI in Project Management | Google Project Management Certificate","Grow with Google","27:55")},
 "Leading without authority":{en:v("jL_O8aZDrjg","Leading without Authority: How to Manage and Lead People","Online PM Courses - Mike Clayton","12:51")},
 "Stakeholder management":{en:v("dP_26LxUDY8","Stakeholder Analysis: Power Interest Grid Explained","PM Aspirant","6:48")},
 "Running good meetings":{en:v("LCiQFwAwJvI","Run Meetings that Don't Suck (10 Tips)!","Jeff Su","7:23")},
 "Handling conflict and change":{en:v("WWdgFFVkPgA","How to Control Change Requests on Projects","ProjectManager","3:50")},
 "Vendor and contract basics":{en:v("JWI_wZeebO8","Types of Contracts - Key Concepts in Project Management","David McLachlan","6:31")},
 "Project closure and lessons learned":{en:v("Fl5BVFzigt8","Closing the Project [5 Steps to Project Closure]","Adriana Girdler","5:39")},
 "Project metrics and KPIs":{en:v("SwGt4nbTxgM","Top 5 KPIs for Project Managers","Adriana Girdler","7:32")},
 "Certifications: CAPM, PSM I, PMP":{en:v("7FELLFL_RQc","CAPM versus PMP - What Are They and Which Should You Choose?","David McLachlan","6:07")},
 "PM interview prep":{en:v("vCkpCylPc4A","PROJECT MANAGER Interview Questions & ANSWERS!","CareerVidz","14:45")}
});
// Job program: start as coordinator, PMO analyst or associate scrum master; grow into project manager.
PROGRAMS.pm={name:"Project Coordinator → Scrum Master / Project Manager",color:"var(--l-pm)",role:"Keeps projects on track: plans the work, runs the meetings and boards, tracks time, cost and risks, and keeps everyone informed.",
 forWho:"Students from any branch who are organised and like working with people. IT students usually go towards Scrum and Jira; core students towards schedules, cost and site or plant projects.",
 hires:"IT services and product companies, GCCs (global capability centres), construction and infrastructure firms, manufacturing, consulting and startups. Fresher titles: Project Coordinator, PMO Analyst, Associate Scrum Master, Project Trainee.",
 phases:[
  {name:"Project basics and planning",two:"Semester 1 (Months 1–6)",one:"Months 1–3",courses:["pm","data"],parts:{pm:[1,2],data:[1,1]},tasks:["Plan a real college event as a project","Excel or Google Sheets basics"],milestone:"Can write a charter, a WBS, a Gantt chart, a budget and a risk register."},
  {name:"Agile, Scrum and Jira",two:"Semester 2 (Months 7–12)",one:"Months 4–6",courses:["pm"],parts:{pm:[3,4]},tasks:["Run two sprints in Jira with friends","Scrum.org open assessment: score 85%+ three times"],milestone:"Can run Scrum sprints and Kanban boards in Jira, with reports."},
  {name:"Leading, a domain and a certificate",two:"Semester 3 (Months 13–18)",one:"Months 7–9",courses:["pm"],parts:{pm:[5,5]},tasks:["Google Project Management Certificate or CAPM","Learn your domain: software testing basics (IT) or BIM and project planning (civil and core)","Coordinate a real project: internship, club or open-source"],milestone:"One certificate and one real project you helped coordinate."},
  {name:"Get hired",two:"Semester 4 (Months 19–24)",one:"Months 10–12",courses:["placement"],parts:{placement:[[1,1],[3,5]]},tasks:["Resume with your project plans as proof","PM and scrum master interview practice","Mock interviews"],milestone:"Ready for project coordinator, PMO analyst and associate scrum master interviews."}
 ],
 interview:["Aptitude and communication test","Project basics: scope, schedule, risk and stakeholders","Scenario questions: a late task, an unhappy client, a team conflict","Agile, Scrum and Jira questions","HR round"],branch:["cse","ece","eee","mech","civil"]};
PORDER.push("pm");
Object.assign(TASKLINKS,{
 "Plan a real college event as a project":[["Beginner project: plan a college fest","#pm:projects"],["GanttProject (free)","https://www.ganttproject.biz/"]],
 "Excel or Google Sheets basics":[["Python & Data Analyst: Excel level","#data:0"],["Google Sheets training","https://support.google.com/a/users/answer/9282959"]],
 "Run two sprints in Jira with friends":[["IT project: release in Jira","#pm:projects"],["Jira (free for up to 10 users)","https://www.atlassian.com/software/jira/free"]],
 "Scrum.org open assessment: score 85%+ three times":[["Scrum.org open assessments","https://www.scrum.org/open-assessments"],["The Scrum Guide","https://scrumguides.org/scrum-guide.html"]],
 "Google Project Management Certificate or CAPM":[["Certifications","#pm:certs"],["Google Project Management Certificate","https://grow.google/intl/en_in/project-management-course/"]],
 "Learn your domain: software testing basics (IT) or BIM and project planning (civil and core)":[["Manual Tester to Automation","#testing"],["BIM and Construction Project Planning","#bim"]],
 "Coordinate a real project: internship, club or open-source":[["Help improve this site (open source)","#contribute"],["Where to apply","#apply"]],
 "Resume with your project plans as proof":[["Resume builder","#resume"],["Project Management projects","#pm:projects"]],
 "PM and scrum master interview practice":[["Project Management interview questions","#pm:questions"],["Mock interview","#interview"]]
});
SYL.pm.branch=["any"];
QBANK.pm={
 "full":[
  "What does a project manager do in a normal week?",
  "What is the difference between a project, a program and a product?",
  "Explain the triple constraint with an example from your own work or studies.",
  "How do you create a project schedule from scratch?",
  "What is the critical path, and why does it matter?",
  "How do you handle a task that is running late?",
  "How do you deal with a stakeholder who keeps changing requirements?",
  "Tell me about a time you resolved a conflict in a team.",
  "What is the difference between Waterfall and Agile? When would you choose each?",
  "What does a scrum master do that a project manager doesn't?",
  "How do you track whether a project is on budget?",
  "What goes into a risk register? Give two examples of risks and responses.",
  "How do you run a daily stand-up that finishes in 15 minutes?",
  "What would you put in a one-page weekly status report?",
  "Which project management tools have you used, and for what?"],
 "prog":[
  "Build a Gantt chart in Excel or Google Sheets with start dates, durations and conditional-format bars",
  "Find the critical path and total float for a network of 8 activities by hand, then check it in GanttProject",
  "Calculate PERT expected time and standard deviation for 5 tasks, and the chance of finishing in 30 days",
  "Make an earned value sheet that calculates SV, CV, SPI, CPI and EAC from PV, EV and AC",
  "Write Jira JQL to find all open bugs in the current sprint, sorted by priority",
  "Write Jira JQL to list issues blocked for more than 3 days, and save it as a filter",
  "Build a risk register with a probability × impact score and a heat map in Excel",
  "Build a sprint burndown chart in Google Sheets from daily remaining story points"],
 "tasks":[
  "Write a one-page project charter for a college fest or a hackathon",
  "Break a mobile app project into a WBS with at least 30 work packages",
  "Plan two sprints for a small app in Jira with epics, stories and story points",
  "Run a 15-minute daily stand-up for a week with your project team and keep notes",
  "Write 10 user stories with acceptance criteria for a canteen ordering app",
  "Create a RACI matrix and a communication plan for a 5-person team",
  "Send a one-page weekly status report with RAG status for four weeks",
  "Run a retrospective after a college project and write 3 actions you will try"],
 "topics":{
 "What is a project?":["What makes a project different from day-to-day operations?","Give two examples of projects from college life."],
 "Project life cycle":["Name the five process groups of a project.","What happens in the closing phase?"],
 "Triple constraint: scope, time and cost":["If a client wants more features with the same deadline, what changes?","Where does quality fit in the triple constraint?"],
 "Stakeholders":["Who are the stakeholders of a college fest?","Why should stakeholders be identified early?"],
 "Roles: coordinator, project manager, scrum master, product owner":["What does a project coordinator do?","How is a product owner different from a project manager?"],
 "Waterfall, Agile and hybrid":["Give one project that suits Waterfall and one that suits Agile.","What is a hybrid approach?"],
 "Project charter":["What are the main parts of a project charter?","Who approves the project charter?"],
 "Requirements and scope statement":["What is scope creep, and how do you prevent it?","Why should a scope statement say what is out of scope?"],
 "Work breakdown structure (WBS)":["What is a work package?","What is the 100% rule in a WBS?"],
 "Estimating time and effort":["What is the difference between analogous and bottom-up estimating?","How is a three-point estimate calculated?"],
 "Gantt charts and milestones":["What does a Gantt chart show?","What is a milestone, and how long does it take?"],
 "Critical path method (CPM)":["What is float (slack)?","What happens to the end date if a critical task is late by 2 days?"],
 "PERT":["Write the PERT formula for expected time.","When is PERT more useful than CPM?"],
 "Budget and cost estimate":["What is a contingency reserve?","Name three things that go into a project budget."],
 "Earned value (EV, PV, AC)":["What do SPI below 1 and CPI below 1 mean?","Calculate CV if EV is 50,000 and AC is 60,000."],
 "Risk register":["What are the four ways to respond to a threat?","What is the difference between a risk and an issue?"],
 "RACI matrix":["What does each letter in RACI stand for?","Why should each task have only one A?"],
 "Communication plan":["What does a communication plan contain?","How would you update senior leaders differently from the team?"],
 "Quality planning":["What is the difference between quality assurance and quality control?","How do acceptance criteria help quality?"],
 "Agile Manifesto and principles":["What are the four values of the Agile Manifesto?","Does Agile mean no documentation? Explain."],
 "Scrum roles":["What are the three accountabilities in Scrum?","Who decides the order of the product backlog?"],
 "Scrum events":["What is the purpose of the sprint retrospective?","How long is the daily scrum, and who attends?"],
 "Scrum artifacts":["What is the Definition of Done?","What is the difference between the product backlog and the sprint backlog?"],
 "User stories and acceptance criteria":["Write a user story for a library app.","What does INVEST mean for user stories?"],
 "Story points and velocity":["Why are story points not hours?","How do you use velocity to plan the next sprint?"],
 "Burndown charts":["What does a flat line on a burndown chart tell you?","What is the difference between a burndown and a burnup chart?"],
 "Kanban boards and WIP limits":["Why do Kanban boards use WIP limits?","What are lead time and cycle time?"],
 "Scrum vs Kanban":["When would you choose Kanban over Scrum?","Does Kanban have sprints?"],
 "Scaling Agile (SAFe basics)":["What is an Agile Release Train?","What is PI planning?"],
 "Jira projects, epics and issues":["What is the difference between an epic, a story and a task in Jira?","How would you link a bug to a story?"],
 "Jira boards and sprints":["How do you start a sprint in Jira?","What happens to unfinished issues when a sprint ends?"],
 "Jira reports and dashboards":["Which Jira report shows sprint progress?","What would you put on a project dashboard for a manager?"],
 "Confluence pages and meeting notes":["Why keep meeting notes in Confluence rather than in chat?","What should a decision log contain?"],
 "MS Project and GanttProject":["What is a finish-to-start dependency?","How do you show the critical path in a scheduling tool?"],
 "Excel or Google Sheets trackers":["Which columns would you put in a task tracker?","How can conditional formatting help a project tracker?"],
 "Trello and Asana basics":["When is Trello enough, and when do you need Jira?","How would you set up a Trello board for a college project?"],
 "Status reports and dashboards":["What does RAG (red, amber, green) status mean?","What are the five parts of a good status report?"],
 "AI tools for project managers":["Give two project tasks where AI saves time.","Why must a project manager check AI-written plans?"],
 "Leading without authority":["How do you get help from someone who does not report to you?","How do you build trust with a new team?"],
 "Stakeholder management":["How do you use a power-interest grid?","How do you handle a stakeholder with high power and low interest?"],
 "Running good meetings":["What makes a meeting agenda useful?","How do you make sure action items get done?"],
 "Handling conflict and change":["What are the steps of a change control process?","Name two conflict-handling styles and when to use them."],
 "Vendor and contract basics":["What is the difference between a fixed-price and a time-and-materials contract?","Which contract type puts more risk on the buyer?"],
 "Project closure and lessons learned":["What activities happen when you close a project?","Why are lessons learned useful for the next project?"],
 "Project metrics and KPIs":["Name three KPIs a project manager tracks.","How do you measure team health?"],
 "Certifications: CAPM, PSM I, PMP":["Which certificate suits a fresher, CAPM or PMP? Why?","What do you need to prepare for PSM I?"],
 "PM interview prep":["Answer with STAR: a time you missed a deadline.","How would you handle two urgent tasks from two managers at once?"]
 }
};
})();
