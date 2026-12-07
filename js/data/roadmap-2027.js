// Roadmap upgrade (Dec 2026): deeper Python, Data Analyst, SQL, Data Science, AI and Cloud courses,
// two new courses (Data Engineering, Customer-facing engineering) and three new job programs
// (Data Engineer, AI Engineer, Forward Deployed Engineer). Topic ideas came from public roadmaps and
// official docs; every line here is written in our own words. Old topics are never renamed, so
// everyone's ticks stay. New levels are added at the end of a course where possible, so program
// level numbers keep working; where a level is put in the middle, the programs below are updated.
// A topic is written as ["Name","what it is","question 1","question 2",...] (questions = practice).
(()=>{
const D="–";
// Add a module to level li (0-based) of course k. at = position inside the level (default: last).
const addMod=(k,li,m,at)=>{const L=SYL[k].levels[li],mod={name:m.name,course:m.course,topics:m.topics.map(t=>t[0]+"|"+t[1])};
 if(at==null)L.modules.push(mod);else L.modules.splice(at,0,mod);
 const Q=(QBANK[k]=QBANK[k]||{full:[],prog:[],tasks:[],topics:{}}).topics;m.topics.forEach(t=>{Q[t[0]]=t.slice(2)});};
// Add topics to an existing module (by name) of course k.
const addTopics=(k,mname,ts)=>{const m=SYL[k].levels.flatMap(L=>L.modules).find(x=>x.name===mname);
 if(!m)throw new Error("no module "+k+" › "+mname);ts.forEach(t=>{m.topics.push(t[0]+"|"+t[1]);QBANK[k].topics[t[0]]=t.slice(2)});};
// Add a level at position at (0-based; default: last). Modules are added with addMod.
const addLevel=(k,L,mods,at)=>{const lv={name:L.name,days:"",goal:L.goal,modules:[]};
 const ls=SYL[k].levels,i=at==null?ls.length:at;ls.splice(i,0,lv);mods.forEach(m=>addMod(k,i,m));return i;};
// Set the days of every level of a course: n = list of day counts, one per level.
const setDays=(k,n)=>{let d=1;SYL[k].levels.forEach((L,i)=>{L.days=n[i]===1?"Day "+d:"Days "+d+D+(d+n[i]-1);d+=n[i]});SYL[k].days=d-1;};

// ===================== Python: Advanced Python and the library map (new level 6) =====================
addLevel("python",{name:"Advanced Python and libraries",goal:"Write Python like a professional and know which library to reach for."},[
 {name:"Advanced Python",course:["The Python Tutorial (official, free)","https://docs.python.org/3/tutorial/"],topics:[
  ["Operators, type casting and truthiness","Arithmetic, comparison and logic; int(), float(), str(); what counts as True.","What does int(\"7\") + float(\"2.5\") give, and why?","Which values are 'falsy' in Python? Name five.","What is the difference between == and is?"],
  ["Lambda, *args and **kwargs","Small unnamed functions and functions that take any number of inputs.","Write a lambda that returns the square of a number, and use it with sorted() on a list of tuples.","What do *args and **kwargs collect inside a function?"],
  ["map, filter and reduce","Applying a function to every item, keeping some items, or folding a list into one value.","Rewrite map(lambda x: x*2, nums) as a list comprehension.","Use functools.reduce to multiply all numbers in a list."],
  ["Iterators and generators","Values produced one at a time with yield, so big data does not fill memory.","What is the difference between a list and a generator in memory use?","Write a generator that yields the lines of a large file one by one."],
  ["Context managers","The with statement: open, use and always close files, locks and connections.","Why is with open(...) as f safer than f = open(...)?","Write a small context manager that prints how long a block took."],
  ["Debugging and logging","Breakpoints, pdb and the logging module instead of print.","Name the five standard logging levels in order.","How do you pause a running script and look at variables with pdb or breakpoint()?"],
  ["Inheritance and polymorphism","A child class reuses a parent class; one method name works for many types.","Give an example where two classes share a method name but behave differently.","What does super().__init__() do?"],
  ["Encapsulation and abstraction","Hiding inner details and exposing a clean interface; abstract base classes.","What does a leading underscore in an attribute name signal?","Why would you use abc.ABC and @abstractmethod?"],
  ["Magic (dunder) methods","__init__, __repr__, __len__, __eq__ and friends that make your classes feel built-in.","What is the difference between __str__ and __repr__?","Which method makes len(obj) work?"],
  ["Decorators","Functions that wrap other functions to add timing, retries or checks.","Write a decorator that retries a function 3 times if it raises an error.","Why should a decorator use functools.wraps?"],
  ["Recursion","A function that calls itself, with a base case to stop.","Write a recursive function for factorial and name its base case.","What happens if a recursive function has no base case?"],
  ["Type hints","Writing the expected types (def f(x: int) -> str) so editors and tools catch mistakes.","Do type hints change how Python runs your code?","Add type hints to a function that takes a list of names and returns a dict of name lengths."],
  ["Dataclasses and enums","Short classes for holding data, and named constants.","What does @dataclass write for you automatically?","When would you use an Enum instead of plain strings?"],
  ["Threads, processes and async","Running work at the same time: threading, multiprocessing and asyncio.","Which is better for many slow web requests: threads/async or processes? Why?","What is the GIL, in one sentence?"]]},
 {name:"Python library map",course:["Kaggle Learn: free short courses","https://www.kaggle.com/learn"],topics:[
  ["Libraries for data: NumPy, pandas, SciPy, statsmodels","Which one to use for arrays, tables, science maths and statistical models.","Which library would you use for a t-test with a full statistics summary?","What is NumPy better at than plain Python lists?"],
  ["Libraries for charts: matplotlib, seaborn, Plotly","Static charts, statistical charts and interactive charts.","When would you pick Plotly over matplotlib?","Which seaborn chart shows the relationship between every pair of columns?"],
  ["Libraries for ML: scikit-learn, XGBoost, joblib","Classical models, boosted trees, and saving a trained model to a file.","How do you save and load a trained scikit-learn model?","Why is XGBoost popular for table data?"],
  ["Libraries for deep learning: PyTorch, TensorFlow, Keras","Neural network frameworks and when each is used.","Which framework is most used in research today?","What is Keras in relation to TensorFlow?"],
  ["Libraries for AI apps: Hugging Face, LLM SDKs, FastAPI","Open models and datasets, official model SDKs, and serving an API.","What does the Hugging Face transformers library give you?","Why put an AI model behind a FastAPI endpoint?"],
  ["Packaging your own project","pyproject.toml, requirements files and installing your code as a package.","What is the difference between requirements.txt and pyproject.toml?","How do you install your own project in editable mode?"]]}]);
setDays("python",[12,10,15,9,9,20]);

// ===================== SQL: more query tools + interview patterns (new level 5) =====================
addMod("sql",1,{name:"More query tools",course:["SQLBolt interactive lessons (free)","https://sqlbolt.com"],topics:[
 ["FULL OUTER and CROSS JOIN","Keep rows from both sides, or pair every row with every row.","When would you use a FULL OUTER JOIN?","How many rows does a CROSS JOIN of a 10-row and a 5-row table give?"],
 ["String, date and number functions","UPPER, TRIM, SUBSTRING, date parts and ROUND.","Write SQL to get the month from an order_date column.","How do you remove spaces at both ends of a text value?"],
 ["NULL handling: COALESCE and NULLIF","Replacing missing values and avoiding divide-by-zero.","What does COALESCE(phone, 'unknown') return when phone is NULL?","Why does WHERE x = NULL never match? What should you write?"],
 ["EXISTS and correlated subqueries","A subquery that runs for each outer row, and a fast yes/no check.","Write a query to list customers who have at least one order, using EXISTS.","What is a correlated subquery?"],
 ["UNION ALL vs UNION","Stacking results with or without removing duplicates.","Which is faster, UNION or UNION ALL? Why?","What must be true about the columns of two queries you UNION?"]]});
addLevel("sql",{name:"SQL patterns and interview practice",goal:"Solve the SQL questions that come up again and again in tests and interviews."},[
 {name:"Interview patterns",course:["LeetCode Top SQL 50 (free)","https://leetcode.com/studyplan/top-sql-50/"],topics:[
  ["Find duplicate rows","GROUP BY with HAVING COUNT(*) > 1, and ROW_NUMBER to keep one copy.",["Duplicate emails","https://leetcode.com/problems/duplicate-emails/"],"Write SQL that deletes duplicate customers but keeps the lowest id."],
  ["Top N per group","The best 3 rows in each group with a window function.","Write SQL for the top 3 salaries in each department.",["Department top three salaries","https://leetcode.com/problems/department-top-three-salaries/"]],
  ["Nth highest value","The second or Nth highest salary, with and without LIMIT/OFFSET.",["Second highest salary","https://leetcode.com/problems/second-highest-salary/"],"What should your query return if there is no second highest salary?"],
  ["ROW_NUMBER vs RANK vs DENSE_RANK","How each one numbers ties.","Three people tie for first place. What do RANK and DENSE_RANK give the next person?","When is ROW_NUMBER the right choice?"],
  ["LAG and LEAD","Looking at the previous or next row.","Write SQL to show each day's sales and the change from the day before.",["Rising temperature","https://leetcode.com/problems/rising-temperature/"]],
  ["Running totals and moving averages","SUM() OVER and AVG() OVER with a window frame.","Write SQL for a 7-day moving average of daily sales.","What does ROWS BETWEEN 6 PRECEDING AND CURRENT ROW mean?"],
  ["Month-on-month and year-on-year growth","Comparing a period with the one before.","Write SQL for month-on-month revenue growth in percent.","Why do you need NULLIF when dividing by last month's revenue?"],
  ["Conditional aggregation","SUM(CASE WHEN ...) to turn rows into columns.","Write SQL that counts delivered, cancelled and returned orders per region in one row each.","How is conditional aggregation like a pivot table?"],
  ["Cohort and retention queries","Grouping users by signup month and tracking how many come back.","Write SQL for the share of users who ordered again within 30 days of signup.","What is a cohort, in one sentence?"],
  ["Recursive CTEs","A CTE that calls itself, for hierarchies and number series.","Write a recursive CTE that lists an employee's chain of managers.","What stops a recursive CTE from running forever?"],
  ["Gaps and islands","Finding streaks and missing runs in dated data.","How would you find the longest streak of consecutive login days per user?",["Consecutive numbers","https://leetcode.com/problems/consecutive-numbers/"]],
  ["Reading a query plan","EXPLAIN, indexes and why a query is slow.","What does EXPLAIN show you?","Name two reasons a query might not use an index."]]}]);
setDays("sql",[7,12,7,8,14]);

// ===================== Cloud: networking and security in depth =====================
addMod("cloud",3,{name:"Networking and security in depth",course:["How Amazon VPC works (AWS docs)","https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html"],topics:[
 ["Subnets and route tables","Public and private subnets and where their traffic goes.","What makes a subnet 'public' in AWS?","What does a route table decide?"],
 ["NAT gateway and private subnets","Letting private servers reach the internet without being reachable.","Why put a database in a private subnet?","What does a NAT gateway do, and what does it cost you?"],
 ["DNS in the cloud","Route 53 and friends: names, records and health checks.","What is the difference between an A record and a CNAME?","How can DNS help you fail over to a backup region?"],
 ["Block, file and object storage","EBS, EFS and S3: which storage for which job.","Where would you keep 10 million user photos? Why?","Which storage acts like a hard disk attached to one server?"],
 ["Least privilege access","Give every user and service only the permissions it needs.","What is wrong with giving an app full admin access?","How would you find unused permissions in an account?"],
 ["Workload identity","Services get short-lived roles instead of stored passwords or keys.","Why is an IAM role for an EC2 server safer than putting access keys on it?","What is a short-lived credential?"],
 ["Encryption and key management","Encrypting data at rest and in transit; KMS keys.","What is the difference between encryption at rest and in transit?","Who should be allowed to use a KMS key?"],
 ["Disaster recovery: RPO and RTO","How much data you can lose and how fast you must be back.","Explain RPO and RTO with a bank example.","Name two disaster recovery strategies from cheapest to fastest."],
 ["Observability: logs, metrics and traces","Seeing what your system does and finding problems fast.","What is the difference between a log, a metric and a trace?","Give one alert you would set on a web app."]]});
setDays("cloud",[8,22,12,20,8]);

// ===================== Data Analyst: deeper Excel, stats, SQL, pandas, analysis methods, BI, project lab =====================
addMod("data",0,{name:"Excel power tools",course:["Power Query documentation (Microsoft, free)","https://learn.microsoft.com/en-us/power-query/"],topics:[
 ["XLOOKUP","The modern lookup: any direction, exact match by default, a value if not found.","Write an XLOOKUP that finds a product's price and shows 'Not found' if missing.","Name two things XLOOKUP does that VLOOKUP cannot."],
 ["INDEX and MATCH","The classic two-way lookup that still works in every Excel version.","Write INDEX/MATCH to find the sales of a given region and month.","Why was INDEX/MATCH preferred over VLOOKUP before XLOOKUP?"],
 ["SUMIFS and COUNTIFS","Totals and counts with one or more conditions.","Write SUMIFS for total sales of 'Laptop' in 'South' in 2026.","How is COUNTIFS different from COUNTIF?"],
 ["IF, IFS and IFERROR","Decisions inside a cell, and clean results when a formula fails.","Write a formula that grades scores: 90+ A, 75+ B, else C.","Why wrap a lookup in IFERROR?"],
 ["FILTER, SORT and UNIQUE","Dynamic array formulas that spill results into many cells.","Write a formula that lists unique cities from a column, sorted A to Z.","What is a '#SPILL!' error and how do you fix it?"],
 ["Text and date functions","LEFT, MID, TEXTSPLIT, TRIM, DATEDIF, EOMONTH and friends.","Split 'Asha Kumar (IN)' into first name, last name and country code.","Write a formula for the last day of the month of a date."],
 ["Data validation","Drop-down lists and rules that stop wrong entries.","How do you make a drop-down list of departments in a cell?","Why is data validation better than fixing mistakes later?"],
 ["Power Query","Load, clean and combine data with repeatable steps instead of manual work.","Name three cleaning steps you can do in Power Query.","Why is a Power Query refresh better than copy-paste each month?"],
 ["Power Pivot and the data model","Relate several tables inside Excel and build measures.","What is a relationship between two tables?","When do you need the data model instead of one big sheet?"],
 ["Slicers and interactive reports","Clickable filters for pivot tables and charts.","How do you connect one slicer to two pivot tables?","What makes an Excel dashboard easy for a manager to use?"]]});
addMod("data",1,{name:"Testing ideas with statistics",course:["Khan Academy statistics (free)","https://www.khanacademy.org/math/statistics-probability"],topics:[
 ["Random variables","A number that comes from chance, like the number of orders tomorrow.","What is the difference between a discrete and a continuous random variable?","Give one business example of each."],
 ["Type I and Type II errors","False alarms and missed effects in a test.","Explain a Type I error with a fraud-alert example.","Which error is worse in a medical test, and why?"],
 ["z-test and t-test","Comparing means when you know or estimate the spread.","When would you use a t-test instead of a z-test?","Two stores have average bills of 520 and 560. What do you need to know before calling the difference real?"],
 ["Chi-square test","Testing whether two categories are related.","Which test checks if gender and product choice are related?","What does a small p-value mean in a chi-square test?"],
 ["ANOVA","Comparing the means of three or more groups at once.","Why not run many t-tests instead of one ANOVA?","ANOVA says the groups differ. What do you do next?"],
 ["Central limit theorem","Why averages of samples follow a bell curve.","Explain the central limit theorem to a manager in two sentences.","Why does it matter for A/B tests?"]]});
addMod("data",2,{name:"SQL for analysts",course:["DataLemur SQL interview questions (free)","https://datalemur.com/sql-interview-questions"],topics:[
 ["CASE WHEN for analysts","Making groups and flags inside a query.","Write SQL that labels orders above 5000 as 'big' and others as 'small'.","How do you count each label in the same query?"],
 ["Date functions for reports","Grouping by day, week and month; date differences.","Write SQL for total sales per month for the last 12 months.","How do you find the number of days between signup and first order?"],
 ["COALESCE and NULLIF in reports","Clean blanks and safe division.","Why can AVG give a different answer than SUM/COUNT(*) when there are NULLs?","Write a safe conversion rate: orders divided by visits."],
 ["Self joins and UNION in reports","Comparing rows in one table and stacking results.","Write a self join to list employees with their manager's name.","When would you UNION two monthly tables?"],
 ["EXISTS and NOT EXISTS","Finding customers with or without some activity.","List customers who never ordered, using NOT EXISTS.","Why can NOT IN give a surprising result when the list has a NULL?"],
 ["Query speed for analysts","Filter early, select only needed columns, and use indexes.","Why is SELECT * a bad habit on big tables?","Name two ways to make a slow report query faster."]]});
addMod("data",3,{name:"pandas toolkit",course:["pandas user guide (free)","https://pandas.pydata.org/docs/user_guide/index.html"],topics:[
 ["Reading Excel, JSON and SQL into pandas","read_excel, read_json, read_sql and their useful options.","How do you read only one sheet of an Excel file?","Write pandas code to load the result of a SQL query."],
 ["Exploring a DataFrame","head, info, describe, value_counts and nunique.","Which method shows column types and missing counts?","How do you find the 5 most common cities?"],
 ["Text and date columns in pandas",".str and .dt tools for cleaning text and dates.","Convert a text column to dates and extract the month name.","Remove extra spaces and fix capitals in a name column."],
 ["Reshaping: melt, pivot_table and crosstab","Turning wide tables long and long tables wide.","When would you use melt?","Write a pivot_table of total sales by region and month."],
 ["Exporting reports","Writing clean Excel and CSV files, with several sheets.","How do you write two DataFrames to two sheets of one Excel file?","Why set index=False when saving?"],
 ["Outliers with IQR and z-score","Finding unusual values and deciding what to do.","Write pandas code to flag values outside 1.5 times the IQR.","Should you always delete outliers? Explain."]]});
addLevel("data",{name:"Analysis methods and business metrics",goal:"Know which analysis answers which business question, and the numbers managers track."},[
 {name:"Analysis methods",course:["Kaggle Learn: Data Visualization (free)","https://www.kaggle.com/learn/data-visualization"],topics:[
  ["Data profiling","A quick health check: rows, types, blanks, duplicates and ranges.","List five things you check when you open a new dataset.","Why profile data before building any chart?"],
  ["EDA: one, two and many columns","Univariate, bivariate and multivariate analysis.","Which chart would you use to see the spread of one number column?","How do you check the relationship between two number columns?"],
  ["Trend and seasonality","Is it growing, and does it repeat every week or year?","How do you tell a real trend from a seasonal bump?","Why compare this Diwali with last Diwali, not with last month?"],
  ["Cohort analysis","Following groups of users who started in the same month.","What question does a cohort table answer?","Read a cohort table: what does a falling diagonal mean?"],
  ["Funnel analysis","Where people drop off between steps, like visit to cart to payment.","A funnel goes 10,000 visits, 2,000 carts, 400 payments. Where is the biggest drop?","Name two ideas to test for the worst step."],
  ["Customer segmentation and RFM","Grouping customers by recency, frequency and money spent.","What do R, F and M stand for?","How would you treat a customer with high M but low R?"],
  ["Retention and churn analysis","Who stays, who leaves and why.","How do you calculate a monthly churn rate?","Name three signs that a customer may leave soon."],
  ["Root cause analysis","Breaking a drop in a number into its parts to find the cause.","Sales fell 15% last week. List the first five things you would check.","What is a 'five whys' exercise?"]]},
 {name:"Business metrics",course:["roadmap.sh: Data Analyst roadmap (free)","https://roadmap.sh/data-analyst"],topics:[
  ["KPIs and metric trees","Picking the few numbers that matter and how they connect.","What makes a good KPI? Give three rules.","Draw a metric tree for monthly revenue."],
  ["Revenue metrics: AOV, CLV and ROI","Average order value, customer lifetime value and return on investment.","How do you calculate average order value?","A campaign cost 2 lakh and brought 5 lakh profit. What is the ROI?"],
  ["Growth: month-on-month and year-on-year","Comparing a period with the one before, fairly.","Revenue was 80 last month and 92 this month. What is the MoM growth?","When is YoY better than MoM?"],
  ["Acquisition: conversion rate and CAC","How many visitors buy, and what each new customer costs.","How do you calculate customer acquisition cost?","Why compare CAC with CLV?"],
  ["Cross-sell and upsell","Selling more to customers you already have.","What is the difference between cross-sell and upsell?","Which data helps you find good cross-sell pairs?"],
  ["Analytics by team: product, marketing, sales, operations","The questions each team asks and the numbers they watch.","Name two metrics a product team watches and two a sales team watches.","What would an operations analyst track in a delivery company?"],
  ["Framing the business question","Turning a vague ask into a clear question you can answer with data.","A manager says 'Why are sales bad?'. Write three sharper questions.","What should you agree on before you start an analysis?"],
  ["Requirements and stakeholders","Who needs the result, what decision it supports, and by when.","List four questions to ask a stakeholder before building a dashboard.","How do you handle two stakeholders who want different numbers?"]]}],4);
addMod("data",5,{name:"Power BI and Tableau deeper",course:["Tableau free training videos","https://www.tableau.com/learn/training"],topics:[
 ["Power Query editor in Power BI","Shaping data before it reaches the model.","Name three steps you would apply to messy sales data in Power Query.","Where can you see and undo each applied step?"],
 ["Relationships and star schema","Fact tables, dimension tables and one-to-many links.","What is a fact table and what is a dimension table?","Why is a star schema easier for Power BI than one huge table?"],
 ["Row context and filter context","How DAX decides which rows a formula sees.","Explain filter context with a slicer example.","Why does CALCULATE matter so much in DAX?"],
 ["Calculated columns vs measures","When a value is stored per row and when it is calculated on the fly.","Should total sales be a column or a measure? Why?","Which one uses more memory?"],
 ["Refresh and the Power BI Service","Publishing, scheduled refresh and sharing safely.","How do you refresh a report every morning automatically?","What is row-level security?"],
 ["Tableau Public basics","Free Tableau for public dashboards and a portfolio.","What is the difference between a sheet, a dashboard and a story in Tableau?","Why should you never upload private company data to Tableau Public?"],
 ["Choosing the right chart","Bar, line, scatter, map or table: match the chart to the question.","Which chart shows change over time best?","Why are pie charts with ten slices a bad idea?"]]});
addMod("data",6,{name:"Modern analytics work",course:["dbt Learn (free courses)","https://www.getdbt.com/dbt-learn"],topics:[
 ["Analytics engineering with dbt","Writing tested SQL models that build clean tables for everyone.","What problem does dbt solve for analysts?","What is a dbt test?"],
 ["Using AI assistants for analysis safely","Let AI draft SQL and summaries, but check every number.","Name two ways an AI tool can give a wrong analysis.","What data should never be pasted into a public AI tool?"]]});
addLevel("data",{name:"Project lab and revision sprint",goal:"Finish real projects with public data, then revise everything in seven focused days."},[
 {name:"Project lab: 10 analysis projects",course:["Kaggle datasets (free)","https://www.kaggle.com/datasets"],topics:[
  ["Project: Superstore sales and profit","Build: find which regions, categories and discounts lose money. Measure: profit by segment. Present: a one-page dashboard.","Which three charts best show where profit is lost?","What recommendation would you give if discounts above 20% always lose money?"],
  ["Project: telecom customer churn","Build: compare customers who left with those who stayed. Measure: churn rate by plan and tenure. Present: top 3 reasons and actions.","Which features would you compare first for churn?","How would you show churn by tenure group?"],
  ["Project: HR attrition","Build: find who leaves and when. Measure: attrition by department, salary band and overtime. Present: a manager summary.","Which statistical test checks if overtime and leaving are related?","How do you present sensitive HR results responsibly?"],
  ["Project: airline passenger satisfaction","Build: find which services drive satisfaction. Measure: satisfaction rate by class and delay. Present: what to fix first.","How would you rank services by their link to satisfaction?","How do delays affect satisfaction in your data?"],
  ["Project: Netflix titles","Build: explore titles by country, year, genre and rating. Measure: growth of content types. Present: an interactive dashboard.","How do you split a column that holds several genres in one cell?","What trend did you find in movies vs TV shows?"],
  ["Project: product review sentiment","Build: score reviews as positive or negative and link them to ratings. Measure: share of negative reviews per product. Present: top complaints.","How would you find the most common words in negative reviews?","Why can star ratings and review text disagree?"],
  ["Project: air quality in Indian cities","Build: PM2.5 and PM10 trends by city and season from public government data. Measure: days above safe limits. Present: a city ranking.","Which months are worst for air quality in your data, and why?","How do you handle missing readings from a station?"],
  ["Project: EV adoption in India","Build: electric vehicle share by state and year from public registration data. Measure: growth rate and leaders vs laggards. Present: a state map.","How do you calculate the EV share of new registrations?","Which states grew fastest, and what might explain it?"],
  ["Project: UPI digital payments","Build: monthly UPI volume and value trends from published statistics. Measure: MoM and YoY growth and average ticket size. Present: a trend report.","How do you calculate average transaction value from volume and value?","What would you add to flag unusual months?"],
  ["Project: AI job market","Build: analyse public job posting data for AI roles by skill, city and experience. Measure: most asked skills and salary ranges. Present: advice for freshers.","How do you count skills that appear inside free text?","How would you avoid drawing big conclusions from a small sample?"]]},
 {name:"7-day revision sprint",course:["India's open government data (free)","https://www.data.gov.in/"],topics:[
  ["Sprint day 1: Excel sales dashboard","Formulas, lookups, a pivot table and a one-page dashboard in one day.","List the five formulas you used and why.","What did your dashboard show first, and why?"],
  ["Sprint day 2: 20 SQL queries","From SELECT to window functions on one practice database.","Which of your 20 queries was hardest? Explain it.","Rewrite one subquery as a CTE."],
  ["Sprint day 3: Python analysis notebook","Load, clean, group and chart a dataset in pandas.","List every cleaning step in your notebook.","Which chart told the clearest story?"],
  ["Sprint day 4: statistics and EDA report","Summary numbers, outliers, correlation and five written insights.","Write one insight with its number and what action it suggests.","Which outlier did you keep, and why?"],
  ["Sprint day 5: Power BI dashboard","Model, DAX measures and an interactive report.","Name the measures you wrote.","How did you make the report easy to filter?"],
  ["Sprint day 6: capstone analysis","One business problem, five questions, SQL plus Python plus a dashboard.","Write your business problem in one sentence.","What would you do next with one more week?"],
  ["Sprint day 7: portfolio and interview","GitHub README, a two-minute project story and common interview questions.","Tell your capstone story in under two minutes.","What makes a data project README easy to read?"]]}]);
setDays("data",[18,13,18,20,18,16,12,25]);

// ===================== Data Science: preprocessing, more algorithms, evaluation in depth, ML engineering, project lab =====================
addMod("ds",3,{name:"Data preprocessing and feature engineering",course:["Kaggle Learn: Feature Engineering (free)","https://www.kaggle.com/learn/feature-engineering"],topics:[
 ["Fixing types and duplicates","Numbers stored as text, mixed date formats and repeated rows.","Write pandas code to turn '1,200.50' and 'Rs. 300' into numbers.","How do you decide which duplicate row to keep?"],
 ["Imputing missing values","Mean, median, most frequent, KNN and model-based filling, and when to add a 'was missing' flag.","When is median better than mean for filling gaps?","Why can a 'was missing' column help a model?"],
 ["Outlier treatment","IQR, z-score, capping and transforming instead of deleting.","What is capping (winsorising)?","Give one case where an outlier is the most important row."],
 ["Encoding categories","One-hot, ordinal, frequency and target encoding.","When is ordinal encoding right and when is it wrong?","Why must target encoding be fitted only on training folds?"],
 ["Scaling and transforms","Standard, min-max, robust and max-abs scaling; log and power transforms.","Which models need scaled features, and which do not?","Why does a log transform help a skewed price column?"],
 ["Binning","Turning a number into ranges, like age groups.","When can binning help, and what information does it lose?","What is the difference between equal-width and equal-count bins?"],
 ["Date and time features","Day of week, month, holidays, time since an event.","List five features you can make from an order timestamp.","Why can a 'days since last order' feature be powerful?"],
 ["Text features with TF-IDF","Turning words into numbers that a model can use.","What does TF-IDF give a high score to?","Why remove very common words?"],
 ["Rare categories","Grouping very rare values into 'Other' so models do not overfit.","Why can a category that appears twice hurt a model?","How do you pick the cut-off for 'rare'?"],
 ["Interaction and polynomial features","Products and ratios of columns, and squared terms.","Give an example where a ratio feature beats the two raw columns.","What is the risk of adding many polynomial features?"],
 ["Group and rolling features","Averages per customer, last-7-day totals and other window features.","Write pandas code for each customer's average order value.","Why must rolling features only use past data?"],
 ["Pipelines and ColumnTransformer","One object that cleans, encodes, scales and trains, the same way every time.","Why put preprocessing inside a pipeline?","Write a ColumnTransformer for two number columns and one text-category column."],
 ["Data leakage","When information from the answer or the future sneaks into training.","Give two real examples of data leakage.","Why must you split data before fitting a scaler?"],
 ["Feature selection methods","Filter, wrapper and embedded ways to keep useful columns.","What is the difference between filter and wrapper methods?","How does Lasso do feature selection?"]]},1);
addMod("ds",4,{name:"More algorithms",course:["scikit-learn: supervised learning guide","https://scikit-learn.org/stable/supervised_learning.html"],topics:[
 ["K-nearest neighbours","Predict from the most similar rows.","Why must you scale features before KNN?","What happens when k is too small or too big?"],
 ["Support vector machines and the kernel trick","The widest margin between classes, and curved boundaries with kernels.","Explain the kernel trick in simple words.","What do C and gamma control in an RBF SVM?"],
 ["Naive Bayes","A fast probability model, often used for text.","Why is it called 'naive'?","Why does Naive Bayes work well for spam filtering?"],
 ["Regression family: polynomial, Ridge, Lasso and Elastic Net","Curved fits and penalties that stop overfitting.","What is the difference between Ridge and Lasso?","When would you choose Elastic Net?"],
 ["Tree, forest and boosting regressors","Predicting numbers with trees and ensembles.","Why can a single decision tree regressor overfit?","How does gradient boosting improve step by step?"],
 ["SVR and KNN regression","Support vector and nearest-neighbour models for numbers.","What does epsilon mean in SVR?","When can KNN regression be a good baseline?"],
 ["Imbalanced data","When the rare class is the important one: resampling, class weights, SMOTE.","Why is 99% accuracy useless for fraud detection?","Should you resample before or after splitting? Why?"],
 ["Explaining models with SHAP","Which features pushed a prediction up or down.","What does a SHAP value tell you about one prediction?","Why explain a loan model to a customer?"],
 ["Curse of dimensionality","Why many columns make distance and density break down.","Why does KNN get worse with hundreds of noisy features?","Name two ways to fight the curse of dimensionality."],
 ["Bagging vs boosting","Many independent models voting, or models fixing each other's mistakes.","Is a random forest bagging or boosting?","Which one is more likely to overfit noisy data?"]]});
addMod("ds",4,{name:"More unsupervised learning",course:["scikit-learn: clustering guide","https://scikit-learn.org/stable/modules/clustering.html"],topics:[
 ["Hierarchical clustering","Building a tree of clusters and reading a dendrogram.","How do you choose the number of clusters from a dendrogram?","What changes when you switch between single, complete and Ward linkage?"],
 ["DBSCAN","Clusters of any shape, with noise points marked.","What do eps and min_samples mean?","When does DBSCAN beat k-means?"],
 ["t-SNE and UMAP","Drawing high-dimensional data in 2-D.","Why should you not read distances between far clusters in a t-SNE plot?","What is one advantage of UMAP over t-SNE?"],
 ["Choosing an unsupervised method","k-means, hierarchical, DBSCAN, PCA or UMAP: which for which job.","Your clusters are long and curved. Which method would you try?","Which method would you use to compress 100 columns to 10?"],
 ["Recommender systems","Content-based and collaborative filtering.","What is the cold-start problem?","How is collaborative filtering different from content-based filtering?"],
 ["Market basket analysis (Apriori)","Finding items bought together: support, confidence and lift.","What does a lift above 1 mean?","Give a shop example of an association rule."]]});
addMod("ds",4,{name:"Model evaluation in depth",course:["scikit-learn: metrics and scoring guide","https://scikit-learn.org/stable/modules/model_evaluation.html"],topics:[
 ["Baselines first","A dumb model to beat before you trust a smart one.","What baseline would you use for a regression problem?","Why is beating the baseline more important than a high score?"],
 ["Stratified, group and time-series splits","Choosing a split that matches how the model will be used.","Why must you never shuffle time-series data before splitting?","When do you need group k-fold?"],
 ["Nested cross-validation","Tuning and scoring without fooling yourself.","Why does tuning on the same folds you report give a too-good score?","When is nested CV worth the extra time?"],
 ["Learning and validation curves","Do I need more data, or a simpler or bigger model?","What does a learning curve with a big train-test gap tell you?","What does a validation curve plot?"],
 ["Regression metrics in depth","MAE, RMSE, R-squared, adjusted R-squared, MAPE and residual plots.","When is MAE better than RMSE?","Why can MAPE mislead when real values are close to zero?"],
 ["F-beta and precision-recall curves","Weighting recall or precision more, and curves for rare classes.","When would you use F2 instead of F1?","Why is a PR curve better than ROC for very rare positives?"],
 ["Choosing the decision threshold","Moving the 0.5 cut-off to match business costs.","A missed fraud costs 50 times a false alarm. Which way do you move the threshold?","How do you pick a threshold from a cost table?"],
 ["Log loss, Brier score and calibration","Are the predicted probabilities trustworthy?","What does a calibration curve show?","Why do probabilities matter for credit risk?"],
 ["Multi-class and multi-label metrics","Macro, micro and weighted averages.","What is the difference between macro and micro F1?","What is a multi-label problem? Give an example."],
 ["Clustering metrics","Elbow, silhouette, Davies-Bouldin and comparing with known labels.","What does a silhouette score near 0 mean?","Why can the silhouette score prefer round clusters?"],
 ["Ranking metrics","precision@k, recall@k, MRR and NDCG for search and recommendations.","What does MRR measure?","Why does NDCG reward relevant items near the top?"],
 ["Forecast evaluation","MASE and walk-forward validation for time series.","What is walk-forward validation?","Why compare a forecast with a naive 'same as last week' forecast?"],
 ["Comparing models with statistics","Confidence intervals, McNemar and permutation tests.","Model A scores 0.86 and B scores 0.87. How do you know if B is really better?","What does a bootstrap confidence interval for accuracy tell you?"],
 ["Error analysis, slices and fairness","Reading your mistakes, checking groups and drift.","How do you find the group of rows where a model fails most?","Name one fairness check across groups."]]});
addTopics("ds","Neural networks",[
 ["Computer vision with OpenCV","Reading, resizing and filtering images, and detecting faces and edges.","Write OpenCV code to read an image, make it grey and save it.","What is the difference between classic OpenCV methods and a CNN?"]]);
addMod("ds",6,{name:"ML engineering practice",course:["Made With ML: MLOps course (free)","https://madewithml.com/courses/mlops/"],topics:[
 ["A prediction API with tests","A POST /predict endpoint that checks its input, plus automated tests.","What should your API return when a required field is missing?","Write two tests for a /predict endpoint."],
 ["CI that blocks bad models","Tests, linting and a minimum score must pass before a model ships.","What checks would you run in CI for an ML project?","Why build the container only when tests pass?"],
 ["Model cards and rollback plans","Writing down what a model is for, its limits, and how to go back.","List five things a model card should contain.","When would you roll back a model?"],
 ["Population stability index (PSI)","A number that says how much input data has shifted.","What does a high PSI tell you?","Which columns would you watch for drift in a loan model?"]]});
addLevel("ds",{name:"ML project lab",goal:"Build 12 end-to-end projects with honest evaluation and a clear write-up."},[
 {name:"ML project lab: 12 projects",course:["Kaggle datasets (free)","https://www.kaggle.com/datasets"],topics:[
  ["Project: credit card fraud detection","Imbalanced classification with PR-AUC, threshold choice and cost.","Why is PR-AUC the right headline metric here?","How did you choose the threshold?"],
  ["Project: customer churn prediction","Predict who will leave and explain why with SHAP.","Which features mattered most, and does that make business sense?","How would the business use your scores?"],
  ["Project: diabetes risk prediction","A health classifier with recall as the key metric and a fairness check.","Why is recall more important than precision here?","How did you check results across age groups?"],
  ["Project: spam filter","Text features with TF-IDF and Naive Bayes or SVM.","Show three emails your model got wrong and explain why.","How would you keep the filter up to date?"],
  ["Project: review sentiment","Classify reviews and compare a classic model with a small transformer.","Was the transformer worth the extra cost?","How did you handle sarcasm or mixed reviews?"],
  ["Project: movie recommender","Collaborative filtering with ranking metrics.","Which ranking metric did you use and why?","How did you handle new users?"],
  ["Project: market basket analysis","Apriori rules on shop transactions, with support, confidence and lift.","Which rule would you show the shop owner first?","Why can high confidence still be a useless rule?"],
  ["Project: house price prediction","Regression with feature engineering, Ridge/Lasso and boosting.","Which metric did you report and why?","What did the residual plot show?"],
  ["Project: sales forecasting","Daily sales forecast with walk-forward validation against a naive baseline.","Did you beat the naive forecast? By how much?","How did holidays affect your errors?"],
  ["Project: customer segmentation","Clustering with RFM features and clear segment names.","How did you choose the number of segments?","What action would you suggest for each segment?"],
  ["Project: image classifier","A small CNN or a pretrained model with transfer learning.","Why does transfer learning help with small image sets?","Which classes got confused, and why?"],
  ["Project: number plate reader","OpenCV to find the plate, then OCR to read it.","Which step failed most often: finding or reading?","How would you test it on night photos?"]]}]);
setDays("ds",[14,14,18,30,50,16,16,24]);

// ===================== AI: new level "AI system design" (before the project labs) + Projects 9 and 10 =====================
addTopics("ai","AI coding assistants",[
 ["Vibe coding: when it helps and when it hurts","Letting AI write most of the code for quick prototypes, and why production code still needs review and tests.","Name two kinds of project where vibe coding is fine and two where it is risky.","What three checks do you run before shipping AI-written code?"]]);
addLevel("ai",{name:"AI system design",goal:"Design AI apps that are accurate, fast, cheap, safe and easy to run in production."},[
 {name:"Retrieval in depth",course:["Hugging Face cookbook: advanced RAG (free)","https://huggingface.co/learn/cookbook/en/advanced_rag"],topics:[
  ["Semantic and parent-child chunking","Splitting by meaning, and searching small chunks but answering with their bigger parent.","Why can fixed-size chunks cut an answer in half?","How does parent-child chunking help answer quality?"],
  ["Parsing PDFs and tables","Getting clean text, headings and tables out of real documents.","Why do tables in PDFs often break RAG answers?","Name two ways to keep table rows together."],
  ["BM25 and hybrid search","Keyword search plus meaning search, combined.","Give a query where keyword search beats embedding search.","How do you merge two ranked lists into one?"],
  ["Reranking","A second, slower model that re-orders the top results.","Why rerank only the top 20 to 50 results?","How do you check that reranking actually helped?"],
  ["Query rewriting and HyDE","Improving the question before searching, or searching with a draft answer.","What is HyDE in one sentence?","When can query rewriting make results worse?"],
  ["Contextual retrieval","Adding a short note about the whole document to each chunk before embedding.","What problem does contextual retrieval fix?","What does it cost you at indexing time?"],
  ["Metadata filters and access control","Filtering by date, team or user rights before the model sees anything.","Why must permission checks happen at retrieval, not in the prompt?","Give two useful metadata fields for company documents."],
  ["Vector indexes: pgvector and HNSW","Storing embeddings in Postgres and searching them fast.","What does an HNSW index trade off?","When is pgvector enough and when do you need a separate vector database?"],
  ["Agentic RAG","An agent that decides when and what to search, and checks its sources.","How is agentic RAG different from a fixed retrieve-then-answer pipeline?","What new risks does it add?"],
  ["GraphRAG and knowledge graphs","Entities and relationships, for questions that join many facts.","Give a question where a knowledge graph beats plain chunk search.","What is the hardest step in building a knowledge graph from text?"],
  ["Retrieval metrics: recall@k, MRR and nDCG","Measuring whether the right passages were found and ranked high.","What does recall@5 measure?","Why measure retrieval separately from the final answer?"]]},
 {name:"LLM inference and cost",course:["vLLM documentation (free)","https://docs.vllm.ai/en/latest/"],topics:[
  ["Reasoning models","Models that think step by step before answering, and when they are worth the cost.","When would you choose a reasoning model over a fast model?","How do reasoning tokens change cost and speed?"],
  ["KV cache","Why the model reuses earlier work while writing each new token.","What does the KV cache store?","Why do long contexts use a lot of GPU memory?"],
  ["Prompt, prefix and semantic caching","Reusing work for repeated prompt starts and for similar questions.","Which part of a prompt should stay the same to benefit from prompt caching?","What can go wrong with a semantic cache?"],
  ["Latency: time to first token and throughput","How fast the first word appears, and how many requests per second you can serve.","Why does streaming improve how fast an app feels?","Which matters more for a chatbot: time to first token or total time?"],
  ["Serving with vLLM","PagedAttention and continuous batching for open models.","What does continuous batching do?","When would you self-host a model instead of using an API?"],
  ["Speculative decoding","A small model drafts, a big model checks, so answers come faster.","Why does speculative decoding not change the answer quality?","When does it give little speed-up?"],
  ["Quantisation and QLoRA","Using 8-bit or 4-bit numbers to run and fine-tune bigger models on smaller GPUs.","What do you lose with 4-bit quantisation?","What is QLoRA?"],
  ["Mixture of experts","Only some parts of the model work on each token.","Why can a mixture-of-experts model be big but still fast?","What is a router in a MoE model?"],
  ["Distillation","Training a small model to copy a big model on one task.","Why would a company distil a model?","What data do you need for distillation?"],
  ["Batch and async jobs","Cheaper batch APIs and job queues for work that can wait.","Give two tasks that should use a batch API.","How do you show a user that a long job is still running?"],
  ["Rate limits and token budgets","Staying inside provider limits and per-user spending caps.","What should your app do when it gets a 429 error?","How would you stop one user from spending your whole monthly budget?"],
  ["GPU vs API cost","When renting GPUs is cheaper than paying per token, and when it is not.","List three hidden costs of self-hosting a model.","At what usage level does self-hosting start to make sense?"]]},
 {name:"Agent design patterns",course:["Building effective agents (Anthropic, free)","https://www.anthropic.com/engineering/building-effective-agents"],topics:[
  ["Workflows vs agents","Fixed steps when you can, free-moving agents only when you must.","Give one task that needs a workflow, not an agent.","Why start with the simplest design that works?"],
  ["Reflection and self-checking","The model reviews its own draft against rules or tests.","When does reflection help, and when does it just add cost?","Give an example of a check that is better done in code than by the model."],
  ["Orchestrator-worker and handoffs","One agent splits the work; others do parts and hand back.","What should a handoff message always contain?","Name one risk of many agents talking to each other."],
  ["Agent skills","Reusable folders of instructions and scripts an agent loads when needed.","Why load a skill only when it is needed?","What would you put in a skill for writing test cases?"],
  ["Context compaction","Summarising old steps so long tasks fit in the context window.","What information must never be lost when compacting?","When should an agent start a fresh context?"],
  ["State, checkpoints and resume","Saving progress so a long task can continue after a crash.","What would you store in a checkpoint?","How do you avoid doing a side effect twice after a resume?"],
  ["Stop conditions and circuit breakers","Step, time and cost limits, and stopping when tools keep failing.","List three stop conditions for an agent.","What is a circuit breaker?"],
  ["Agent-to-agent protocols (A2A)","Standard ways for agents from different systems to talk.","How is A2A different from MCP?","What must you check before trusting a message from another agent?"]]},
 {name:"Backend for AI apps",course:["FastAPI tutorial (free)","https://fastapi.tiangolo.com/tutorial/"],topics:[
  ["REST APIs and HTTP status codes","Methods, paths, JSON and what 200, 400, 401, 404, 429 and 500 mean.","Which status code means 'too many requests'?","What is the difference between 401 and 403?"],
  ["Async and await","Handling many slow model calls without blocking.","Why use async for an endpoint that calls an LLM API?","What happens if you call a slow blocking function inside an async endpoint?"],
  ["Streaming with SSE and WebSockets","Sending words as they are generated.","When would you choose WebSockets over server-sent events?","How do you handle a user who closes the page mid-stream?"],
  ["Authentication with JWT and OAuth 2.0","Proving who the user is and what they may do.","What is inside a JWT, and why must it be signed?","What is the OAuth authorization code flow for, in one sentence?"],
  ["Caching with Redis","Keeping fast copies of results and sessions.","What would you cache in an AI app?","What is a TTL, and why set one?"],
  ["Queues and background jobs","Doing slow work outside the request.","Give an example of AI work that belongs in a background job.","What happens to a job if the worker crashes?"],
  ["Rate limiting","Limiting requests per user or key.","Why rate-limit your own API?","What is a token-bucket limiter?"],
  ["Idempotency keys and retries with backoff","Safe retries that never charge or create twice.","What is an idempotency key?","Why add random jitter to retry delays?"],
  ["Pagination","Returning big lists page by page with cursors.","Why is cursor pagination safer than page numbers for changing data?","How do you fetch all pages from an API safely?"],
  ["Input validation with Pydantic","Checking every request before it reaches the model or database.","What does Pydantic do when a field has the wrong type?","Why validate the model's JSON output too?"],
  ["Multi-tenant design","Many customers on one system without seeing each other's data.","Where must the tenant id be checked?","How do you stop one tenant's heavy use slowing everyone?"]]},
 {name:"Evals, security and release",course:["OWASP Top 10 for LLM applications (free)","https://owasp.org/www-project-top-10-for-large-language-model-applications/"],topics:[
  ["Golden datasets and error analysis","A fixed set of real examples, and reading failures by hand.","How many examples would you start a golden set with, and where do they come from?","Why read 50 failures before writing any new metric?"],
  ["Pairwise and rubric judging","Asking a model judge 'A or B?' or scoring against clear rules.","Why is pairwise judging often more stable than a 1-10 score?","How do you check a model judge agrees with people?"],
  ["Trajectory and tool-call evals","Checking every step an agent took, not only the final answer.","What would you check in an agent's trajectory?","Give an example of a right answer reached the wrong way."],
  ["Synthetic test data and human labels","Generating extra test cases, and having people label the tricky ones.","What is the risk of only using synthetic test data?","Which cases should always go to a human labeller?"],
  ["OpenTelemetry for LLM apps","A standard way to send traces from any app to any tracing tool.","What is a span?","Why use a standard instead of a tool's own format?"],
  ["Indirect prompt injection","Attacks hidden in web pages, emails or files the model reads.","Give an example of indirect prompt injection in a RAG app.","Name two defences that do not rely on the prompt alone."],
  ["Data poisoning","Bad documents or training data planted to change answers.","How could someone poison a company knowledge base?","How would you detect a poisoned document?"],
  ["MCP server trust","Checking what a tool server can do before connecting it.","What would you check before installing a third-party MCP server?","Why should most tools be read-only by default?"],
  ["Red teaming","Attacking your own app on purpose before others do.","List five kinds of attack to try on a support chatbot.","What do you do with each attack that works?"],
  ["Secrets and key rotation","Keeping API keys out of code and changing them regularly.","Where should API keys live instead of the code?","What should you do in the first hour after a key leaks?"],
  ["Prompt and model versioning","Treating prompts and model choices like code, with versions.","Why version prompts?","How do you link a bad answer to the exact prompt version?"],
  ["Eval gates, canary releases and rollbacks","Shipping to a few users first and going back fast if scores drop.","What is a canary release?","Which eval scores would you use as a release gate?"]]}],6);
addMod("ai",8,{name:"Project 9: multi-agent system with audit logs",course:["Building effective agents (Anthropic, free)","https://www.anthropic.com/engineering/building-effective-agents"],topics:[
 ["Multi-agent system: build it","Build: a planner that splits a goal into tasks, two or three worker agents with narrow tools, and a reviewer. Every tool call is written to an append-only log with a hash chain so changes can be detected.","Draw your planner, workers and reviewer, and the messages between them.","How does a hash chain show that a log line was changed?"],
 ["Multi-agent system: measure it","Tasks finished, handoff errors, steps and cost per task, and how often the reviewer sends work back.","Was the multi-agent version better than one agent with the same tools? Show numbers.","Which agent made the most mistakes, and why?"],
 ["Multi-agent system: failure cases","Agents passing wrong context, loops between agents, and a log that can be edited. Keep a single owner for each decision.","How did you stop two agents from looping forever?","What happens if a worker agent is given a poisoned document?"]]},4);
addMod("ai",8,{name:"Project 10: knowledge-graph RAG (GraphRAG)",course:["Microsoft GraphRAG documentation (free)","https://microsoft.github.io/graphrag/"],topics:[
 ["Knowledge-graph RAG: build it","Build: extract people, companies and events and their links from 50 to 200 documents, store them as a graph, and answer questions that join several facts, with sources.","Which entity and relation types did you extract?","How did you merge two names for the same company?"],
 ["Knowledge-graph RAG: measure it","Compare with plain RAG on 20 multi-hop questions: correct answers, sources and cost.","Which questions did the graph answer that plain RAG missed?","What did the graph cost in extra indexing time?"],
 ["Knowledge-graph RAG: failure cases","Wrong or missing relations, duplicate entities and a stale graph after documents change.","How would you update the graph when one document changes?","How do you show the user which facts an answer used?"]]},5);
setDays("ai",[18,11,18,17,18,15,35,20,32]);

// ===================== NEW course: Data Engineering =====================
const ZC="https://github.com/DataTalksClub/data-engineering-zoomcamp";
SYL.de={name:"Data Engineering",short:"Data Engineering",color:"var(--l-de)",days:0,perDay:"2 hr",group:"Careers",branch:["any"],
 forWho:"Students and working people who know some Python and SQL and like building systems more than making charts. Data analysts who want to move into engineering.",
 outcome:["Model data for analytics with fact and dimension tables","Build batch and streaming pipelines that are safe to re-run","Orchestrate, test and monitor pipelines with Airflow and dbt","Work with Spark, Parquet, lakehouse tables and a cloud warehouse"],
 cert:"AWS Data Engineer Associate, Google Professional Data Engineer, Databricks Data Engineer Associate or Microsoft DP-700 (paid exams; free study material)",
 note:"<strong>Analyst, scientist or engineer?</strong> Analysts answer questions, scientists build models, and data engineers build the pipes that bring clean, reliable data to both. Start here after the SQL course and the first levels of the Python course.",
 see:"https://roadmap.sh/data-engineer",levels:[],
 repos:[["DataTalksClub/data-engineering-zoomcamp",ZC,"A free 9-week data engineering course with homework and a project."],["apache/airflow","https://github.com/apache/airflow","The most used open-source pipeline scheduler."],["dbt-labs/jaffle-shop","https://github.com/dbt-labs/jaffle-shop","A small sample project for learning dbt."]],
 next:["Cloud Computing (AWS, Azure, Google Cloud)","Data Science and Machine Learning (feature pipelines)","DevOps & Cloud (infrastructure as code)"]};
QBANK.de={full:[],prog:[],tasks:[],topics:{}};
addLevel("de",{name:"Foundations for data engineers",goal:"Use SQL, Python, Linux and data modelling the way data engineers do."},[
 {name:"Tools of the trade",course:["Data Engineering Zoomcamp (free)",ZC],topics:[
  ["SQL for data engineers","Joins, window functions, CTEs and MERGE on big tables.","Write a MERGE (upsert) that updates changed customers and inserts new ones.","Why is a window function often better than a self join on a big table?"],
  ["Python for pipelines","Scripts that read, check and write data, with logging and retries.","Write a Python function that downloads a CSV, retries 3 times, and logs each attempt.","Why should a pipeline script exit with an error code when it fails?"],
  ["Linux and the shell for data","Files, permissions, pipes, cron and environment variables.","Use the shell to count lines in all CSV files in a folder.","How do you run a script every night at 2 am with cron?"],
  ["File formats: CSV, JSON and Parquet","Row formats, nested data and columnar files.","Why is Parquet faster than CSV for analytics?","How do you flatten a nested JSON field into columns?"],
  ["Docker for data work","Running databases and pipeline code the same way on any machine.","Write a docker run command that starts Postgres with a password and a port.","Why put your pipeline in a container?"]]},
 {name:"Data modelling",course:["Kimball dimensional modelling techniques (free)","https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/"],topics:[
  ["OLTP vs OLAP","Databases for running the app vs databases for analysis.","Give one example of an OLTP query and one OLAP query.","Why not run heavy reports on the app's main database?"],
  ["Normalisation vs star schema","Avoiding repeats for apps, and fast simple joins for reports.","Draw a star schema for an online shop's orders.","Why do analytics tables often repeat data on purpose?"],
  ["Facts, dimensions and grain","What one row means, and the tables that describe it.","What is the grain of an orders fact table?","Is 'customer city' a fact or a dimension attribute?"],
  ["Slowly changing dimensions","Keeping history when a customer moves city or a product changes price.","What is the difference between SCD type 1 and type 2?","Which columns does a type 2 dimension need?"]]}]);
addLevel("de",{name:"Building pipelines",goal:"Move data from sources into a warehouse reliably, again and again."},[
 {name:"Ingestion and ETL/ELT",course:["Data Engineering Zoomcamp (free)",ZC],topics:[
  ["Sources: databases, files, APIs and events","Where data comes from and how each is read.","How do you read a paginated API without missing pages?","What is different about reading events compared with a database table?"],
  ["ETL vs ELT","Transform before loading, or load first and transform in the warehouse.","Why is ELT common with cloud warehouses?","Give one case where ETL is still better."],
  ["Change data capture (CDC)","Copying only the rows that changed, from the database log.","Why is CDC better than copying the full table every hour?","What problem do deletes cause for simple incremental loads?"],
  ["Idempotent loads and upserts","A pipeline you can run twice without double data.","What does idempotent mean for a pipeline?","How would you make a daily load safe to re-run?"],
  ["Incremental loads and watermarks","Loading only new data since the last successful run.","What is a watermark column?","What happens to late-arriving rows with a simple watermark?"],
  ["Medallion layers: bronze, silver, gold","Raw data, cleaned data and business-ready tables.","What goes into each of the three layers?","Why keep the raw bronze data?"],
  ["Schema changes and backfills","Handling new or renamed columns and re-running history.","A source adds a new column. What should your pipeline do?","How do you backfill one year of data safely?"]]}]);
addLevel("de",{name:"Orchestration, transformation and quality",goal:"Schedule pipelines, transform data with tested SQL, and stop bad data early."},[
 {name:"Orchestration with Airflow",course:["Apache Airflow documentation (free)","https://airflow.apache.org/docs/"],topics:[
  ["DAGs and tasks","A pipeline as steps with dependencies.","What is a DAG?","Why must a DAG have no cycles?"],
  ["Scheduling, retries and alerts","Running daily or on events, retrying failures, and telling someone.","How do you set 3 retries with a 5-minute wait in Airflow?","Who should get an alert when a pipeline fails, and what should it say?"],
  ["Sensors and dependencies between pipelines","Waiting for a file or another pipeline before starting.","What does a sensor do?","How do you avoid a sensor blocking workers for hours?"]]},
 {name:"Transformation and data quality",course:["dbt Learn (free courses)","https://www.getdbt.com/dbt-learn"],topics:[
  ["dbt models and refs","SQL files that build tables in the right order.","What does ref() do in dbt?","What is the difference between a view and an incremental model?"],
  ["dbt tests and docs","Unique, not-null and relationship tests, and generated documentation.","Name the four built-in dbt tests.","Why are dbt docs useful to analysts?"],
  ["Data quality checks","Rules for counts, ranges, freshness and duplicates, with a gate that stops bad data.","List five data quality rules for an orders table.","Should a failed check stop the pipeline or only warn? When?"],
  ["Data contracts","An agreement with the source team on columns, types and meaning.","What would you put in a data contract?","What happens when a source breaks the contract?"],
  ["Lineage","Knowing which tables feed which reports.","Why does lineage help when a number looks wrong?","How can you get lineage for free from dbt?"]]}]);
addLevel("de",{name:"Big data and the lakehouse",goal:"Process large data with Spark and store it cheaply and safely in a lake or warehouse."},[
 {name:"Spark",course:["Apache Spark documentation (free)","https://spark.apache.org/docs/latest/"],topics:[
  ["Spark basics","Drivers, executors, lazy work and why Spark spreads data across machines.","What does 'lazy evaluation' mean in Spark?","What triggers Spark to actually run your code?"],
  ["Spark DataFrames and Spark SQL","The same table tools as pandas, but for data that does not fit on one machine.","Write PySpark code to read Parquet and sum sales by month.","When is pandas still the better choice?"],
  ["Partitions, shuffles and skew","Why some jobs are slow, and how to spread work evenly.","What is a shuffle, and why is it expensive?","How do you spot and fix a skewed join?"]]},
 {name:"Storage and the lakehouse",course:["Apache Iceberg documentation (free)","https://iceberg.apache.org/docs/latest/"],topics:[
  ["Partitioning and file sizes","Splitting data by date or key, and avoiding millions of tiny files.","How would you partition a big events table?","Why are many small files slow?"],
  ["Lakehouse tables: Delta, Iceberg and Hudi","Table formats that add updates, deletes, schema changes and time travel to files in a lake.","What does a lakehouse table format add to plain Parquet files?","What is time travel useful for?"],
  ["Compaction and clean-up","Merging small files and removing old versions.","Why schedule compaction jobs?","What is the risk of deleting old versions too soon?"],
  ["Cloud warehouses: BigQuery, Snowflake, Redshift","Managed warehouses that separate storage from compute.","What does 'separate storage and compute' let you do?","How is a warehouse different from a data lake?"],
  ["Cost-aware querying","Scanning less data and stopping runaway queries.","Name three ways to cut the cost of a BigQuery query.","Why set a budget alert on a warehouse?"]]}]);
addLevel("de",{name:"Streaming",goal:"Process events as they happen, safely and in order."},[
 {name:"Streaming with Kafka",course:["Apache Kafka documentation (free)","https://kafka.apache.org/documentation/"],topics:[
  ["Events and message brokers","Producers, consumers and why a broker sits in the middle.","Why not let every service call every other service directly?","Give three examples of events in an e-commerce app."],
  ["Kafka topics, partitions and consumer groups","How Kafka spreads and orders messages.","Is order guaranteed across a whole topic or within one partition?","What happens when you add a consumer to a group?"],
  ["Windows and watermarks","Counting events per minute, and deciding how long to wait for late events.","What is the difference between a tumbling and a sliding window?","What does a watermark decide?"],
  ["Delivery guarantees and checkpoints","At-most-once, at-least-once and exactly-once, and recovering after a crash.","Which guarantee can create duplicates?","What does a checkpoint store?"],
  ["Managed streaming services","Kinesis, managed Kafka and Pub/Sub in the cloud.","When would you choose a managed service over running Kafka yourself?","What limits do managed streams have?"]]}]);
addLevel("de",{name:"Governance, projects and career",goal:"Keep data safe and trusted, build three portfolio projects, and get hired."},[
 {name:"Governance and operations",course:["Data Engineering Zoomcamp (free)",ZC],topics:[
  ["Access control and row-level security","Who can read which tables, columns and rows.","How do you let a regional manager see only their region's rows?","Why grant access to groups, not people?"],
  ["Catalogs and metadata","A searchable list of tables, owners and meanings.","What should a good table description include?","Why does every table need an owner?"],
  ["Personal data, masking and the DPDP Act","Protecting personal data, masking columns and following India's data protection law.","Which columns in a customer table would you mask?","What does consent mean under India's Digital Personal Data Protection Act, in simple words?"],
  ["Monitoring pipelines and SLAs","Freshness, volume and failure alerts, and promises about when data is ready.","What is a data freshness check?","Write an SLA for a daily sales table."],
  ["Infrastructure as code for data","Creating buckets, warehouses and permissions from code with Terraform.","Why create data infrastructure with code instead of clicking?","What should never be stored in Terraform files?"]]},
 {name:"Projects and interviews",course:["Data Engineering Zoomcamp (free)",ZC],topics:[
  ["Project: API to warehouse pipeline","Build: pull a public API daily, land raw JSON, clean it with dbt, test it and schedule it in Airflow. Measure: runs, failures and freshness.","How did you make the daily load safe to re-run?","Which dbt tests caught real problems?"],
  ["Project: medallion lakehouse with Spark","Build: bronze, silver and gold tables in Parquet or a lakehouse format from a large public dataset. Measure: run time and cost.","How did you choose partitions?","What did compaction change?"],
  ["Project: real-time dashboard with Kafka","Build: stream events, count them in one-minute windows and show a live chart. Measure: lag and lost events.","How did you handle late events?","What happens if your consumer restarts?"],
  ["Data system design","Designing a pipeline on a whiteboard: sources, storage, processing, serving and monitoring.","Design a pipeline that loads 50 million orders a day for reports by 7 am.","Which parts would you make batch and which streaming?"],
  ["Data engineering interview preparation","SQL tests, Python coding, modelling and design rounds.","What are the most common SQL patterns asked in data engineering tests?","How do you explain your project's trade-offs in two minutes?"]]}]);
setDays("de",[16,16,18,20,14,20]);
Object.assign(QBANK.de,{
 full:["What does a data engineer do, and how is the job different from a data analyst's?","Explain ETL and ELT and when you would choose each.","What makes a pipeline idempotent, and why does it matter?","Explain a star schema with an example.","What is a slowly changing dimension? Explain type 1 and type 2.","How would you load only new and changed rows every day?","What is change data capture?","Explain the medallion (bronze, silver, gold) design.","What is a DAG in Airflow, and what makes a good one?","How do you test data, not just code?","Why is Parquet better than CSV for analytics?","What is a lakehouse, and what do Delta or Iceberg add?","Explain partitioning and the small-files problem.","What is a shuffle in Spark, and how do you reduce it?","What is data skew, and how do you fix it?","Explain at-least-once and exactly-once delivery.","What is a watermark in stream processing?","How would you design a pipeline that must be ready by 7 am every day?","How do you protect personal data in a warehouse?","How do you control the cost of a cloud warehouse?"],
 prog:["Write SQL to remove duplicate rows and keep the latest one per id","Write a MERGE statement that upserts a staging table into a target table","Write Python to read a paginated API until there are no more pages","Write Python that validates a CSV: required columns, types and no duplicate ids","Write PySpark to read Parquet, filter a date range and aggregate by day","Write SQL for a type 2 slowly changing dimension update","Write an Airflow DAG with three tasks, retries and a daily schedule","Write SQL to find days with missing data in a daily table","Write Python that splits a large CSV into Parquet files by month","Write SQL to compute a 7-day rolling count of events per user"],
 tasks:["Run Postgres in Docker and load a public CSV into it","Design a star schema for an online shop and draw it","Build a daily pipeline from a public API to a database that is safe to re-run","Add five dbt tests to a model and make one of them fail on purpose","Schedule your pipeline in Airflow with retries and a failure alert","Convert a 1 GB CSV to partitioned Parquet and compare query times","Process a large dataset with PySpark and explain one slow step","Stream events through Kafka and count them per minute","Write a data contract for one source table","Document one pipeline: sources, schedule, owner, tests and SLA"]});
CAP.de=[
 {lv:"Beginner",t:"Daily API to database pipeline",b:"Pull a public API every day, keep the raw data, clean it into tables and schedule it so it is safe to re-run.",c:["Python","SQL","Docker","Idempotent loads","Scheduling"],s:["Pick a free public API","Land raw JSON with the run date","Clean into Postgres tables with upserts","Schedule it and add a failure alert"],r:["DataTalksClub/data-engineering-zoomcamp",ZC]},
 {lv:"Intermediate",t:"Analytics warehouse with dbt and Airflow",b:"Model an online shop's data as a star schema in a warehouse, transform it with tested dbt models and orchestrate it with Airflow.",c:["Star schema","dbt","Airflow","Data quality","Documentation"],s:["Load raw tables","Build staging, fact and dimension models","Add tests and docs","Run it daily from an Airflow DAG"],r:["dbt-labs/jaffle-shop","https://github.com/dbt-labs/jaffle-shop"]},
 {lv:"Advanced",t:"Lakehouse with batch and streaming",b:"Process a large public dataset with Spark into bronze, silver and gold tables, and add a Kafka stream that updates a live count.",c:["Spark","Parquet","Lakehouse tables","Kafka","Monitoring"],s:["Land raw files in bronze","Clean and join into silver","Build gold tables for reports","Add a streaming job and watch its lag"],r:["DataTalksClub/data-engineering-zoomcamp",ZC]}];
CERTS.de=[
 C_("Free","Data Engineering Zoomcamp certificate","DataTalks.Club","Intermediate","Free",ZC,["Course videos and homework (free)",ZC],["Final project, reviewed by other learners",ZC],"Runs once a year with a group; you can also follow it on your own at any time."),
 C_("Co","AWS Certified Data Engineer – Associate","Amazon Web Services","Intermediate","Paid exam","https://aws.amazon.com/certification/certified-data-engineer-associate/",["Free courses on AWS Skill Builder","https://skillbuilder.aws/"],["Official practice question set on Skill Builder","https://skillbuilder.aws/"],""),
 C_("Co","Google Cloud Professional Data Engineer","Google Cloud","Advanced","Paid exam","https://cloud.google.com/learn/certification/data-engineer",["Official learning path","https://cloud.google.com/learn/certification/data-engineer"],["Sample questions on the certification page","https://cloud.google.com/learn/certification/data-engineer"],""),
 C_("Co","Databricks Certified Data Engineer Associate","Databricks","Intermediate","Paid exam","https://www.databricks.com/learn/certification/data-engineer-associate",["Exam guide on the certification page","https://www.databricks.com/learn/certification/data-engineer-associate"],["Practice in the free Databricks edition","https://www.databricks.com/learn/certification/data-engineer-associate"],""),
 C_("Co","Microsoft Fabric Data Engineer Associate (DP-700)","Microsoft","Intermediate","Paid exam","https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/",["Free Microsoft Learn path","https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/"],["Free practice assessment on Microsoft Learn","https://learn.microsoft.com/en-us/credentials/certifications/fabric-data-engineer-associate/"],"")];
COURSE_PRACTICE.de=[["Data Engineering Zoomcamp",ZC,"Free course with weekly homework."],["DataLemur","https://datalemur.com/sql-interview-questions","SQL interview questions."],["Kaggle datasets","https://www.kaggle.com/datasets","Large public datasets for pipelines."]];

// ===================== NEW course: Customer-facing engineering =====================
SYL.client={name:"Customer-facing Engineering",short:"Customer skills",color:"var(--l-client)",days:0,perDay:"1.5 hr",group:"Careers",branch:["any"],
 forWho:"Engineers who want roles where you build for real customers: forward deployed engineer, solutions engineer, pre-sales, implementation, SAP or support engineering. Also useful for anyone who explains tech to non-technical people.",
 outcome:["Find the real problem behind a customer's request","Scope a pilot with clear success numbers and take it to production","Write and present clearly to managers and executives","Handle security reviews, incidents and hand-over like a professional"],
 cert:"No exam needed; show a scoping document, a demo video and a written case study in your portfolio",
 note:"<strong>Why this matters.</strong> Many of the best-paid tech jobs mix coding with customer work. Companies hire engineers who can talk to a customer in the morning and ship working code in the afternoon.",
 see:"https://developers.google.com/tech-writing",levels:[],
 repos:[["google/eng-practices","https://github.com/google/eng-practices","Google's public guide to code review, useful for working with customer teams."]],
 next:["AI with Projects (build what you scope)","Data Engineering (customer data pipelines)","Placement Preparation (interviews)"]};
QBANK.client={full:[],prog:[],tasks:[],topics:{}};
addLevel("client",{name:"Understand the customer",goal:"Find the real problem before writing any code."},[
 {name:"Discovery",course:["Atlassian Team Playbook (free)","https://www.atlassian.com/team-playbook"],topics:[
  ["Discovery questions and the five whys","Open questions that uncover the real problem, and asking 'why' until you reach the cause.","Rewrite 'Do you want a dashboard?' as an open question.","Run five whys on: 'Reports are always late'."],
  ["Watching real work","Sitting with users to see what they actually do, not what they say.","What can you learn by watching a user that you cannot learn in a meeting?","List three things to note while watching someone work."],
  ["Symptoms vs causes","Separating what people complain about from why it happens.","'The app is slow' is a symptom. Name three possible causes.","How do you test which cause is real?"],
  ["The stakeholder map","Champion, buyer, end users, IT and security, legal and procurement, and what each cares about.","What does an economic buyer care about most?","How do you work with a sceptic who has seen a failed project before?"]]}]);
addLevel("client",{name:"Scope and prove",goal:"Agree what success looks like, prove it fast, then make it real."},[
 {name:"Scoping and pilots",course:["Atlassian Team Playbook (free)","https://www.atlassian.com/team-playbook"],topics:[
  ["Problem statements and success metrics","One clear sentence of the problem and the numbers that will prove it is solved.","Write a problem statement and two success metrics for invoice processing.","Why agree on metrics before building?"],
  ["In scope and out of scope","Writing down what you will not do, so the project does not grow forever.","Give three things you would put 'out of scope' in a first pilot.","How do you handle a new request in the middle of a pilot?"],
  ["Proof of concept with success criteria","A short, time-boxed pilot on the customer's real data.","What makes a pilot 'successful'?","Why should a pilot have an end date?"],
  ["From pilot to production","What changes when real users depend on it: security, monitoring, support and cost.","List five things a pilot usually skips that production needs.","Who should own the system after go-live?"],
  ["Choosing the right tool","Rules, SQL, classic ML or an LLM: which problem fits which.","A task has fixed rules and clear formats. Would you use an LLM? Why or why not?","When is classic machine learning better than an LLM?"]]}]);
addLevel("client",{name:"Communicate",goal:"Write and present so busy people understand and decide."},[
 {name:"Writing and demos",course:["Google Technical Writing courses (free)","https://developers.google.com/tech-writing"],topics:[
  ["BLUF writing and status updates","Bottom line up front: the decision or news first, details after.","Rewrite a long status email so the first line says what matters.","What three things should every weekly status update contain?"],
  ["Demos with the customer's own data","Showing the result on their data and telling a short story.","Why is a demo on real customer data more convincing?","What do you do when the demo breaks live?"],
  ["Explaining trade-offs to non-technical people","Cost, speed, risk and quality in plain words.","Explain 'faster but less accurate' to a finance manager.","How do you show uncertainty without sounding unsure?"],
  ["Saying no and managing scope creep","Saying no with an alternative, and sharing bad news early.","A customer asks for a big new feature a week before launch. Write your reply.","Why is bad news better shared early?"]]}]);
addLevel("client",{name:"Deliver in customer environments",goal:"Ship safely inside a customer's rules, handle incidents and hand over well."},[
 {name:"Delivery and trust",course:["Atlassian incident management handbook (free)","https://www.atlassian.com/incident-management/handbook"],topics:[
  ["Deployment models: SaaS, customer cloud, on-premises, air-gapped","Where the software runs and what that means for data, updates and support.","Why would a bank ask for deployment in its own cloud?","What is hard about an air-gapped install?"],
  ["Security reviews and compliance","What customers ask about: SOC 2, ISO 27001, India's DPDP Act, encryption and access.","Name five documents a customer security team may ask for.","What is the difference between SOC 2 and ISO 27001, in simple words?"],
  ["Incidents and blameless reviews","Fix first, find the cause second, and learn without blaming people.","What are the first three things you do when production breaks?","What goes into a blameless post-incident review?"],
  ["ROI and payback","Showing time and money saved against the cost.","A tool costs 6 lakh a year and saves 2 staff-hours a day. How would you work out the payback?","Why measure a baseline before the project starts?"],
  ["Change management and hand-over","Training, champions inside the customer, documents and support.","What should a hand-over document contain?","How do you find a champion inside the customer's team?"],
  ["Feedback to the product team","Turning many customer requests into clear product requests.","Write a good product request: problem, evidence, how often, impact.","How do you spot a pattern across different customers?"]]}]);
setDays("client",[5,6,5,7]);
Object.assign(QBANK.client,{
 full:["What is a forward deployed engineer, and how is the job different from a normal software engineer?","How do you find the real problem behind a customer's request?","Walk me through how you would scope a pilot project.","How do you set success metrics with a customer?","Tell me about a time you had to say no to a customer or a manager.","How do you explain a technical trade-off to a non-technical executive?","What do you do when a demo fails in front of a customer?","How do you handle scope creep?","Who are the stakeholders in a typical enterprise deal, and what does each care about?","How do you move a pilot into production?","When should you not use AI for a customer problem?","How would you handle a customer security review?","What do you do in the first hour of a production incident?","How do you show the return on investment of a project?","How do you hand over a project so the customer can run it without you?","How do you turn customer feedback into product improvements?"],
 prog:["Write a Python script that reads a messy customer CSV, cleans it and prints a short quality report","Write a FastAPI endpoint that accepts a document and returns extracted fields as validated JSON","Write a function that retries an API call with exponential backoff and logs each attempt","Write SQL that answers a customer's question: top 5 products by revenue per region this quarter","Write Python that calls a paginated customer API and saves every page safely","Write a small script that compares two exports and lists added, removed and changed rows","Write a webhook receiver that checks an HMAC signature before accepting data","Write Python that redacts phone numbers and emails from text before sending it to an AI model"],
 tasks:["Write a one-page discovery summary for a made-up customer problem","Draw a stakeholder map for a hospital buying a scheduling tool","Write a scoping document with in-scope, out-of-scope and success metrics","Plan a two-week pilot with a clear success test","Record a five-minute demo on real-looking data","Rewrite a long status email in BLUF style","Answer ten common security review questions for your project","Run a mock incident and write a blameless review","Work out the ROI and payback period for an automation project","Write a hand-over document for one of your projects"]});
CAP.client=[
 {lv:"Beginner",t:"Discovery and scoping pack",b:"Pick a real small business process near you, interview the people who do it, and write a discovery summary and a scoping document.",c:["Discovery","Five whys","Scoping","Success metrics"],s:["Interview two people about their daily work","Write the problem in one sentence","List in-scope and out-of-scope items","Agree two success numbers"],r:["google/eng-practices","https://github.com/google/eng-practices"]},
 {lv:"Intermediate",t:"Pilot and demo",b:"Build a small working pilot for the scoped problem, demo it on realistic data and measure it against your success numbers.",c:["Pilot","Demo","Measurement","Clear writing"],s:["Build the smallest useful version","Measure it against the baseline","Record a five-minute demo","Write a BLUF summary"],r:["google/eng-practices","https://github.com/google/eng-practices"]},
 {lv:"Advanced",t:"Production hand-over case study",b:"Take the pilot to a production-ready state with security notes, monitoring, a run book and an ROI estimate, written as a case study.",c:["Security review","Monitoring","Run book","ROI"],s:["Answer a security questionnaire","Add monitoring and alerts","Write a run book and hand-over notes","Publish a two-page case study"],r:["google/eng-practices","https://github.com/google/eng-practices"]}];
CERTS.client=[
 C_("Free","Google Technical Writing One and Two","Google","Entry","Free","https://developers.google.com/tech-writing",["Self-study course pages (free)","https://developers.google.com/tech-writing"],["Exercises inside each lesson","https://developers.google.com/tech-writing"],"No certificate; use the skills in your portfolio writing.")];
COURSE_PRACTICE.client=[["Atlassian Team Playbook","https://www.atlassian.com/team-playbook","Free step-by-step team exercises."],["Atlassian incident handbook","https://www.atlassian.com/incident-management/handbook","How real teams run incidents."],["Google Technical Writing","https://developers.google.com/tech-writing","Free writing courses with exercises."]];

// ===================== Free AI courses worth a certificate (added to the AI course's certificates) =====================
CERTS.ai.push(
 C_("Free","Google: Introduction to Generative AI","Google Cloud Skills Boost","Entry","Free","https://www.cloudskillsboost.google/course_templates/536",["Short video course (free)","https://www.cloudskillsboost.google/course_templates/536"],["Quiz at the end of the course","https://www.cloudskillsboost.google/course_templates/536"],"A free badge after the quiz."),
 C_("Free","CS50's Introduction to AI with Python","Harvard University","Intermediate","Free; paid verified certificate optional","https://cs50.harvard.edu/ai/",["Lectures and notes (free)","https://cs50.harvard.edu/ai/"],["Graded projects in the course","https://cs50.harvard.edu/ai/"],"Free CS50 certificate when you finish all projects."));

// ===================== Job programs =====================
// The AI course now has 9 levels (AI system design is level 7). The Data Analyst course has a new level 5.
PROGRAMS.data.phases[1].parts.data=[4,8];
PROGRAMS.data.phases[1].tasks.push("Finish 3 projects from the Data Analyst project lab");
// AI / ML Engineer: more machine learning and ML engineering; AI apps and agents now have their own program.
Object.assign(PROGRAMS.aiml,{role:"Builds, ships and maintains machine learning models and the AI features built on them."});
PROGRAMS.aiml.phases[0].parts.python=[[1,4],[6,6]];
Object.assign(PROGRAMS.aiml.phases[1],{name:"Data and machine learning",courses:["ds"],parts:{ds:[4,5]},tasks:["2 ML projects with real data","Kaggle beginner competitions","5 tracked experiments with a written reason for the winner"]});
Object.assign(PROGRAMS.aiml.phases[2],{name:"Deep learning, GenAI and agents",courses:["ds","ai"],parts:{ds:[6,6],ai:[4,9]}});
Object.assign(PROGRAMS.aiml.phases[3],{name:"ML engineering and hiring",courses:["ds","devops","placement"],parts:{ds:[7,8],devops:[1,4]},tasks:["Deploy with Docker and monitoring","Serve a model with a tested /predict API","Model card, drift alert and rollback plan","Cloud AI certificate (AWS or Microsoft)","Mock interviews"]});
PROGRAMS.aiml.interview=["Coding round (DSA)","ML and statistics concepts","Model evaluation and ML system design","GenAI: RAG, agents, evaluation","Project deep dive"];

PROGRAMS.de={name:"Data Engineer",color:"var(--l-de)",role:"Builds the pipelines and warehouses that bring clean, reliable data to analysts, data scientists and AI apps.",
 forWho:"Students from any branch who like SQL, Python and building systems that run every day.",
 hires:"Product companies, banks and fintech, e-commerce, consulting firms and GCCs (global capability centres) in India.",
 phases:[
  {name:"Python, SQL and Linux",two:"Months 1–5",one:"Months 1–3",courses:["python","sql","github"],parts:{python:[1,4],github:[1,3]},tasks:["50 SQL questions","Linux daily use"],milestone:"Comfortable with Python scripts, SQL patterns, the shell and Git."},
  {name:"Pipelines and warehouses",two:"Months 6–11",one:"Months 4–6",courses:["de","cloud"],parts:{de:[1,3],cloud:[1,2]},tasks:["Daily pipeline that is safe to re-run","dbt models with tests"],milestone:"A scheduled, tested pipeline from an API to a warehouse."},
  {name:"Big data, streaming and the cloud",two:"Months 12–18",one:"Months 7–9",courses:["de","cloud"],parts:{de:[4,6],cloud:[3,5]},tasks:["Spark and lakehouse project","Kafka streaming project","Cloud data engineer certificate"],milestone:"Three data engineering projects and one cloud certificate."},
  {name:"Get hired",two:"Months 19–24",one:"Months 10–12",courses:["dsa","placement"],parts:{dsa:[1,2],placement:[[1,1],[3,5]]},tasks:["Data system design practice","SQL and Python coding tests","Mock interviews"],milestone:"Ready for data engineer interviews."}],
 interview:["SQL test (window functions, joins, deduplication)","Python coding round","Data modelling round","Pipeline or data system design","Project deep dive"],branch:["cse","ece","eee"]};
PROGRAMS.aieng={name:"AI Engineer (GenAI and Agents)",color:"var(--l-claude)",role:"Builds AI apps on top of large language models: RAG, agents, tools, evaluation and safe production systems.",
 forWho:"Students and developers who enjoy building apps and want to work on generative AI products.",
 hires:"AI startups, product companies, IT services AI teams and GCCs (global capability centres) in India.",
 phases:[
  {name:"Python and software basics",two:"Months 1–5",one:"Months 1–3",courses:["python","sql","github"],parts:{python:[[1,4],[6,6]],github:[1,3]},tasks:["100 DSA problems","Build and test a small FastAPI app"],milestone:"Clean Python, SQL, Git and a first tested API."},
  {name:"LLM apps and agents",two:"Months 6–10",one:"Months 4–5",courses:["ai","claude"],parts:{ai:[3,6],claude:[6,10]},tasks:["RAG app and research agent capstones","Hugging Face Agents certificate"],milestone:"A RAG app and an agent with tools, both measured."},
  {name:"AI system design and projects",two:"Months 11–19",one:"Months 6–10",courses:["ai","devops"],parts:{ai:[7,9],devops:[1,4]},tasks:["Finish 4 projects from the AI project labs","Deploy with Docker and monitoring"],milestone:"Four production-style AI projects with evals, tracing and security."},
  {name:"Get hired",two:"Months 20–24",one:"Months 11–12",courses:["dsa","placement"],parts:{dsa:[1,2],placement:[[1,1],[3,5]]},tasks:["AI system design practice","Mock interviews"],milestone:"Ready for AI engineer interviews."}],
 interview:["Coding round (DSA or practical Python)","LLM basics: tokens, context, cost","RAG and agent design","Evaluation and AI security","Project deep dive"],branch:["cse","ece"]};
PROGRAMS.fde={name:"Forward Deployed Engineer (AI)",color:"var(--l-client)",role:"Works with customers to find real problems, then builds and ships AI and data solutions inside their systems.",
 forWho:"Developers who like both coding and talking to people, and want a fast-growing role at AI and software companies.",
 hires:"AI companies, data platforms, SaaS companies and consulting firms, in India and for global customers.",
 phases:[
  {name:"Engineering foundations",two:"Months 1–5",one:"Months 1–3",courses:["python","sql","github"],parts:{python:[1,5],github:[1,3]},tasks:["Build and test a small FastAPI app","50 SQL questions"],milestone:"Clean Python, SQL and Git, and a first tested API."},
  {name:"AI apps and backend",two:"Months 6–11",one:"Months 4–6",courses:["ai"],parts:{ai:[5,7]},tasks:["RAG app and research agent capstones","Backend for AI apps practice"],milestone:"AI apps with a real backend: auth, retries, queues and evals."},
  {name:"Data, deployment and projects",two:"Months 12–20",one:"Months 7–10",courses:["ai","de","cloud"],parts:{ai:[8,9],de:[1,2],cloud:[1,4]},tasks:["Messy-data pipeline for a customer case","Deploy with Docker and monitoring"],milestone:"A customer-style project from messy data to a deployed, monitored AI app."},
  {name:"Customer skills and hiring",two:"Months 21–24",one:"Months 11–12",courses:["client","placement"],parts:{placement:[3,5]},tasks:["Scoping document and demo video","Written case study with ROI","Mock interviews"],milestone:"A portfolio that shows both building and customer work."}],
 interview:["Practical coding round (Python, APIs, data)","Customer case: scope a problem live","AI solution design (RAG, agents, when not to use AI)","Behavioural round: working with customers","Project deep dive"],branch:["cse","ece"]};
PORDER.splice(PORDER.indexOf("ds")+1,0,"de");
PORDER.splice(PORDER.indexOf("aiml")+1,0,"aieng","fde");
Object.assign(TASKLINKS,{
 "Finish 3 projects from the Data Analyst project lab":[["Data Analyst project lab","#data:7"],["Kaggle datasets","https://www.kaggle.com/datasets"]],
 "5 tracked experiments with a written reason for the winner":[["Data Science: ML engineering practice","#ds:6"],["MLflow documentation","https://mlflow.org/docs/latest/index.html"]],
 "Serve a model with a tested /predict API":[["Data Science: ML engineering practice","#ds:6"],["FastAPI tutorial","https://fastapi.tiangolo.com/tutorial/"]],
 "Model card, drift alert and rollback plan":[["Data Science: deployment and MLOps","#ds:6"],["Made With ML: MLOps course","https://madewithml.com/courses/mlops/"]],
 "Daily pipeline that is safe to re-run":[["Data Engineering: building pipelines","#de:1"],["Data Engineering Zoomcamp",ZC]],
 "dbt models with tests":[["Data Engineering: orchestration and quality","#de:2"],["dbt Learn (free)","https://www.getdbt.com/dbt-learn"]],
 "Spark and lakehouse project":[["Data Engineering projects","#de:projects"],["Apache Spark documentation","https://spark.apache.org/docs/latest/"]],
 "Kafka streaming project":[["Data Engineering: streaming","#de:4"],["Apache Kafka documentation","https://kafka.apache.org/documentation/"]],
 "Cloud data engineer certificate":[["Data Engineering certifications","#de:certs"],["AWS Data Engineer Associate","https://aws.amazon.com/certification/certified-data-engineer-associate/"]],
 "Data system design practice":[["Data Engineering: projects and interviews","#de:5"],["Data Engineering interview questions","#de:questions"]],
 "SQL and Python coding tests":[["SQL interview patterns","#sql:4"],["DataLemur","https://datalemur.com/sql-interview-questions"]],
 "Build and test a small FastAPI app":[["Python web (Django / FastAPI)","#python:4"],["FastAPI tutorial","https://fastapi.tiangolo.com/tutorial/"]],
 "Finish 4 projects from the AI project labs":[["AI project lab 1","#ai:7"],["AI project lab 2","#ai:8"]],
 "AI system design practice":[["AI course: AI system design","#ai:6"],["AI interview questions","#ai:questions"]],
 "Backend for AI apps practice":[["AI course: backend for AI apps","#ai:6:3"],["FastAPI tutorial","https://fastapi.tiangolo.com/tutorial/"]],
 "Messy-data pipeline for a customer case":[["Data Engineering: building pipelines","#de:1"],["India's open government data","https://www.data.gov.in/"]],
 "Scoping document and demo video":[["Customer-facing Engineering: scope and prove","#client:1"],["Atlassian Team Playbook","https://www.atlassian.com/team-playbook"]],
 "Written case study with ROI":[["Customer-facing Engineering projects","#client:projects"],["Google Technical Writing","https://developers.google.com/tech-writing"]]});

// ===================== Where to apply: startup jobs =====================
{const b=APPLY.sections.find(s=>s.id==="boards");if(b&&!b.items.some(x=>/workatastartup/.test(x[1])))b.items.push(["Y Combinator: Work at a Startup","https://www.workatastartup.com","Jobs and internships at Y Combinator startups, many open to India or remote. Apply with one profile.",["it"]]);}

SYL.sql.next=[].concat(SYL.sql.next||[],"Data Engineering (pipelines and warehouses)");
SYL.data.next=[].concat(SYL.data.next||[],"Data Engineering (pipelines and warehouses)");
SYL.ai.next=[].concat(SYL.ai.next||[],"Customer-facing Engineering (forward deployed roles)");
// ===================== AI in production: observability, MCP deployment, attention maths (added 29 Nov 2026) =====================
addTopics("ai","Transformers and LLMs",[
 ["Attention and transformer maths","The attention formula softmax(QK^T / sqrt(d_k))V, why we divide by sqrt(d_k), temperature, cross-entropy and perplexity, KV-cache memory, LoRA size and scaling laws.","Write the scaled dot-product attention formula and say what Q, K, V and d_k are.","Why divide by the square root of d_k? What goes wrong without it?","How does the temperature T change the softmax output?","Roughly how many extra numbers does a rank-8 LoRA add to one 4096 x 4096 weight matrix?","Why does KV-cache memory grow with context length and batch size?"]]);
addMod("ai",6,{name:"Observability and MCP in production",course:["OpenTelemetry: semantic conventions for generative AI (free)","https://opentelemetry.io/docs/specs/semconv/gen-ai/"],topics:[
 ["Sessions, traces and spans","A session is a whole conversation, a trace is one request, a span is one step (a model call, a tool call, a search).","Explain session, trace and span with a chatbot example.","Which details should every model-call span record?"]
,["Trace context across services and queues","Passing the trace id from service to service, through queues and background jobs, and into tool servers.","How does a trace id travel from a web request into a background job?","When would you link two traces instead of making one a child of the other?"]
,["Sampling and content capture","Keeping traces affordable and private: sample normal traffic, keep all errors, and mask personal data in prompts.","Why not save the full prompt and answer of every request?","Design a sampling rule that keeps every failed request but only 5% of successful ones."]
,["SLOs and alerts for AI features","Promises like '95% of answers start within 2 seconds', and alerts that fire on real problems, not noise.","Write three SLOs for an AI support assistant.","How do you avoid alert fatigue?"]
,["Silent model upgrades and drift","When the provider changes a model behind the same name, or user questions change over time.","How would you notice that answer quality dropped after a provider update?","What is embedding drift, and how could you watch for it?"]
,["Watching quality without labels","Online checks: sampled model-judge scores, user thumbs, retries, and complaints.","Name four signals that answers are getting worse when you have no correct answers to compare with.","Why must a quality alert check that the drop is bigger than normal day-to-day noise?"]
,["Cost spikes and runaway agents","Catching loops and sudden cost jumps in real time, with per-user and per-task limits.","What signs show an agent is stuck in a loop?","What should happen automatically when one user's cost jumps ten times in an hour?"]
,["Running MCP servers remotely","Local servers over standard input/output vs remote servers over HTTP, sign-in with OAuth, and keeping servers stateless so they can scale.","Why does a local stdio MCP server not work as a shared cloud service?","What must a remote MCP server check before running a tool for a user?"]
,["Shadow, canary and blue-green releases","Ways to test a new model or prompt on real traffic safely.","What is a shadow deployment, and what can it not tell you?","Compare canary and blue-green releases for a prompt change."]
,["Serving many fine-tuned models","Loading many small LoRA adapters on one base model instead of one GPU per model.","Why is serving 50 LoRA adapters on one base model cheaper than 50 full models?","What new risk does sharing one base model bring?"]
,["Load testing and capacity planning for agents","Testing realistic conversations, tool calls and long contexts before launch.","Why is load testing an agent harder than load testing a normal API?","Which numbers would you collect to plan GPU or API capacity?"]]});
setDays("ai",[18,11,18,18,18,15,46,20,32]);
QBANK.ai.full.push(
 "Your RAG assistant started giving outdated answers this week, but nothing in your code changed. How do you find the cause?",
 "An agent that issues refunds sometimes refunds the wrong customer. How do you investigate and prevent it?",
 "After a model upgrade, cost per conversation went up 40%. How do you find out why and fix it?",
 "Response time is fine off-peak but six times slower at peak hours. What do you check?",
 "Eval scores look great but users say the assistant is unhelpful. What could be wrong with your evals?",
 "Design a RAG system for 10 million company documents with per-user permissions.",
 "Design a shared LLM gateway used by many product teams: routing, limits, keys and cost reports.",
 "Design a customer-support agent that can read orders and issue refunds safely.",
 "Design a platform that traces and evaluates all LLM traffic in a company.",
 "Design a release process that gates every prompt and model change on evals.",
 "Design a real-time budget system that stops runaway agent costs.",
 "Design a company MCP platform so internal agents can use hundreds of tools safely.",
 "What is the difference between monitoring and observability for an AI app?",
 "How would you trace one agent run from the user's click to every tool call?",
 "How do you check that a model judge is not biased toward the first answer it sees?",
 "How do you make an A/B comparison of two prompts statistically fair?",
 "How do you serve an LLM with a 200 ms time-to-first-token target at peak load?",
 "How do you test an agent before launch for cost, speed and safety?",
 "Explain the attention formula and why it is divided by the square root of d_k.",
 "What changes when you move an MCP server from a laptop to a shared cloud service?");
// ===================== Gaps found against a public 25-topic AI engineering roadmap (added 7 Dec 2026) =====================
// The roadmap was used only as a checklist; these lines are written in our own words.
addTopics("ai","What AI is",[
 ["AI engineer vs ML engineer: roles and career paths","An AI engineer builds products on top of ready models (prompts, RAG, agents, evals); an ML engineer trains and serves models. Paths: applied AI, ML infrastructure, AI product engineering.","What does an AI engineer do in a normal week?","How is an AI engineer different from an ML engineer and a data scientist?"]]);
addTopics("ai","RAG: chat with your documents",[
 ["Embeddings beyond search: classification, clustering, recommendations","The same vectors can group support tickets, suggest similar products, spot unusual items and label text without training a new model.","Give two uses of embeddings other than search.","How would you group 10,000 support tickets by topic using embeddings?"],
 ["RAG frameworks: LangChain, LlamaIndex, Haystack and DSPy","Libraries that give ready loaders, splitters, retrievers and pipelines. Learn plain RAG first, then use a framework when it saves real work.","When would you build RAG without a framework?","What does LlamaIndex give you that a plain vector database does not?"]]);
addTopics("ai","Frameworks and protocols",[
 ["Agent SDKs compared: OpenAI Agents SDK, Claude Agent SDK, Google ADK, CrewAI","Each gives tools, handoffs, memory and tracing in a slightly different way. Pick by the model you use, the language and how much control you need.","Name two agent SDKs and one difference between them.","What would make you write your own agent loop instead of using an SDK?"]]);
addTopics("ai","Observability and MCP in production",[
 ["Incident response for AI features","What to do when the AI feature goes wrong in production: switch to a safe fallback, roll back the prompt or model, tell users, find the cause, and add the case to your evals.","Your chatbot starts giving wrong refund amounts. List your first five steps.","What should a post-incident review of an AI failure include?"]]);
setDays("ai",[18,11,18,18,19,16,46,20,32]);
})();
