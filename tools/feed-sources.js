// Companies whose official careers pages feed the Get hired page every day (tools/feeds.js).
// Only real employers hiring for themselves: no job agencies, no "consultancies" that collect students, no aggregators.
// Each entry: { name, ats, board }
//   name   company name, as students know it
//   ats    the hiring system the company uses for its careers page:
//            "greenhouse"      board = the name in job-boards.greenhouse.io/<board>
//            "lever"           board = the name in jobs.lever.co/<board>
//            "ashby"           board = the name in jobs.ashbyhq.com/<board>
//            "smartrecruiters" board = the name in jobs.smartrecruiters.com/<board>
//            "workable"        board = the name in apply.workable.com/<board>
// To add a company: open its careers page; if the address is one of the five above, copy the name after the "/".
// The daily run lists every company that failed in status/feed-report.md. Fix or remove those entries.
module.exports = [
  // Indian companies: tech, fintech, sales and operations roles across India
  { name: "Razorpay", ats: "greenhouse", board: "razorpaysoftwareprivatelimited" },
  { name: "Groww", ats: "greenhouse", board: "groww" },
  { name: "Paytm", ats: "lever", board: "paytm" },
  { name: "Paytm Payments Services", ats: "lever", board: "paytmpayments" },
  { name: "Fam (FamPay)", ats: "lever", board: "fampay" },
  { name: "Hevo Data", ats: "lever", board: "hevodata" },
  { name: "CRED", ats: "lever", board: "cred" },
  { name: "Meesho", ats: "lever", board: "meesho" },
  { name: "Parspec", ats: "ashby", board: "parspec" },
  { name: "Karya", ats: "greenhouse", board: "karya" },
  { name: "PhonePe", ats: "greenhouse", board: "phonepe" },
  { name: "Freshworks", ats: "smartrecruiters", board: "Freshworks" },
  { name: "Sprinto", ats: "lever", board: "Sprinto" },
  { name: "Mindtickle", ats: "lever", board: "mindtickle" },
  { name: "Acceldata", ats: "lever", board: "acceldata" },
  { name: "Stable Money", ats: "lever", board: "stable-money1" },
  { name: "Gushwork", ats: "lever", board: "gushwork" },
  { name: "AlphaGrep", ats: "greenhouse", board: "alphagrepsecurities" },
  // Global companies with large India offices
  { name: "Agoda", ats: "greenhouse", board: "agoda" },
  { name: "MongoDB", ats: "greenhouse", board: "mongodb" },
  { name: "Nasdaq", ats: "greenhouse", board: "nasdaq" },
  { name: "New Relic", ats: "greenhouse", board: "newrelic" },
  { name: "DoorDash India", ats: "greenhouse", board: "doordashindia" },
  { name: "Tide", ats: "greenhouse", board: "tide" },
  { name: "AlphaSense India", ats: "greenhouse", board: "alphasenseindia" },
  { name: "Saviynt", ats: "lever", board: "saviynt" },
  { name: "HighLevel", ats: "lever", board: "gohighlevel" },
  { name: "JumpCloud", ats: "lever", board: "jumpcloud" },
  { name: "Ema", ats: "ashby", board: "ema" },
  // Marketing, media, consulting and research (not only engineering)
  { name: "WPP", ats: "greenhouse", board: "wpp" },
  { name: "WPP Media", ats: "greenhouse", board: "wppmedia" },
  { name: "Capco", ats: "greenhouse", board: "capco" },
  { name: "Guidepoint", ats: "greenhouse", board: "guidepoint" },
  { name: "Dun & Bradstreet", ats: "lever", board: "dnb" },
  // Healthcare and life sciences
  { name: "Endpoint Clinical", ats: "lever", board: "endpointclinical" },
  // Manufacturing, automotive and core engineering
  { name: "Bosch", ats: "smartrecruiters", board: "BoschGroup" },
  { name: "Continental", ats: "smartrecruiters", board: "Continental" },
  { name: "Ubisoft", ats: "smartrecruiters", board: "Ubisoft2" },
];
