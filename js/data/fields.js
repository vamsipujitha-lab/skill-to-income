// Fields of work for the Get hired page: one list for everyone, not only engineers.
// Each field: [key, name shown, words used to search job sites, pattern that sorts a job title into it].
// tools/feeds.js (daily company openings) and the page both use this list. The first matching field wins,
// so the order matters: "Data engineer" is Data, "Quality engineer" is Core engineering, "QA tester" is Software.
const FIELDS=[
 ["health","Healthcare and life sciences","healthcare",/\b(clinical|pharma\w*|medical|nurs(e|ing)|doctor|physician|healthcare|hospital|patient|lab(oratory)? (technician|assistant)|biotech\w*|life sciences?|regulatory affairs|pharmacovigilance|dental|therap(y|ist))\b/i],
 ["legal","Legal and compliance","legal associate",/\b(legal|lawyer|advocate|counsel|paralegal|compliance|grc|regulatory (assurance|compliance)|e-?discovery|forensics?|company secretary|contract manager)\b/i],
 ["teach","Teaching and training","teacher",/\b(teacher|tutor|faculty|lecturer|professor|instructor|educator|academic|trainer|teaching|curriculum|training|education|learning experience|training academy|facilitator|literacy)\b/i],
 ["finance","Finance, banking and accounting","accountant",/\b(accounts|accountant|accounting|finance|financial|audit(or)?|tax(ation)?|payroll|credit|loan|banking|treasury|chartered|invest(ment)?|fp&a|billing|collections?|underwrit\w*|actuar\w*|reconciliation|gst|tally|risk|ledger|regulatory reporting|expense|controlling|controller|internal audit|kyc|aml|fraud|finops|rtr|record to report|liquidity|real estate|fincrime|t&e)\b/i],
 ["hr","HR, admin and recruiting","HR executive",/\b(hr|hrbp|human resources?|recruit(er|ment|ing)?|talent acquisition|people (partner|operations|ops)|admin(istration|istrative)?|office (assistant|manager|coordinator)|executive assistant|receptionist|front office|data entry|people (and|&) culture|talent (management|partner|discovery)|sourcer|industrial relations|learning (&|and) development|l&d|workforce|employee|aquisition|people technology|coe)\b/i],
 ["design","Design and content","graphic designer",/\b(designer|ux|ui|graphic|visual|video (editor|producer)|animat(or|ion)|motion|illustrat\w*|content (writer|creator|editor|specialist|strategist)|copywriter|creative|editor|photographer|writer|copy|content|product design|design lead|artist|experience (&|and) design)\b/i],
 ["marketing","Marketing and media","digital marketing",/\b(marketing|seo|sem|social media|brand(ing)?|growth|digital media|media (planner|buyer|executive)|public relations|pr executive|communications?|campaign|performance marketing|influencer|crm|media planning|commerce|programmatic|paid social|client services|social|search|sports|entertainment|media solutions)\b/i],
 ["sales","Sales and business development","sales executive",/\b(sales|business development|bde|bdm|account executive|account manager|relationship (manager|officer|executive)|key account|partnerships?|pre-?sales|inside sales|territory|merchant|field (sales|executive|officer)|channel|account management|lrm)\b/i],
 ["support","Customer support and service","customer support",/\b(customer (support|service|success|care|experience|happiness)|support (executive|associate|specialist|representative)|call (centre|center)|contact (centre|center)|chat support|voice process|non-voice|bpo|client servic(e|ing)|helpline|support (specialist|engineer|analyst)|technical services|implementation|onboarding)\b/i],
 ["data","Data and AI","data analyst",/\b(data|machine learning|ml|ai|artificial intelligence|analytics|business intelligence|bi|power bi|tableau|statistic(s|ian)|nlp|computer vision|deep learning|llm|genai|mis executive)\b/i],
 ["it","Software and IT","software engineer",/\b(software|developer|programmer|sde|full[ -]?stack|front[ -]?end|back[ -]?end|web|android|ios|mobile|devops|sre|site reliability|cloud|network (engineer|administrator)|system(s)? (admin|administrator|engineer)|sysadmin|it (support|executive|engineer|analyst)|desktop support|help ?desk|qa|quality assurance|tester|testing|sdet|test (engineer|automation)|automation engineer|security|cyber|soc|salesforce|sap|erp|database|dba|technical support|engineer(ing)? (i|ii|1|2)|platform engineer|infrastructure|architect|solutions? engineer|application engineer|forward deployed|powerapps|react|angular|java|python|\.net|prod(uction)? support|incident management|staff engineer|tech lead|engineering manager|manager,? engineering|software architect|fabric|stibo|requirement(s)? engineer|hil|test engineer|architect\w*|incident manager|service management|o365|technology services|mdm|pam|director of engineering|vp,? engineering|information security|security risk)\b/i],
 ["core","Core engineering and manufacturing","graduate engineer trainee",/\b(mechanical|electrical|electronics?|embedded|firmware|vlsi|asic|fpga|hardware|pcb|civil|structural|manufacturing|production|quality (engineer|control|inspector|manager)|maintenance|plant|process engineer|design engineer|cad|cae|automotive|instrumentation|chemical|piping|hvac|site engineer|tool(ing)? engineer|r&d engineer|technician|diploma|iti|machinist|welding|safety officer|plc|controls|reliability|industrial engineer|smt|npd|engineering change|braking|ecu|line (leader|engineer)|process engineer|systems? integration)\b/i],
 ["ops","Operations and supply chain","operations executive",/\b(operations?|ops|supply chain|logistics|warehouse|procurement|purchase|purchasing|delivery|fleet|inventory|store (manager|executive|associate)|dispatch|shipping|vendor|sourcing|facility|facilities|category|last mile|fulfil(l)?ment|cluster head|business operations|ceo'?s office|chief of staff|travel|capacity planner|team manager|demand plann(er|ing)|order processing|process associate)\b/i],
 ["product","Product and project management","product manager",/\b(product (manager|owner|analyst|management|associate)|project (manager|coordinator|associate|management)|program(me)? (manager|coordinator)|scrum master|pmo|program(me)? management)\b/i],
 ["research","Research, consulting and analysis","business analyst",/\b(analyst|consultant|consulting|research(er)?|strategy|strategist|advisory|economist|associate|survey|insights|business analyst|ba|sme|transformation)\b/i],
 ["other","Other","fresher",/./]];
// Job programs belong to a field, so "Ready to apply?" from a program opens the right field.
const PROG_FIELD={sde:"it",fullstack:"it",sdet:"it",sdetcs:"it",mobile:"it",devops:"it",cyber:"it",data:"data",ds:"data",aiml:"data",ece:"core",eee:"core",mech:"core",civil:"core",pm:"product"};
// Clear job names decide the field before general words do: "Product Manager - Voice AI" is Product, not AI;
// "SDE III (CRM)" is Software, not Marketing; "CST - Associate" (customer support team) is Support, not Research.
const FIELD_FIRST=[
 ["product",/\b(product (manager|owner|management)|program(me)? manager|project (manager|coordinator)|technical program manager|pmo|apm|scrum master)\b/i],
 ["marketing",/\b(product marketing|performance marketing)\b/i],
 ["data",/\b(data (engineer|scientist|science|analyst|steward|specialist|validation)|machine learning|ml engineer|ai engineer|analytics engineer|ai evaluations?|gen ?ai|generative ai)\b/i],
 ["core",/\b(hydraulics?|mechanical|mech design|power electronics|hardware design|electrical|manufacturing|production engineer|quality engineer|reliability engineer|brak(e|es|ing)|mechatronics)\b/i],
 ["it",/\b(sde|sdet|software|developer|programmer|full ?stack|back ?end|front ?end|devops|sre|autosar|tester|test engineer|qa|infosec|cybersecurity|threat|d365|dynamics 365|prod(uction)? support|salesforce|sap)\b/i],
 ["support",/\b(customer (support|service|care|experience|success|happiness)|cst|tse|technical (support|services)|product support|support (specialist|associate|engineer|executive|representative|account|operations)|specialist,? support|escalations?|call (centre|center)|voice process|chat support)\b/i],
 ["sales",/\b(kam|key accounts?|inside sales|sales|account executive|account manager|business development|relationship manager|partnerships?)\b/i],
 ["design",/\b(content (creator|writer)|copy ?writer|designer|illustrator|photographer|videographer|technical writer)\b/i],
 ["marketing",/\b(growth|crm manager|media planning|programmatic|paid social|social media)\b/i]];
// Sorts a job title into a field. "Senior Product Designer" is Design; a title matching nothing is Other.
function fieldOf(title){const t=String(title||"").replace(/[_/:|]+/g," ");
 // Security jobs are Software and IT even when they say "risk".
 if(/\b(information|cyber|cloud|application|network) security\b|\bsecurity (engineer|analyst|architect)\b/i.test(t))return "it";for(const [k,r] of FIELD_FIRST)if(r.test(t))return k;for(const f of FIELDS){if(f[0]==="other"&&/\bengineer(ing)?\b/i.test(t))return "it";if(f[3].test(t))return f[0]}return "other"}
// Safety rules for every opening (used by tools/feeds.js, tools/check.js and the page).
// money: asks the candidate to pay. Bank jobs about "fixed deposits" are fine; "security deposit" or "registration fee" is not.
// contact: an Indian mobile number or an email address in the title, company, city or pay (we never publish personal contacts).
const JOB_SAFETY={
 money:/\b(registration|training|joining|security|processing|laptop|kit|refundable|interview|application|placement)\s*(fee|fees|deposit|deposits|charge|charges|amount)\b|\bpay\s+(rs\.?|₹|inr)\s*\d/i,
 contact:/(?<!\d)(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)|[\w.+-]+@[\w-]+\.[a-z]{2,}/i};
// The daily list (js/data/feed.js) is packed so it stays small on GitHub's free hosting: shared tables (companies,
// cities, experience, skills) and one short row per opening. unpackFeed() turns it into FEED.items, the same objects
// as a hand-written opening. Row: [company, type, title, cities, remote, experience, field, skills, link end, id end,
// days since added, days since posted, pay]. Days count back from the "updated" date.
function placeLabel(cities,remote){if(remote&&!cities.length)return "Remote (India)";const f=cities[0]||"India";return (cities.length>1?`${f} +${cities.length-1}`:f)+(remote?" or remote":"")}
function unpackFeed(F){if(!F||typeof F!=="object")return [];if(Array.isArray(F.items))return F.items;
 const T=F.t||{},C=Array.isArray(F.co)?F.co:[],CI=T.city||[],EX=T.exp||[],SK=T.skill||[],base=Date.parse(String(F.updated||"").slice(0,10)+"T00:00:00Z");
 const ago=n=>Number.isInteger(n)&&n>=0&&n<4000&&!isNaN(base)?new Date(base-n*864e5).toISOString().slice(0,10):"",str=v=>typeof v==="string"?v:"";
 const items=[];(Array.isArray(F.rows)?F.rows:[]).forEach(r=>{if(!Array.isArray(r))return;const c=C[r[0]];if(!Array.isArray(c))return;
  const cities=(Array.isArray(r[3])?r[3]:[]).map(i=>CI[i]).filter(x=>typeof x==="string"),e=Array.isArray(EX[r[5]])?EX[r[5]]:["",null];
  items.push({id:str(c[2])+String(r[9]),type:["job","intern","free"][r[1]]||"",role:str(r[2]),company:str(c[0]),city:placeLabel(cities,r[4]===1),cities,exp:str(e[0]),min:Number.isInteger(e[1])?e[1]:null,
   field:str(r[6]),skills:(Array.isArray(r[7])?r[7]:[]).map(i=>SK[i]).filter(x=>typeof x==="string"),link:str(c[1])+str(r[8]),added:ago(r[10]),posted:ago(r[11]),pay:str(r[12]),closes:"",source:"careers"})});
 F.items=items;return items}
