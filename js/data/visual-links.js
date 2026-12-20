// "See it step by step": free visual lessons made by others, linked (never copied) from matching topics.
// Algo Lab and Well-Structured Queries by Dilum Sanjaya, VisuAlgo by Steven Halim, National University of Singapore (visualgo.net).
// Our own lessons (folder learn/<name>/, written by us) come first as "Our lesson"; then up to two outside links.
const VISUAL={};
(()=>{const AL=s=>["Algo Lab","https://byte-sized-algorithms.vercel.app/#/"+s],VA=s=>["VisuAlgo","https://visualgo.net/en/"+s],OWN=s=>["Our lesson","learn/"+s+"/"];
const add=(course,map)=>Object.entries(map).forEach(([t,l])=>{VISUAL[course+"::"+t]=l});
add("dsa",{
 "Time complexity and Big-O":[AL("big-o")],
 "Space complexity":[AL("memory")],
 "Bit manipulation basics":[AL("bits-and-masks"),VA("bitmask")],
 "Arrays and dynamic arrays":[AL("dynamic-arrays"),VA("array")],
 "Prefix sums":[AL("prefix-sums")],
 "Two pointers":[AL("two-pointers")],
 "Sliding window":[AL("sliding-window")],
 "Kadane's algorithm":[AL("maximum-subarray")],
 "Matrix problems":[AL("matrices")],
 "String basics and patterns":[AL("pattern-matching"),AL("kmp")],
 "Hashing with maps and sets":[AL("hash-tables"),VA("hashtable")],
 "Bubble, selection, insertion sort":[AL("simple-sorts"),VA("sorting")],
 "Merge sort":[AL("merge-sort"),VA("sorting")],
 "Quick sort":[AL("quick-sort"),VA("sorting")],
 "Counting and radix sort":[AL("counting-radix-sort"),VA("sorting")],
 "Binary search":[AL("binary-search")],
 "Binary search on answer":[AL("binary-search-on-answer")],
 "How recursion works":[AL("recursion"),VA("recursion")],
 "Permutations and combinations":[AL("permutations"),AL("subsets")],
 "Backtracking":[AL("n-queens"),AL("maze")],
 "Divide and conquer":[AL("divide-and-conquer")],
 "Singly and doubly linked lists":[AL("linked-lists"),VA("list")],
 "Fast and slow pointers":[AL("fast-slow")],
 "Reversing and merging lists":[AL("reversing-a-list"),AL("merge-sorted-lists")],
 "Stacks":[AL("stacks"),VA("list")],
 "Queues and deques":[AL("queues"),AL("deques")],
 "Monotonic stack":[AL("monotonic-stack")],
 "LRU cache":[AL("lru-cache")],
 "Binary trees":[AL("binary-trees")],
 "Traversals":[AL("tree-traversals")],
 "Binary search trees":[AL("binary-search-trees"),VA("bst")],
 "Lowest common ancestor":[AL("lowest-common-ancestor")],
 "Tries":[AL("tries")],
 "Segment trees and Fenwick trees":[AL("segment-trees"),VA("segmenttree")],
 "Heaps and priority queues":[AL("binary-heaps"),VA("heap")],
 "Top-K problems":[AL("top-k")],
 "Greedy algorithms":[AL("when-greedy-fails")],
 "Interval problems":[AL("interval-scheduling"),AL("merge-intervals")],
 "Huffman coding":[AL("huffman-coding")],
 "Graph basics and representation":[AL("graph-representation"),VA("graphds")],
 "Breadth-first search (BFS)":[AL("breadth-first-search"),VA("dfsbfs")],
 "Depth-first search (DFS)":[AL("depth-first-search"),VA("dfsbfs")],
 "Connected components and islands":[AL("connected-components")],
 "Cycle detection":[AL("cycle-detection")],
 "Topological sort":[AL("topological-sort"),VA("dfsbfs")],
 "Shortest paths":[AL("shortest-paths"),VA("sssp")],
 "Minimum spanning tree":[AL("minimum-spanning-trees"),VA("mst")],
 "Disjoint set union":[AL("union-find"),VA("ufds")],
 "Memoisation and tabulation":[AL("memoization"),AL("tabulation")],
 "2D and grid DP":[AL("grid-paths")],
 "Subsequences and knapsack":[AL("knapsack")],
 "DP on strings":[AL("edit-distance")],
 "Longest increasing subsequence":[AL("longest-increasing-subsequence")]});
add("c",{"Big-O notation":[AL("big-o")],"Linked lists":[AL("linked-lists")],"Stacks and queues":[AL("stacks")],"Hash tables":[AL("hash-tables")],"Binary trees":[AL("binary-trees")],"Pointers":[AL("memory")]});
add("cpp",{"Complexity analysis":[AL("big-o")]});
add("java",{"Big-O":[AL("big-o")]});
add("python",{"Recursion":[AL("recursion")]});
// Well-Structured Queries by Dilum Sanjaya (well-structured-queries.vercel.app): free interactive SQL lessons, linked only.
const WSQ=s=>["Well-Structured Queries","https://well-structured-queries.vercel.app/"+s+"/1"];
add("sql",{"What a database is":[WSQ("app-db"),WSQ("tables")],"SELECT and FROM":[WSQ("select")],"WHERE":[WSQ("where")],"ORDER BY and LIMIT":[WSQ("order-limit")],"DISTINCT and aliases":[WSQ("distinct")],
 "Aggregate functions":[WSQ("aggregates")],"GROUP BY and HAVING":[WSQ("group-by"),WSQ("where-having")],"INNER JOIN":[WSQ("inner-join")],"LEFT and RIGHT JOIN":[WSQ("left-join"),WSQ("right-full-join")],"Self join":[WSQ("self-join")],"UNION":[WSQ("union")],
 "FULL OUTER and CROSS JOIN":[WSQ("right-full-join"),WSQ("cross-join")],"String, date and number functions":[WSQ("dates")],"NULL handling: COALESCE and NULLIF":[WSQ("null")],"EXISTS and correlated subqueries":[WSQ("exists"),WSQ("correlated")],"UNION ALL vs UNION":[WSQ("union")],
 "The order a query runs in":[WSQ("query-order")],"COUNT(*) vs COUNT(column)":[WSQ("count-null")],"Row explosion: joins that multiply rows":[WSQ("row-explosion")],"The WHERE that undoes a LEFT JOIN":[WSQ("left-join-where")],"INTERSECT and EXCEPT":[WSQ("intersect-except")],
 "INSERT, UPDATE, DELETE":[WSQ("changing-data")],"Data types":[WSQ("data-types")],"Keys and constraints":[WSQ("keys"),WSQ("constraints")],"Normalisation":[WSQ("normalization")],
 "Foreign keys and cascades":[WSQ("foreign-keys")],"Upserts: insert or update":[WSQ("upsert")],"One-to-many and many-to-many tables":[WSQ("many-to-many")],"Choosing keys: natural, surrogate, UUID":[WSQ("choosing-keys")],"When to denormalise":[WSQ("denormalize")],
 "Subqueries":[WSQ("subquery")],"CTEs":[WSQ("cte")],"Window functions":[WSQ("window-vs-group"),WSQ("partition-by")],"CASE expressions":[WSQ("case")],"Views and stored procedures":[WSQ("views")],"Transactions and ACID":[WSQ("transactions")],
 "Indexes and query plans":[WSQ("index-basics"),WSQ("btrees")],"SQL injection":[WSQ("sql-injection")],"Composite indexes and column order":[WSQ("composite-index")],"Two users at once: locks and isolation levels":[WSQ("two-users")],
 "How apps send queries: drivers and ORMs":[WSQ("app-db")],"N+1 queries":[WSQ("n-plus-one")],"Pagination: OFFSET vs keyset":[WSQ("pagination")],"Changing a live schema safely":[WSQ("live-schema")],
 "Top N per group":[WSQ("top-n")],"ROW_NUMBER vs RANK vs DENSE_RANK":[WSQ("ranking")],"LAG and LEAD":[WSQ("lag-lead")],"Running totals and moving averages":[WSQ("running-totals")],"Conditional aggregation":[WSQ("pivot")],"Recursive CTEs":[WSQ("recursive")],"Reading a query plan":[WSQ("query-plan")]});
// Free visual lessons for statistics, machine learning and LLMs, linked only:
// Seeing Theory (Brown University, seeing-theory.brown.edu), Machine Learning Visualized by Gavin H (ml-visualized.com),
// LLM Visualization by Brendan Bycroft (bbycroft.net/llm, a 3D walk through a small GPT model).
const ST=s=>["Seeing Theory","https://seeing-theory.brown.edu/"+s],MLV=s=>["ML Visualized","https://ml-visualized.com/"+s+".html"],LLMV=["LLM Visualization (3D)","https://bbycroft.net/llm"];
const P1="basic-probability/index.html",P2="compound-probability/index.html",P3="probability-distributions/index.html",P4="frequentist-inference/index.html",P5="bayesian-inference/index.html",P6="regression-analysis/index.html";
add("ai",{"Probability basics":[ST(P1)],"The idea of a derivative":[MLV("chapter1/linear_regression")],"Regression":[MLV("chapter1/interactive_linear_regression"),ST(P6+"#section1")],
 "Classification":[MLV("chapter3/interactive_logistic_regression")],"Neurons and layers":[MLV("chapter4/neural_network")],"Backpropagation":[MLV("chapter4/neural_network"),MLV("chapter1/linear_regression")],
 "Embeddings":[LLMV],"Attention and transformers":[LLMV],"Tokens":[LLMV],"Attention and transformer maths":[LLMV]});
add("data",{"Mean, median, mode":[ST(P1+"#section2")],"Distributions":[ST(P3)],"Correlation vs causation":[ST(P6+"#section2")],"Sampling and bias":[ST(P4+"#section1")],
 "Hypothesis tests and A/B tests":[ST(P4+"#section2")],"ANOVA":[ST(P6+"#section3")],"Central limit theorem":[ST(P3+"#section3")],"Regression for analysts":[ST(P6+"#section1")]});
add("ds",{"Chain rule and gradients":[MLV("chapter1/linear_regression")],"Probability rules":[ST(P2)],"Bayes' theorem":[ST(P5+"#section1")],"Mean, median, variance and spread":[ST(P1+"#section3")],
 "Probability distributions":[ST(P3+"#section1")],"Sampling and the central limit theorem":[ST(P3+"#section3")],"Hypothesis tests and p-values":[ST(P4)],"Confidence intervals":[ST(P4+"#section2")],
 "Correlation and causation":[ST(P6+"#section2")],"Linear regression":[MLV("chapter1/interactive_linear_regression"),ST(P6+"#section1")],"Logistic regression":[MLV("chapter3/interactive_logistic_regression"),MLV("chapter3/logistic_regression")],
 "K-means clustering":[MLV("chapter2/k_means")],"PCA and dimensionality reduction":[MLV("chapter2/pca")],"Naive Bayes":[ST(P5)],"What a neural network is":[MLV("chapter4/neural_network"),MLV("chapter3/interactive_perceptron")],
 "Gradient descent and backpropagation":[MLV("chapter1/linear_regression"),MLV("chapter1/optimizers")],"Transformers and LLMs for data science":[LLMV],"Text data and embeddings":[LLMV]});
add("placement",{"Permutations, combinations, probability":[ST(P2+"#section2")]});
add("aitest",{"How LLMs work, simply":[LLMV]});
add("claude",{"What Claude is":[LLMV]});
// AI Atlas by Code First Technologies (aiatlas.codefirsttech.ai): free animated, narrated lessons. Linked, never copied.
const AA=s=>["AI Atlas (animated)","https://aiatlas.codefirsttech.ai/learn/"+s+"/"];
add("github",{"Pull requests and code review":[AA("dv-pull-requests")]});
add("testing",{"Pull requests":[AA("dv-pull-requests")]});
add("de",{"ETL vs ELT":[AA("de-roles-etl")]});
add("devops",{"Alerts and on-call":[AA("aiops-overview")]});
// Our own lessons: "Our lesson" goes first, any outside links stay after it.
const own=(slug,map)=>Object.entries(map).forEach(([course,topics])=>topics.forEach(t=>{const k=course+"::"+t;VISUAL[k]=[OWN(slug)].concat((VISUAL[k]||[]).filter(l=>l[0]!=="Our lesson"))}));
// BEGIN lessons (written by tools/lessons.js from each lesson's "topics"; do not edit by hand)
own("aiops-incident",{"devops":["Alerts and on-call"],"sysdesign":["Observability"],"cloud":["Observability: logs, metrics and traces"]});
own("arrays",{"dsa":["Arrays and dynamic arrays"],"c":["Arrays"]});
own("auto-wait",{"csqa":["Web-first assertions and auto-waiting","Flaky tests: causes and fixes"],"testing":["Auto-waiting","Retries and flaky tests"]});
own("backtracking",{"dsa":["Backtracking"]});
own("best-worst-case",{"dsa":["Best, average, worst case"]});
own("bfs-dfs",{"dsa":["Breadth-first search (BFS)","Depth-first search (DFS)"]});
own("big-o",{"dsa":["Time complexity and Big-O"],"c":["Big-O notation"],"cpp":["Complexity analysis"],"java":["Big-O"]});
own("binary-search",{"dsa":["Binary search"]});
own("binary-search-answer",{"dsa":["Binary search on answer"]});
own("binary-trees",{"dsa":["Binary trees"],"c":["Binary trees"]});
own("bits",{"dsa":["Bit manipulation basics"]});
own("bst",{"dsa":["Binary search trees"]});
own("c-compile",{"c":["Compiler and IDE setup","Compiling and running"]});
own("c-debugging",{"c":["Debugging with gdb and Valgrind"]});
own("c-enum-typedef",{"c":["Enums and typedef"]});
own("c-errors",{"c":["Reading compiler errors"]});
own("c-files",{"c":["File handling"]});
own("c-functions",{"c":["Functions"]});
own("c-headers",{"c":["Header files and multi-file programs"]});
own("c-hello",{"c":["Hello world and program structure"]});
own("c-if-switch",{"c":["if, else and switch"]});
own("c-intro",{"c":["What C is and where it is used"]});
own("c-io",{"c":["Input and output"]});
own("c-loops",{"c":["Loops"]});
own("c-make",{"c":["Makefiles"]});
own("c-malloc",{"c":["Dynamic memory"]});
own("c-memory-bugs",{"c":["Memory bugs"]});
own("c-operators",{"c":["Operators"]});
own("c-pass-ref",{"c":["Pointers and functions"]});
own("c-pointer-arith",{"c":["Pointer arithmetic"]});
own("c-pointers",{"c":["Pointers"]});
own("c-preprocessor",{"c":["Preprocessor"]});
own("c-scope",{"c":["Scope and storage classes"]});
own("c-strings",{"c":["Strings"]});
own("c-structs",{"c":["Structures and unions"]});
own("c-variables",{"c":["Variables and data types"]});
own("candlesticks",{"trading":["Line, bar and candlestick charts"]});
own("ci-pipeline",{"csqa":["Azure Pipelines YAML basics","Run dotnet test in a pipeline","Publish test results and reports","Scheduled, PR and nightly runs"]});
own("counting-sort",{"dsa":["Counting and radix sort"]});
own("cycle-detection",{"dsa":["Cycle detection"]});
own("devsecops-pipeline",{"devops":["DevSecOps basics"],"fullstack":["CI/CD with GitHub Actions"],"github":["Dependabot and security alerts"]});
own("dijkstra",{"dsa":["Shortest paths"]});
own("dp-intro",{"dsa":["Memoisation and tabulation","1D DP"],"cpp":["Dynamic programming"],"java":["Dynamic programming basics"]});
own("dp-stocks",{"dsa":["DP on stocks and partitions"]});
own("dsa-maths",{"dsa":["Basic maths for DSA"]});
own("etl-elt",{"de":["ETL vs ELT"]});
own("fast-slow",{"dsa":["Fast and slow pointers"]});
own("git-branches",{"github":["Branches","Merging","Merge conflicts"],"testing":["Repos, commits, branches"],"ai":["Commits and branches"]});
own("git-pull-requests",{"github":["Pull requests and code review","Merge conflicts"],"testing":["Pull requests"],"csqa":["Git branches and pull requests for test code"]});
own("graph-representation",{"dsa":["Graph basics and representation"]});
own("greedy",{"dsa":["Greedy algorithms"]});
own("grid-dp",{"dsa":["2D and grid DP"]});
own("hashing",{"dsa":["Hashing with maps and sets"],"c":["Hash tables"]});
own("heaps",{"dsa":["Heaps and priority queues"]});
own("how-the-web-works",{"frontend":["Internet, servers and browsers","HTTP and HTTPS","Domains, DNS and hosting"],"devops":["DNS","HTTP, HTTPS and TLS"],"placement":["DNS, HTTP, HTTPS"]});
own("huffman",{"dsa":["Huffman coding"]});
own("intervals",{"dsa":["Interval problems"]});
own("islands",{"dsa":["Connected components and islands"]});
own("kadane",{"dsa":["Kadane's algorithm"]});
own("knapsack",{"dsa":["Subsequences and knapsack"]});
own("lca",{"dsa":["Lowest common ancestor"]});
own("lcs",{"dsa":["DP on strings"]});
own("linked-lists",{"dsa":["Singly and doubly linked lists"],"c":["Linked lists"]});
own("lis",{"dsa":["Longest increasing subsequence"]});
own("llm-judge",{"aitest":["Golden datasets and expected behaviour","LLM-as-a-judge and its biases","How AI apps fail"]});
own("llm-next-token",{"ai":["Tokens","Attention and transformers"],"aitest":["How LLMs work, simply"],"claude":["What Claude is"],"ds":["Transformers and LLMs for data science"]});
own("lru-cache",{"dsa":["LRU cache"]});
own("matrix",{"dsa":["Matrix problems"]});
own("mcp-agent",{"aitest":["What MCP is","Playwright MCP: AI drives the browser","Exploratory testing with an AI agent"]});
own("merge-sort",{"dsa":["Merge sort","Divide and conquer"]});
own("monotonic-stack",{"dsa":["Monotonic stack"]});
own("mst",{"dsa":["Minimum spanning tree"]});
own("nunit-lifecycle",{"csqa":["SetUp, TearDown and OneTimeSetUp","Base test class and fixtures"]});
own("permutations",{"dsa":["Permutations and combinations"]});
own("pom-csharp",{"csqa":["Page Object Model in C#","Page Object Model with Selenium"],"testing":["Page Object Model and Page Factory"]});
own("prefix-sums",{"dsa":["Prefix sums"]});
own("problem-approach",{"dsa":["How to approach a problem"]});
own("prompt-injection",{"aitest":["Red teaming and prompt injection","Bias, safety and toxicity checks"]});
own("queues",{"dsa":["Queues and deques"]});
own("quick-sort",{"dsa":["Quick sort"]});
own("rag-eval",{"aitest":["RAGAS: testing RAG answers","DeepEval: pytest-style AI tests"]});
own("recursion",{"dsa":["How recursion works"],"c":["Recursion"],"python":["Recursion"]});
own("reverse-merge",{"dsa":["Reversing and merging lists"]});
own("sd-caching",{"sysdesign":["Caching patterns"],"fullstack":["Caching"],"ai":["Caching with Redis"]});
own("sd-database",{"sysdesign":["SQL schema design and indexes"],"sql":["Indexes and query plans"],"placement":["Indexing"]});
own("sd-queues",{"sysdesign":["Message queues and pub/sub"],"ai":["Queues and background jobs"]});
own("sd-scaling",{"sysdesign":["Vertical vs horizontal scaling","Load balancers"],"devops":["Load balancers and proxies","Scaling and health checks"],"cloud":["Load balancing and auto scaling"]});
own("sd-url-shortener",{"sysdesign":["Design a URL shortener"],"placement":["System design basics"],"fullstack":["System design basics"],"aitest":["System design basics for test engineers"]});
own("segment-tree",{"dsa":["Segment trees and Fenwick trees"]});
own("simple-sorts",{"dsa":["Bubble, selection, insertion sort"],"c":["Sorting and searching"]});
own("sliding-window",{"dsa":["Sliding window"]});
own("space-complexity",{"dsa":["Space complexity"]});
own("sql-joins",{"sql":["INNER JOIN","LEFT and RIGHT JOIN","FULL OUTER and CROSS JOIN"],"data":["JOINs"],"ds":["Joins"]});
own("stack",{"dsa":["Stacks"],"c":["Stacks and queues"],"cpp":["stack, queue, priority_queue","Linked lists, stacks, queues"],"java":["Linked lists, stacks, queues"]});
own("string-patterns",{"dsa":["String basics and patterns"]});
own("subsets",{"dsa":["Recursion patterns"]});
own("test-agents",{"aitest":["Playwright test agents: planner, generator, healer","Self-healing locators"]});
own("top-k",{"dsa":["Top-K problems"]});
own("topo-sort",{"dsa":["Topological sort"]});
own("traversals",{"dsa":["Traversals"]});
own("tree-height",{"dsa":["Height, diameter and paths"]});
own("tries",{"dsa":["Tries"]});
own("two-pointers",{"dsa":["Two pointers"],"cpp":["Arrays, strings, two pointers"]});
own("union-find",{"dsa":["Disjoint set union"]});
own("what-is-dsa",{"dsa":["What DSA is and why companies test it"]});
// END lessons
})();
