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
  // Added 29 Nov 2026 after a trial run (name checked on the board, or by search): tech companies hiring in India
  { name: "Stripe", ats: "greenhouse", board: "stripe" },
  { name: "Databricks", ats: "greenhouse", board: "databricks" },
  { name: "Okta", ats: "greenhouse", board: "okta" },
  { name: "Zscaler", ats: "greenhouse", board: "zscaler" },
  { name: "Cloudflare", ats: "greenhouse", board: "cloudflare" },
  { name: "GitLab", ats: "greenhouse", board: "gitlab" },
  { name: "Rubrik", ats: "greenhouse", board: "rubrik" },
  { name: "Everpure (Pure Storage)", ats: "greenhouse", board: "purestorage" },
  { name: "Twilio", ats: "greenhouse", board: "twilio" },
  { name: "Elastic", ats: "greenhouse", board: "elastic" },
  { name: "Netskope", ats: "greenhouse", board: "netskope" },
  { name: "Harness", ats: "greenhouse", board: "harnessinc" },
  { name: "Celonis", ats: "greenhouse", board: "celonis" },
  { name: "Commvault", ats: "greenhouse", board: "commvault" },
  { name: "Coinbase", ats: "greenhouse", board: "coinbase" },
  { name: "Toast", ats: "greenhouse", board: "toast" },
  { name: "Sumo Logic", ats: "greenhouse", board: "sumologic" },
  { name: "ChargePoint", ats: "greenhouse", board: "chargepoint" },
  { name: "Samsara", ats: "greenhouse", board: "samsara" },
  { name: "Yugabyte", ats: "greenhouse", board: "yugabyte" },
  { name: "Druva", ats: "greenhouse", board: "druva" },
  { name: "InMobi", ats: "greenhouse", board: "inmobi" },
  { name: "Glance", ats: "greenhouse", board: "glance" },
  { name: "Observe.AI", ats: "greenhouse", board: "observeai" },
  { name: "Sigmoid", ats: "greenhouse", board: "sigmoid" },
  { name: "Zeta", ats: "lever", board: "zeta" },
  { name: "Nium", ats: "lever", board: "nium" },
  { name: "Netomi", ats: "lever", board: "netomi" },
  { name: "ValGenesis", ats: "lever", board: "valgenesis" },
  { name: "Sarvam AI", ats: "ashby", board: "sarvam" },
  { name: "NielsenIQ", ats: "smartrecruiters", board: "NielsenIQ" },
  { name: "Experian", ats: "smartrecruiters", board: "Experian" },
  { name: "Western Digital", ats: "smartrecruiters", board: "WesternDigital" },
  { name: "Sutherland", ats: "smartrecruiters", board: "Sutherland" },
  { name: "Atlan", ats: "ashby", board: "atlan" },   // confirmed: atlan.com/careers loads this board (Dec 2026)
];

// Trial boards: names we think a company uses on one of the five hiring systems. The daily run only CHECKS them and lists the
// result in status/feed-report.md ("Trial boards"): how many openings in India, and the name the hiring system gives the board.
// Their openings are NOT shown on the site. After checking that a board really belongs to that company, move it to the main
// list above (it then shows from the next morning); remove boards that are not found.
module.exports.TRY = [
  // Board works and has India openings, but the company name is not shown by the hiring system: check before moving up.
  { name: "Composio", ats: "ashby", board: "composio" },
  // Dec 2026: Indian and India-hiring tech companies to try. Checked every morning; only listed in the report until moved up.
  { name: "Postman", ats: "greenhouse", board: "postman" },
  { name: "BrowserStack", ats: "greenhouse", board: "browserstack" },
  { name: "Rippling", ats: "ashby", board: "rippling" },
  { name: "Chargebee", ats: "lever", board: "chargebee" },
  { name: "ShareChat", ats: "lever", board: "sharechat" },
  { name: "Dream Sports (Dream11)", ats: "lever", board: "dreamsports" },
  { name: "Udaan", ats: "lever", board: "udaan" },
  { name: "Smallcase", ats: "lever", board: "smallcase" },
  { name: "Jupiter", ats: "lever", board: "jupiter-money" },
  { name: "Plivo", ats: "lever", board: "plivo" },
  { name: "Exotel", ats: "lever", board: "exotel" },
  { name: "Spinny", ats: "lever", board: "spinny" },
  { name: "CleverTap", ats: "lever", board: "clevertap" },
  { name: "Whatfix", ats: "lever", board: "whatfix" },
  { name: "MoEngage", ats: "greenhouse", board: "moengage" },
  { name: "Innovaccer", ats: "greenhouse", board: "innovaccer" },
  { name: "Hasura", ats: "lever", board: "hasura" },
  { name: "Uniphore", ats: "lever", board: "uniphore" },
  { name: "Cashfree Payments", ats: "lever", board: "cashfree" },
  { name: "slice", ats: "lever", board: "sliceit" },
  { name: "Zepto", ats: "lever", board: "zeptonow" },
  { name: "Confluent", ats: "ashby", board: "confluent" },
  { name: "Snowflake", ats: "ashby", board: "snowflake" },
  { name: "Notion", ats: "ashby", board: "notion" },
  { name: "Coursera", ats: "greenhouse", board: "coursera" },
];
