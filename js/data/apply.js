// "Where to apply": free places to find jobs, internships and apprenticeships, mostly for students and freshers in India.
// Each entry: [name, https link, one-line note, who it suits]. "who" is a list of: it, core (ECE/EEE/Mech/Civil), all.
// Rules: official or well-known free sites only; never sites that charge job seekers to apply.
const APPLY={
 sections:[
  {id:"govt",title:"Government and official (free)",note:"Run by the Government of India. Registration and applying are free.",items:[
   ["National Career Service (NCS)","https://www.ncs.gov.in/","Government job portal: private and government jobs, job fairs and career counselling.",["all"]],
   ["Apprenticeship India (NAPS)","https://www.apprenticeshipindia.gov.in/","Paid apprenticeships with companies for ITI, diploma, graduate and other students.",["all"]],
   ["NATS: National Apprenticeship Training Scheme","https://nats.education.gov.in/","One-year paid apprenticeships for engineering and diploma graduates, with a government certificate.",["core","it"]],
   ["PM Internship Scheme","https://pminternship.mca.gov.in/","12-month internships in top companies with a monthly stipend (check the age and income rules).",["all"]],
   ["AICTE Internship Portal","https://internship.aicte-india.org/","Internships for students of AICTE-approved colleges.",["all"]],
   ["Staff Selection Commission (SSC)","https://ssc.gov.in/","Central government exams (for example JE for engineers, CGL).",["core","all"]],
   ["UPSC (Engineering Services and more)","https://upsc.gov.in/","Engineering Services Examination (ESE) and other central government exams.",["core"]]
  ]},
  {id:"boards",title:"Job and internship websites",note:"Free for job seekers. Make a clean profile, add your GitHub link, and set job alerts.",items:[
   ["LinkedIn Jobs","https://www.linkedin.com/jobs/","Jobs and internships; recruiters search profiles here, so keep yours complete.",["all"]],
   ["Naukri","https://www.naukri.com/","India's biggest job site; good for fresher and experienced roles.",["all"]],
   ["Indeed India","https://in.indeed.com/","Large job search across companies and cities.",["all"]],
   ["foundit (Monster India)","https://www.foundit.in/","Jobs across IT and core engineering.",["all"]],
   ["Internshala","https://internshala.com/","Internships and fresher jobs, many work-from-home.",["all"]],
   ["Wellfound (startups)","https://wellfound.com/","Jobs at startups, often with salary shown up front.",["it"]],
   ["Instahyre","https://www.instahyre.com/","Tech jobs where companies contact you.",["it"]],
   ["Cutshort","https://cutshort.io/","Tech jobs with skills-based matching.",["it"]],
   ["Unstop","https://unstop.com/","Competitions, hackathons and hiring challenges for students.",["all"]],
   ["apna","https://apna.co/","Local jobs and fresher roles in many cities.",["all"]]
  ]},
  {id:"campus",title:"Fresher hiring at large IT companies",note:"Apply only on the company's own site. They never ask for money to give you a job.",items:[
   ["TCS careers (NQT and NextStep)","https://www.tcs.com/careers","TCS National Qualifier Test and campus / off-campus drives.",["it","core"]],
   ["Infosys careers","https://www.infosys.com/careers/","Fresher and experienced roles.",["it","core"]],
   ["Wipro careers","https://careers.wipro.com/","Fresher programs and open roles.",["it","core"]],
   ["Accenture India careers","https://www.accenture.com/in-en/careers","Fresher and experienced roles in India.",["it"]],
   ["Cognizant careers","https://careers.cognizant.com/","Fresher programs and open roles.",["it"]],
   ["HCLTech careers","https://www.hcltech.com/careers","Fresher and experienced roles.",["it","core"]]
  ]},
  {id:"free",title:"Freelance and test-for-pay",note:"Start with small jobs, deliver well, and collect reviews. Never pay anyone to 'unlock' work.",items:[
   ["Upwork","https://www.upwork.com/","Freelance projects in development, testing, data, design and writing.",["it"]],
   ["Fiverr","https://www.fiverr.com/","Sell small fixed-price services (gigs).",["it"]],
   ["Freelancer.com","https://www.freelancer.com/","Bid on freelance projects.",["it"]],
   ["uTest","https://www.utest.com/","Get paid to test apps and websites from home (good for testers).",["it"]]
  ]},
  {id:"hack",title:"Hackathons that lead to jobs",note:"Good projects and wins here help your resume and get you noticed.",items:[
   ["Devfolio","https://devfolio.co/","Student hackathons across India.",["it"]],
   ["HackerEarth challenges","https://www.hackerearth.com/challenges/","Hiring challenges and hackathons.",["it"]],
   ["Smart India Hackathon","https://www.sih.gov.in/","National hackathon run by the Government of India.",["all"]]
  ]},
  {id:"safe",title:"Stay safe from job scams",note:"Real employers never charge a fee to hire you.",items:[
   ["Report cyber fraud (National Cyber Crime Portal)","https://cybercrime.gov.in/","Report job and payment fraud online, or call the helpline 1930.",["all"]]
  ]}
 ],
 tips:[
  "Never pay a 'registration', 'training' or 'security deposit' fee to get a job. Real companies do not ask for money.",
  "Check that offer letters come from the company's own email domain (for example @tcs.com), not Gmail or Yahoo.",
  "Search the company name with the word 'scam' or 'reviews' before you share documents.",
  "Do not share OTPs, bank details or Aadhaar copies before you have a verified offer.",
  "Apply on the company's own careers page whenever you can."
 ]
};
