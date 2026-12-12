// "Practise it in your browser": free interactive exercises made by others, linked (never copied) from matching topics.
// SQLBolt (sqlbolt.com): each lesson ends with a query you type and run in the browser. No sign-up.
// Only lesson pages: SQLBolt topic pages (subqueries, set operations) are reading only, so they are not linked here.
const TRYIT={};
(()=>{const L=(n,s)=>["SQLBolt lesson "+n,"https://sqlbolt.com/lesson/"+s];
const sel=L(1,"select_queries_introduction"),agg=L(10,"select_queries_with_aggregates"),grp=L(11,"select_queries_with_aggregates_pt_2"),
 join=L(6,"select_queries_with_joins"),outer=L(7,"select_queries_with_outer_joins"),
 create=L(16,"creating_tables");
// Topic name -> exercises, in the order to do them.
const M={
 "SELECT and FROM":[sel],"WHERE":[L(2,"select_queries_with_constraints"),L(3,"select_queries_with_constraints_pt_2")],
 "ORDER BY and LIMIT":[L(4,"filtering_sorting_query_results")],"DISTINCT and aliases":[L(4,"filtering_sorting_query_results")],
 "Aggregate functions":[agg],"GROUP BY and HAVING":[grp],"INNER JOIN":[join],"LEFT and RIGHT JOIN":[outer],"FULL OUTER and CROSS JOIN":[outer],
 "NULL handling: COALESCE and NULLIF":[L(8,"select_queries_with_nulls")],"String, date and number functions":[L(9,"select_queries_with_expressions")],
 "The order a query runs in":[L(12,"select_queries_order_of_execution")],
 "INSERT, UPDATE, DELETE":[L(13,"inserting_rows"),L(14,"updating_rows"),L(15,"deleting_rows")],
 "CREATE and ALTER TABLE":[create,L(17,"altering_tables"),L(18,"dropping_tables")],"Data types":[create],"Keys and constraints":[create],
 // Same exercises for the short SQL modules in Data Analyst and Data Science
 "SELECT, WHERE, ORDER BY":[sel,L(4,"filtering_sorting_query_results")],"SELECT, WHERE and ORDER BY":[sel,L(4,"filtering_sorting_query_results")],
 "Aggregates and GROUP BY":[agg,grp],"GROUP BY and aggregates":[agg,grp],"JOINs":[join,outer],"Joins":[join,outer]};
// Only SQL modules: the SQL course, and modules elsewhere whose course is SQLBolt.
Object.keys(SYL).forEach(k=>SYL[k].levels.forEach(Lv=>Lv.modules.forEach(m=>{
 if(k!=="sql"&&!(m.course&&/^https:\/\/sqlbolt\.com/.test(m.course[1])))return;
 m.topics.forEach(t=>{const a=t.split("|")[0];if(M[a])TRYIT[k+"::"+a]=M[a]})})))})();
