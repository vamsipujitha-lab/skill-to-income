// Data Science and Machine Learning: course, job program, questions and videos (added 28 Nov 2026).
// Videos: many come from a community 'Master AI' list (CS50, 3Blue1Brown, StatQuest, Karpathy, Corey Schafer),
// the rest were found by YouTube search. Every video was checked to be online, and the spoken language was checked
// (Hindi picks are from channels that teach in Hindi). Weak picks from that list (very few views or re-uploads)
// were replaced with stronger videos on the same subject.
(()=>{const v=(id,t,ch,len)=>yt(id,t,ch,len),G=r=>"https://github.com/"+r;
SYL.ds={name:"Data Science and Machine Learning",short:"Data Science",color:"var(--l-ds)",days:120,perDay:"2 hr",group:"AI",
 forWho:"Students and working people from any branch who like maths and coding and want to answer questions with data. No experience needed; the first level teaches Python.",
 outcome:["Write clean Python, SQL and pandas to load, clean and explore real data","Use statistics to test ideas honestly, including A/B tests","Build, evaluate and tune machine learning models with scikit-learn and XGBoost","Ship a model as an app or API, track experiments and watch for drift"],
 cert:"IBM Data Science Professional Certificate or Google Advanced Data Analytics Certificate (free to audit on Coursera; financial aid available for the certificate)",
 note:"<strong>Data Analyst or Data Scientist?</strong> Analysts mostly explain what happened (SQL, Excel, dashboards). Scientists also predict what will happen (statistics and machine learning). If you are new, the Python &amp; Data Analyst course is a gentler start; this course goes deeper into maths and models.",
 see:"https://roadmap.sh/ai-data-scientist",
 levels:[
 {name:"Python for data science",days:"Days 1\u201314",goal:"Write clean Python in notebooks and handle files and errors.",modules:[
  {name:"Python essentials",course:["CS50's Introduction to Programming with Python (free)", "https://cs50.harvard.edu/python/"],topics:[
   "Jupyter, Colab and Anaconda|Where data scientists write and run code.",
   "Variables, functions and types|The building blocks of every script.",
   "Conditionals and loops|Making decisions and repeating work.",
   "Lists, dictionaries and comprehensions|Holding and transforming collections of data.",
   "Exceptions and file handling|Reading CSV and text files safely.",
   "Unit tests with pytest|Checking your data code still works."]}]},
 {name:"Maths for data science",days:"Days 15\u201328",goal:"Understand the linear algebra, calculus and probability behind models.",modules:[
  {name:"Linear algebra",course:["Khan Academy: Linear algebra (free)", "https://www.khanacademy.org/math/linear-algebra"],topics:[
   "Vectors|Lists of numbers with a direction and a size.",
   "Span, basis and linear combinations|How vectors build a whole space.",
   "Matrices as transformations|What multiplying by a matrix does to data.",
   "Dot products|Measuring how similar two vectors are."]},
  {name:"Calculus and probability",course:["Khan Academy: Statistics and probability (free)", "https://www.khanacademy.org/math/statistics-probability"],topics:[
   "Derivatives|How fast a value changes.",
   "Chain rule and gradients|How models learn from their errors.",
   "Probability rules|Events, conditional probability and independence.",
   "Bayes' theorem|Updating beliefs when new evidence arrives."]}]},
 {name:"Statistics and SQL",days:"Days 29\u201346",goal:"Draw honest conclusions from data and fetch it with SQL.",modules:[
  {name:"Statistics for data science",course:["Khan Academy: Statistics and probability (free)", "https://www.khanacademy.org/math/statistics-probability"],topics:[
   "Mean, median, variance and spread|Summarising data with a few numbers.",
   "Probability distributions|Normal, binomial and Poisson.",
   "Sampling and the central limit theorem|Why averages behave so well.",
   "Hypothesis tests and p-values|Is a difference real or just chance?",
   "Confidence intervals|A range for the true value.",
   "A/B testing|Comparing two versions fairly.",
   "Correlation and causation|Related is not the same as caused."]},
  {name:"SQL for data science",course:["SQLBolt: interactive SQL lessons (free)", "https://sqlbolt.com"],topics:[
   "SELECT, WHERE and ORDER BY|Getting the rows you need.",
   "Joins|Combining tables.",
   "GROUP BY and aggregates|Totals and averages for each group.",
   "Window functions|Running totals and rankings.",
   "Subqueries and CTEs|Breaking a hard query into steps."]}]},
 {name:"Data wrangling and visualisation",days:"Days 47\u201364",goal:"Clean, combine and explore real datasets, then explain what you found.",modules:[
  {name:"NumPy and pandas",course:["Kaggle Learn: pandas (free)", "https://www.kaggle.com/learn/pandas"],topics:[
   "NumPy arrays|Fast maths on many numbers at once.",
   "pandas Series and DataFrames|Tables in Python.",
   "Filtering rows and columns|Picking only the data you need.",
   "Cleaning and missing values|Fixing types, gaps and duplicates.",
   "Grouping and aggregating|Summaries by category.",
   "Merging and reshaping|Joining tables and pivoting."]},
  {name:"Visualisation and EDA",course:["Kaggle Learn: Data Visualization (free)", "https://www.kaggle.com/learn/data-visualization"],topics:[
   "Matplotlib and Seaborn charts|Line, bar, histogram and scatter plots.",
   "Exploratory data analysis|A step-by-step first look at a new dataset.",
   "Telling a story with data|Charts and words that lead to a decision."]}]},
 {name:"Machine learning",days:"Days 65\u201392",goal:"Train, evaluate and improve models with scikit-learn.",modules:[
  {name:"Supervised learning",course:["Kaggle Learn: Intro to Machine Learning (free)", "https://www.kaggle.com/learn/intro-to-machine-learning"],topics:[
   "The machine learning workflow|From a business question to a trained model.",
   "Linear regression|Predicting a number.",
   "Logistic regression|Predicting yes or no.",
   "Decision trees|Questions that split the data.",
   "Random forests|Many trees voting together.",
   "Gradient boosting and XGBoost|Trees that fix each other's mistakes.",
   "Feature engineering|Turning raw data into useful inputs."]},
  {name:"Evaluating and improving models",course:["Google Machine Learning Crash Course (free)", "https://developers.google.com/machine-learning/crash-course"],topics:[
   "Train, validation and test sets|Honest scoring of a model.",
   "Cross-validation|Testing on every part of the data.",
   "Confusion matrix, precision and recall|Seeing where a classifier goes wrong.",
   "ROC curve and AUC|Comparing classifiers at every threshold.",
   "Bias, variance and regularisation|Underfitting, overfitting and how to fix them.",
   "Hyperparameter tuning|Finding the best settings.",
   "scikit-learn pipelines|Clean, repeatable preprocessing and training."]},
  {name:"Unsupervised learning",course:["scikit-learn: Unsupervised learning guide", "https://scikit-learn.org/stable/unsupervised_learning.html"],topics:[
   "K-means clustering|Grouping similar rows.",
   "PCA and dimensionality reduction|Fewer columns, same story.",
   "Anomaly detection|Spotting unusual data."]}]},
 {name:"Deep learning, NLP and time series",days:"Days 93\u2013106",goal:"Know when deep learning helps, and work with text and time data.",modules:[
  {name:"Neural networks",course:["fast.ai: Practical Deep Learning for Coders (free)", "https://course.fast.ai"],topics:[
   "What a neural network is|Layers of simple units that learn patterns.",
   "Gradient descent and backpropagation|How networks learn.",
   "PyTorch basics|Tensors, models and training loops.",
   "Convolutional neural networks|Deep learning for images."]},
  {name:"Text, LLMs and time series",course:["Hugging Face LLM Course (free)", "https://huggingface.co/learn/llm-course"],topics:[
   "Text data and embeddings|Turning words into numbers.",
   "Transformers and LLMs for data science|What large language models are and how they work.",
   "Time series forecasting|Predicting the next values in a sequence.",
   "Using LLMs in data work|Asking an LLM to clean, label or summarise data, and checking it."]}]},
 {name:"Deployment, MLOps and career",days:"Days 107\u2013120",goal:"Ship a model people can use, keep it healthy, and get hired.",modules:[
  {name:"From notebook to product",course:["Made With ML: MLOps course (free)", "https://madewithml.com/courses/mlops/"],topics:[
   "Streamlit data apps|A web app from a Python script.",
   "Serving a model with FastAPI and Docker|A prediction API anyone can call.",
   "Experiment tracking with MLflow|Recording every run and model.",
   "Model monitoring and data drift|Noticing when a model goes stale."]},
  {name:"Portfolio and interviews",course:["Kaggle: datasets, notebooks and competitions", "https://www.kaggle.com/learn"],topics:[
   "Kaggle notebooks and competitions|Practising on real problems.",
   "Portfolio projects on GitHub|Projects that get interviews.",
   "Data science interview prep|SQL, statistics, ML and case rounds."]}]}
 ],
 repos:[["microsoft/ML-For-Beginners",G("microsoft/ML-For-Beginners"),"A free 12-week machine learning course with lessons and quizzes."],["jakevdp/PythonDataScienceHandbook",G("jakevdp/PythonDataScienceHandbook"),"The full Python Data Science Handbook as free notebooks."],["DataTalksClub/machine-learning-zoomcamp",G("DataTalksClub/machine-learning-zoomcamp"),"A free ML engineering course with homework and projects."],["GokuMohandas/Made-With-ML",G("GokuMohandas/Made-With-ML"),"Learn to design, develop, deploy and iterate on ML systems."]],
 next:["AI with Projects (generative AI and agents)","DevOps & Cloud (deploying at scale)","Specialise: NLP, computer vision or time series"]};
CAP.ds=[
 {lv:"Beginner",t:"Customer churn analysis",b:"Explore a telecom customer dataset, test which factors are linked to leaving with proper statistics, and explain the findings with charts.",c:["pandas","EDA","Hypothesis tests","Charts","Storytelling"],s:["Pick a churn dataset on Kaggle","Clean it and write down each decision","Explore and test 3 ideas","Write a one-page summary for a manager"],r:["microsoft/Data-Science-For-Beginners",G("microsoft/Data-Science-For-Beginners")]},
 {lv:"Intermediate",t:"Price prediction with an app",b:"Predict house or used-car prices with linear models and XGBoost, compare them honestly with cross-validation, and let people try it in a Streamlit app.",c:["Feature engineering","Cross-validation","XGBoost","Pipelines","Streamlit"],s:["Build a simple baseline first","Engineer features and tune","Explain errors and important features","Deploy a Streamlit app with a README"],r:["ageron/handson-ml3",G("ageron/handson-ml3")]},
 {lv:"Advanced",t:"End-to-end ML system",b:"Train a model with tracked experiments, serve it with FastAPI in Docker, and set up drift monitoring and a retraining plan.",c:["MLflow","FastAPI","Docker","Monitoring","Testing"],s:["Track experiments in MLflow","Serve the best model as an API","Add tests and a Docker image","Add drift reports and a retraining rule"],r:["DataTalksClub/mlops-zoomcamp",G("DataTalksClub/mlops-zoomcamp")]}];
CERTS.ds=[
 C_("Co","IBM Data Science Professional Certificate","IBM (on Coursera)","Entry","Free to watch; the certificate is paid (financial aid available)","https://www.coursera.org/professional-certificates/ibm-data-science",["Audit the courses for free","https://www.coursera.org/professional-certificates/ibm-data-science"],["Graded labs inside the course","https://www.coursera.org/professional-certificates/ibm-data-science"],"A well-known first certificate for data science."),
 C_("Co","Google Advanced Data Analytics Certificate","Google (on Coursera)","Intermediate","Free to watch; the certificate is paid (financial aid available)","https://www.coursera.org/professional-certificates/google-advanced-data-analytics",["Audit the courses for free","https://www.coursera.org/professional-certificates/google-advanced-data-analytics"],["Portfolio project inside the course","https://www.coursera.org/professional-certificates/google-advanced-data-analytics"],"Covers statistics, regression and machine learning."),
 C_("India","NPTEL Python for Data Science","NPTEL, IIT Madras","Entry","Course free; exam fee","https://nptel.ac.in/courses/106106212",["Lecture videos (free)","https://nptel.ac.in/courses/106106212"],["Weekly assignments","https://nptel.ac.in/courses/106106212"],""),
 C_("Free","Kaggle Learn certificates","Kaggle","Entry","Free","https://www.kaggle.com/learn",["Short free courses with notebooks","https://www.kaggle.com/learn"],["Kaggle competitions","https://www.kaggle.com/competitions"],"Free certificates for pandas, ML, feature engineering and more.")];
COURSE_PRACTICE.ds=[["Kaggle Learn","https://www.kaggle.com/learn","Free short courses with notebooks."],["Kaggle competitions","https://www.kaggle.com/competitions","Real problems with leaderboards."],["DataLemur","https://datalemur.com/sql-interview-questions","SQL and statistics interview questions."]];
if(Array.isArray(SYL.data.next))SYL.data.next.push("Data Science and Machine Learning (statistics and models)");
const T=(c,m)=>Object.entries(m).forEach(([t,x])=>{const k=c+"::"+t;if(!VIDEOS[k])VIDEOS[k]=x});
T("ds",{
 "Jupyter, Colab and Anaconda":{en:v("5pf0_bpNbkw","Jupyter Notebook Complete Beginner Guide - From Jupyter to Jupyterlab, Google Colab and Kaggle!","Rob Mulla","25:11"),hi:v("82P5N2m41jE","Installing Anaconda For Data Science | Jupyter Notebook for Machine Learning | Google Colab for ML","CampusX","37:06")},
 "Variables, functions and types":{en:v("JP7ITIXGpHk","CS50P - Lecture 0 - Functions, Variables","CS50","1:45:38"),hi:v("ORCuz7s5cCY","Variables and Data Types | Python Tutorial - Day #6","CodeWithHarry","16:45")},
 "Conditionals and loops":{en:[v("_b6NgY_pMdw","CS50P - Lecture 1 - Conditionals","CS50","56:08"),v("-7xg8pGcP6w","CS50P - Lecture 2 - Loops","CS50","1:20:47")],hi:[v("ceiuLR2ysas","If Else Conditional Statements in Python | Python Tutorial - Day #14","CodeWithHarry","19:27"),v("fIYVzKp0q5w","For Loops in Python | Python Tutorial - Day #17","CodeWithHarry","13:01")]},
 "Lists, dictionaries and comprehensions":{en:v("3dt4OGnU5sM","Python Tutorial: Comprehensions - How they work and why you should be using them","Corey Schafer","18:29"),hi:v("D2h_qI6Tx4M","Python Comprehensions | Python Tutorials For Absolute Beginners In Hindi #73","CodeWithHarry","15:56")},
 "Exceptions and file handling":{en:[v("LW7g1169v7w","CS50P - Lecture 3 - Exceptions","CS50","44:36"),v("KD-Yoel6EVQ","CS50P - Lecture 6 - File I/O","CS50","1:32:25")],hi:v("4LKo6dlku7M","Exception Handling in Python | Python Tutorial - Day #36","CodeWithHarry","10:53")},
 "Unit tests with pytest":{en:v("tIrcxwLqzjQ","CS50P - Lecture 5 - Unit Tests","CS50","50:54")},
 "Vectors":{en:v("fNk_zzaMoSs","Vectors | Chapter 1, Essence of linear algebra","3Blue1Brown","9:51"),hi:v("OPEkYKgCrtg","Linear Algebra in Hindi || Matrices and Vectors in Machine Learning Mathematics","Unfold AI with Ajay","10:55")},
 "Span, basis and linear combinations":{en:v("k7RM-ot2NWY","Linear combinations, span, and basis vectors | Chapter 2, Essence of linear algebra","3Blue1Brown","9:59")},
 "Matrices as transformations":{en:v("kYB8IZa5AuE","Linear transformations and matrices | Chapter 3, Essence of linear algebra","3Blue1Brown","10:58")},
 "Dot products":{en:v("LyGKycYT2v0","Dot products and duality | Chapter 9, Essence of linear algebra","3Blue1Brown","14:11")},
 "Derivatives":{en:v("9vKqVkMQHKk","The paradox of the derivative | Chapter 2, Essence of calculus","3Blue1Brown","16:50")},
 "Chain rule and gradients":{en:v("YG15m2VwSjA","Visualizing the chain rule and product rule | Chapter 4, Essence of calculus","3Blue1Brown","15:56"),hi:v("k3B8ZoxTpOk","Tutorial 5 - Chain Rule Of Derivative In Backward Propagation","Krish Naik Hindi","12:07")},
 "Probability rules":{en:v("SrEmzdOT65s","Basic probability: Joint, marginal and conditional probability | Independence","zedstatistics","14:27"),hi:v("ndHDsvqmbuI","Mastering Probability for ML: Joint | Marginal | Conditional Probability and Bayes' Theorem","CampusX","1:20:28")},
 "Bayes' theorem":{en:v("HZGCoVF3YvM","Bayes theorem, the geometry of changing beliefs","3Blue1Brown","15:11"),hi:v("Fv_LGQKgWi0","Bayes Theorem Explained with Solved Example in Hindi","5 Minutes Engineering","11:08")},
 "Mean, median, variance and spread":{en:v("SzZ6GpcfoQY","Calculating the Mean, Variance and Standard Deviation, Clearly Explained!!!","StatQuest with Josh Starmer","14:22"),hi:v("iifEWPR8BY8","Descriptive Statistics - Measures of Spread","CampusX","23:49")},
 "Probability distributions":{en:[v("oI3hZJqXJuc","The Main Ideas behind Probability Distributions","StatQuest with Josh Starmer","5:14"),v("rzFX5NWojp0","The Normal Distribution, Clearly Explained!!!","StatQuest with Josh Starmer","5:12")],hi:v("bcv61eKpYto","Tutorial 9 - Normal Distribution And Its Empirical Formula","Krish Naik Hindi","10:47")},
 "Sampling and the central limit theorem":{en:v("YAlJCEDH2uY","The Central Limit Theorem, Clearly Explained!!!","StatQuest with Josh Starmer","7:35"),hi:v("-WmJDYBor7c","Session 43 - Central Limit Theorem | DSMP 2023","CampusX","1:51:34")},
 "Hypothesis tests and p-values":{en:v("vemZtEM63GY","p-values: What they are and how to interpret them","StatQuest with Josh Starmer","11:21"),hi:v("S94mx6OL7kM","Session 45 - Hypothesis Testing Part 1 | DSMP 2023","CampusX","1:59:16")},
 "Confidence intervals":{en:v("TqOeMYtOc1w","Confidence Intervals, Clearly Explained!!!","StatQuest with Josh Starmer","6:41"),hi:v("X52HK2qkiIE","Session 44 - Confidence Intervals | DSMP 2023","CampusX","2:10:00")},
 "A/B testing":{en:[v("eiIhTbFP0ls","Simple explanation of A/B Testing","codebasics","5:49"),v("VuKIN9S8Ivs","A/B Testing Made Easy: Real-Life Example and Step-by-Step Walkthrough for Data Scientists!","Emma Ding","13:39")],hi:v("Vif1U1FLUeQ","Simple explanation of A/B Testing In Hindi","codebasics Hindi","6:44")},
 "Correlation and causation":{en:v("ROpbdO-gRUo","Correlation and causality | Statistical studies | Probability and Statistics","Khan Academy","10:45"),hi:v("L5pAob9FbVA","Correlation | Covariance | Causation | Difference between them | Statistics","Tech Classes","9:16")},
 "SELECT, WHERE and ORDER BY":{en:v("TDKoTItCVMU","SQL SELECT Queries (Visually Explained) for Beginners | All Essential Clauses","Data with Baraa","54:50"),hi:v("eiLqDeDp7Oc","SELECT Statement & WHERE Clause with Example | SQL Tutorial in Hindi 5","Rishabh Mishra","7:11")},
 "Joins":{en:v("lXQzD09BOH0","Joins in MySQL | Intermediate MySQL","Alex The Analyst","17:10"),hi:v("H6988OpZKTU","Complete SQL JOINS For Beginners | SQL Tutorial in Hindi 11","Rishabh Mishra","20:44")},
 "GROUP BY and aggregates":{en:v("zgYqUP_PhQo","Group By + Order By in MySQL | Beginner MySQL Series","Alex The Analyst","10:46"),hi:v("SvJLXj05cow","Group By and Having Clause in SQL | SQL Tutorial in Hindi 9","Rishabh Mishra","10:36")},
 "Window functions":{en:v("rIcB4zMYMas","SQL Window Functions | Clearly Explained | PARTITION BY, ORDER BY, ROW_NUMBER, RANK, DENSE_RANK","Maven Analytics","7:52"),hi:v("S1do1EeA7ng","SQL Window Function with Example - RANK, DENSE RANK, ROW NUMBER, LEAD/LAG | SQL Tutorial in Hindi 14","Rishabh Mishra","21:20")},
 "Subqueries and CTEs":{en:v("LJC8277LONg","SQL WITH Clause | Clearly Explained | CTEs vs Subqueries vs Temp Tables | Recursive CTEs","Maven Analytics","13:14"),hi:v("WHBH0yz35_8","SQL WITH Clause with examples | SQL CTE | SQL Tutorial in Hindi 16","Rishabh Mishra","11:21")},
 "NumPy arrays":{en:v("8h46xOkWVtI","Learn NumPy in 1 Hour (Beginner Tutorial)","Indently","1:04:10"),hi:v("CpPLLp3snK4","Numpy Part 1 - Introduction to Numpy","CampusX","8:32")},
 "pandas Series and DataFrames":{en:v("zmdjNSmRXF4","Python Pandas Tutorial (Part 2): DataFrame and Series Basics - Selecting Rows and Columns","Corey Schafer","33:35"),hi:v("OG31yhRQxPI","Session 17 - Pandas DataFrame | Data Science Mentorship Program (DSMP)","CampusX","2:08:26")},
 "Filtering rows and columns":{en:v("Lw2rlcxScZY","Python Pandas Tutorial (Part 4): Filtering - Using Conditionals to Filter Rows and Columns","Corey Schafer","23:04"),hi:v("gGaZCSvuMGA","Pandas Part 4 - Fetching rows and columns using iloc","CampusX","10:29")},
 "Cleaning and missing values":{en:v("KdmPHEnPJPs","Python Pandas Tutorial (Part 9): Cleaning Data - Casting Datatypes and Handling Missing Values","Corey Schafer","31:54"),hi:v("KfC7VfDfn8I","How to Deal with Missing Values in DataSet | Data Preprocessing & Data Cleaning","Gate Smashers","9:27")},
 "Grouping and aggregating":{en:v("txMdrV1Ut64","Python Pandas Tutorial (Part 8): Grouping and Aggregating - Analyzing and Exploring Your Data","Corey Schafer","49:05"),hi:v("DFaKcIXx1jM","Groupby Operation using Pandas Explained in Hindi","5 Minutes Engineering","8:31")},
 "Merging and reshaping":{en:v("TPivN7tpdwc","Merging DataFrames in Pandas | Python Pandas Tutorials","Alex The Analyst","22:09"),hi:v("8d25tYXU2hY","Pandas Part 14 - The merge function","CampusX","13:32")},
 "Matplotlib and Seaborn charts":{en:v("7Lc2AxiM17o","Learn Matplotlib in 30 Minutes - Python Matplotlib Tutorial","Tech With Tim","30:51"),hi:v("XaKn_cKFlSY","Session 23 - Plotting using Matplotlib | DSMP","CampusX","2:06:30")},
 "Exploratory data analysis":{en:v("xi0vhXFPegw","Exploratory Data Analysis with Pandas Python","Rob Mulla","40:21"),hi:v("4HyTlbHUKSw","EDA using Univariate Analysis | Day 20 | 100 Days of Machine Learning","CampusX","30:31")},
 "Telling a story with data":{en:v("r5_34YnCmMY","Telling Stories with Data in 3 Steps (Quick Study)","Harvard Business Review","4:47"),hi:v("1EICHmatnRQ","Complete Data Storytelling Crash Course for Data Analysts","Tech Classes","30:38")},
 "The machine learning workflow":{en:v("7eh4d6sabA0","Python Machine Learning Tutorial (Data Science)","Programming with Mosh","49:43"),hi:v("iDbhQGz_rEo","Machine Learning Development Life Cycle | MLDLC in Data Science","CampusX","25:12")},
 "Linear regression":{en:v("nk2CQITm_eo","Linear Regression, Clearly Explained!!!","StatQuest with Josh Starmer","27:26"),hi:v("UZPfbG0jNec","Simple Linear Regression | Code + Intuition | Simplest Explanation in Hindi","CampusX","33:36")},
 "Logistic regression":{en:v("yIYKR4sgzI8","StatQuest: Logistic Regression","StatQuest with Josh Starmer","8:47"),hi:v("XNXzVfItWGY","Logistic Regression Part 1 | Perceptron Trick","CampusX","47:06")},
 "Decision trees":{en:v("_L39rN6gz7Y","Decision and Classification Trees, Clearly Explained!!!","StatQuest with Josh Starmer","18:08"),hi:v("IZnno-dKgVQ","Decision Trees Geometric Intuition | Entropy | Gini impurity | Information Gain","CampusX","58:28")},
 "Random forests":{en:v("J4Wdy0Wc_xQ","StatQuest: Random Forests Part 1 - Building, Using and Evaluating","StatQuest with Josh Starmer","9:54"),hi:v("F9uESCHGjhA","Introduction to Random Forest | Intuition behind the Algorithm","CampusX","33:54")},
 "Gradient boosting and XGBoost":{en:[v("OtD8wVaFm6E","XGBoost Part 1 (of 4): Regression","StatQuest with Josh Starmer","25:46"),v("GrJP9FLV3FE","XGBoost in Python from Start to Finish","StatQuest with Josh Starmer","56:43")],hi:v("C6aDw4y8qJ0","Introduction to XGBOOST | Machine Learning","CampusX","1:19:36")},
 "Feature engineering":{en:v("pYVScuY-GPk","What is feature engineering | Feature Engineering Tutorial Python # 1","codebasics","5:11"),hi:v("sluoVhT0ehg","What is Feature Engineering | Day 23 | 100 Days of Machine Learning","CampusX","24:51")},
 "Train, validation and test sets":{en:v("fwY9Qv96DJY","Machine Learning Tutorial Python - 7: Training and Testing Data","codebasics","6:33"),hi:v("XCYlRBf18YI","Training Data Vs Test Data Vs Validation Data","Krish Naik Hindi","14:41")},
 "Cross-validation":{en:v("fSytzGwwBVw","Machine Learning Fundamentals: Cross Validation","StatQuest with Josh Starmer","6:04"),hi:v("S5NkE-xgx98","Cross-validation in Machine Learning","CampusX","15:19")},
 "Confusion matrix, precision and recall":{en:v("Kdsp6soqA7o","Machine Learning Fundamentals: The Confusion Matrix","StatQuest with Josh Starmer","7:12"),hi:v("c09drtuCS3c","Accuracy and Confusion Matrix | Type 1 and Type 2 Errors | Classification Metrics Part 1","CampusX","34:07")},
 "ROC curve and AUC":{en:v("4jRBRDbJemM","ROC and AUC, Clearly Explained!","StatQuest with Josh Starmer","16:17"),hi:v("gdW6hj9IXaA","ROC Curve in Machine Learning | ROC-AUC in Machine Learning Simplified","CampusX","1:11:14")},
 "Bias, variance and regularisation":{en:[v("EuBBz3bI-aA","Machine Learning Fundamentals: Bias and Variance","StatQuest with Josh Starmer","6:36"),v("Q81RR3yKn30","Regularization Part 1: Ridge (L2) Regression","StatQuest with Josh Starmer","20:26")],hi:v("aEow1QoTLo0","Ridge Regression Part 1 | Geometric Intuition and Code | Regularized Linear Models","CampusX","19:58")},
 "Hyperparameter tuning":{en:v("HdlDYng8g9s","Machine Learning Tutorial Python - 16: Hyper parameter Tuning (GridSearchCV)","codebasics","16:29"),hi:v("4Im0CT43QxY","Hyperparameter Tuning Random Forest using GridSearchCV and RandomizedSearchCV","CampusX","11:43")},
 "scikit-learn pipelines":{en:v("HZ9MUzCRlzI","Implementing Machine Learning Pipelines Using Sklearn And Python","Krish Naik","26:46"),hi:v("xOccYkgRV4Q","Machine Learning Pipelines A-Z | Day 29 | 100 Days of Machine Learning","CampusX","45:38")},
 "K-means clustering":{en:v("4b5d3muPQmA","StatQuest: K-means clustering","StatQuest with Josh Starmer","8:30"),hi:v("5shTLzwAdEc","K-Means Clustering Algorithm | Geometric Intuition | Unsupervised Learning","CampusX","23:58")},
 "PCA and dimensionality reduction":{en:v("FgakZw6K1QQ","StatQuest: Principal Component Analysis (PCA), Step-by-Step","StatQuest with Josh Starmer","21:57"),hi:v("iRbsBi5W0-c","Principal Component Analysis (PCA) | Part 1 | Geometric Intuition","CampusX","33:54")},
 "Anomaly detection":{en:v("OS9xRGKfx4E","Complete Anomaly Detection Tutorials Machine Learning And Its Types With Implementation","Krish Naik","36:59"),hi:v("93DwLV0TkNs","Complete Anomaly Detection Machine Learning Algorithms - Isolation Forest, DBSCAN, Local Outlier Factor","Krish Naik Hindi","32:02")},
 "What a neural network is":{en:v("aircAruvnKk","But what is a neural network? | Deep learning chapter 1","3Blue1Brown","18:40"),hi:v("fHF22Wxuyw4","What is Deep Learning? Deep Learning Vs Machine Learning","CampusX","1:06:57")},
 "Gradient descent and backpropagation":{en:[v("IHZwWFHWa-w","Gradient descent, how neural networks learn | Deep Learning Chapter 2","3Blue1Brown","20:33"),v("VMj-3S1tku0","The spelled-out intro to neural networks and backpropagation: building micrograd","Andrej Karpathy","2:25:52")],hi:[v("ORyfPJypKuU","Gradient Descent From Scratch | End to End Gradient Descent","CampusX","1:57:55"),v("6M1wWQmcUjQ","Backpropagation in Deep Learning | Part 1 | The What?","CampusX","54:18")]},
 "PyTorch basics":{en:v("r1bquDz5GGA","PyTorch in 1 Hour","Zachary Huang","1:02:49"),hi:v("QZsguRbcOBM","PyTorch for Beginners | Introduction to PyTorch | Video 1","CampusX","51:28")},
 "Convolutional neural networks":{en:v("oGpzWAlP5p0","MIT 6.S191 (2025): Convolutional Neural Networks","Alexander Amini","1:01:03"),hi:v("hDVFXf74P-U","What is Convolutional Neural Network (CNN) | CNN Intuition","CampusX","27:09")},
 "Text data and embeddings":{en:v("viZrOnJclY0","Word Embedding and Word2Vec, Clearly Explained!!!","StatQuest with Josh Starmer","16:11"),hi:v("DDfLc5AHoJI","Word2vec Complete Tutorial | CBOW and Skip-gram","CampusX","1:16:00")},
 "Transformers and LLMs for data science":{en:[v("LPZh9BOjkQs","Large Language Models explained briefly","3Blue1Brown","7:58"),v("eMlx5fFNoYc","Attention in transformers, step-by-step | Deep Learning Chapter 6","3Blue1Brown","26:09")],hi:[v("S1rWyyxeMac","Transformers (how LLMs work) explained visually (Hindi dub)","3Blue1Brown हिंदी","27:14"),v("t1USnXdvoCw","LLM (Large Language Model) Explained in 5 Minutes with Real Life Example in Hindi","5 Minutes Engineering","5:58")]},
 "Time series forecasting":{en:[v("fxx_E0ojKrc","Time Series Forecasting in Python – Tutorial for Beginners","freeCodeCamp.org","1:33:01"),v("vV12dGe_Fho","Time Series Forecasting with XGBoost - Use python and machine learning to predict energy consumption","Rob Mulla","23:08")],hi:v("zB4nuPKCRmI","All Forecasting Models in ONE Video | AR | MA | ARMA | ARIMA | SARIMA","Tech Classes","32:47")},
 "Using LLMs in data work":{en:v("ysPbXH0LpIE","Prompting 101 | Code w/ Claude","Anthropic","24:52")},
 "Streamlit data apps":{en:v("D0D4Pa22iG0","Streamlit: The Fastest Way To Build Python Apps?","pixegami","11:56"),hi:v("yKTEC1Y5bEQ","Complete Streamlit course for python developers","Chai aur Code","1:05:10")},
 "Serving a model with FastAPI and Docker":{en:v("h5wLuVDr0oc","Deploy ML models with FastAPI, Docker, and Heroku | Tutorial","AssemblyAI","18:45"),hi:v("2tagcO5v9aw","FastAPI for Machine Learning - Full Course | Deploy ML Models as APIs","Coding With Sagar","3:28:59")},
 "Experiment tracking with MLflow":{en:v("6ngxBkx05Fs","MLFlow Tutorial | ML Ops Tutorial","codebasics","50:31"),hi:v("6SRifO6dmuE","What is MLOps? | MLOps Explained in Hindi | End to End Explanation with Example","CampusX","1:00:41")},
 "Model monitoring and data drift":{en:v("cgc3dSEAel0","Evidently AI Tutorial - Open Source ML Models Monitoring and Observability","Krish Naik","30:13")},
 "Kaggle notebooks and competitions":{en:v("4BOtr1PZ2D8","Kaggle Competitions: A Beginner's Guide to Winning","Rob Mulla","18:38"),hi:v("K6GSdn_iv8s","Everything You Need To Know About Kaggle | Kaggle For Beginners","CampusX","31:25")},
 "Portfolio projects on GitHub":{en:v("fCXBaEnPzgo","Building your Data Science Portfolio with GitHub (Data Science 101)","Data Professor","6:18"),hi:v("SQHfry4xmdM","8 Projects To Get A Data Science Job | Projects for Data Science Portfolio","CampusX","31:51")},
 "Data science interview prep":{en:v("DUNk4GPZ9bw","A/B Testing in Data Science Interviews by a Google Data Scientist","DataInterview","20:13"),hi:v("dBvjBwga8pU","Data Science Interview Questions | Part 1 | Machine Learning Interview Questions","CampusX","2:06:03")}
});
// Extra English videos for the AI course from the same list: added next to the videos it already has.
const A=(t,xs)=>{const k="ai::"+t,o=VIDEOS[k]||(VIDEOS[k]={}),cur=[].concat(o.en||[]);xs.forEach(x=>{if(!cur.some(y=>y.u===x.u))cur.push(x)});o.en=cur.length===1?cur[0]:cur};
A("Functions",[v("JP7ITIXGpHk","CS50P - Lecture 0 - Functions, Variables","CS50","1:45:38")]);
A("Conditions and loops",[v("_b6NgY_pMdw","CS50P - Lecture 1 - Conditionals","CS50","56:08"),v("-7xg8pGcP6w","CS50P - Lecture 2 - Loops","CS50","1:20:47")]);
A("Files and errors",[v("LW7g1169v7w","CS50P - Lecture 3 - Exceptions","CS50","44:36"),v("KD-Yoel6EVQ","CS50P - Lecture 6 - File I/O","CS50","1:32:25")]);
A("Vectors and matrices",[v("fNk_zzaMoSs","Vectors | Chapter 1, Essence of linear algebra","3Blue1Brown","9:51"),v("k7RM-ot2NWY","Linear combinations, span, and basis vectors | Chapter 2, Essence of linear algebra","3Blue1Brown","9:59"),v("LyGKycYT2v0","Dot products and duality | Chapter 9, Essence of linear algebra","3Blue1Brown","14:11")]);
A("Probability basics",[v("HZGCoVF3YvM","Bayes theorem, the geometry of changing beliefs","3Blue1Brown","15:11")]);
A("The idea of a derivative",[v("9vKqVkMQHKk","The paradox of the derivative | Chapter 2, Essence of calculus","3Blue1Brown","16:50"),v("YG15m2VwSjA","Visualizing the chain rule and product rule | Chapter 4, Essence of calculus","3Blue1Brown","15:56")]);
A("NumPy",[v("8h46xOkWVtI","Learn NumPy in 1 Hour (Beginner Tutorial)","Indently","1:04:10")]);
A("pandas",[v("zmdjNSmRXF4","Python Pandas Tutorial (Part 2): DataFrame and Series Basics - Selecting Rows and Columns","Corey Schafer","33:35"),v("Lw2rlcxScZY","Python Pandas Tutorial (Part 4): Filtering - Using Conditionals to Filter Rows and Columns","Corey Schafer","23:04"),v("txMdrV1Ut64","Python Pandas Tutorial (Part 8): Grouping and Aggregating - Analyzing and Exploring Your Data","Corey Schafer","49:05")]);
A("Cleaning data",[v("KdmPHEnPJPs","Python Pandas Tutorial (Part 9): Cleaning Data - Casting Datatypes and Handling Missing Values","Corey Schafer","31:54")]);
A("Regression",[v("nk2CQITm_eo","Linear Regression, Clearly Explained!!!","StatQuest with Josh Starmer","27:26")]);
A("Classification",[v("yIYKR4sgzI8","StatQuest: Logistic Regression","StatQuest with Josh Starmer","8:47"),v("_L39rN6gz7Y","Decision and Classification Trees, Clearly Explained!!!","StatQuest with Josh Starmer","18:08")]);
A("Train and test split",[v("fSytzGwwBVw","Machine Learning Fundamentals: Cross Validation","StatQuest with Josh Starmer","6:04")]);
A("Accuracy, precision, recall",[v("Kdsp6soqA7o","Machine Learning Fundamentals: The Confusion Matrix","StatQuest with Josh Starmer","7:12")]);
A("scikit-learn project",[v("GrJP9FLV3FE","XGBoost in Python from Start to Finish","StatQuest with Josh Starmer","56:43")]);
A("Neurons and layers",[v("aircAruvnKk","But what is a neural network? | Deep learning chapter 1","3Blue1Brown","18:40"),v("PaCmpygFfXo","The spelled-out intro to language modeling: building makemore","Andrej Karpathy","1:57:45")]);
A("Backpropagation",[v("IHZwWFHWa-w","Gradient descent, how neural networks learn | Deep Learning Chapter 2","3Blue1Brown","20:33"),v("VMj-3S1tku0","The spelled-out intro to neural networks and backpropagation: building micrograd","Andrej Karpathy","2:25:52")]);
A("Embeddings",[v("TCH_1BHY58I","Building makemore Part 2: MLP","Andrej Karpathy","1:15:39")]);
A("What LLMs can and cannot do",[v("LPZh9BOjkQs","Large Language Models explained briefly","3Blue1Brown","7:58")]);
A("Attention and transformers",[v("eMlx5fFNoYc","Attention in transformers, step-by-step | Deep Learning Chapter 6","3Blue1Brown","26:09"),v("9-Jl0dxWQs8","How might LLMs store facts | Deep Learning Chapter 7","3Blue1Brown","22:42"),v("kCc8FmEb1nY","Let's build GPT: from scratch, in code, spelled out.","Andrej Karpathy","1:56:20")]);
A("Tokens",[v("zduSFxRajkE","Let's build the GPT Tokenizer","Andrej Karpathy","2:13:34")]);
A("Pretraining, fine-tuning, RLHF",[v("7xTGNNLPyMI","Deep Dive into LLMs like ChatGPT","Andrej Karpathy","3:31:23")]);
A("Prompt engineering",[v("ysPbXH0LpIE","Prompting 101 | Code w/ Claude","Anthropic","24:52")]);
A("Calling an LLM API",[v("hNr5EebepYs","Build Hour: Responses API","OpenAI","51:15")]);
A("Structured output",[v("ROKU_Jqb1po","OpenAI Structured Output Tutorial (Responses API + JSON Schema)","Leon van Zyl","14:30")]);
A("Tool use and function calling",[v("7E-qdsVEoB8","Build Hour: Agentic Tool Calling","OpenAI","55:14")]);
A("Fine-tuning basics (LoRA)",[v("t1caDsMzWBk","LoRA & QLoRA Fine-tuning Explained In-Depth","Mark Hennings","14:39"),v("JfaLQqfXqPA","RFT, DPO, SFT: Fine-tuning with OpenAI","AI Engineer","1:46:15")]);
A("Retrieval-augmented generation",[v("wd7TZ4w1mSw","RAG From Scratch: Part 1 (Overview)","LangChain","5:13"),v("77qELPbNgxA","RAG from scratch: Part 6 (Query Translation -- RAG Fusion)","LangChain","5:42")]);
A("Chunking documents",[v("bjb_EMsTDKI","RAG From Scratch: Part 2 (Indexing)","LangChain","4:52")]);
A("Embeddings and vector databases",[v("F5TlaHXNAaI","Hybrid Search: BM25 + Vector Search Combined in Retrieval Augmented Generation","Yash Jain","16:32")]);
A("Evaluating answers",[v("5fp6e5nhJRk","RAGAS: How to Evaluate a RAG Application Like a Pro for Beginners","Mervin Praison","8:37")]);
A("Project 1: chat with your PDFs",[v("qN_2fnOPY-M","Local Retrieval Augmented Generation (RAG) from Scratch (step by step tutorial)","Daniel Bourke","5:40:59")]);
A("smolagents",[v("dSGS6-iGhyo","Building Agents with Smolagents","Hugging Face","19:10")]);
A("MCP",[v("CQywdSdi5iA","The Model Context Protocol (MCP)","Anthropic","19:35"),v("kQmXtrmQ5Zg","Building Agents with Model Context Protocol - Full Workshop with Mahesh Murag of Anthropic","AI Engineer","1:44:11")]);
A("Context engineering",[v("6_BcCthVvb8","Context Engineering for AI Agents with LangChain and Manus","LangChain","1:00:53")]);
A("Tracing and observability",[v("eOGuaxHR2sI","What is Tracing? | Introduction to LangSmith (2/12)","LangChain","10:12"),v("sEs4jf8cTvI","Langfuse Complete Tutorial 2026 | LLM Observability, RAG, Tracing & Evaluation","Naveen Tech Hub","18:24")]);
A("Evaluating RAG and agents",[v("BsWxPI9UM4c","Why AI evals are the hottest new skill for product builders | Hamel Husain & Shreya Shankar","Lenny's Podcast","1:46:33")]);
A("Cost and speed monitoring",[v("9tvJ_GYJA-o","Mastering LLM Inference Optimization From Theory to Cost Effective Deployment: Mark Moyou","AI Engineer","33:39"),v("Fquj2u7ay40","LLMOps (LLM Bootcamp)","The Full Stack","49:10")]);
A("FastAPI",[v("h5wLuVDr0oc","Deploy ML models with FastAPI, Docker, and Heroku | Tutorial","AssemblyAI","18:45")]);
PROGRAMS.ds={name:"Data Scientist",color:"var(--l-ds)",role:"Finds patterns in data and builds models that predict and explain, then helps the business act on them.",
 forWho:"Students from any branch who like maths, statistics and coding.",
 hires:"Product companies, banks and fintech, e-commerce, consulting, healthcare and GCCs (global capability centres) in India.",
 phases:[
  {name:"Python, maths and statistics",two:"Semester 1 (Months 1–6)",one:"Months 1–3",courses:["ds","github"],parts:{ds:[1,3],github:[1,3]},tasks:["50 SQL questions","Statistics practice on Khan Academy"],milestone:"Comfortable with Python, SQL and the statistics behind data science."},
  {name:"Data analysis and machine learning",two:"Semester 2 (Months 7–12)",one:"Months 4–7",courses:["ds"],parts:{ds:[4,5]},tasks:["3 end-to-end ML projects on real data","Kaggle beginner competitions"],milestone:"Three ML projects with clean notebooks and honest evaluation."},
  {name:"Deep learning, GenAI and deployment",two:"Semester 3 (Months 13–18)",one:"Months 8–10",courses:["ds","ai"],parts:{ds:[6,7],ai:[5,5]},tasks:["Deploy a model as a web app or API","IBM Data Science or Google Advanced Data Analytics certificate"],milestone:"One deployed model and one recognised certificate."},
  {name:"Get hired",two:"Semester 4 (Months 19–24)",one:"Months 11–12",courses:["dsa","placement"],parts:{dsa:[1,2],placement:[[1,1],[3,5]]},tasks:["Case-study practice","SQL, statistics and ML interview practice","Mock interviews"],milestone:"Ready for data scientist interviews."}
 ],
 interview:["Python and SQL coding round","Statistics and probability questions","Machine learning concepts, or a take-home case study","Project deep dive","HR round"],branch:["cse","ece","eee","mech","civil"]};
PORDER.splice(PORDER.indexOf("data")+1,0,"ds");
Object.assign(TASKLINKS,{
 "Statistics practice on Khan Academy":[["Khan Academy: Statistics and probability","https://www.khanacademy.org/math/statistics-probability"],["Data Science course: statistics","#ds:2"]],
 "3 end-to-end ML projects on real data":[["Data Science projects","#ds:projects"],["Kaggle datasets","https://www.kaggle.com/datasets"]],
 "Deploy a model as a web app or API":[["Deployment level","#ds:6"],["Hugging Face Spaces (free hosting)","https://huggingface.co/spaces"]],
 "IBM Data Science or Google Advanced Data Analytics certificate":[["Certifications","#ds:certs"],["IBM Data Science (Coursera)","https://www.coursera.org/professional-certificates/ibm-data-science"]],
 "SQL, statistics and ML interview practice":[["Data Science interview questions","#ds:questions"],["DataLemur","https://datalemur.com/sql-interview-questions"]]
});
SYL.ds.branch=["any"];
QBANK.ds={
 "full": [
  "What does a data scientist do, and how is it different from a data analyst?",
  "Explain the bias-variance trade-off.",
  "How do you handle missing data?",
  "How do you handle an imbalanced dataset?",
  "Explain precision, recall and F1 with an example.",
  "What is overfitting, and how do you prevent it?",
  "Explain how a random forest works.",
  "What is the difference between bagging and boosting?",
  "What is regularisation, and why does it help?",
  "Explain p-values to a non-technical manager.",
  "How would you design and analyse an A/B test?",
  "What is the central limit theorem, and why does it matter?",
  "What is data leakage? Give two examples.",
  "How do you choose an evaluation metric for a business problem?",
  "Explain PCA in simple words.",
  "When would you use deep learning instead of classical ML?",
  "How would you deploy a model and keep it working over time?",
  "How would you explain a model's prediction to a customer?",
  [
   "Find customers who never ordered",
   "https://leetcode.com/problems/customers-who-never-order/"
  ],
  [
   "Department highest salary",
   "https://leetcode.com/problems/department-highest-salary/"
  ]
 ],
 "prog": [
  "Write Python code to split data into train and test sets without scikit-learn",
  "Write Python code for k-means clustering from scratch with NumPy",
  "Write Python code for linear regression with gradient descent",
  "Write Python code to compute precision, recall and F1 from two lists",
  "Write pandas code to find the top 3 products by sales in each region",
  "Write Python code for 5-fold cross-validation of a logistic regression model",
  "Write Python code to detect outliers with the IQR rule and the z-score",
  "Write a Python function that runs a two-sample t-test and explains the result",
  "Write SQL to compute 30-day user retention by signup month",
  "Write a scikit-learn pipeline with imputation, scaling, one-hot encoding and a model"
 ],
 "tasks": [
  "Clean a messy real dataset from Kaggle and write down every decision you made",
  "Do a full EDA on a dataset and present 5 insights with charts",
  "Analyse a sample A/B test result and recommend a decision",
  "Build a churn prediction model and explain which features matter",
  "Tune an XGBoost model with cross-validation and compare it with a baseline",
  "Cluster customers with k-means and describe each segment",
  "Build a time series forecast for daily sales and measure its error",
  "Serve a trained model as a FastAPI endpoint inside Docker",
  "Build a Streamlit app that lets a user try your model",
  "Track 5 experiments in MLflow and pick the best model with a reason"
 ],
 "topics": {
  "Jupyter, Colab and Anaconda": [
   "What is the difference between a Jupyter notebook and a Python script?",
   "Why might you use Google Colab instead of your own laptop?",
   "What problem does a virtual environment solve?"
  ],
  "Variables, functions and types": [
   "What is the difference between a list and a tuple?",
   "What does a function return if it has no return statement?",
   "Why is it bad to change a global variable inside a function?"
  ],
  "Conditionals and loops": [
   "When would you use a while loop instead of a for loop?",
   "What do break and continue do?",
   "Why are Python loops slow on a million rows, and what do data scientists use instead?"
  ],
  "Lists, dictionaries and comprehensions": [
   "Write a list comprehension that keeps only the even numbers from a list.",
   "How do you count how many times each word appears in a sentence using a dictionary?",
   "What is the time to look up a key in a dictionary, and why?"
  ],
  "Exceptions and file handling": [
   "Why use 'with open(...)' instead of open() and close()?",
   "What is the difference between try/except and try/finally?",
   "How would you read a CSV file without pandas?"
  ],
  "Unit tests with pytest": [
   "Why should data cleaning functions have tests?",
   "What is an assert statement?",
   "How do you run all tests in a folder with pytest?"
  ],
  "Vectors": [
   "What is a vector, in both the maths and the data sense?",
   "How do you add two vectors and multiply a vector by a number?"
  ],
  "Span, basis and linear combinations": [
   "What is a linear combination of vectors?",
   "What does it mean for vectors to be linearly independent?"
  ],
  "Matrices as transformations": [
   "What does a matrix do to a vector, in pictures?",
   "When can two matrices be multiplied, and what shape is the result?"
  ],
  "Dot products": [
   "How do you compute a dot product?",
   "How is cosine similarity related to the dot product, and where is it used?"
  ],
  "Derivatives": [
   "What does a derivative tell you?",
   "What is the derivative of x squared, and what does it mean at x = 3?"
  ],
  "Chain rule and gradients": [
   "What is the chain rule, in one sentence?",
   "What is a gradient, and why do we move against it to reduce error?"
  ],
  "Probability rules": [
   "What is conditional probability?",
   "What does it mean for two events to be independent?",
   "You roll two dice. What is the probability that the sum is 7?"
  ],
  "Bayes' theorem": [
   "State Bayes' theorem in words.",
   "A test is 99% accurate for a disease that 1% of people have. If you test positive, why is the chance you have it much lower than 99%?"
  ],
  "Mean, median, variance and spread": [
   "When is the median a better summary than the mean?",
   "What does standard deviation measure?",
   "What is the interquartile range, and how is it used to find outliers?"
  ],
  "Probability distributions": [
   "What is the 68-95-99.7 rule for a normal distribution?",
   "Give a real example of a binomial and a Poisson variable."
  ],
  "Sampling and the central limit theorem": [
   "What does the central limit theorem say?",
   "Why does a bigger sample give a more reliable average?"
  ],
  "Hypothesis tests and p-values": [
   "What is a null hypothesis?",
   "What does a p-value of 0.03 mean, in plain words?",
   "What are type I and type II errors?"
  ],
  "Confidence intervals": [
   "What does a 95% confidence interval mean?",
   "What happens to the interval when the sample gets larger?"
  ],
  "A/B testing": [
   "How would you design an A/B test for a new 'Buy' button?",
   "Why must users be split randomly?",
   "Why is it wrong to stop a test early as soon as it looks significant?"
  ],
  "Correlation and causation": [
   "Ice-cream sales and drowning deaths rise together. Why does this not mean one causes the other?",
   "What is a confounding variable?"
  ],
  "SELECT, WHERE and ORDER BY": [
   "Write a query to get the 10 most expensive products.",
   [
    "Write a query to find big countries",
    "https://leetcode.com/problems/big-countries/"
   ]
  ],
  "Joins": [
   "What is the difference between INNER JOIN and LEFT JOIN?",
   [
    "Combine two tables of people and addresses",
    "https://leetcode.com/problems/combine-two-tables/"
   ]
  ],
  "GROUP BY and aggregates": [
   "What is the difference between WHERE and HAVING?",
   [
    "Find duplicate emails",
    "https://leetcode.com/problems/duplicate-emails/"
   ]
  ],
  "Window functions": [
   "What is the difference between RANK and DENSE_RANK?",
   "Write a query for a 7-day moving average of daily sales.",
   [
    "Rank scores",
    "https://leetcode.com/problems/rank-scores/"
   ]
  ],
  "Subqueries and CTEs": [
   "When would you use a CTE instead of a subquery?",
   [
    "Find the second highest salary",
    "https://leetcode.com/problems/second-highest-salary/"
   ]
  ],
  "NumPy arrays": [
   "Why is a NumPy array faster than a Python list for maths?",
   "What is broadcasting in NumPy?"
  ],
  "pandas Series and DataFrames": [
   "What is the difference between a Series and a DataFrame?",
   "What is the difference between loc and iloc?"
  ],
  "Filtering rows and columns": [
   "How do you select rows where sales > 1000 and region is 'South'?",
   "Why do you need brackets around each condition when you combine them with & in pandas?"
  ],
  "Cleaning and missing values": [
   "When would you fill missing values and when would you drop them?",
   "How do you find and remove duplicate rows?",
   "Why can filling missing values with the mean be risky?"
  ],
  "Grouping and aggregating": [
   "Write pandas code for total sales by region and month.",
   "What does split-apply-combine mean?"
  ],
  "Merging and reshaping": [
   "What is the difference between merge and concat?",
   "How do you turn a long table into a wide one with pivot_table?"
  ],
  "Matplotlib and Seaborn charts": [
   "Which chart would you use to show a trend over time, and which to compare categories?",
   "What does a histogram show that a bar chart does not?"
  ],
  "Exploratory data analysis": [
   "List the first five things you check in a new dataset.",
   "What is the difference between univariate and bivariate analysis?"
  ],
  "Telling a story with data": [
   "How would you explain a model's result to a manager who does not code?",
   "What makes a chart misleading?"
  ],
  "The machine learning workflow": [
   "List the steps of a machine learning project, from question to deployment.",
   "What is the difference between supervised and unsupervised learning?"
  ],
  "Linear regression": [
   "What does R-squared tell you?",
   "What are the main assumptions of linear regression?"
  ],
  "Logistic regression": [
   "Why is it called regression if it is used for classification?",
   "What does the sigmoid function do?"
  ],
  "Decision trees": [
   "What is Gini impurity?",
   "Why do deep decision trees overfit, and how do you stop it?"
  ],
  "Random forests": [
   "What is bagging?",
   "Why does a random forest usually beat a single decision tree?"
  ],
  "Gradient boosting and XGBoost": [
   "What is the difference between bagging and boosting?",
   "Name three XGBoost settings you would tune first."
  ],
  "Feature engineering": [
   "How do you turn a date column into useful features?",
   "What is one-hot encoding, and when is it a bad idea?",
   "Why do some models need scaled features and others do not?"
  ],
  "Train, validation and test sets": [
   "Why do you need a separate test set?",
   "What is data leakage? Give an example."
  ],
  "Cross-validation": [
   "How does 5-fold cross-validation work?",
   "Why should you not shuffle time-series data for cross-validation?"
  ],
  "Confusion matrix, precision and recall": [
   "For a fraud model, which matters more: precision or recall? Why?",
   "Why is accuracy misleading when only 1% of cases are positive?"
  ],
  "ROC curve and AUC": [
   "What does an AUC of 0.5 mean?",
   "How do you choose a threshold for a classifier?"
  ],
  "Bias, variance and regularisation": [
   "What is the bias-variance trade-off?",
   "What is the difference between L1 (lasso) and L2 (ridge) regularisation?"
  ],
  "Hyperparameter tuning": [
   "What is the difference between a parameter and a hyperparameter?",
   "Grid search vs random search: when would you use each?"
  ],
  "scikit-learn pipelines": [
   "Why put scaling inside a pipeline instead of scaling the whole dataset first?",
   "What does ColumnTransformer do?"
  ],
  "K-means clustering": [
   "How does k-means work, step by step?",
   "How do you choose the number of clusters?"
  ],
  "PCA and dimensionality reduction": [
   "What does PCA do, in plain words?",
   "Why should you scale data before PCA?"
  ],
  "Anomaly detection": [
   "Give two business uses of anomaly detection.",
   "How does an isolation forest find outliers?"
  ],
  "What a neural network is": [
   "What is an activation function, and why is it needed?",
   "When would you choose a neural network over XGBoost for tabular data?"
  ],
  "Gradient descent and backpropagation": [
   "What is the learning rate, and what happens if it is too big?",
   "What does backpropagation compute?"
  ],
  "PyTorch basics": [
   "What is a tensor?",
   "List the steps inside one PyTorch training loop."
  ],
  "Convolutional neural networks": [
   "What does a convolution filter do?",
   "What is transfer learning, and why does it save time?"
  ],
  "Text data and embeddings": [
   "What is a word embedding?",
   "What is TF-IDF, and how is it different from an embedding?"
  ],
  "Transformers and LLMs for data science": [
   "What is attention in a transformer, in one sentence?",
   "Why can an LLM give a confident but wrong answer?"
  ],
  "Time series forecasting": [
   "What are trend and seasonality?",
   "Why must the test period come after the training period in time series?"
  ],
  "Using LLMs in data work": [
   "How would you use an LLM to label 1,000 customer reviews, and how would you check its labels?",
   "What data should you never paste into a public AI tool?"
  ],
  "Streamlit data apps": [
   "How would you turn a trained model into a simple web app?",
   "Where can you host a Streamlit app for free?"
  ],
  "Serving a model with FastAPI and Docker": [
   "Why save a model with joblib or pickle, and what is the risk of loading pickles from strangers?",
   "Why put a model API in a Docker container?"
  ],
  "Experiment tracking with MLflow": [
   "What should you record for every experiment?",
   "What is a model registry?"
  ],
  "Model monitoring and data drift": [
   "What is data drift, and what is concept drift?",
   "How would you decide when to retrain a model?"
  ],
  "Kaggle notebooks and competitions": [
   "How do you avoid overfitting to a Kaggle public leaderboard?",
   "What makes a Kaggle notebook useful to others?"
  ],
  "Portfolio projects on GitHub": [
   "What should a data science project README contain?",
   "Why is one end-to-end project worth more than five copied tutorials?"
  ],
  "Data science interview prep": [
   "Walk me through your best project in 2 minutes.",
   "How would you measure whether a new recommendation feature worked?"
  ]
 }
};
})();
