// Checked openings for the Get hired page (#get-hired): jobs, internships and freelance gigs for students and freshers.
// Add an opening ONLY after checking it yourself:
//   1. The link opens the company's own careers page or application form (not a stranger's post, not a paid "agency").
//   2. Nothing asks the student for money (training fee, joining fee, security deposit, laptop fee ...).
//   3. The closing date is real. Expired openings hide by themselves; delete them in the next update.
//   4. No personal phone numbers or personal email addresses.
// Fields:
//   id       unique: lower-case letters, digits and "-" (for example "2026-12-acme-data-analyst")
//   type     "job" | "intern" | "free"
//   role     job title, as the company writes it
//   company  company name
//   city     city name, or "Remote"
//   exp      experience as text ("Fresher", "0–1 year", "3 months" for internships)
//   min      least years of experience asked: 0 (freshers), 1 or 3
//   pay      optional text ("₹3–4.5 LPA", "₹10,000 a month", "₹2,500 fixed"); leave "" if not shown
//   skills   up to 6 short skills
//   program  optional job program key it fits ("data", "sde", "ece" ...), so the Get hired filter can find it
//   link     https link to the company's own page or form
//   closes   last date "YYYY-MM-DD", or "" if not shown (then it hides 45 days after "added")
//   added    date it was added "YYYY-MM-DD"
//   source   "checked" (a volunteer opened and checked it) or "careers" (copied from the company's careers page)
//   by       optional: GitHub name of the person who shared it, shown as "Shared by ..."
// Run  node tools/check.js  after any change.
const OPENINGS={
 updated:"2026-11-29",
 items:[
 ]};
