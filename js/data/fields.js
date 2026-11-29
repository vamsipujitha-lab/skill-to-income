// Fields of work for the Get hired page: one list for everyone, not only engineers.
// Each field: [key, name shown, words used to search job sites, pattern that sorts a job title into it].
// tools/feeds.js (daily company openings) and the page both use this list. The first matching field wins,
// so the order matters: "Data engineer" is Data, "Quality engineer" is Core engineering, "QA tester" is Software.
const FIELDS=[
 ["health","Healthcare and life sciences","healthcare",/\b(clinical|pharma\w*|medical|nurs(e|ing)|doctor|physician|healthcare|hospital|patient|lab(oratory)? (technician|assistant)|biotech\w*|life sciences?|regulatory affairs|pharmacovigilance|dental|therap(y|ist))\b/i],
 ["legal","Legal and compliance","legal associate",/\b(legal|lawyer|advocate|counsel|paralegal|compliance|company secretary|contract manager)\b/i],
 ["teach","Teaching and training","teacher",/\b(teacher|tutor|faculty|lecturer|professor|instructor|educator|academic|trainer|teaching|curriculum)\b/i],
 ["finance","Finance, banking and accounting","accountant",/\b(accounts|accountant|accounting|finance|financial|audit(or)?|tax(ation)?|payroll|credit|loan|banking|treasury|chartered|invest(ment)?|fp&a|billing|collections?|underwrit\w*|actuar\w*|reconciliation|gst|tally)\b/i],
 ["hr","HR, admin and recruiting","HR executive",/\b(hr|hrbp|human resources?|recruit(er|ment|ing)?|talent acquisition|people (partner|operations|ops)|admin(istration|istrative)?|office (assistant|manager|coordinator)|executive assistant|receptionist|front office|data entry)\b/i],
 ["design","Design and content","graphic designer",/\b(designer|ux|ui|graphic|visual|video (editor|producer)|animat(or|ion)|motion|illustrat\w*|content (writer|creator|editor|specialist|strategist)|copywriter|creative|editor|photographer|writer)\b/i],
 ["marketing","Marketing and media","digital marketing",/\b(marketing|seo|sem|social media|brand(ing)?|growth|digital media|media (planner|buyer|executive)|public relations|pr executive|communications?|campaign|performance marketing|influencer)\b/i],
 ["sales","Sales and business development","sales executive",/\b(sales|business development|bde|bdm|account executive|account manager|relationship (manager|officer|executive)|key account|partnerships?|pre-?sales|inside sales|territory|merchant|field (sales|executive|officer)|channel)\b/i],
 ["support","Customer support and service","customer support",/\b(customer (support|service|success|care|experience|happiness)|support (executive|associate|specialist|representative)|call (centre|center)|contact (centre|center)|chat support|voice process|non-voice|bpo|client servic(e|ing)|helpline)\b/i],
 ["data","Data and AI","data analyst",/\b(data|machine learning|ml|ai|artificial intelligence|analytics|business intelligence|bi|power bi|tableau|statistic(s|ian)|nlp|computer vision|deep learning|llm|genai|mis executive)\b/i],
 ["it","Software and IT","software engineer",/\b(software|developer|programmer|sde|full[ -]?stack|front[ -]?end|back[ -]?end|web|android|ios|mobile|devops|sre|site reliability|cloud|network (engineer|administrator)|system(s)? (admin|administrator|engineer)|sysadmin|it (support|executive|engineer|analyst)|desktop support|help ?desk|qa|quality assurance|tester|testing|sdet|test (engineer|automation)|automation engineer|security|cyber|soc|salesforce|sap|erp|database|dba|technical support|engineer(ing)? (i|ii|1|2)|platform engineer|infrastructure)\b/i],
 ["core","Core engineering and manufacturing","graduate engineer trainee",/\b(mechanical|electrical|electronics?|embedded|firmware|vlsi|asic|fpga|hardware|pcb|civil|structural|manufacturing|production|quality (engineer|control|inspector|manager)|maintenance|plant|process engineer|design engineer|cad|cae|automotive|instrumentation|chemical|piping|hvac|site engineer|tool(ing)? engineer|r&d engineer|technician|diploma|iti|machinist|welding|safety officer)\b/i],
 ["ops","Operations and supply chain","operations executive",/\b(operations?|ops|supply chain|logistics|warehouse|procurement|purchase|purchasing|delivery|fleet|inventory|store (manager|executive|associate)|dispatch|shipping|vendor|sourcing|facility|facilities)\b/i],
 ["product","Product and project management","product manager",/\b(product (manager|owner|analyst|management|associate)|project (manager|coordinator|associate|management)|program(me)? (manager|coordinator)|scrum master|pmo)\b/i],
 ["research","Research, consulting and analysis","business analyst",/\b(analyst|consultant|consulting|research(er)?|strategy|strategist|advisory|economist|associate)\b/i],
 ["other","Other","fresher",/./]];
// Job programs belong to a field, so "Ready to apply?" from a program opens the right field.
const PROG_FIELD={sde:"it",fullstack:"it",sdet:"it",mobile:"it",devops:"it",cyber:"it",data:"data",ds:"data",aiml:"data",ece:"core",eee:"core",mech:"core",civil:"core"};
// Sorts a job title into a field. "Senior Product Designer" is Design; a title matching nothing is Other.
function fieldOf(title){const t=String(title||"");for(const f of FIELDS)if(f[3].test(t))return f[0];return "other"}
// Safety rules for every opening (used by tools/feeds.js, tools/check.js and the page).
// money: asks the candidate to pay. Bank jobs about "fixed deposits" are fine; "security deposit" or "registration fee" is not.
// contact: an Indian mobile number or an email address in the title, company, city or pay (we never publish personal contacts).
const JOB_SAFETY={
 money:/\b(registration|training|joining|security|processing|laptop|kit|refundable|interview|application|placement)\s*(fee|fees|deposit|deposits|charge|charges|amount)\b|\bpay\s+(rs\.?|₹|inr)\s*\d/i,
 contact:/(?<!\d)(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}(?!\d)|[\w.+-]+@[\w-]+\.[a-z]{2,}/i};
