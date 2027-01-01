// More missing topics (20 Dec 2026). We compared our courses with the outlines of a set of paid course bundles
// (system design, Java and Spring, JavaScript and React, Angular, SQL and MongoDB, AWS, Linux, data science) and added
// only what we did not teach yet, in our own words. The bundle seller is not named or linked.
// Old topics are never renamed and new topics go at the end of a module, so everyone's ticks stay.
// A topic is ["Name","what it is","question 1","question 2"].
(()=>{
const D="–",G=r=>"https://github.com/"+r;
const qb=k=>(QBANK[k]=QBANK[k]||{full:[],prog:[],tasks:[],topics:{}}).topics;
const addMod=(k,li,m)=>{SYL[k].levels[li].modules.push({name:m.name,course:m.course,topics:m.topics.map(t=>t[0]+"|"+t[1])});m.topics.forEach(t=>{qb(k)[t[0]]=t.slice(2)});};
const addTopics=(k,mname,ts)=>{const m=SYL[k].levels.flatMap(L=>L.modules).find(x=>x.name===mname);
 if(!m)throw new Error("no module "+k+" › "+mname);ts.forEach(t=>{if(m.topics.some(x=>x.split("|")[0]===t[0]))throw new Error("topic exists "+t[0]);m.topics.push(t[0]+"|"+t[1]);qb(k)[t[0]]=t.slice(2)});};
const setDays=(k,n)=>{let d=1;SYL[k].levels.forEach((L,i)=>{L.days=n[i]===1?"Day "+d:"Days "+d+D+(d+n[i]-1);d+=n[i]});SYL[k].days=d-1;};
const lv=(name,goal,raw)=>({name,goal,raw});
const toSyl=L=>({name:L.name,goal:L.goal,modules:L.raw.map(m=>({name:m.name,course:m.course,topics:m.topics.map(t=>t[0]+"|"+t[1])}))});

// ===================== New course: System Design =====================
const PRIMER=["System Design Primer (free, GitHub)",G("donnemartin/system-design-primer")],
 KPS=["System Design course notes (free, GitHub)",G("karanpratapsingh/system-design")],
 LLD=["Awesome Low-Level Design (free, GitHub)",G("ashishps1/awesome-low-level-design")],
 SDR=["Awesome System Design Resources (free, GitHub)",G("ashishps1/awesome-system-design-resources")];
const SD=[
 lv("Foundations","Speak the language of system design: requests, speed, uptime and rough numbers.",[{name:"Foundations",course:PRIMER,topics:[
  ["Client, server and requests","What happens from typing a URL to seeing a page: DNS, the request, the server, the database and the reply.","Explain what happens when you open a website, step by step.","Where can a request slow down on its way?"],
  ["Latency, throughput and percentiles","Latency is how long one request takes; throughput is how many per second. p95 and p99 show the slow requests averages hide.","Why is p99 latency more useful than the average?","How can throughput go up while latency gets worse?"],
  ["Availability, SLA and SLO","Uptime as nines (99.9% is about 8.8 hours down a year), the promise to customers (SLA) and the team's own target (SLO).","How much downtime a year does 99.99% allow?","What is the difference between an SLA and an SLO?"],
  ["Vertical vs horizontal scaling","A bigger machine, or more machines behind a load balancer. Stateless servers make adding machines easy.","Why is a stateless server easier to scale?","When is a bigger machine the right first step?"],
  ["Back-of-the-envelope estimates","Rough numbers before design: users, requests per second, storage per year and bandwidth.","Estimate requests per second for 10 million daily users who each open the app 5 times.","How much storage do 1 million photos of 2 MB each need for a year?"],
  ["API styles: REST, gRPC, GraphQL and WebSockets","REST for simple resources, gRPC for fast service-to-service calls, GraphQL to ask for exactly the fields you need, WebSockets for live two-way updates.","When would you pick gRPC over REST?","Which API style fits a live cricket score page, and why?"],
  ["API design and versioning","Clear resource names, pagination, error formats and versions (/v2) so old apps keep working.","How would you add a field without breaking old mobile apps?","Design the endpoints for a simple notes app."],
  ["Serialization and schema changes","Data sent as JSON, Protobuf or Avro. Add fields safely and never reuse a removed field's meaning.","Why are binary formats like Protobuf faster than JSON?","What breaks if you rename a field that old clients still send?"]]}]),
 lv("Data and storage","Choose and shape the database, and know how it stores and spreads data.",[{name:"Data and storage",course:KPS,topics:[
  ["SQL schema design and indexes","Tables, keys and relations shaped for the queries you run most, with indexes on the columns you search by.","Which columns would you index for an orders table, and why?","What does an index cost when you write data?"],
  ["How databases store data: B-trees, LSM and WAL","B-trees are good for reads and updates; LSM trees for heavy writes; the write-ahead log keeps data safe after a crash.","Why are LSM-tree databases fast at writing?","What is the write-ahead log for?"],
  ["NoSQL families","Key-value, document, wide-column and graph stores, and the kind of data each one fits.","Which NoSQL family fits a shopping cart, and why?","When is a graph database the right choice?"],
  ["Transactions and isolation","ACID, and isolation levels that decide what two users running at once can see (dirty reads, lost updates).","What problem does a lost update cause in a bank balance?","Which isolation level stops phantom reads?"],
  ["Replication","Copies of the data on other machines: leader-follower, read replicas and replication lag.","What is replication lag, and when does a user notice it?","How do read replicas help a read-heavy app?"],
  ["Sharding and partitioning","Splitting one big table across machines by a key such as user id, and the trouble with hot keys and cross-shard queries.","How would you shard a users table?","What is a hot shard, and how do you avoid one?"],
  ["Consistent hashing","Placing keys on a ring so adding or removing a server moves only a small part of the data.","Why does simple hash-mod-N break when you add a server?","What are virtual nodes for?"],
  ["CAP and PACELC","During a network split you choose consistency or availability; even without one you trade latency against consistency.","Give one system that prefers availability and one that prefers consistency.","What does the 'ELC' part of PACELC add to CAP?"],
  ["Caching patterns","Cache-aside, write-through and write-back; expiry, eviction (LRU) and the danger of stale data.","When does cache-aside serve stale data?","What is a cache stampede, and how do you stop it?"],
  ["Object storage and uploads","Files go to object storage (S3-style), with pre-signed URLs for direct uploads and a CDN to serve them.","Why upload a video straight to object storage instead of through your server?","What is a pre-signed URL?"]]}]),
 lv("Traffic and delivery","Move requests and content to users fast and safely, even when parts fail.",[{name:"Traffic and delivery",course:PRIMER,topics:[
  ["Load balancers","Spread requests over servers by round robin or least connections, check server health, and work at layer 4 or layer 7.","What is the difference between a layer 4 and a layer 7 load balancer?","How does a load balancer know a server is unhealthy?"],
  ["API gateway and reverse proxy","One front door for all services: routing, authentication, rate limits and TLS in one place.","What jobs does an API gateway take off each service?","How is a reverse proxy different from a forward proxy?"],
  ["Service mesh basics","A sidecar next to each service handles retries, encryption and metrics between services, so the code does not.","What problem does a service mesh solve?","What is a sidecar?"],
  ["CDN and edge caching","Copies of images, videos and pages on servers near users, with cache headers deciding how long they stay.","What content should and should not go through a CDN?","How do you update a file the CDN has already cached?"],
  ["DNS, TLS and HTTP/2 and HTTP/3","How a name becomes an address, how HTTPS is set up, and how newer HTTP versions send many requests over one connection.","What does TLS protect?","Why is HTTP/2 faster for a page with many small files?"],
  ["Rate limiting","Limit how often one user or key can call you: token bucket, sliding window, and what to return (429).","Explain the token bucket algorithm.","Where should rate limiting run: in each service or at the gateway?"],
  ["Timeouts, retries, circuit breakers and idempotency","Fail fast, retry with backoff, stop calling a broken service, and make repeat requests safe with idempotency keys.","Why can retries make an outage worse?","How does an idempotency key stop a double payment?"],
  ["Backpressure and load shedding","When too much work arrives, slow the senders or drop the least important requests so the core keeps working.","Which requests would you drop first during a flash sale?","What is backpressure in a queue-based system?"],
  ["Webhooks","Your system calls the customer's URL when something happens; sign the call, retry it, and expect duplicates.","How does a receiver check a webhook really came from you?","What should a webhook sender do when the receiver is down?"]]}]),
 lv("Async and distributed","Connect services with queues and events, and handle the hard parts of many machines.",[{name:"Async and distributed systems",course:SDR,topics:[
  ["Message queues and pub/sub","A queue gives each job to one worker; pub/sub sends each event to every subscriber.","When would you use a queue instead of a direct API call?","What is the difference between a queue and pub/sub?"],
  ["Kafka basics","Topics, partitions, offsets and consumer groups; ordering is kept only inside a partition.","How does Kafka keep messages in order?","What happens when a consumer in a group crashes?"],
  ["Event-driven design, CQRS and the outbox pattern","Services react to events; reads and writes can use separate models; the outbox saves the event in the same transaction as the data.","What problem does the outbox pattern solve?","When is CQRS worth its extra complexity?"],
  ["Sagas for distributed transactions","A long business action split into steps across services, with an undo step for each one if a later step fails.","Design the undo steps for booking a flight, a hotel and a cab together.","What is the difference between orchestration and choreography in a saga?"],
  ["Consensus and leader election","How machines agree on one leader or one value (Raft, ZooKeeper, etcd) even when some fail.","Why do consensus systems need an odd number of nodes?","What goes wrong if two nodes both think they are the leader?"],
  ["Distributed locks","Make sure only one worker does a job at a time across machines, with lock expiry and fencing tokens.","Why must a distributed lock expire?","What is a fencing token?"],
  ["Unique IDs and ordering","Generate IDs on many machines without clashes (UUID, Snowflake-style IDs) and order events by time.","Why not use an auto-increment ID when you have many database shards?","What is inside a Snowflake-style ID?"],
  ["Bloom filters and HyperLogLog","Small, fast structures that answer 'maybe seen before?' or 'about how many unique visitors?' with a little error.","Where would a Bloom filter save a database lookup?","Why can a Bloom filter say 'maybe' but never a wrong 'no'?"],
  ["Search and autocomplete","Inverted indexes for search; tries or prefix indexes ranked by popularity for suggestions.","How would you build search suggestions for a shopping app?","What is an inverted index?"],
  ["Stream vs batch processing","Batch handles big piles of data on a schedule; streaming handles each event as it arrives.","Would you compute daily sales by batch or stream? Why?","Give a case that needs stream processing."],
  ["Real-time collaboration: OT and CRDTs","How many people can edit the same document at once without losing anyone's changes.","What problem do CRDTs solve in a shared document?","Why is collaborative editing harder than a chat app?"]]}]),
 lv("Architecture and operations","Choose the shape of the system and run it safely in production.",[{name:"Architecture and operations",course:KPS,topics:[
  ["Monolith vs microservices","One deployable app or many small services; start simple and split only where teams and scale need it.","Give two reasons to stay with a monolith.","What new problems do microservices bring?"],
  ["Service discovery and deployments","How services find each other (DNS, a registry, Kubernetes services) and how new versions roll out.","How does one service find another in Kubernetes?","What is a rolling deployment?"],
  ["Blue-green and canary releases","Switch traffic to a fresh copy, or send a small share of users to the new version first and watch the numbers.","How does a canary release reduce risk?","How do you roll back a blue-green deployment?"],
  ["Observability","Logs, metrics and traces, plus dashboards and alerts that tell you something is wrong before users do.","What is the difference between a metric and a trace?","Which four signals would you watch for an API?"],
  ["Authentication and authorization","Who you are (sessions, JWT, OAuth, SSO) and what you may do (roles and permissions).","What is the difference between authentication and authorization?","Where should a JWT be checked in a microservices system?"],
  ["Multi-region and disaster recovery","Run in more than one region, with backups and clear recovery targets (RPO and RTO).","What do RPO and RTO mean?","What is hard about writing data in two regions at once?"],
  ["Capacity planning and load testing","Estimate future load, test the system at that load, and add capacity before it is needed.","How would you prepare for a sale with 10 times normal traffic?","What would you measure in a load test?"],
  ["Chaos testing","Break things on purpose (kill a server, slow the network) to prove the system recovers.","What is the first chaos experiment you would run?","Why run chaos tests in production at all?"],
  ["Multi-tenancy","Many customers on one system: shared or separate databases, and keeping each tenant's data and load apart.","What are the trade-offs of one database per tenant?","How do you stop one big customer slowing down everyone else?"],
  ["Cost of a design","Cloud bills grow with traffic, storage and data transfer; pick designs that stay affordable.","Name three things that make a cloud bill grow fast.","How can caching lower cost as well as latency?"]]}]),
 lv("Low-level design and machine coding","Design clean classes for a small system, then code one in 90 minutes.",[{name:"Low-level design and machine coding",course:LLD,topics:[
  ["OOP and SOLID for design rounds","Classes, interfaces and the five SOLID rules applied to a real design question.","Which SOLID rule does a giant 'Manager' class break?","How does depending on interfaces make code easier to test?"],
  ["Design patterns that come up","Strategy, Factory, Observer, Singleton, Decorator and State, and when each one fits.","Which pattern fits different payment methods, and why?","When is Singleton a bad idea?"],
  ["LLD: parking lot","Spots, vehicles, levels, tickets and payments as classes, with rules for spot types.","Which classes would you create for a parking lot?","How would you add electric-vehicle charging spots later?"],
  ["LLD: elevator system","Elevators, requests and a scheduler that decides which lift answers which floor.","How should the scheduler pick an elevator?","Which states can an elevator be in?"],
  ["LLD: expense sharing (Splitwise)","Users, groups, expenses and balances, with equal, exact and percentage splits and simplified debts.","How do you store who owes whom?","How would you reduce the number of payments needed to settle up?"],
  ["Machine coding: LRU cache","A cache that removes the least recently used item, built with a hash map and a linked list, with get and put in O(1).","Why does an LRU cache need both a map and a linked list?","How would you make it safe for many threads?"],
  ["Machine coding: rate limiter","A working token-bucket or sliding-window limiter with clean classes and tests.","Write the interface for a rate limiter that supports two algorithms.","How do you test a rate limiter without waiting in real time?"],
  ["Machine coding: thread pool and task queue","A fixed set of worker threads taking jobs from a queue, with clean shutdown.","Why use a thread pool instead of a new thread per task?","How do you shut down a thread pool without losing jobs?"]]}]),
 lv("Case studies","Design well-known systems end to end, the way interviewers ask.",[{name:"Case studies",course:SDR,topics:[
  ["Design a URL shortener","Short codes, redirects, analytics and how to scale reads.","How would you generate short codes without clashes?","Would you use 301 or 302 redirects, and why?"],
  ["Design a news feed","Fan-out on write vs fan-out on read, ranking, and handling celebrities with millions of followers.","Why is a celebrity a problem for fan-out on write?","How do you show new posts quickly to active users?"],
  ["Design a chat app like WhatsApp","One-to-one and group messages, delivery and read ticks, online status and offline delivery.","How are messages delivered to a user who is offline?","How would you show 'typing…' to the other person?"],
  ["Design ride hailing like Uber","Driver locations, matching riders to nearby drivers, surge pricing and trip tracking.","How do you find drivers near a rider quickly?","How often should drivers send their location?"],
  ["Design food delivery like Swiggy or Zomato","Restaurant search, orders, delivery partner assignment and live order tracking.","Which parts of food delivery need strong consistency?","How would you assign delivery partners to orders?"],
  ["Design ticket booking (IRCTC Tatkal, BookMyShow)","Holding seats, stopping double booking, and surviving a huge rush at opening time.","How do you stop two people booking the same seat?","How would you handle 1 million users at Tatkal opening time?"],
  ["Design a payment system and wallet","Ledgers, idempotent payments, reconciliation with banks and UPI, and never losing money.","Why does a payment system use a double-entry ledger?","What happens if the bank confirms a payment but your server crashes?"],
  ["Design video streaming like YouTube","Upload, transcoding into many sizes, storage, CDN delivery and adaptive bitrate.","Why is each video stored in many sizes?","How does adaptive bitrate streaming work?"],
  ["Design a notification system","Push, SMS and email with templates, user preferences, retries and rate limits.","How do you avoid sending the same notification twice?","How would you respect users' quiet hours?"],
  ["Design a web crawler","Fetch pages politely, store them, find new links and avoid crawling the same page twice.","How does a crawler avoid visiting the same URL again?","What does 'polite crawling' mean?"],
  ["Design a distributed cache","Partitioning with consistent hashing, replication, eviction and handling a node that dies.","How is data spread across cache nodes?","What happens to the cache when one node fails?"]]}]),
 lv("AI system design and the interview","Design systems that use AI, and run a calm, structured interview.",[{name:"AI system design and interviews",course:SDR,topics:[
  ["LLM serving and token cost","Calling or hosting a model: latency, streaming, caching answers, batching and cost per token.","How would you cut the cost of an AI feature used by many users?","Why does streaming make an AI answer feel faster?"],
  ["RAG system design","Chunk documents, store embeddings in a vector database, retrieve the best chunks and give them to the model with the question.","What decides a good chunk size?","How would you test that the RAG system finds the right documents?"],
  ["Recommendation and feed ranking","Candidate generation, ranking with a model, and mixing in fresh and diverse items.","What are the two main stages of a recommender system?","How do you recommend items to a brand-new user?"],
  ["The 6-step interview framework","Clarify, estimate, define the API, sketch the high-level design, go deep on one part, then talk about trade-offs and failures.","What questions do you ask in the first five minutes?","How do you decide which part to go deep on?"],
  ["Common mistakes in design interviews","Jumping to tools, ignoring numbers, no trade-offs, and not checking what the interviewer wants.","Name three mistakes that fail a design interview.","Why should you say the trade-off out loud?"],
  ["Behavioural round with STAR","Situation, Task, Action, Result: short true stories about conflict, failure and impact.","Tell a STAR story about a bug you found late.","What makes a STAR answer sound real and not rehearsed?"],
  ["Handling pushback and follow-ups","When the interviewer challenges your design, listen, agree on the goal and change the design with a reason.","The interviewer says your database will not scale. What do you say?","How do you answer when you do not know a tool they mention?"]]}])];
SYL.sysdesign={name:"System Design",short:"System Design",color:"var(--l-sysdesign)",days:84,perDay:"1.5 hr",group:"Interview preparation",
 forWho:"Developers and testers with some coding experience who want to design systems that scale and clear system design rounds (HLD and LLD). Finish one programming language and basic SQL first.",
 outcome:["Explain latency, availability, scaling, caching and databases in simple words","Design well-known systems like a URL shortener, chat app or ticket booking end to end","Do low-level design and a 90-minute machine-coding round","Run a structured design interview and talk clearly about trade-offs"],
 cert:"No single system design certificate; AWS Certified Solutions Architect – Associate is the most recognised related exam",
 note:"<strong>System design is about trade-offs.</strong> There is no one right answer: say what you chose, what it costs and what you would change at 10 times the load. Our own animated lessons on scaling, caching, queues, databases and a URL shortener are linked inside the topics.",
 see:G("donnemartin/system-design-primer"),
 repos:[["donnemartin/system-design-primer",G("donnemartin/system-design-primer"),"The best-known free system design study guide, with diagrams and practice questions."],["karanpratapsingh/system-design",G("karanpratapsingh/system-design"),"Free, well-organised notes from basics to case studies."],["ashishps1/awesome-low-level-design",G("ashishps1/awesome-low-level-design"),"Free low-level design problems and patterns with code."]],
 next:["Data Structures & Algorithms (coding rounds)","DevOps (run what you design)","Cloud careers (AWS Solutions Architect)"],
 branch:["cse"],levels:SD.map(toSyl)};
setDays("sysdesign",[8,12,10,12,11,10,13,8]);
CAP.sysdesign=[
 {lv:"Beginner",t:"URL shortener you can run",b:"Build a working URL shortener with an API, a database, a cache and click counts, then write a one-page design note with your estimates and trade-offs.",c:["API design","Database schema","Caching","Estimates"],s:["Write the API and schema","Add a Redis cache for redirects","Count clicks without slowing redirects","Load test it and write the design note"],r:["donnemartin/system-design-primer",G("donnemartin/system-design-primer")]},
 {lv:"Intermediate",t:"Order system with a queue and a saga",b:"Three small services (orders, payments, stock) that talk through a message queue, with an outbox, retries and undo steps when payment fails.",c:["Message queues","Outbox pattern","Saga","Idempotency"],s:["Build the three services","Send events through a queue","Add the outbox and idempotency keys","Test a failed payment and show the undo steps"],r:["karanpratapsingh/system-design",G("karanpratapsingh/system-design")]},
 {lv:"Advanced",t:"Design document for a ticket-booking rush",b:"A full design document for a train or movie ticket booking rush: estimates, API, data model, seat holding, scaling for the opening minute, failure cases and cost, reviewed like a real design review.",c:["Estimation","Consistency","Rate limiting","Load shedding","Trade-offs"],s:["Estimate peak load","Design seat holding without double booking","Plan queues, rate limits and load shedding","Write failure cases and the cost"],r:["ashishps1/awesome-system-design-resources",G("ashishps1/awesome-system-design-resources")]}];
CERTS.sysdesign=[
 C_("Intl","AWS Certified Solutions Architect – Associate","Amazon Web Services","Mid","Paid exam; free AWS Skill Builder courses","https://aws.amazon.com/certification/certified-solutions-architect-associate/",["AWS Skill Builder (free courses)","https://skillbuilder.aws/"],["AWS Well-Architected Framework","https://aws.amazon.com/architecture/well-architected/"],"Tests real design choices: availability, scaling, cost and security on AWS."),
 C_("Free","AWS Well-Architected Framework","Amazon Web Services","Entry","Free","https://aws.amazon.com/architecture/well-architected/",["The six pillars","https://aws.amazon.com/architecture/well-architected/"],["AWS Architecture Center","https://aws.amazon.com/architecture/"],"Free guidance on reliable, secure and affordable designs; good reading for any cloud design round.")];
COURSE_PRACTICE.sysdesign=[["System Design Primer exercises","https://github.com/donnemartin/system-design-primer#system-design-interview-questions-with-solutions","Practice questions with worked answers."],["Awesome Low-Level Design","https://github.com/ashishps1/awesome-low-level-design","Low-level design problems to code."]];
QBANK.sysdesign=Object.assign(QBANK.sysdesign||{topics:{}},{
 full:["What is the difference between high-level design and low-level design?","How do you start a system design interview?","Explain horizontal scaling to a non-technical person.","When would you add a cache, and what can go wrong?","How do you choose between SQL and NoSQL for a new feature?","What is the CAP theorem in simple words?","How do you design for a sudden 10x traffic spike?","What is idempotency, and where does it matter?","When should two services talk through a queue instead of an API call?","How do you keep data consistent across microservices?","What would you monitor for a new service on day one?","How do you estimate the storage a system needs for five years?","What makes an API easy to change later?","How do you make a system survive one data centre going down?","How do you talk about trade-offs in a design interview?"],
 prog:["Code an LRU cache with get and put in O(1).","Code a token-bucket rate limiter with tests.","Code a consistent-hashing ring with virtual nodes.","Code a simple thread pool with a task queue.","Code a Bloom filter and measure its false positive rate.","Code a short-code generator using base62.","Code a Snowflake-style unique ID generator.","Code the classes for a parking lot with tests."],
 tasks:["Draw the high-level design of a URL shortener and list three trade-offs.","Do a back-of-the-envelope estimate for a photo-sharing app with 50 million users.","Write the API for a food-delivery order flow.","Design the database tables for a ticket-booking system.","Add caching to a slow product page and measure the change.","Write the failure cases for a payment system and how each is handled.","Run a 45-minute mock design interview with a friend and record the feedback.","Write a one-page design document for a feature at your work or college."],
 topics:Object.fromEntries(SD.flatMap(L=>L.raw.flatMap(m=>m.topics.map(t=>[t[0],t.slice(2)]))))});

// 29 Dec 2026: a practice plan for design rounds, in our own words (idea from a free prep note; its paid mentoring site is not named or linked).
addTopics("sysdesign","Low-level design and machine coding",[
 ["LLD practice plan","Build 15 to 20 common design problems yourself in one language, then compare with a sample answer. Check OOP, SOLID, design patterns, how easy it is to add a feature later, and thread safety. Building beats memorising.","Which three design problems would you build first, and why?","After you finish a design, what do you check before you look at a sample answer?"]]);

// ===================== Java: modern Java and Spring Boot microservices =====================
addTopics("java","Core Java",[
 ["Functional interfaces and Optional","Function, Predicate, Supplier and Consumer used with lambdas, and Optional to avoid null checks.","Rewrite a null check with Optional.","Which functional interface takes a value and returns true or false?"],
 ["Concurrency: ExecutorService and CompletableFuture","Run tasks on a pool of threads and combine results that finish later, without creating threads by hand.","Why use an ExecutorService instead of new Thread()?","How do you run two API calls at once and combine the results with CompletableFuture?"],
 ["JVM memory and garbage collection","Heap and stack, how objects are freed, and what an OutOfMemoryError tells you.","What is stored on the heap and what on the stack?","What can cause a memory leak in Java even with a garbage collector?"],
 ["Modern Java: records, switch and text blocks","Java 17 and 21 features: records for data classes, switch expressions, pattern matching and text blocks.","Rewrite a small data class as a record.","What does pattern matching for instanceof save you?"]]);
addTopics("java","Spring Boot",[
 ["Dependency injection and beans","Spring creates objects (beans) and passes them where needed, so classes do not build their own dependencies.","What does @Autowired or constructor injection do?","Why is constructor injection preferred?"],
 ["JDBC and JdbcTemplate","Talking to a database with plain SQL from Java: connections, prepared statements and JdbcTemplate.","Why use a PreparedStatement instead of building SQL strings?","When would you choose JdbcTemplate over JPA?"],
 ["JWT and OAuth2 with Spring Security","Protect REST APIs with tokens: log in once, then send a JWT with each request; sign in with Google through OAuth2.","What is inside a JWT?","Where should a JWT be stored in a browser app, and why?"],
 ["Actuator, health checks and OpenAPI docs","Built-in health and metrics endpoints, and Swagger/OpenAPI pages that document your API automatically.","What does /actuator/health tell a load balancer?","How do you add Swagger UI to a Spring Boot app?"]]);
addMod("java",4,{name:"Spring Boot microservices",course:["Spring guides (free, official)","https://spring.io/guides"],topics:[
 ["Service discovery with Eureka","Services register themselves and find each other by name instead of fixed addresses.","Why is a fixed IP address a problem for microservices?","What happens when a registered service goes down?"],
 ["API gateway with Spring Cloud Gateway","One entry point that routes requests to services and adds security and rate limits.","What would you put in the gateway instead of each service?","How does the gateway route /orders to the order service?"],
 ["Central configuration with Config Server","Keep settings for all services and environments in one place, often a Git repository.","Why keep configuration outside the service code?","How does a service pick the right settings for production?"],
 ["Resilience4j: retries and circuit breakers","Stop a slow service from bringing down others: timeouts, retries, circuit breakers and fallbacks.","What does a circuit breaker do when a service keeps failing?","What is a fallback response?"],
 ["Distributed tracing with Micrometer and Zipkin","Follow one request across many services to see where time is spent.","What is a trace id?","How would you find which service made a request slow?"],
 ["Kafka with Spring Boot","Send and read events with Spring for Apache Kafka: producers, consumers and error handling.","How do you send an event when an order is placed?","What should a consumer do with a message it cannot process?"],
 ["JPA relationships and caching","One-to-many and many-to-many mappings, lazy and eager loading, the N+1 problem and second-level cache.","What is the N+1 problem in JPA?","When is eager loading a bad idea?"]]});
setDays("java",[13,16,21,9,21,11]);

// ===================== Frontend: deeper JavaScript, React and Angular =====================
addTopics("frontend","JavaScript",[
 ["Closures, scope and hoisting","A function remembers the variables around it; var is hoisted, let and const are not usable before they are declared.","What will a closure inside a loop with var print, and why?","What is the temporal dead zone?"],
 ["The event loop","How JavaScript runs one thing at a time: the call stack, task queue and microtasks (promises).","Which runs first: setTimeout(…, 0) or a resolved promise? Why?","Why does a long loop freeze the page?"],
 ["this, call, apply and bind","What 'this' points to in methods, arrow functions and event handlers, and how to set it.","Why does 'this' change when you pass a method as a callback?","What is the difference between call and bind?"],
 ["Debounce and throttle","Run a function less often: debounce waits until typing stops; throttle allows one run per time window.","Which would you use for a search box, and why?","Write a simple debounce function."],
 ["Event delegation","One listener on a parent handles clicks on many children, including ones added later.","Why is event delegation faster for a long list?","How do you find which child was clicked?"],
 ["Browser APIs: Intersection Observer and storage","Load images when they come into view, and keep data with localStorage and sessionStorage.","How would you lazy-load images with Intersection Observer?","What is the difference between localStorage and sessionStorage?"]]);
addTopics("frontend","Developer tools",[
 ["TypeScript generics and utility types","Reusable typed functions with generics, and Partial, Pick, Omit and Record to shape types.","Write a generic function that returns the first item of an array.","When would you use Partial<T>?"]]);
addTopics("frontend","React",[
 ["useMemo, useCallback, useRef and custom hooks","Avoid repeated work, keep values between renders, and pull shared logic into your own hooks.","When does useMemo actually help?","Write a custom hook that saves a value to localStorage."],
 ["Redux Toolkit","One shared store for app-wide state with slices and simple update functions.","When is Context enough and when do you need Redux?","What is a slice in Redux Toolkit?"],
 ["Server data with TanStack Query","Fetch, cache and refresh data from APIs, with loading and error states handled for you.","What problem does TanStack Query solve over useEffect fetching?","What does stale time mean?"],
 ["Testing React with Testing Library","Test components the way users use them: find by role or text, click, and check what appears.","Why find elements by role instead of class name?","Write a test that clicks a button and checks a message appears."],
 ["Code splitting and lazy loading","Load parts of the app only when needed with React.lazy and Suspense to make the first page faster.","Which pages would you lazy-load first?","What does Suspense show while a part loads?"],
 ["Firebase for auth and data","Add sign-in and a real-time database without writing a backend.","What does Firebase Authentication give you?","When would you outgrow Firebase and need your own backend?"]]);
addMod("frontend",5,{name:"Angular",course:["Angular tutorials (free, official)","https://angular.dev/tutorials"],topics:[
 ["Angular CLI and components","Create a project with the Angular CLI and build the page from components with a template, styles and a class.","Which command creates a new component?","What are the three parts of an Angular component?"],
 ["Data binding and directives","Show values, react to events and bind inputs two ways; @if, @for and attribute directives change the page.","What is the difference between one-way and two-way binding?","How do you show a list with @for?"],
 ["Services and dependency injection","Shared logic and data live in services that Angular passes into components.","Why put API calls in a service instead of a component?","What does providedIn: 'root' mean?"],
 ["Routing and guards","Move between pages and block pages for users who are not signed in.","How do you protect an admin page with a guard?","How do you read an id from the URL?"],
 ["Forms and validation","Template-driven and reactive forms with required fields, patterns and error messages.","When would you pick reactive forms?","How do you show an error only after the user leaves a field?"],
 ["RxJS observables and HttpClient","Call APIs with HttpClient and handle streams of values with observables and operators like map and switchMap.","What is the difference between a promise and an observable?","Why use switchMap for a search box?"],
 ["Signals and lazy loading","Signals hold state that updates the page automatically; lazy-loaded routes keep the first load small.","What is a signal in Angular?","How does lazy loading make an Angular app faster?"],
 ["Testing Angular apps","Component tests with the Angular testing tools and end-to-end tests with Playwright.","What does TestBed do?","Which flows would you cover with end-to-end tests?"]]});
setDays("frontend",[3,8,15,26,6,29,7]);

// ===================== SQL: triggers, PL/SQL and MongoDB =====================
addTopics("sql","Advanced",[
 ["Triggers","Code the database runs by itself when a row is inserted, updated or deleted, such as writing an audit log.","Write a trigger idea that records every price change.","Why can too many triggers make a system hard to debug?"],
 ["Cursors and error handling in stored procedures","Loop over rows inside a procedure (PL/SQL or T-SQL) and catch errors safely.","When is a cursor slower than a single SQL statement?","How do you roll back a procedure when one step fails?"]]);
addMod("sql",3,{name:"MongoDB for SQL learners",course:["MongoDB University (free)","https://learn.mongodb.com/"],topics:[
 ["Documents and collections","Data stored as JSON-like documents in collections, with nested fields instead of joins.","How is a document different from a table row?","When would you put an address inside the user document?"],
 ["MongoDB CRUD","insertOne, find, updateOne and deleteOne, with filters and projections.","Write a find query for orders above 1,000 rupees.","How do you update one field without replacing the whole document?"],
 ["Aggregation pipeline","Group, filter, sort and join ($lookup) data in stages, like SQL GROUP BY and JOIN.","Write a pipeline that totals sales by city.","What is the SQL version of $match and $group?"],
 ["Indexes in MongoDB","Single-field and compound indexes, and reading explain() to check a query uses them.","How do you check if a MongoDB query used an index?","Why does the order of fields in a compound index matter?"],
 ["When to pick SQL or MongoDB","Fixed relations and strong transactions suit SQL; flexible, nested data suits MongoDB.","Which would you choose for a bank ledger, and why?","Which would you choose for a product catalogue with many different fields?"]]});
setDays("sql",[7,14,10,17,14]);

// ===================== Cloud: more AWS services =====================
addTopics("cloud","AWS hands-on",[
 ["EBS and EFS storage","Disks for one server (EBS) and shared file storage for many servers (EFS).","When would you use EFS instead of EBS?","What is an EBS snapshot for?"],
 ["CloudFront CDN","Serve files and websites from locations near users, in front of S3 or your servers.","How does CloudFront make an S3 website faster?","How do you clear a file from the CloudFront cache?"],
 ["ECS, EKS and Fargate","Run containers on AWS: ECS is AWS's own, EKS is managed Kubernetes, Fargate runs them without servers to manage.","When would you pick Fargate?","What is the difference between ECS and EKS?"],
 ["API Gateway with Lambda","Build a serverless REST API: API Gateway receives the request and a Lambda function answers it.","What does API Gateway add in front of a Lambda function?","What is a cold start?"],
 ["ElastiCache","Managed Redis or Memcached for caching sessions and frequent queries.","What would you cache in ElastiCache for an online shop?","What happens to the app if the cache goes down?"],
 ["KMS and Secrets Manager","Keep encryption keys and passwords out of code, rotate them and control who can use them.","Why should a database password not be in an environment file in Git?","What is key rotation?"],
 ["WAF and Shield","Block common web attacks and bad bots (WAF) and protect against DDoS (Shield).","Name two attacks a WAF rule can block.","What does AWS Shield Standard give you for free?"],
 ["CloudTrail auditing","A record of who did what in your AWS account, for security checks and audits.","How would you find who deleted an S3 bucket?","Why turn on CloudTrail in every account?"],
 ["Elastic Beanstalk","Upload your app and AWS sets up servers, load balancing and scaling for you.","When is Elastic Beanstalk a good first choice?","What do you give up compared with setting up EC2 yourself?"]]);
setDays("cloud",[8,27,12,20,8]);

// ===================== DevOps: Linux in depth =====================
addTopics("devops","Linux",[
 ["File system, paths and links","The folder tree (/etc, /var, /home), absolute and relative paths, and hard and soft links.","Where do Linux programs usually keep their config and their logs?","What is the difference between a hard link and a soft link?"],
 ["vim and nano","Edit files on a server with no mouse: open, edit, search, save and quit.","How do you save and quit in vim?","How do you search for a word in nano?"],
 ["cron and systemd timers","Run scripts on a schedule, and see when they last ran.","Write a cron line that runs a backup at 2 AM every day.","How is a systemd timer different from cron?"],
 ["sed and awk","Change text in files and pull out columns from logs with one-line commands.","Use sed to replace 'staging' with 'prod' in a file.","Use awk to print the 5th column of a log."],
 ["Logs with journalctl","Read service logs, follow them live and filter by time or service.","How do you see the last 100 log lines of a service?","How do you follow logs live?"],
 ["Disk, memory and swap","Check space (df, du), memory (free) and what to do when the disk fills up.","A server's disk is full. What do you check first?","What is swap, and why can heavy swapping slow a server?"],
 ["Troubleshooting a broken server","A calm order of checks: is it up, is the service running, what do the logs say, is the network open?","A website returns 502. Which checks do you run, in order?","How do you find which process is using port 8080?"],
 ["Shell script functions and trap","Split scripts into functions, check arguments, and clean up with trap when the script exits or fails.","Why use set -e in a script?","What does trap do in a shell script?"],
 ["Containers are processes: namespaces and cgroups","A container is a normal Linux process with its own view of files and network (namespaces) and limits on CPU and memory (cgroups).","What do namespaces give a container?","How do cgroups stop one container from using all the memory?"]]);
setDays("devops",[20,10,13,17,10,13,12]);

// ===================== Data science: Polars and RNNs =====================
addTopics("ds","NumPy and pandas",[
 ["Polars for fast data frames","A newer data frame library that is much faster than pandas on big files, with lazy queries.","When would you choose Polars over pandas?","What does a lazy query do in Polars?"]]);
addTopics("ds","Neural networks",[
 ["RNNs and LSTMs for sequences","Networks that read data in order, such as text or sensor readings, and why transformers mostly replaced them.","What problem do LSTMs solve that simple RNNs have?","Why did transformers replace RNNs for most text tasks?"]]);
setDays("ds",[14,14,18,31,50,17,16,24]);
// ===================== AI course, Jan 2027: ML depth =====================
// Gaps found by comparing our AI course with the topic list of a free 12-day ML handbook; only topic names were compared.
// Everything here is our own words; links are free official docs. New modules go after the old ones, so addresses stay.
{
const SK="https://scikit-learn.org/stable/",TLa=(t,l)=>{TOPICLINKS["ai::"+t]=l};
addTopics("ai","Data tools",[
 ["EDA checklist","Before any model, look at the data in order: size and column types, missing values, duplicates, summary numbers, counts per category, groups, and correlations. Write down what you find.","List the pandas calls you would run, in order, on a new CSV file.","You find 30% of one column missing. What do you check before deciding what to do?"],
 ["Charts with seaborn and finding outliers","Histograms show the spread of one column, scatter plots show how two columns move together, box plots show spread and outliers. The IQR rule flags values far outside the middle half of the data.","Which chart would you use to see whether marks differ by class section, and why?","An outlier is found. How do you decide whether to keep it or remove it?"]]);
addMod("ai",2,{name:"Preparing data for ML",course:["scikit-learn: preprocessing data (free user guide)",SK+"modules/preprocessing.html"],topics:[
 ["Filling missing values","Models cannot use empty cells. Fill numbers with the median or mean and categories with the most common value, or add a column that marks the row as missing.","When is the median better than the mean for filling missing values?","Why might you add a was-missing column as well as filling the value?"],
 ["Turning categories into numbers","One-hot encoding makes one 0/1 column per category, such as city. Label encoding gives each category a number, which only makes sense when the order is real, like small, medium, large.","Why is label encoding a bad idea for a city column in a linear model?","What happens at prediction time when a new city appears that the model never saw?"],
 ["Scaling numbers","Standardising moves a column to mean 0 and spread 1; min-max puts it between 0 and 1. Distance-based and gradient-based models need it; tree models mostly do not.","Which of these need scaling: K-means, random forest, logistic regression?","Why must the scaler learn its mean and spread from the training data only?"],
 ["Data leakage","Leakage is when information the model should not have at prediction time sneaks into training, such as scaling on all rows before splitting, or a column that gives away the answer. It makes test scores look better than real life.","Give two examples of data leakage.","Your test accuracy is 99% on a hard problem. What do you check first?"],
 ["Pipeline and ColumnTransformer","A scikit-learn Pipeline chains the preparation steps and the model into one object, so every step learns from training data only. ColumnTransformer sends number columns and text columns through different steps.","Why does putting preprocessing inside a Pipeline prevent leakage in cross-validation?","Sketch a ColumnTransformer for a table with age, salary and city columns."]]});
TLa("Data leakage",[["scikit-learn: common pitfalls and data leakage (free)",SK+"common_pitfalls.html"]]);
TLa("Pipeline and ColumnTransformer",[["scikit-learn: pipelines and composite estimators (free)",SK+"modules/compose.html"]]);
TLa("Filling missing values",[["scikit-learn: imputation of missing values (free)",SK+"modules/impute.html"]]);
addMod("ai",2,{name:"More ML models",course:["scikit-learn user guide (free)",SK+"user_guide.html"],topics:[
 ["Decision trees","A tree asks yes/no questions about the features, one after another, until it reaches an answer. Easy to read, but a deep tree memorises the training data.","Why does a fully grown tree often score 100% on training data but less on test data?","Name two settings that stop a tree from growing too deep."],
 ["Random forests","Many trees, each trained on a random sample of rows and features, vote together. This lowers overfitting and is a strong first choice for table data.","How does averaging many trees reduce overfitting?","What do you give up when you move from one tree to a forest?"],
 ["K-means clustering and the elbow method","K-means groups rows with no labels: put k centres, assign each row to the nearest centre, move each centre to the middle of its rows, and repeat. Plot the spread for k = 1, 2, 3… and pick the k where it stops dropping fast.","Why must you scale features before K-means?","K-means found 4 customer groups. How do you check they are useful?"],
 ["PCA: fewer features","PCA finds new directions in the data where values vary the most and keeps only the top few. It helps to plot many features in 2-D and to remove repeated information.","What does the explained variance ratio tell you?","Name one limit of PCA."]]});
TLa("Decision trees",[["scikit-learn: decision trees (free)",SK+"modules/tree.html"]]);
TLa("Random forests",[["scikit-learn: ensembles, forests and boosting (free)",SK+"modules/ensemble.html"]]);
TLa("K-means clustering and the elbow method",[["scikit-learn: clustering (free)",SK+"modules/clustering.html"]]);
TLa("PCA: fewer features",[["scikit-learn: PCA and other decompositions (free)",SK+"modules/decomposition.html"]]);
addMod("ai",2,{name:"Checking a model properly",course:["scikit-learn: metrics and scoring (free)",SK+"modules/model_evaluation.html"],topics:[
 ["Confusion matrix and F1","Count true positives, false positives, false negatives and true negatives. Precision is how often a yes is right; recall is how many real yeses were found; F1 is high only when both are.","TP = 8, FP = 2, FN = 4. Work out precision and recall.","For a cancer screening model, which matters more, precision or recall, and why?"],
 ["Regression errors: MAE, RMSE and R²","MAE is the average miss, in the target's units. RMSE punishes big misses more. R² says how much better the model is than always guessing the average (1 is perfect, 0 is no better).","Why can RMSE be much bigger than MAE on the same predictions?","Can R² be negative on test data? What does that mean?"],
 ["Cross-validation","Split the training data into k parts, train on k−1 and check on the last, k times, and average the scores. It gives a steadier estimate than one split. The test set is used only once, at the end.","Why is one train/test split sometimes misleading?","What is wrong with choosing settings by looking at the test score?"],
 ["Baselines","A baseline is the simplest guess: the most common class, or the average value. A model is only good if it clearly beats it.","A model has 95% accuracy. Why is that not enough to call it good?","What baseline would you use for predicting house prices?"],
 ["Bias vs variance","Too simple a model misses the pattern (high bias, underfits); too complex a model learns the noise (high variance, overfits). Compare training and test scores to see which one you have.","Training error 1.0, test error 9.0. What is happening and what would you try?","Name three ways to reduce overfitting."]]});
TLa("Cross-validation",[["scikit-learn: cross-validation (free)",SK+"modules/cross_validation.html"]]);
addMod("ai",2,{name:"ML project: a house price pipeline",course:["Google Machine Learning Crash Course (free)","https://developers.google.com/machine-learning/crash-course"],topics:[
 ["Build the pipeline","Use a table of houses (area, rooms, age, city): split first, then build a Pipeline with filling, encoding, scaling and a model.","Which columns go to the number steps and which to the category steps?","Why split before any preparation?"],
 ["Compare models and read the residual plot","Compare a baseline, a linear model and a random forest with cross-validation, then test the winner once. Plot actual vs predicted and residuals (actual minus predicted); a pattern or a funnel means the model misses something.","What does a funnel shape in a residual plot tell you?","Why should the best model be picked with cross-validation, not the test set?"],
 ["Save and reload the model","Save the whole pipeline, not just the model, so new data gets the same preparation. Load it only with the same library version, and never load a model file from someone you do not trust.","Why save the whole pipeline instead of only the model?","Why is it unsafe to load a pickle or joblib file from an unknown source?"]]});
TLa("Save and reload the model",[["scikit-learn: model persistence (free)",SK+"model_persistence.html"]]);
setDays("ai",[18,12,24,18,19,16,46,20,32]);
}
})();

// ===================== Videos for the new topics (checked 20 Dec 2026: plays and embeds) =====================
(function(){
const tv=(k,topic,id,t,ch,len)=>{if(!SYL[k].levels.some(L=>L.modules.some(m=>m.topics.some(x=>x.split("|")[0]===topic))))throw new Error("no topic "+k+" › "+topic);VIDEOS[k+"::"+topic]={en:yt(id,t,ch,len)}};
tv("sysdesign","Client, server and requests","yioOQ4ItYuo","Client Server Architecture | System Design Interview Basics","ByteMonk","4:53");
tv("sysdesign","Latency, throughput and percentiles","FqR5vESuKe0","Latency Numbers Programmer Should Know: Crash Course System Design #1","ByteByteGo","6:21");
tv("sysdesign","Availability, SLA and SLO","vK88U8BOdE8","SRE Principles Explained — SLIs, SLOs & Error Budgets with Real Examples","Let's Crack IT","6:19");
tv("sysdesign","Vertical vs horizontal scaling","xpDnVSmNFX0","System Design BASICS: Horizontal vs. Vertical Scaling","Gaurav Sen","7:56");
tv("sysdesign","Back-of-the-envelope estimates","UC5xf8FbdJc","Back-Of-The-Envelope Estimation / Capacity Planning","ByteByteGo","8:31");
tv("sysdesign","API styles: REST, gRPC, GraphQL and WebSockets","yib9g0U6VkQ","All Types of APIs in 10 Minutes | REST, SOAP, GraphQL, gRPC & WebSockets","Gate Smashers","10:44");
tv("sysdesign","API design and versioning","_YlYuNMTCc8","What is an API and how do you design it?","Gaurav Sen","15:26");
tv("sysdesign","Serialization and schema changes","GNKbPoJOypw","Protocol Buffers vs JSON: The Serialization Showdown","The Coding Gopher","7:21");
tv("sysdesign","SQL schema design and indexes","TUcPS6dsWx4","Data Modeling in System Design Interviews w/ Meta Staff Engineer","Hello Interview","30:35");
tv("sysdesign","How databases store data: B-trees, LSM and WAL","Q9xD4J3tezw","How Databases Actually Store Your Data (B-Trees vs LSM Trees Explained)","ByteMonk","11:22");
tv("sysdesign","NoSQL families","0buKQHokLK8","How do NoSQL databases work? Simply Explained!","Simply Explained","7:38");
tv("sysdesign","Transactions and isolation","GAe5oB742dw","ACID Properties in Databases With Examples","ByteByteGo","4:57");
tv("sysdesign","Replication","bI8Ry6GhMSE","Database Replication Explained (in 5 Minutes)","Aced (formerly Exponent)","5:01");
tv("sysdesign","Sharding and partitioning","wXvljefXyEo","Database Sharding and Partitioning","Arpit Bhayani","23:53");
tv("sysdesign","Consistent hashing","zaRkONvyGr8","What is CONSISTENT HASHING and Where is it used?","Gaurav Sen","10:50");
tv("sysdesign","CAP and PACELC","VdrEq0cODu4","CAP Theorem in System Design Interviews","Hello Interview","13:56");
tv("sysdesign","Caching patterns","1NngTUYPdpI","Caching in System Design Interviews w/ Meta Staff Engineer","Hello Interview","30:13");
tv("sysdesign","Object storage and uploads","RvaMHMxHjp4","Object Storage in System Design Interviews w/ Ex-Meta Staff Engineer","Hello Interview","12:36");
tv("sysdesign","Load balancers","K0Ta65OqQkY","What is LOAD BALANCING?","Gaurav Sen","13:50");
tv("sysdesign","API gateway and reverse proxy","RqfaTIWc3LQ","Reverse Proxy vs API Gateway vs Load Balancer","ByteByteGo","3:06");
tv("sysdesign","Service mesh basics","16fgzklcF7Y","Istio & Service Mesh - simply explained in 15 mins","TechWorld with Nana","16:08");
tv("sysdesign","CDN and edge caching","RI9np1LWzqw","What Is A CDN? How Does It Work?","ByteByteGo","4:23");
tv("sysdesign","DNS, TLS and HTTP/2 and HTTP/3","a-sBfyiXysI","HTTP/1 to HTTP/2 to HTTP/3","ByteByteGo","4:06");
tv("sysdesign","Rate limiting","CVItTb_jdkE","Master Rate Limiting - System Design","Piyush Garg","40:25");
tv("sysdesign","Timeouts, retries, circuit breakers and idempotency","rvKKj7JU92g","Circuit Breaker Pattern Explained: Timeouts, Retries and Fallbacks","System Design Lab","36:21");
tv("sysdesign","Backpressure and load shedding","3DTSIlj72Qs","Backpressure in Software Development simply explained","Software Developer Diaries","8:36");
tv("sysdesign","Webhooks","x_jjhcDrISk","Top 3 Things You Should Know About Webhooks!","ByteByteGo","3:55");
tv("sysdesign","Message queues and pub/sub","FMhbR_kQeHw","What is the Publisher Subscriber Model?","Gaurav Sen","11:24");
tv("sysdesign","Kafka basics","QkdkLdMBuL0","Kafka Tutorial for Beginners | Everything you need to get started","TechWorld with Nana","18:33");
tv("sysdesign","Event-driven design, CQRS and the outbox pattern","tQw99alEVHo","Outbox Pattern: Fixing event failures in an event-driven architecture","Drawing Boxes","4:35");
tv("sysdesign","Sagas for distributed transactions","DOFflggE_0Q","Distributed Transactions Explained","Hello Interview","14:46");
tv("sysdesign","Consensus and leader election","Al2JNJBGG30","Distributed Consensus - Raft Leader Election | Systems Design Interview 0 to 1 with Ex-Google SWE","Jordan has no life","8:36");
tv("sysdesign","Distributed locks","qY4MfWv01pI","How Distributed Lock works | ft Redis | System Design","ByteMonk","10:24");
tv("sysdesign","Unique IDs and ordering","SnyFRsPtoy4","Generating Unique IDs at Scale: Inside Twitter’s Snowflake System Design","Ultimate System Design","8:48");
tv("sysdesign","Bloom filters and HyperLogLog","IgyU0iFIoqM","Data Structures for Big Data in Interviews - Bloom Filters, Count-Min Sketch, HyperLogLog","Hello Interview","25:51");
tv("sysdesign","Search and autocomplete","us0qySiUsGU","System design : Design Autocomplete or Typeahead Suggestions for Google search","Tushar Roy - Coding Made Simple","19:42");
tv("sysdesign","Stream vs batch processing","A3Mvy8WMk04","Batch Processing vs Stream Processing | System Design Primer | Tech Primers","Tech Primers","13:36");
tv("sysdesign","Real-time collaboration: OT and CRDTs","EX5uZV3Tzss","Real-Time Collaboration Explained - System Design","Hello Interview","15:36");
tv("sysdesign","Monolith vs microservices","qYhRvH9tJKw","What is a MICROSERVICE ARCHITECTURE and what are its advantages?","Gaurav Sen","8:19");
tv("sysdesign","Service discovery and deployments","ecuEkmFs5Vk","Master Service Discovery in Microservices | Eureka and Java Spring Boot","ByteMonk","8:15");
tv("sysdesign","Blue-green and canary releases","AWVTKBUnoIg","Top 5 Most-Used Deployment Strategies","ByteByteGo","10:00");
tv("sysdesign","Observability","hLvwoow3XTk","OpenTelemetry: Simplifying Hybrid Cloud Monitoring","IBM Technology","5:39");
tv("sysdesign","Authentication and authorization","xJA8tP74KD0","API Authentication: JWT, OAuth2, and More","ByteMonk","6:12");
tv("sysdesign","Multi-region and disaster recovery","OmASCUJEVy8","The Ultimate Guide to Disaster Recovery: RTO, RPO, & Failover!","ByteMonk","10:52");
tv("sysdesign","Capacity planning and load testing","UC5xf8FbdJc","Back-Of-The-Envelope Estimation / Capacity Planning","ByteByteGo","8:31");
tv("sysdesign","Chaos testing","NxQrTGGO-Tc","Chaos Engineering Explained: How to Build Failure-Resilient Systems","Harness","9:46");
tv("sysdesign","Multi-tenancy","ZYuu8sWUQww","The Ultimate Guide to Multi-Tenancy in 5 minutes","ByteMonk","5:48");
tv("sysdesign","Cost of a design","B3kC9gBqO88","Cloud Cost Optimization Strategy Explained | FinOps","Abhishek.Veeramalla","17:28");
tv("sysdesign","OOP and SOLID for design rounds","kF7rQmSRlq0","SOLID Principles: Do You Really Understand Them?","Alex Hyett","7:04");
tv("sysdesign","Design patterns that come up","tv-_1er1mWI","10 Design Patterns Explained in 10 Minutes","Fireship","11:04");
tv("sysdesign","LLD: parking lot","NU16qSPUmus","Parking Lot Design | System Design + LLD + Full Code Implementation","codeWithAryan","44:34");
tv("sysdesign","LLD: elevator system","siqiJAJWUVg","Elevator System Design | Grokking the Object Oriented System Design Interview Question","Think Software","42:50");
tv("sysdesign","LLD: expense sharing (Splitwise)","6UeDb7ORVPI","22. Splitwise Simplify Debt Algorithm | LLD of Splitwise | Optimal Account Balancing | LLD Splitwise","Concept && Coding - by Shrayansh","32:07");
tv("sysdesign","Machine coding: LRU cache","7ABFKPK2hD4","LRU Cache - Twitch Interview Question - Leetcode 146","NeetCode","17:49");
tv("sysdesign","Machine coding: rate limiter","7y0KWxaUn-E","Design Rate Limiter (LLD) - Token Bucket, Fixed & Sliding Window with Thread Safety","Shubh Patel","32:10");
tv("sysdesign","Machine coding: thread pool and task queue","NgYS6mIUYmA","Why thread pools even exist? and how to implement them?","Arpit Bhayani","9:28");
tv("sysdesign","Design a URL shortener","HHUi8F_qAXM","How Does a URL Shortener Work?","ByteByteGo","6:44");
tv("sysdesign","Design a news feed","QmX2NPkJTKg","Designing INSTAGRAM: System Design of News Feed","Gaurav Sen","24:29");
tv("sysdesign","Design a chat app like WhatsApp","vvhC64hQZMk","WHATSAPP System Design: Chat Messaging Systems for Interviews","Gaurav Sen","25:14");
tv("sysdesign","Design ride hailing like Uber","umWABit-wbk","UBER System design | OLA system design | uber architecture | amazon interview question","Tech Dummies - Narendra Lakshmana Gowda","36:55");
tv("sysdesign","Design food delivery like Swiggy or Zomato","nHh3DnjnPig","System Design of a Delivery System like Zomato with @KeertiPurswani","Gaurav Sen","25:41");
tv("sysdesign","Design ticket booking (IRCTC Tatkal, BookMyShow)","fhdPyoO6aXI","System Design Interview: Design Ticketmaster w/ a Ex-Meta Staff Engineer","Hello Interview","58:39");
tv("sysdesign","Design a payment system and wallet","fqySz1Me2pI","System Design of UPI Payments","Piyush Garg","25:25");
tv("sysdesign","Design video streaming like YouTube","kCAXpAikMVc","How Video Streaming works | System Design","ByteMonk","5:24");
tv("sysdesign","Design a notification system","e8cX9pQdu7Y","Design Notifications System Design","Piyush Garg","51:38");
tv("sysdesign","Design a web crawler","6u25GckPhLU","Design a Web Crawler: FAANG Interview Question","ByteByteGo","5:41");
tv("sysdesign","Design a distributed cache","U3RkDLtS7uY","What are Distributed CACHES and how do they manage DATA CONSISTENCY?","Gaurav Sen","13:29");
tv("sysdesign","LLM serving and token cost","9tvJ_GYJA-o","Mastering LLM Inference Optimization From Theory to Cost Effective Deployment: Mark Moyou","AI Engineer","33:39");
tv("sysdesign","RAG system design","4KiiKQ9RVvA","How to Build a Scalable RAG System for AI Apps (Full Architecture)","ByteMonk","15:52");
tv("sysdesign","Recommendation and feed ranking","GncgOIiMII8","Recommendation System Infra Basics 1","Hello Interview","9:44");
tv("sysdesign","The 6-step interview framework","i7twT3x5yv8","System Design Interview: A Step-By-Step Guide","ByteByteGo","9:53");
tv("sysdesign","Common mistakes in design interviews","Ru54dxzCyD0","How to Prepare for System Design Interviews w/ Meta Staff Engineer","Hello Interview","18:27");
tv("sysdesign","Behavioural round with STAR","UQrTMxouDUY","STAR Method - How to Ace Your Amazon Interview","Inside Amazon","5:59");
tv("sysdesign","Handling pushback and follow-ups","1nENigGr-a0","System Design Was HARD - Until You Knew the Trade-Offs","ByteByteGo","5:09");
tv("java","Functional interfaces and Optional","YXRBBOjgrFU","16. Functional Interface and Lambda Expression - Java8 features | Java Interfaces Part3","Concept && Coding - by Shrayansh","31:31");
tv("java","Concurrency: ExecutorService and CompletableFuture","GJ5Tx43q6KM","Java 8 CompletableFuture Tutorial with Examples | runAsync() & supplyAsync() | JavaTechie | Part 1","Java Techie","38:31");
tv("java","JVM memory and garbage collection","vz6vSZRuS2M","9. Java Memory Management and Garbage Collection in Depth","Concept && Coding - by Shrayansh","48:47");
tv("java","Modern Java: records, switch and text blocks","pmVgs8wOk5o","Record Classes in Java | Java 17 features","Telusko","16:01");
tv("java","Dependency injection and beans","9EoAXpjnsxM","#6 Dependency Injection using Spring Boot","Telusko","13:34");
tv("java","JDBC and JdbcTemplate","Nc9NmS5kEjU","Spring Boot JDBC using JdbcTemplate","Telusko","29:39");
tv("java","JWT and OAuth2 with Spring Security","nhsdPVXhbHo","Spring Security Made EASY - From Zero to Hero in 10 Minutes!","ByteMonk","10:01");
tv("java","Actuator, health checks and OpenAPI docs","0UkMVPRrwzk","Mastering Spring Boot Actuator: Monitoring & Managing Your Application","CodeSnippet by Chetan","17:02");
tv("java","Service discovery with Eureka","ecuEkmFs5Vk","Master Service Discovery in Microservices | Eureka and Java Spring Boot","ByteMonk","8:15");
tv("java","API gateway with Spring Cloud Gateway","KeZhT5pLn4c","API Gateway | Microservice","Telusko","11:48");
tv("java","Central configuration with Config Server","fJZOsJHFyYc","Microservice - Centralize configuration using spring cloud consul | Java Techie","Java Techie","13:11");
tv("java","Resilience4j: retries and circuit breakers","b6R4dElDtRc","Microservice | Resilience4J Circuit Breaker Implementation on Spring Boot | JavaTechie","Java Techie","24:59");
tv("java","Distributed tracing with Micrometer and Zipkin","M19XC0zJUrA","Microservice | Distributed log tracing using Spring Cloud Sleuth & Zipkin | PART-7 | Javatechie","Java Techie","14:25");
tv("java","Kafka with Spring Boot","2YnutJ8tNos","What is Kafka ? How to use Confluent Kafka in Spring Boot Application ?","Engineering Digest","1:25:57");
tv("java","JPA relationships and caching","fVDu0sF_wSA","#15 Hibernate Tutorial | Caching","Telusko","8:37");
tv("frontend","Closures, scope and hoisting","Fnlnw8uY6jo","Hoisting in JavaScript (variables & functions) | Namaste JavaScript Ep. 3","Akshay Saini","19:10");
tv("frontend","The event loop","8zKuNo4ay8E","Asynchronous JavaScript & EVENT LOOP from scratch | Namaste JavaScript Ep.15","Akshay Saini","41:45");
tv("frontend","this, call, apply and bind","75W8UPQ5l7k","call, apply and bind method in JavaScript","Akshay Saini","10:50");
tv("frontend","Debounce and throttle","cjIswDCKgu0","Learn Debounce And Throttle In 16 Minutes","Web Dev Simplified","16:28");
tv("frontend","Event delegation","3KJI1WZGDrg","Event Delegation in Javascript | UI/Frontend Interview Question","Akshay Saini","27:45");
tv("frontend","Browser APIs: Intersection Observer and storage","WQYShYaUkFw","IntersectionObserver real-world use cases are so much fun! - JS Tutorial for beginners","ColorCode","20:33");
tv("frontend","TypeScript generics and utility types","EcCTIExsqmI","Learn TypeScript Generics In 13 Minutes","Web Dev Simplified","12:51");
tv("frontend","useMemo, useCallback, useRef and custom hooks","vpE9I_eqHdM","Learn React Hooks: useMemo - Simply Explained!","Cosden Solutions","13:40");
tv("frontend","Redux Toolkit","5yEG6GhoJBs","Redux - Complete Tutorial (with Redux Toolkit)","Cosden Solutions","37:00");
tv("frontend","Server data with TanStack Query","mPaCnwpFvZY","TanStack Query - How to become a React Query God","Austin Davis","28:55");
tv("frontend","Testing React with Testing Library","JBSUgDxICg8","Testing In React Tutorial - Jest and React Testing Library","PedroTech","21:27");
tv("frontend","Code splitting and lazy loading","JU6sl_yyZqs","Speed Up Your React Apps With Code Splitting","Web Dev Simplified","16:49");
tv("frontend","Firebase for auth and data","PKwu15ldZ7k","React Authentication Crash Course With Firebase And Routing","Web Dev Simplified","56:00");
tv("frontend","Angular CLI and components","23o0evRtrFI","Angular Components Beginner's Guide","Fireship","13:52");
tv("frontend","Data binding and directives","hgMo6ZDcNqE","#14 What is Data Binding | Angular Components & Directives | A Complete Angular Course","procademy","8:08");
tv("frontend","Services and dependency injection","-jRxG84AzCI","Services in Angular - Learning Angular (Part 6)","Angular","14:05");
tv("frontend","Routing and guards","BUDQTd1DQAg","Angular Routing Essentials: All You Need to Know in One Video!","Monsterlessons Academy","21:29");
tv("frontend","Forms and validation","a2fGh8wqHmo","Angular Form Validation | Template driven Forms Validations | Angular Tutorial for beginners|Edureka","edureka!","31:13");
tv("frontend","RxJS observables and HttpClient","Tux1nhBPl_w","OBSERVABLES, OBSERVERS & SUBSCRIPTIONS | RxJS TUTORIAL","Academind","17:39");
tv("frontend","Signals and lazy loading","RX9JK_3J_RU","Lazy Loading in angular | Angular Tutorial","LEARNING PARTNER","58:13");
tv("frontend","Testing Angular apps","c57llB8QA2E","I bet you can write an Angular UNIT TEST after this video","Joshua Morony","8:34");
tv("sql","Triggers","f6VWSlnHGCE","Triggers In SQL | Triggers In Database | SQL Triggers Tutorial For Beginners | Edureka","edureka!","12:18");
tv("sql","Cursors and error handling in stored procedures","2ege5FiH6Go","Lec-138: What is Cursor in PL-SQL with example","Gate Smashers","12:15");
tv("sql","Documents and collections","ojKJqNQYaOI","Complete MongoDB Tutorial #3 - Collections & Documents","Net Ninja","3:38");
tv("sql","MongoDB CRUD","H5sDjNfl3xA","MongoDB Tutorial 14 - How to Perform Complete CRUD Operations in MongoDB (Example)","ProgrammingKnowledge","10:18");
tv("sql","Aggregation pipeline","MWmMvudBgFU","The Ultimate MongoDB Aggregation Guide: Make Your Queries Soar in One Video","Engineering Digest","31:40");
tv("sql","Indexes in MongoDB","D14wWW9EEx8","Complete MongoDB Tutorial #24 - Indexes","Net Ninja","6:43");
tv("sql","When to pick SQL or MongoDB","OdgZ0jr4jpM","MySQL vs MongoDB","IBM Technology","5:30");
tv("cloud","EBS and EFS storage","C9StEK6EMQY","AWS Storage Explained | EBS vs EFS vs S3 | AWS Training","KodeKloud","18:10");
tv("cloud","CloudFront CDN","Vr4N_ZA-uGo","AWS CloudFront Tutorial | AWS CloudFront Tutorial For Beginners | AWS Tutorial | Simplilearn","Simplilearn","15:16");
tv("cloud","ECS, EKS and Fargate","AYAh6YDXuho","Containers on AWS Overview: ECS | EKS | Fargate | ECR","TechWorld with Nana","25:10");
tv("cloud","API Gateway with Lambda","uFsaiEhr1zs","AWS API Gateway to Lambda Tutorial in Python | Build a REST API","Be A Better Dev","11:16");
tv("cloud","ElastiCache","mcF3iefRqLY","Redis vs Valkey Explained using AWS ElastiCache Serverless | Complete Demo","Abhishek.Veeramalla","19:30");
tv("cloud","KMS and Secrets Manager","zSUUBAxjIbk","AWS Key Management Service (AWS KMS)","Digital Cloud Training","8:27");
tv("cloud","WAF and Shield","-9YzrRCzaKM","DDoS Protection on AWS with AWS Shield and AWS WAF | Amazon Web Services","Amazon Web Services","14:34");
tv("cloud","CloudTrail auditing","IIgMX2ILK6g","AWS CloudTrail – API Auditing, Events, and Monitoring","Digital Cloud Training","10:49");
tv("cloud","Elastic Beanstalk","96DJ2Og90hU","AWS Elastic Beanstalk Tutorial | AWS Certification | AWS Tutorial | Edureka","edureka!","32:09");
tv("devops","File system, paths and links","A3G-3hp88mo","the Linux File System explained in 1,233 seconds // Linux for Hackers // EP 2","NetworkChuck","20:33");
tv("devops","vim and nano","-txKSRn0qeA","Vim in 100 Seconds","Fireship","11:52");
tv("devops","cron and systemd timers","n6BuUgkZ5T0","Automate Your Tasks with systemd Timers: A Step-by-Step Guide","Learn Linux TV","33:01");
tv("devops","sed and awk","9YOZmI-zWok","Learning Awk Is Essential For Linux Users","DistroTube","20:01");
tv("devops","Logs with journalctl","0dG3vUYt7Uk","journalctl Basics: How to Easily Check Your Linux Logs","Learn Linux TV","19:34");
tv("devops","Disk, memory and swap","XTMyJ5l0GLg","Linux Crash Course - Understanding Memory and Swap Usage","Learn Linux TV","20:55");
tv("devops","Troubleshooting a broken server","xsdFNpThetE","10 Common Linux Issues and How to Fix Them","Learn Linux TV","23:44");
tv("devops","Shell script functions and trap","BLLpQHCq9pk","Responding to unix signals with `trap` - Bash Scripting Course (pt51)","You Suck at Programming","6:19");
tv("devops","Containers are processes: namespaces and cgroups","sK5i-N34im8","Cgroups, namespaces, and beyond: what are containers made from?","Docker","54:24");
tv("ds","Polars for fast data frames","VHqn7ufiilE","Polars: The Next Big Python Data Science Library... written in RUST?","Rob Mulla","14:12");
tv("ds","RNNs and LSTMs for sequences","AsNTP8Kwu80","Recurrent Neural Networks (RNNs), Clearly Explained!!!","StatQuest with Josh Starmer","16:37");
tv("testing","Jira for testers: sprints, backlog and boards","CXCxnTiwUnA","Jira for Scrum: Sprint Planning & Backlog Management (Full Demo)","Automation Step by Step","23:51");
tv("testing","Component testing (Angular and React)","66o_Th-FT7w","Angular Unit Testing Crash Course | Unit Testing for Beginners | Test Angular Components Like a Pro","Let's Program","1:55:40");
tv("testing","Unit tests in JavaScript with Jest","7r4xVDI2vho","Jest Crash Course - Unit Testing in JavaScript","Traversy Media","57:18");
tv("testing","JUnit 5 for unit tests","flpmSXVTqBI","Java Testing - JUnit 5 Crash Course","freeCodeCamp.org","26:04");
tv("testing","Mocking with Mockito","YcAC59cvcV0","Mockito Spring Boot Tutorial | @Mock @InjectMocks","Engineering Digest","13:53");
tv("testing","Request parts: URL, path and query parameters","xG-WAvZHCoA","Postman Beginner Tutorial 2026 | Headers, Query Parameters & Request Body Explained Step-by-Step","Automation Step by Step","11:15");
tv("testing","REST principles","-MTSQjw5DrM","RESTful APIs in 100 Seconds // Build an API from Scratch with Node.js Express","Fireship","11:19");
tv("testing","Safe and idempotent methods; PUT vs PATCH","KF-3jtGH6Yk","Mastering HTTP Methods: A REST API Deep Dive","ByteMonk","11:19");
tv("testing","Pagination, rate limits and errors","14K_a2kKTxU","API Pagination: Making Billions of Products Scrolling Possible","ByteByteGo","3:12");
tv("testing","REST vs SOAP vs GraphQL","yib9g0U6VkQ","All Types of APIs in 10 Minutes | REST, SOAP, GraphQL, gRPC & WebSockets","Gate Smashers","10:44");
tv("testing","Project setup: Maven, TestNG and REST Assured","dl2y2Gtjemg","Rest API Testing Sample Mini Project | Rest Assured in Java+TestNG+Maven | Git & Github","SDET- QA","1:35:58");
tv("testing","Checking status, headers, body and time","5fWDqLFbJnA","Session 4: API Testing | RestAssured | Parsing Response Body | JSONObject","SDET- QA","1:09:59");
tv("testing","Reading values with JsonPath","XlD46CBmeyk","#8 How to Read Response Body using JSONPath | JSONPATH with Rest Assured","Suresh SDET Automation","11:55");
tv("testing","POST, PUT, PATCH and DELETE","mkIliGAePBM","REST Assured API testing Beginner Tutorial | Part 2 - How to test GET POST PUT PATCH and DELETE","Automation Step by Step","34:35");
tv("testing","POJOs: Java classes for JSON","97glUcWs5z0","59. |RestAssured|How To Create JSON Object Dynamic Payload Without POJO classes Using Jackson","Amod Mahajan","19:36");
tv("testing","Authentication in REST Assured","w-1EvCAszgE","How to Handle Authentication in RestAssured: Basic, OAuth, and More","Mukesh otwani","17:00");
tv("testing","Request and response specifications","bilZoQ-ve6Y","How to Perform Request & Response Specification in Rest Assured | API Testing Tutorial | Day 16","The Testing Academy","10:57");
tv("testing","JSON schema checks","rkGI32WXmPQ","REST Assured Beginner Tutorial 10 | How to validate JSON Schema","Automation Step by Step","13:10");
tv("testing","Data-driven API tests","qhbrt7gv-As","Data Driven Testing using JSON file with TestNG DataProvider","Suresh SDET Automation","17:12");
tv("testing","Chaining calls: create, read, update, delete","xIidl6Iua0o","Session 2: API Testing | RestAssured | Creating Post Request Payloads in Multiple Ways","SDET- QA","1:00:27");
tv("testing","Logging and reports for API tests","ZcokOPV3-Yk","#14. |Rest Assured Framework| Log Request & Response Details In Extent Report | #restassured","Amod Mahajan","16:20");
tv("testing","App states, permissions, deep links","1qFIg-lz4Ys","Part 1: Introduction to deep links","Android Developers","6:58");
tv("testing","AI visual checks","iabKypI3lhU","Visual Testing with Applitools: A Step-by-Step Setup Guide","Bondar Academy","19:24");
tv("testing","Framework layers","P8LbgNCdAb8","How to Develop a Test Automation Framework From Scratch | Explain Automation Framework In Interviews","The Testing Academy","8:42");
tv("testing","Configuration and environments","1GeVbi1uj_8","Selenium Framework for Beginners 17 | What is Properties File | How to use","Automation Step by Step","26:29");
tv("testing","Evals for AI apps","dzVogKf9jIM","AI Interview Questions #4 - Evals in AI","Gaurav Sen","11:19");
tv("testing","Testing AI for prompt injection","jrHRe9lSqqA","What Is a Prompt Injection Attack?","IBM Technology","10:57");
tv("testing","Install Jenkins with Docker","pMO26j2OUME","Run Jenkins in Docker Container - Jenkins Pipeline Tutorial for Beginners 1/4","TechWorld with Nana","8:22");
tv("testing","Run on every change: GitHub webhooks and polling","uVXO95syoEg","Jenkins Webhooks and Polling: DevOps Library Jenkins #5","DevOps Library","8:29");
tv("testing","Parameters: browser, environment and test group","7KCS70sCoK0","Complete Jenkins Pipeline Tutorial | Jenkinsfile explained","TechWorld with Nana","35:05");
tv("testing","Nightly schedule","JhvVJtYFUm0","How to Schedule a Jenkins Job to Run Every Hour","CloudbeesTV","9:48");
tv("testing","Reports: JUnit/TestNG results, Allure and HTML","Xv9-u5qVz58","#1: Allure Report in selenium using TestNG and Maven","SDET ADDA","14:55");
tv("testing","Emails and chat alerts","FqnzHT7Ax-Q","Jenkins Tutorial For Beginners 13 - How to send Email Notifications from Jenkins","ProgrammingKnowledge","10:37");
tv("testing","Credentials and secrets","yfjtMIDgmfs","The Correct Way to Handle Credentials in a Jenkins Pipeline","CloudbeesTV","9:49");
tv("testing","Browsers in CI: headless runs and Selenium Grid","OoOCTiNYY9M","Jenkins Tutorial: Headless Execution of Selenium Tests in Jenkins","Perforce BlazeMeter","16:10");
tv("testing","Parallel stages and agents","PjGEgaW8nRY","#11 Jenkins Pipelines | Parallel stages","Extreme Automation - Kamal Girdher","6:07");
tv("testing","Jenkins vs GitHub Actions vs Azure Pipelines","ixNNyLcWXX8","CI/CD CRASH COURSE For Beginners | Jenkins, GitHub Actions, GitLab","Vishakha Sadhwani","9:43");
tv("csqa","Chaining calls: create, read, update, delete","KbQauUQAM-A","Postman Mini-Project | Login API, Token & Auth Testing (Real API Step-by-Step)","Automation Step by Step","21:05");
tv("csqa","When .NET teams use Jenkins","OCbqNxTxEsc","Automating .NET Core Deployment to IIS with Jenkins | CI/CD Pipeline Setup","Takneeki Gyan Guru","37:34");
tv("csqa","Jenkins with the .NET SDK","uC7vajbnZS4","MSBuild With Jenkins | Jenkins For C# / .NET Applications | Thetips4you","Thetips4you","16:50");
tv("csqa","Test results, Playwright traces and reports","Ea4aZB0Zlsw","Playwright Beginner Tutorial 6 | How to use Trace Viewer","Automation Step by Step","38:49");
tv("csqa","Parameters, nightly runs and alerts","7KCS70sCoK0","Complete Jenkins Pipeline Tutorial | Jenkinsfile explained","TechWorld with Nana","35:05");
tv("csqa","Azure Pipelines vs Jenkins","4BibQ69MD8c","Azure DevOps Tutorial for Beginners | CI/CD with Azure Pipelines","TechWorld with Nana","36:29");
tv("aitest","Playwright for Python","VZ5LU8vHT0s","Playwright Python 1 | Getting Started","Automation Step by Step","43:51");

})();
