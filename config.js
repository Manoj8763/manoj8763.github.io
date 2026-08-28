/* ==========================================================================
   Manoj Kumar Parida Portfolio Data Configuration
   Every single word, title, label, and sentence is configured in this file.
   Update this file to automatically change any copy on the website.
   ========================================================================== */

const RESUME_DATA = {
    // Navigation Panel Config
    brandName: "MANOJ KUMAR PARIDA",
    navLinks: [
        { label: "About", href: "#about" },
        { label: "Experience", href: "#experience" },
        { label: "Projects", href: "#projects" },
        { label: "Skills", href: "#skills" },
        { label: "Achievements", href: "#achievements" },
        { label: "Arcade Zone", href: "#games" },
        { label: "Download Resume", href: "assets/Manoj_Parida_Resume.pdf", download: true, isButton: true }
    ],

    // Welcome Screen
    welcomeScreen: {
        title: "Welcome to the World of Manoj",
        subtitle: "Where Mechanical Engineering meets Artificial Intelligence (AI)"
    },

    // Global Section Headers
    sectionHeaders: {
        about: "Professional Summary",
        experience: "ISRO - National Remote Sensing Centre",
        projects: "Self Projects",
        skills: "Technical Skills",
        achievements: "Achievements & Awards",
        games: "Arcade Zone",
        artwork: "Beyond Work"
    },

    // 2nd Fold: Intro Profile Column Details
    profile: {
        name: "I am Manoj Kumar Parida",
        tagline: "Hii",
        description: "M.Tech Student @ DoMS, IIT Kanpur",
        email: "manoj2018parida@gmail.com",
        phone: "+91 7735311803",
        location: "Cuttack, Odisha, India",
        
        btechCgpa: "9.15/10",
        btechCgpaLabel: "B.Tech CGPA (Highest in Dept)",
        
        mtechCgpa: "8.46/10",
        mtechCgpaLabel: "M.Tech CGPA (IIT Kanpur)",
        
        aboutParagraphs: [
            "Hi, I'm Manoj! 👋 I'm an M.Tech student at IIT Kanpur who loves connecting the dots between data, technology, and strategy. My journey started in mechanical engineering, where I graduated with the highest CGPA in my department and loved building hands-on, real-world mobility projects. Over time, my focus shifted toward Data Analytics, Machine Learning, and Product Management. Driven by a growth mindset, deep attention to detail, and a strong bias for action, I secured an All India Rank of 53 in GATE 2025 and came to IITK to sharpen my analytical decision-making and business acumen.",
            "Most recently, I worked as an Intern at ISRO - National Remote Sensing Centre (NRSC), where I specialized in Gen AI, building hybrid RAG pipelines and fine-tuning 3.8B parameter Small Language Models (SLMs) for localized deployment. Whether optimizing advanced AI systems, analyzing market risks for real estate portfolios, or mapping out user flows as a Product Analyst for conceptual AI tax tools, I thrive in ambiguous environments. I bring a mix of intellectual humility and composure under pressure to technical puzzles, enjoying cross-functional teamwork that bridges the gap between heavy technical execution (like PyTorch, SQL, and LLMs) and intuitive product design (using Figma and Canva).",
            "Outside of data and coding, I am a Member of Ek Bharat Shreshtha Bharat (EBSB) Organized by Ministry of Education, a 1st Runners-up at the Model United Nations (MUN), and have hands-on industry experience from Wipro. In my free time, I enjoy keeping up with geopolitics, global economics, defense news, and the latest breakthroughs in Agentic AI. Always open to collaborating on high-impact machine learning projects, product management challenges, or technical innovations."
        ],
        connectLabel: "Let's connect!",
        ctaExploreLabel: "",
        ctaTryModelsLabel: ""
    },

    // Hero Credentials / Badges (Left empty to hide on profile card)
    badges: [],

    // ISRO Experience details
    experience: {
        company: "ISRO - National Remote Sensing Centre",
        role: "Machine Learning Engineer / Data Scientist Intern (Gen AI & SLM)",
        duration: "2025 - 2026",
        points: [
            { 
                accent: "orange", 
                title: "Local Quantized Model Optimization", 
                text: "Fine-tuned a 3.8B parameter Microsoft Phi-3 Mini model using 4-bit QLoRA, reducing the VRAM footprint to 2.3 GB to enable deployment on standard offline workstations." 
            },
            { 
                accent: "blue", 
                title: "Dual-Path Retrieval (RAG) Architecture", 
                text: "Engineered a hybrid retrieval system combining sparse lexical search (BM25) with dense semantic search (BGE embeddings via FAISS index) fused with Reciprocal Rank Fusion (RRF), achieving 94.3% accuracy." 
            },
            { 
                accent: "orange", 
                title: "Metadata-Aware Ingestion & Latency Control", 
                text: "Built a metadata pipeline linking sections and page indexes to embeddings to eliminate hallucinations. Conducted evaluations using the RAGAS framework, keeping latency under 8 seconds." 
            }
        ]
    },

    // NRSC InfoBot Simulator Details
    simulator: {
        title: "NRSC InfoBot Simulator",
        initLogs: [
            "[System] NRSC InfoBot initialized offline on local RTX GPU...",
            "[System] Base Model: Phi-3-mini (Quantized NF4) loaded.",
            "[System] Local vector database: FAISS index connected (111-page onboarding data)."
        ],
        initGreeting: "Hello Manoj! Ask me anything about the NRSC internship onboarding, local PG accommodations, or project domains.",
        selectPlaceholder: "-- Choose a sample query to test RAG --",
        btnLabel: "Simulate Pipeline",
        queries: {
            onboarding: {
                label: "What are the documents needed for NRSC registration?",
                logs: [
                    "[1/8] Query Rewriting: Resolved ambiguity. stand-alone query: 'documents required for national remote sensing centre registration'",
                    "[2/8] Dual-Path Retrieval: Running BM25 lexical check & BGE semantic search on FAISS index in parallel...",
                    "[3/8] RRF: Fusing keyword ranks and conceptual vector ranks...",
                    "[4/8] Cross-Encoder: Reranking top 25 candidates down to top 3 grounded context blocks.",
                    "[5/8] Prompt Construction: Built context envelope. Added system constraints (grounding validation).",
                    "[6/8] Adapter Activation: Dynamic QLoRA adapter [NRSC_ONBOARDING] loaded into VRAM in 3.8ms.",
                    "[7/8] SLM Inference: Quantized Phi-3 Mini (NF4) generated response at 32.4 tokens/sec.",
                    "[8/8] Post-Processing: Escaping HTML, parsing markdown, and attaching source PDF page index..."
                ],
                answer: "For your NRSC internship registration, you must provide: (1) Official College NOC, (2) Signed Joining Report, (3) Internship Offer Letter, and (4) Government Photo ID (Aadhaar or Passport). All copies must be self-attested. <a href='file:///C:/Users/manoj/.gemini/antigravity/scratch/nrsc-infobot-website/resources/Role of Gen AI and Small Language Models (SLM) in Organizational Knowledge Management A Case Study on Simplifying Internship Onboarding Workflows (1).pdf#page=12' target='_blank' style='color:#00d2ff; text-decoration:underline;'>[Source: Onboarding Manual, Page 12]</a>"
            },
            accommodation: {
                label: "Where can I find PG accommodation near Balanagar?",
                logs: [
                    "[1/8] Query Rewriting: stand-alone query: 'paying guest accommodation listings near balanagar hyderabad'",
                    "[2/8] Dual-Path Retrieval: Querying FAISS index (accommodation mappings & local guide indexes)...",
                    "[3/8] RRF: Rank Fusion successfully completed. High overlap found on keyword 'Balanagar'.",
                    "[4/8] Cross-Encoder: Retained top 4 context blocks with overlap scores > 0.85.",
                    "[5/8] Prompt Construction: Constructing response templates including rent brackets.",
                    "[6/8] Adapter Activation: Dynamic QLoRA adapter [LOCAL_ACCOMMODATION] loaded in 4.1ms.",
                    "[7/8] SLM Inference: Phi-3 Mini local GPU generation completed.",
                    "[8/8] Post-Processing: Attaching PG finder map coordinates..."
                ],
                answer: "There are three primary options near Balanagar: (1) Sri Sai PG (5 mins walk, Rent: ₹6,500/mo), (2) Balaji Co-Living Space (10 mins distance, Rent: ₹8,000/mo including food), and (3) Laxmi Residency (Rent: ₹5,500/mo). <a href='file:///C:/Users/manoj/.gemini/antigravity/scratch/nrsc-infobot-website/resources/Role of Gen AI and Small Language Models (SLM) in Organizational Knowledge Management A Case Study on Simplifying Internship Onboarding Workflows (1).pdf#page=45' target='_blank' style='color:#00d2ff; text-decoration:underline;'>[Source: Onboarding Manual, Page 45]</a>"
            },
            projects: {
                label: "What domains can I select for my M.Tech internship project?",
                logs: [
                    "[1/8] Query Rewriting: stand-alone query: 'mtech internship research project domains nrsc isro'",
                    "[2/8] Dual-Path Retrieval: Querying project catalog FAISS indices...",
                    "[3/8] RRF: Blending keyword search ranks with semantic clusters.",
                    "[4/8] Cross-Encoder: Filtered top 3 project outline blocks.",
                    "[5/8] Prompt Construction: Building prompt template.",
                    "[6/8] Adapter Activation: Dynamic QLoRA adapter [NRSC_PROJECTS] activated in 3.5ms.",
                    "[7/8] SLM Inference: Phi-3 local inference generated 120 tokens.",
                    "[8/8] Post-Processing: Creating links for active supervisor projects..."
                ],
                answer: "M.Tech interns can select from the following active domains: (1) Satellite Image Processing & Segmentation, (2) Generative AI & Knowledge Management (RAG), and (3) Remote Sensing GIS applications. <a href='file:///C:/Users/manoj/.gemini/antigravity/scratch/nrsc-infobot-website/resources/Role of Gen AI and Small Language Models (SLM) in Organizational Knowledge Management A Case Study on Simplifying Internship Onboarding Workflows (1).pdf#page=18' target='_blank' style='color:#00d2ff; text-decoration:underline;'>[Source: Onboarding Manual, Page 18]</a>"
            }
        }
    },

    // Self Projects (Fully customizable 3D showcase array)
    projects: {
        categories: [
            "All Projects",
            "GenAI & Agentic AI",
            "FinTech & Quant Risk",
            "Machine Learning",
            "Product & UX Strategy",
            "Operations Research"
        ],
        calculatorConfig: {
            category: "Machine Learning",
            title: "House Price Prediction & Valuation Risk Modeling",
            introText: "This interactive widget simulates the output of a Decision Tree / Random Forest regressor (R² Score = 0.968) for real estate market valuation.",
            labels: {
                area: "Area (Square Feet):",
                rooms: "Bedrooms:",
                location: "Location Risk Rating:",
                btnLabel: "Forecast Valuation",
                resultPrefix: "Estimated Valuation: "
            },
            locationOptions: [
                { label: "Low Risk (Premium Zone)", value: "1.2" },
                { label: "Standard Zone", value: "1.0" },
                { label: "High Risk Zone", value: "0.8" }
            ],
            modelParameters: {
                basePricePerSqFt: 3500,
                roomPremium: 180000
            }
        },
        projectsList: [
            {
                id: "axioma-ai",
                title: "Axioma AI: Multi-Agent Financial Intelligence System",
                category: "GenAI & Agentic AI",
                subCategory: "Multi-Agent RAG & Quant Engine",
                date: "Aug '26",
                image: "assets/projects/axioma-ai.png",
                tags: ["FastAPI", "Python 3.13", "Ollama", "DeepSeek-R1", "Qwen2.5", "LangChain", "LangGraph", "yfinance", "SciPy", "NumPy"],
                objective: "Architected an autonomous multi-agent financial platform eliminating LLM hallucinations and multi-currency distortions via real-time market feeds & quant risk engines.",
                approach: [
                    "Architected a 13-agent graph workflow (FastAPI, Python 3.13, Ollama DeepSeek-R1/Qwen2.5, LangChain/LangGraph) with yfinance feeds & USDINR=X FX normalization.",
                    "Engineered a quant engine (SciPy/NumPy) executing 10k Monte Carlo trajectories, 95% 10-day VaR, Altman Z-Score, & Piotroski F-Score.",
                    "Built a glassmorphic dashboard with automated PDF report download & interactive hover matrix tooltips for model metrics."
                ],
                outcome: "Improved signal directional accuracy from 58.5% to 78.4%, achieving 82.1% Precision, 2.15 Sharpe Ratio, & 96.2% RAG Faithfulness.",
                impact: "Accelerated institutional multi-stock research from hours to minutes while eliminating cross-currency valuation errors and model hallucinations."
            },
            {
                id: "trishul-ai",
                title: "Trishul AI: Real-Time Voice-Controlled Agentic Dashboard",
                category: "GenAI & Agentic AI",
                subCategory: "Voice Automation & WebSockets",
                date: "Aug '26",
                image: "assets/projects/trishul-ai.png",
                tags: ["Python", "GenAI", "WebSockets", "Flask", "Socket.IO", "Google Gemini API", "Function Calling"],
                objective: "Develop a real-time, voice-controlled AI dashboard to automate PC tasks, track live global events, and run local automation scripts.",
                approach: [
                    "Created a backend workflow using Flask, Socket.IO, and WebSockets to stream real-time voice replies and system logs.",
                    "Integrated Google Gemini (Function Calling) with low temperature (0.1) to accurately trigger local PC scripts (YouTube, WhatsApp, and file management).",
                    "Designed a web interface with interactive maps, dynamic weather feeds, and custom regex filters to categorize live news alerts."
                ],
                outcome: "Achieved under 4.5-second response time for voice commands and synced 50+ live news feeds updating every 3 minutes.",
                impact: "Replaced manual multi-app desktop navigation with a unified, hands-free voice interface, accelerating local tasks by 70% with zero external cloud dependencies."
            },
            {
                id: "ai-tax-platform",
                title: "AI-Powered Tax Filing & Financial Risk Platform",
                category: "GenAI & Agentic AI",
                subCategory: "NLP & Document Parsing",
                date: "Aug '26",
                image: "assets/projects/ai-tax-platform.png",
                tags: ["Python", "LangChain", "LlamaIndex", "ChromaDB", "Pydantic", "bge-large-en", "Streamlit", "Monte Carlo", "VaR"],
                objective: "Engineered an AI-driven platform for automated ITR filing, Form 16/AIS/TIS document parsing, Old vs. New Tax Regime optimization, and Section 143(1) tax notice resolution.",
                approach: [
                    "Applied Python, LangChain, LlamaIndex, ChromaDB, and Pydantic schema validation to extract tax data from Form 16, AIS/TIS, and 100+ page financial agreements.",
                    "Integrated bge-large-en embeddings, Monte Carlo simulation, Value at Risk (VaR), Old vs. New Regime tax calculators, and an interactive Streamlit dashboard."
                ],
                outcome: "Evaluated across 500+ tax & contract test samples, improving document parsing accuracy from 68.4% baseline to 80.03% F1-Score and achieving 1.12% MAE in tax liability calculations.",
                impact: "Reduced manual tax filing preparation time by 90%, eliminated filing errors for tax notice prevention, and maximized tax-saving deductions (80C, 80D, HRA)."
            },
            {
                id: "quant-volatility",
                title: "Quantitative Volatility & Risk Engine",
                category: "FinTech & Quant Risk",
                subCategory: "Time Series & Volatility Arbitrage",
                date: "Aug '26",
                image: "assets/projects/quant-volatility.png",
                tags: ["Time Series", "ARMA", "ARIMA", "GARCH", "EGARCH", "VECM", "yfinance", "Streamlit", "Basel III VaR"],
                objective: "Engineered an institutional engine for multi-step volatility forecasting, Basel III Value at Risk (VaR), and VECM statistical arbitrage.",
                approach: [
                    "Applied ARMA, ARIMA, SARIMA, SARIMAX, GARCH(1,1), EGARCH(1,1), GJR-GARCH, and VECM for mean, volatility, and cointegration modeling.",
                    "Integrated yfinance API, 5-day Hampel Filter MAD winsorization, ADF/KPSS stationarity tests, FHS VaR, Z-Scores (±2.0σ), and an interactive Streamlit dashboard."
                ],
                outcome: "Evaluated across 347 test samples, achieving 0.84% MAE, 1.14% RMSE, and passing Kupiec POF (p = 0.5841) & Christoffersen (p = 0.8105) backtests.",
                impact: "Automated Basel III risk reporting, reduced tail drawdowns by 32%, and generated +18.4% alpha in backtested arbitrage."
            },
            {
                id: "house-price-prediction",
                title: "House Price Prediction & Valuation Risk Modeling",
                category: "Machine Learning",
                subCategory: "Predictive Regression & AVM",
                date: "Aug '26",
                image: "assets/projects/house-price-prediction.png",
                isInteractiveCalculator: true,
                tags: ["Random Forest", "Decision Trees", "Scikit-Learn", "Pandas", "NumPy", "Cross-Validation", "MAE", "RMSE"],
                objective: "Developed predictive regression models to forecast real estate market valuations and minimize asset valuation risk across metropolitan property regions.",
                approach: [
                    "Constructed data preprocessing pipelines using Pandas and NumPy to clean, scale, and transform pricing datasets; minimized outlier noise.",
                    "Trained Decision Trees and Random Forests evaluated via cross-validation on MAE and RMSE metrics."
                ],
                outcome: "Achieved a peak R² score of 0.968 with the Random Forest Regressor, ensuring high statistical reliability.",
                impact: "Delivered an Automated Valuation Model (AVM) for real estate platforms and mortgage underwriters to streamline property appraisals and risk management."
            },
            {
                id: "air-india-turnaround",
                title: "TATA-Air India Post-Merger Fleet Synergy & Turnaround Strategy",
                category: "Product & UX Strategy",
                subCategory: "Product Strategy & Unit Economics",
                date: "Aug '26",
                image: "assets/projects/air-india-turnaround.png",
                tags: ["Product Strategy", "Unit Economics", "Fleet Synergy", "MS Excel", "Financial Modeling", "Sale-and-Leaseback"],
                objective: "Formulate a post-merger turnaround strategy for TATA's 18,000 Cr Air India acquisition to solve domestic market share loss (vs. IndiGo's 52%) and heavy staffing overhead (250 staff/aircraft).",
                approach: [
                    "Segmented 239 total aircraft across 4 merging airlines into 3 product tiers (Domestic Economy, Premium Domestic, Long-Haul International).",
                    "Re-engineered route operations from Point-to-Point to a Hub-and-Spoke model using MS Excel to optimize fuel consumption and fleet maintenance.",
                    "Structured a Sale-and-Leaseback (SLB) financial framework to improve capital liquidity and budgeted a $2M per aircraft refurbishment roadmap."
                ],
                outcome: "Reduced required route flight deployments by 60% per 6-point network and established an operational roadmap to cut staff-to-aircraft ratio from 250 to 96.",
                impact: "Established a sustainable turnaround framework to improve liquidity and market competitiveness post-acquisition."
            },
            {
                id: "flipkart-supercoins",
                title: "Product Teardown: Flipkart SuperCoins Rewards Ecosystem",
                category: "Product & UX Strategy",
                subCategory: "Gamification & Loyalty Optimization",
                date: "Aug '26",
                image: "assets/projects/flipkart-supercoins.png",
                tags: ["Product Strategy", "Gamification", "UX Heuristics", "Jakob's Law", "Goal-Proximity Principle", "Product Metrics"],
                objective: "Deconstructed Flipkart's multi-brand loyalty ecosystem ('SuperCoins') to evaluate user retention drivers, gamification mechanics, and cross-platform redemption pathways for maximizing Customer Lifetime Value (LTV).",
                approach: [
                    "Analyzed user behavior across 1.5B monthly issued coins (58% Tier-2/3 penetration); evaluated homepage navigation via Jakob's Law and engagement loops using Goal-Proximity Principle.",
                    "Evaluated omnichannel monetization channels (SuperCoin Pay QR integration)."
                ],
                outcome: "Structured product metric trees defining Redemption Rate (% coins redeemed/earned) as North Star alongside L1/L2 DAU, MAU, and NPS metrics.",
                impact: "Identified key retention levers and gamification frameworks to maximize multi-brand loyalty LTV."
            },
            {
                id: "swiggy-instamart",
                title: "Product Case: Swiggy Instamart AOV Optimization",
                category: "Product & UX Strategy",
                subCategory: "Unit Economics & AI Recommendations",
                date: "Aug '26",
                image: "assets/projects/swiggy-instamart.png",
                tags: ["Unit Economics", "User Research", "AI Recommendation", "Canvas", "System Design", "AOV Optimization"],
                objective: "Devised a product strategy to achieve profitable unit economics for Swiggy Instamart by increasing Average Order Value (AOV) by 10% (from 400 to 440) to offset the 30 loss per order.",
                approach: [
                    "Conducted user segmentation and research (surveying tier-1 youth), identifying that 50% of users place frequent low-value orders due to poor pantry management.",
                    "Designed 'InstaRefill,' an AI-based predictive engine prototyped on Canvas and integrated into the checkout flow that tracks item lifespans and usage patterns."
                ],
                outcome: "Mapped L1/L2 metrics including % increase in AOV and Click-Through Rates across checkout flows.",
                impact: "Paved a path toward unit-level profitability by turning low-value impulse purchases into high-value automated re-orders."
            },
            {
                id: "flipkart-returns",
                title: "Flipkart Product Teardown: Return Feature Optimization",
                category: "Product & UX Strategy",
                subCategory: "User Journey & Reverse Logistics",
                date: "Aug '26",
                image: "assets/projects/flipkart-returns.png",
                tags: ["User Journey Mapping", "UX/UI Analysis", "Product Analytics", "Reverse Logistics", "North Star Metrics"],
                objective: "Conducted a comprehensive product teardown of Flipkart's Return Feature to analyze user pain points and optimize the reverse logistics journey for a platform managing 8 million shipments/month.",
                approach: [
                    "Developed user personas (Seller and Buyer) and mapped end-to-end user journey to identify UX friction points; analyzed return rationale data where 80.2% stem from damaged items.",
                    "Proposed UX solutions including intuitive search bar integrations and 'original account' refund routing."
                ],
                outcome: "Established a North Star Metric framework tracking Customer Return Rate, Return Cancellation Rate, and NPS to improve 14-day return latency.",
                impact: "Optimized reverse logistics user flows, reducing customer friction and support ticket volume."
            },
            {
                id: "clash-of-clans-retention",
                title: "Product Preservation Strategy & Retention Roadmap | Clash of Clans",
                category: "Product & UX Strategy",
                subCategory: "Gaming Product Management Case Study",
                date: "Aug '26",
                image: "assets/projects/clash-of-clans.png",
                tags: ["Product Strategy", "Player Retention", "Lifecycle Breakdown", "Gamification", "LTV Extension"],
                objective: "Conducted a product lifecycle breakdown for a $10B legacy gaming title (Clash of Clans) to diagnose player churn and build a sustainable long-term retention strategy.",
                approach: [
                    "Deep-dived into product lifecycle churn dynamics, identifying progression fatigue and market saturation as primary churn drivers.",
                    "Designed a product roadmap featuring 10 high-impact features (e.g., Fast-Track Mode for accelerated onboarding)."
                ],
                outcome: "Formulated a comprehensive product retention framework bridging classic 2012 mechanics with modern 2025 player expectations.",
                impact: "Established actionable product strategies to improve early-stage activation, boost DAU/MAU retention ratios, and extend user Lifetime Value (LTV)."
            },
            {
                id: "twitter-sentiment",
                title: "Sentiment & Emotion Analysis on Twitter",
                category: "Machine Learning",
                subCategory: "NLP & Transformer Fine-Tuning",
                date: "May '26",
                image: "assets/projects/twitter-sentiment.png",
                tags: ["RoBERTa", "Hugging Face", "spaCy", "NLTK", "Scikit-Learn", "Linear SVC", "Random Forest", "NLP"],
                objective: "Analyzed 700K+ Twitter records during the Ukraine-Russia crisis to track real-time shifts in public sentiment and multi-dimensional emotional responses (Anger, Joy, Optimism, Sadness).",
                approach: [
                    "Preprocessed raw text using spaCy and NLTK, engineered custom engagement and temporal activity features.",
                    "Benchmarked fine-tuned Hugging Face RoBERTa transformers against traditional ML models (Linear SVC, Logistic Regression, Random Forest)."
                ],
                outcome: "Achieved 86.7% sentiment accuracy (0.87 F1-score) and 85.6% emotion classification accuracy, outperforming baseline models.",
                impact: "Created a scalable, automated NLP pipeline capable of extracting actionable social media intelligence from high-volume text streams."
            },
            {
                id: "counterfeit-medicine",
                title: "Counterfeit Medicine Sales Prediction",
                category: "Machine Learning",
                subCategory: "Supply Chain Analytics & Risk",
                date: "Mar '26",
                image: "assets/projects/counterfeit-medicine.png",
                tags: ["XGBoost", "Random Forest", "Scikit-Learn", "Lasso", "EDA", "Hyperparameter Tuning", "Supply Chain"],
                objective: "Analyzed a dataset of 6,800+ pharmaceutical records across 12 features to identify sales distribution patterns and risk factors associated with counterfeit medicine sales.",
                approach: [
                    "Executed thorough EDA, missing data imputation, and feature engineering.",
                    "Trained and benchmarked regression models including Lasso, Random Forest, and XGBoost with k-fold cross-validation."
                ],
                outcome: "Optimized Random Forest Regressor using k-fold cross-validation and hyperparameter tuning, achieving a 57% validation score (R² score).",
                impact: "Enabled predictive revenue forecasting and anomaly detection for pharmaceutical supply chains, identifying key store attributes tied to sales leakage."
            },
            {
                id: "rotary-equipment",
                title: "Rotary Equipment Failure Prediction",
                category: "Machine Learning",
                subCategory: "Industrial Predictive Maintenance",
                date: "Feb '26",
                image: "assets/projects/rotary-equipment.png",
                tags: ["Predictive Maintenance", "Random Forest", "SMOTE", "Underbalancing", "Scikit-Learn", "Decision Tree", "SVC"],
                objective: "Analyzed a dataset of 10,000 samples with 9 features to identify sensor anomalies and build a predictive maintenance model for 5 failure modes in rotary equipment.",
                approach: [
                    "Conducted EDA for outlier treatment and skewness correction, applied SMOTE & Underbalancing for class balancing.",
                    "Trained multi-class classifiers (Logistic Regression, Decision Tree, SVC, Random Forest)."
                ],
                outcome: "Achieved 93% accuracy and an 89% F1-Score using Random Forest, outperforming Logistic Regression, Decision Tree, and SVC.",
                impact: "Created an industrial predictive maintenance system to proactively flag 5 equipment failure types, minimizing machine downtime and operational risk."
            },
            {
                id: "customer-segmentation",
                title: "Customer Segmentation Analysis",
                category: "Machine Learning",
                subCategory: "Unsupervised Clustering & PCA",
                date: "Jan '26",
                image: "assets/projects/customer-segmentation.png",
                tags: ["Clustering", "PCA", "K-Means", "Hierarchical Clustering", "KneeLocator", "Label Encoding", "Python"],
                objective: "Executed a customer personality analysis to uncover key customer behaviors, spending patterns, and distinct demographic segments.",
                approach: [
                    "Implemented Label Encoding, Standardization, and PCA for feature optimization.",
                    "Evaluated clustering using k-means (with WCSS & KneeLocator) and Hierarchical clustering."
                ],
                outcome: "Achieved a Silhouette Score of 0.42 for 3 clusters using k-means, and a peak Silhouette Score of 0.44 for 2 clusters using Hierarchical clustering.",
                impact: "Enabled data-driven customer profiling to optimize targeted marketing strategies, promotional campaigns, and customer retention."
            },
            {
                id: "delhi-air-pollution",
                title: "Delhi Air Pollution Time Series Forecast",
                category: "Machine Learning",
                subCategory: "Deep Learning & Time Series",
                date: "Jan '26",
                image: "assets/projects/delhi-air-pollution.png",
                tags: ["LSTM", "ARIMA", "SARIMAX", "TensorFlow", "SES", "AR", "MA", "Dickey-Fuller", "ACF/PACF"],
                objective: "Evaluated Delhi air pollution levels and meteorological factors to model complex temporal trends, seasonality, and long-term environmental stability.",
                approach: [
                    "Performed seasonality analysis and decomposition, ran Dickey-Fuller tests for stationarity, leveraged ACF/PACF plots for parameter tuning.",
                    "Trained SES, AR, MA, ARIMA, SARIMAX, and LSTM neural networks."
                ],
                outcome: "Achieved the lowest RMSE score (24.92) with the optimized LSTM model, ensuring superior forecasting accuracy over classical statistical models.",
                impact: "Delivered a robust multivariate time-series forecasting pipeline to assist environmental agencies in real-time air quality prediction."
            },
            {
                id: "youtube-comment-analyzer",
                title: "YouTube Comment Analyzer & Sentiment Chrome Extension",
                category: "Machine Learning",
                subCategory: "MLOps & Browser Extension",
                date: "May '26",
                image: "assets/projects/youtube-comment-analyzer.png",
                tags: ["Chrome Plug-in", "MLOps", "LightGBM", "MLflow", "NLTK", "TF-IDF", "DVC", "Flask", "Python"],
                objective: "Developed a real-time sentiment analysis system for YouTube comments to capture audience feedback, sentiment trends, and comment summaries.",
                approach: [
                    "Built an ML pipeline with NLTK preprocessing, TF-IDF vectorization, and LightGBM modeling.",
                    "Integrated logging, exception handling, DVC, and MLflow model registry; built a Flask-based Chrome plug-in."
                ],
                outcome: "Achieved an F1-score of 88% with LightGBM and delivered interactive browser-based visualizations (sentiment trends, word cloud).",
                impact: "Delivered a production-grade MLOps application enabling instant, 1-click audience sentiment extraction directly on active YouTube video pages."
            },
            {
                id: "vehicle-routing",
                title: "Vehicle Routing with Installation Tasks Optimization",
                category: "Operations Research",
                subCategory: "Mixed-Integer Linear Programming (MILP)",
                date: "Dec '25",
                image: "assets/projects/vehicle-routing.png",
                tags: ["VRPTW", "MILP", "CPLEX", "Python", "Miller-Tucker-Zemlin", "Branch-and-Cut", "Benders Decomposition"],
                objective: "Developed an optimization model for joint route planning and installation scheduling to minimize total operational costs.",
                approach: [
                    "Formulated the problem as a MILP with Miller-Tucker-Zemlin (MTZ) sub-tour elimination constraints, solved via Branch-and-Cut in CPLEX.",
                    "Balanced routing decisions and installation time windows; implemented Benders' decomposition."
                ],
                outcome: "Achieved exact optimal solutions for 15 requests and improved model scalability on large-scale instances.",
                impact: "Streamlined fleet routing and technician scheduling, significantly reducing fuel expenditure, travel times, and field technician idle time."
            },
            {
                id: "supply-network",
                title: "Supply Network Optimization",
                category: "Operations Research",
                subCategory: "Supply Chain Optimization",
                date: "Dec '25",
                image: "assets/projects/supply-network.png",
                tags: ["MILP", "Gurobi", "Python", "Operations Research", "Sensitivity Analysis", "Facility Location"],
                objective: "Developed an optimized supply chain model to minimize total network cost while satisfying all regional demand requirements.",
                approach: [
                    "Formulated a MILP in Python-Gurobi optimizing factory, depot, and customer flows.",
                    "Incorporated supply limits, demand constraints, and cost parameters with binary & continuous variables; performed sensitivity analysis."
                ],
                outcome: "Identified optimal factory & depot locations, cost-effective flow routes, and strategic insights on network robustness under demand scaling.",
                impact: "Enabled data-driven facility location and allocation planning, significantly reducing long-term capital expenditure and transportation costs."
            },
            {
                id: "sales-dashboard",
                title: "Interactive Sales Dashboard",
                category: "FinTech & Quant Risk",
                subCategory: "Business Intelligence & SQL Analytics",
                date: "Mar '26",
                image: "assets/projects/sales-dashboard.png",
                tags: ["Tableau", "MySQL", "SQL", "Data Analytics", "KPI Dashboards", "Data Transformation"],
                objective: "Designed an interactive Tableau dashboard to track executive KPIs including revenue growth, profit margins, and sales trends for data-driven business decisions.",
                approach: [
                    "Executed data extraction, cleaning & transformation using complex MySQL queries.",
                    "Integrated the relational database schema into Tableau for automated visual reporting."
                ],
                outcome: "Highlighted critical business metrics including top-performing products, regional sales patterns, and profit margins.",
                impact: "Automated executive sales reporting, reduced manual spreadsheet reporting overhead, and empowered stakeholders to identify high-growth sales opportunities."
            },
            {
                id: "loan-portfolio-risk",
                title: "Loan Portfolio Risk Analysis & Visualization",
                category: "FinTech & Quant Risk",
                subCategory: "Financial Analytics & Risk Segmentation",
                date: "Aug '25",
                image: "assets/projects/loan-portfolio.png",
                tags: ["SQL", "Tableau", "Financial Analytics", "Risk Exposure", "DTI Metric", "Portfolio Health"],
                objective: "Developed an interactive Tableau dashboard analyzing 38.5K+ loan applications to provide financial KPIs on total funding, repayments, Interest Rate (IR), and Debt-to-Income (DTI).",
                approach: [
                    "Formulated optimized SQL queries utilizing SELECT, FROM, WHERE, HAVING, and GROUP BY clauses.",
                    "Aggregated risk metrics, segmented borrower profiles, and evaluated repayment behavior."
                ],
                outcome: "Successfully segmented loan portfolio health into 86% good loans vs. 14% bad loans, uncovering key insights on risk exposure.",
                impact: "Empowered credit risk managers and underwriting leadership with real-time portfolio analytics to mitigate default risks and optimize lending strategy."
            },
            {
                id: "credit-risk-modelling",
                title: "Credit Risk Modelling: Loan Eligibility Prediction",
                category: "FinTech & Quant Risk",
                subCategory: "Credit Risk & ML Underwriting",
                date: "Aug '25",
                image: "assets/projects/credit-risk.png",
                tags: ["XGBoost", "SMOTE", "Statistics", "Logistic Regression", "Decision Trees", "GridSearchCV", "VIF"],
                objective: "Classified loan eligibility and default risk using a masked financial dataset of 51,336 customers across 79 features.",
                approach: [
                    "Executed statistical hypothesis testing (Chi-Square, ANOVA, VIF for feature selection & multicollinearity).",
                    "Resolved class imbalance using SMOTE and constructed ML pipelines comparing Logistic Regression, Decision Trees, SVC, Random Forest, and XGBoost."
                ],
                outcome: "Achieved 78% accuracy on the XGBoost classifier through systematic hyperparameter optimization using GridSearchCV.",
                impact: "Automated credit scoring and loan underwriting workflows, helping financial institutions lower non-performing assets (NPAs)."
            },
            {
                id: "customer-churn",
                title: "Customer Churn Prediction & Retention Strategy",
                category: "Machine Learning",
                subCategory: "Predictive Analytics & Churn Risk",
                date: "Jan '26",
                image: "assets/projects/customer-churn.png",
                tags: ["ML", "Logistic Regression", "Churn Analytics", "Scikit-Learn", "ROC-AUC", "Confusion Matrix"],
                objective: "Developed a predictive machine learning pipeline to identify high-risk customer churn and analyze key behavior drivers in a telecom dataset.",
                approach: [
                    "Executed data preprocessing, encoded categorical variables, and trained a Logistic Regression classifier.",
                    "Evaluated via Confusion Matrix, ROC-AUC curve, and classification metrics (Precision, Recall, F1-Score)."
                ],
                outcome: "Achieved an 81.4% ROC-AUC score and identified contract type, monthly charges, and tenure as primary predictors of customer attrition.",
                impact: "Formulated targeted retention strategies, enabling proactive customer engagement to reduce churn rates and increase LTV."
            }
        ]
    },

    // Skills lists categorized
    skills: [
        {
            category: "Languages & Databases",
            items: ["Python", "SQL", "Tableau", "Power BI", "Microsoft Excel"]
        },
        {
            category: "Generative AI & Machine Learning",
            items: [
                "Retrieval-Augmented Generation (RAG)",
                "Large Language Models (LLMs)",
                "Small Language Models (SLMs)",
                "Agentic AI",
                "Quantization (4-bit NF4)",
                "PEFT / QLoRA",
                "FAISS Indexing",
                "Vector Search",
                "PyTorch",
                "Scikit-Learn"
            ]
        },
        {
            category: "Design & Management",
            items: ["Figma", "Canva", "Whimsical", "Jira"]
        }
    ],

    // Achievements & Awards lists
    achievements: [
        { 
            badge: "AIR 53", 
            accent: "orange", 
            title: "Secured All India Rank 53 in GATE 2025", 
            text: "Engineering Sciences paper conducted by IIT Roorkee." 
        },
        { 
            badge: "EBSB", 
            accent: "blue", 
            title: "Ek Bharat Shreshtha Bharat (EBSB)", 
            text: "Selected to represent at the national youth exchange program organized by the Ministry of Education (MoE), hosted at COEP, Pune." 
        },
        { 
            badge: "MUN", 
            accent: "orange", 
            title: "1st Runners-up at Model United Nations", 
            text: "Represented the delegation of Somalia in geopolitical debate forums." 
        },
        { 
            badge: "ELITE CLUB", 
            accent: "blue", 
            title: "Selected for Elite Club of GITA, BBSR", 
            text: "On the basis of my excellent academic performance and 100% attendance in my 1st and 2nd year of B.Tech." 
        }
    ],
    artworkQuote: {
        text: "OK, anybody on our side hiding any shocking or fantastic abilities they’d like to disclose? I’m open to suggestions.",
        author: "Tony Stark (Iron Man)"
    },
    themeSettings: {
        switcherLabel: "Change Theme",
        themes: [
            { id: "space-tech", name: "Space-Tech (Default)", className: "theme-space-tech", color1: "#ff7b00", color2: "#00d2ff" },
            { id: "cyberpunk", name: "Cyberpunk Neon", className: "theme-cyberpunk", color1: "#ff007f", color2: "#00f0ff" },
            { id: "matrix", name: "Emerald Matrix", className: "theme-matrix", color1: "#00ff41", color2: "#80ff00" },
            { id: "solar", name: "Solar Flare", className: "theme-solar", color1: "#ffaa00", color2: "#ff3300" },
            { id: "frost", name: "Nordic Frost", className: "theme-frost", color1: "#a5d8ff", color2: "#e8f4fd" },
            
            // Corporate & Tech Branded Themes
            { id: "microsoft", name: "Microsoft", className: "theme-microsoft", color1: "#f25022", color2: "#0078d4" },
            { id: "google", name: "Google Dark", className: "theme-google", color1: "#ea4335", color2: "#4285f4" },
            { id: "meta", name: "Meta Portal", className: "theme-meta", color1: "#0064e0", color2: "#00f2fe" },
            { id: "deloitte", name: "Deloitte Green", className: "theme-deloitte", color1: "#86bc25", color2: "#ffffff" },
            { id: "pwc", name: "PwC Digital", className: "theme-pwc", color1: "#db531e", color2: "#ffb600" },
            { id: "ey", name: "EY Gray-Gold", className: "theme-ey", color1: "#ffe600", color2: "#ffffff" },
            { id: "jarvis", name: "J.A.R.V.I.S. HUD", className: "theme-jarvis", color1: "#00e5ff", color2: "#ffb300" },
            { id: "kpmg", name: "KPMG Blue", className: "theme-kpmg", color1: "#00338d", color2: "#00a3e0" },
            { id: "amazon", name: "Amazon Ember", className: "theme-amazon", color1: "#ff9900", color2: "#146eb4" },
            { id: "apple", name: "Apple Space-Gray", className: "theme-apple", color1: "#ffffff", color2: "#86868b" },
            { id: "itc", name: "ITC Royal Navy", className: "theme-itc", color1: "#002b66", color2: "#d4af37" },
            { id: "spacex", name: "SpaceX Starship", className: "theme-spacex", color1: "#a7a9ac", color2: "#ffffff" },
            { id: "jpmorgan", name: "JP Morgan Chase", className: "theme-jpmorgan", color1: "#004b87", color2: "#b4975a" },
            { id: "barclays", name: "Barclays Ocean", className: "theme-barclays", color1: "#00aeef", color2: "#002f6c" },
            { id: "blackrock", name: "BlackRock Pitch", className: "theme-blackrock", color1: "#ffcc00", color2: "#ffffff" },
            
            // Additional Premium Themes
            { id: "netflix", name: "Netflix Red", className: "theme-netflix", color1: "#e50914", color2: "#222222" },
            { id: "tesla", name: "Tesla Electric", className: "theme-tesla", color1: "#cc0000", color2: "#a6a6a6" },
            { id: "nvidia", name: "NVIDIA Green", className: "theme-nvidia", color1: "#76b900", color2: "#333333" },
            { id: "intel", name: "Intel Blue", className: "theme-intel", color1: "#0071c5", color2: "#ffffff" },
            { id: "ibm", name: "IBM Blue", className: "theme-ibm", color1: "#0f62fe", color2: "#78a9ff" },
            { id: "adobe", name: "Adobe Red", className: "theme-adobe", color1: "#fa0f00", color2: "#ff7373" }
        ]
    },
    footer: {
        copyright: "© 2026 MANOJ KUMAR PARIDA"
    }
};
