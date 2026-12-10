// SQL depth (Dec 2026): topics that working developers and testers meet in real apps, found missing when we compared
// our SQL course with the free "Well-Structured Queries" course by Dilum Sanjaya (well-structured-queries.vercel.app).
// We only LINK to that course (see visual-links.js and COURSE_PRACTICE); every word below is our own.
// Old topics are never renamed, so everyone's ticks stay. A topic = ["Name","what it is","question 1","question 2"].
(()=>{
const D="–";
const addTopics=(k,mname,ts)=>{const m=SYL[k].levels.flatMap(L=>L.modules).find(x=>x.name===mname);
 if(!m)throw new Error("no module "+k+" › "+mname);ts.forEach(t=>{m.topics.push(t[0]+"|"+t[1]);QBANK[k].topics[t[0]]=t.slice(2)});};
const addMod=(k,li,m)=>{SYL[k].levels[li].modules.push({name:m.name,course:m.course,topics:m.topics.map(t=>t[0]+"|"+t[1])});m.topics.forEach(t=>{QBANK[k].topics[t[0]]=t.slice(2)});};
const setDays=(k,n)=>{let d=1;SYL[k].levels.forEach((L,i)=>{L.days=n[i]===1?"Day "+d:"Days "+d+D+(d+n[i]-1);d+=n[i]});SYL[k].days=d-1;};

// Level 2 · Working with data
addTopics("sql","More query tools",[
 ["The order a query runs in","You write SELECT first, but the database runs FROM, JOIN, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT in that order.","Why can't you use a column alias from SELECT inside WHERE?","Put these in the order they run: SELECT, WHERE, ORDER BY, GROUP BY, FROM."],
 ["COUNT(*) vs COUNT(column)","COUNT(*) counts rows; COUNT(column) skips NULLs; COUNT(DISTINCT column) counts different values.","A table has 10 rows and 3 have NULL email. What do COUNT(*) and COUNT(email) return?","Count how many different cities customers live in."],
 ["Row explosion: joins that multiply rows","Joining two one-to-many tables at once repeats rows, so SUM and COUNT come out too big.","An order has 3 items and 2 payments. How many rows does joining both give, and why is SUM(amount) wrong?","How do you fix totals after a join that multiplies rows?"],
 ["The WHERE that undoes a LEFT JOIN","A filter on the right table in WHERE throws away the NULL rows the LEFT JOIN kept; put it in ON instead.","Why does this LEFT JOIN return only matching rows: ... LEFT JOIN orders o ON ... WHERE o.status = 'paid'?","Rewrite it so customers with no paid orders still appear."],
 ["INTERSECT and EXCEPT","Rows that are in both results (INTERSECT), or in the first but not the second (EXCEPT).","Find customers who ordered in 2025 but not in 2026.","How would you write EXCEPT in a database that does not support it?"]]);
// Level 3 · Changing data and design
addTopics("sql","DDL and DML",[
 ["Foreign keys and cascades","A foreign key stops orphan rows; ON DELETE CASCADE removes children with the parent, RESTRICT blocks it.","What happens when you delete a customer who has orders, with RESTRICT and with CASCADE?","When is ON DELETE SET NULL a better choice?"],
 ["Upserts: insert or update","Insert a row, or update it if the key already exists, in one statement (ON CONFLICT / MERGE).","Write an upsert that adds a product or updates its price if the id exists.","Why is 'check if it exists, then insert' unsafe with two users at once?"],
 ["One-to-many and many-to-many tables","One customer has many orders (a foreign key); students and courses need a link table in between.","Design tables for students, courses and enrolments.","Where does the foreign key go in a one-to-many relationship?"],
 ["Choosing keys: natural, surrogate, UUID","A natural key is real data (email); a surrogate key is a made-up id; UUIDs are unique across systems.","Why is email a risky primary key?","Name one advantage and one cost of UUID keys."],
 ["When to denormalise","Copying some data to avoid joins makes reads faster but risks copies going out of step.","Give one example where storing order_total on the orders table makes sense.","What must the app do to keep a denormalised copy correct?"]]);
addTopics("sql","Advanced",[
 ["Composite indexes and column order","An index on (city, name) helps WHERE city = ... and city + name, but not name alone.","Will an index on (last_name, first_name) help WHERE first_name = 'Ravi'? Why?","Which column should come first in a composite index?"],
 ["Two users at once: locks and isolation levels","When two transactions change the same rows, locks and isolation levels decide who waits and what each one sees.","Two people buy the last ticket at the same moment. How do you stop both from getting it?","What is a dirty read, and which isolation level prevents it?"]]);
// Level 4 · Advanced SQL: a new module on databases inside real apps
addMod("sql",3,{name:"Databases in real apps",course:["Well-Structured Queries: Databases in real apps (free, interactive)","https://well-structured-queries.vercel.app/app-db/1"],topics:[
 ["How apps send queries: drivers and ORMs","The app opens a connection, sends SQL with parameters and turns rows into objects; an ORM writes the SQL for you.","What does an ORM do, and when would you still write raw SQL?","Why should queries always use parameters instead of joining strings?"],
 ["N+1 queries","Loading a list, then running one more query per row: 1 + N calls. Fix it with a join or one IN (...) query.","A page shows 50 orders and runs 51 queries. What is wrong and how do you fix it?","How can a tester spot N+1 queries?"],
 ["Pagination: OFFSET vs keyset","OFFSET 100000 makes the database skip rows every time; keyset pagination continues from the last id seen.","Why does page 5,000 load slowly with LIMIT/OFFSET?","Write a keyset query for the next 20 orders after id 981."],
 ["Changing a live schema safely","Add columns that allow NULL, fill them in steps, then switch the code: no long locks, no downtime.","How do you rename a column without breaking the running app?","What can go wrong when adding a NOT NULL column to a big table?"]]});
setDays("sql",[7,14,10,13,14]);
// The data courses also get the free interactive SQL course in their practice list.
["ds","de"].forEach(k=>{if(COURSE_PRACTICE[k])COURSE_PRACTICE[k].unshift(["Well-Structured Queries","https://well-structured-queries.vercel.app/app-db/1","Free interactive SQL course: watch each query run, step by step."])});

QBANK.sql.full.push(
 "In which order does the database run the parts of a SELECT query?",
 "What is the difference between COUNT(*) and COUNT(column)?",
 "Why can a filter in WHERE turn a LEFT JOIN into an INNER JOIN?",
 "What is an N+1 query problem, and how do you fix it?",
 "OFFSET pagination vs keyset pagination: which is faster for deep pages, and why?",
 "What is an upsert?");
})();
