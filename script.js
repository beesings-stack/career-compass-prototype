const careers = [
    {
        id: "software-developer",
        name: "Software Developer",
        category: "technology",
        icon: "code",
        description: "Builds websites, apps and software systems for real-world problems.",
        skills: "Programming, problem-solving, logical thinking",
        strengths: ["Analytical thinking", "Technical thinking", "Attention to detail"],
        interests: ["Coding", "Innovation", "Digital tools"],
        environment: "Office, remote teams, startups, product companies",
        pathway: "B.E./B.Tech in Computer Science or related fields; certifications in Python, JavaScript, cloud and software engineering.",
        challenges: "Regular learning, debugging and managing deadlines.",
        education: "Computer Science, IT, software engineering"
    },
    {
        id: "data-analyst",
        name: "Data Analyst",
        category: "technology",
        icon: "chart",
        description: "Studies data to find patterns, trends and practical business insights.",
        skills: "Statistics, Excel, SQL, communication",
        strengths: ["Analytical thinking", "Pattern recognition", "Attention to detail"],
        interests: ["Numbers", "Research", "Decision-making"],
        environment: "Offices, analytics teams, remote work",
        pathway: "Statistics, economics, computer science or business analytics; Excel, SQL and BI tools.",
        challenges: "Data quality issues and translating findings into action.",
        education: "Statistics, economics, mathematics, data analytics"
    },
    {
        id: "cybersecurity-analyst",
        name: "Cybersecurity Analyst",
        category: "technology",
        icon: "shield",
        description: "Protects digital systems from cyber threats and security risks.",
        skills: "Networking, security, problem-solving",
        strengths: ["Logical analysis", "Attention to detail", "Risk awareness"],
        interests: ["Security", "Technology", "Investigations"],
        environment: "Corporate IT, security operations centres, consulting",
        pathway: "Computer science, network engineering or information security; certifications like CEH, Security+.",
        challenges: "Threat monitoring, rapid response and evolving cyber risks.",
        education: "Cybersecurity, networking, information technology"
    },
    {
        id: "ui-ux-designer",
        name: "UI/UX Designer",
        category: "design",
        icon: "layout",
        description: "Designs digital experiences that are easy, enjoyable and useful.",
        skills: "User research, wireframing, prototyping, design thinking",
        strengths: ["Creativity", "Empathy", "Visual communication"],
        interests: ["Design", "People", "Innovation"],
        environment: "Design studios, product teams, digital agencies",
        pathway: "Design, visual communication or related fields; Figma, UX research and portfolio projects.",
        challenges: "Balancing usability, business goals and creative direction.",
        education: "Design, communication, interaction design"
    },
    {
        id: "graphic-designer",
        name: "Graphic Designer",
        category: "design",
        icon: "pen",
        description: "Creates visual content for brands, campaigns and digital media.",
        skills: "Creativity, brand design, visual communication",
        strengths: ["Creativity", "Visual attention", "Original thinking"],
        interests: ["Art", "Branding", "Media"],
        environment: "Agencies, studios, marketing teams, freelance work",
        pathway: "Design, visual arts, communication; portfolio with Adobe tools and branding work.",
        challenges: "Meeting varied client needs and balancing style with clarity.",
        education: "Visual arts, communication, design"
    },
    {
        id: "doctor",
        name: "Doctor",
        category: "healthcare",
        icon: "medical",
        description: "Diagnoses and treats patients while supporting health and wellbeing.",
        skills: "Science, communication, decision-making",
        strengths: ["Empathy", "Problem-solving", "Calm judgment"],
        interests: ["Healthcare", "Science", "Helping people"],
        environment: "Hospitals, clinics, labs, public health settings",
        pathway: "NEET preparation, MBBS and specialisation through postgraduate study.",
        challenges: "Emotional pressure, long training and high responsibility.",
        education: "MBBS, postgraduate specialisation"
    },
    {
        id: "nurse",
        name: "Nurse",
        category: "healthcare",
        icon: "care",
        description: "Provides patient care, health education and support in clinical settings.",
        skills: "Empathy, teamwork, communication",
        strengths: ["Compassion", "Patience", "Collaboration"],
        interests: ["Caregiving", "Health", "Support"],
        environment: "Hospitals, care centres, clinics, community health",
        pathway: "B.Sc. Nursing or diploma nursing; registration and clinical practice.",
        challenges: "Shift work, emotional demands and fast-paced settings.",
        education: "Nursing, allied health sciences"
    },
    {
        id: "business-manager",
        name: "Business Manager",
        category: "business",
        icon: "briefcase",
        description: "Leads teams, directs strategy and helps organisations achieve goals.",
        skills: "Leadership, planning, communication",
        strengths: ["Leadership", "Organisation", "Decision-making"],
        interests: ["Strategy", "People", "Operations"],
        environment: "Corporate offices, startups, retail, operations teams",
        pathway: "Business administration, management or commerce; internships and leadership experience.",
        challenges: "Handling pressure, budgets and multi-team coordination.",
        education: "Business administration, commerce, management"
    },
    {
        id: "teacher",
        name: "Teacher",
        category: "education",
        icon: "book",
        description: "Guides students, supports learning and helps them grow academically.",
        skills: "Communication, patience, teaching",
        strengths: ["Empathy", "Guidance", "Motivation"],
        interests: ["Learning", "Mentoring", "Education"],
        environment: "Schools, coaching centres, institutions, online teaching",
        pathway: "B.Ed. or subject-specific degrees; classroom practice and teaching experience.",
        challenges: "Student engagement and adapting to different learning needs.",
        education: "Education, subject degrees, B.Ed."
    },
    {
        id: "lawyer",
        name: "Lawyer",
        category: "law",
        icon: "scales",
        description: "Provides legal advice, prepares cases and supports clients in legal matters.",
        skills: "Research, writing, critical thinking",
        strengths: ["Argumentation", "Research", "Ethical reasoning"],
        interests: ["Justice", "Debate", "Policy"],
        environment: "Law firms, courts, legal departments, public service",
        pathway: "Law degree, internship and bar/registration requirements depending on country.",
        challenges: "Long study, legal complexity and demanding deadlines.",
        education: "Law degree and registration"
    },
    {
        id: "content-creator",
        name: "Content Creator",
        category: "creative",
        icon: "play",
        description: "Creates engaging digital content to inform, entertain or inspire audiences.",
        skills: "Storytelling, media production, communication",
        strengths: ["Creativity", "Communication", "Consistency"],
        interests: ["Media", "Storytelling", "Digital platforms"],
        environment: "Studios, digital agencies, freelancing, remote work",
        pathway: "Portfolio development, digital marketing, editing and content strategy skills.",
        challenges: "Keeping ideas fresh and building an audience consistently.",
        education: "Media, communication, marketing, digital content"
    },
    {
        id: "photographer",
        name: "Photographer",
        category: "creative",
        icon: "camera",
        description: "Uses visual storytelling to capture moments, products, people and places.",
        skills: "Creativity, observation, technical camera skills",
        strengths: ["Visual creativity", "Attention to detail", "Composition"],
        interests: ["Art", "People", "Visual stories"],
        environment: "Studios, events, travel, commercial work, freelance",
        pathway: "Portfolio building, photography training and business or creative practice.",
        challenges: "Client expectations, unpredictable schedules and competition.",
        education: "Photography, visual arts, media"
    }
];

const careerIconPaths = {
    code: '<path d="m8 8-4 4 4 4"/><path d="m16 8 4 4-4 4"/><path d="m14 4-4 16"/>',
    chart: '<path d="M4 19V5"/><path d="M4 19h16"/><path d="M8 16v-4"/><path d="M12 16V8"/><path d="M16 16v-7"/><path d="M20 16V4"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18M9 9h12"/>',
    pen: '<path d="m15 5 4 4"/><path d="M4 20l4.5-1 10.8-10.8a2.1 2.1 0 0 0-3-3L5.5 16 4 20Z"/><path d="M4 20h16"/>',
    medical: '<path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="9"/>',
    care: '<path d="M4 7h16v14H4z"/><path d="M9 7V4h6v3M12 11v6M9 14h6"/>',
    briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/>',
    book: '<path d="M12 7v14"/><path d="M3 18V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16"/><path d="M21 18V5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v16"/><path d="M3 18a3 3 0 0 1 3-3h6M21 18a3 3 0 0 0-3-3h-6"/>',
    scales: '<path d="M12 3v18M6 21h12M5 7h14M7 7l-4 8h8L7 7ZM17 7l-4 8h8l-4-8Z"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    camera: '<path d="M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3"/>'
};

function careerIconMarkup(career) {
    const paths = careerIconPaths[career.icon] || careerIconPaths.code;
    return `<svg class="career-line-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
}

const categoryDetails = {
    technology: {
        name: "Technology",
        icon: "💻",
        description: "You may enjoy solving problems, working with computers and building digital solutions.",
        careers: ["Software Developer", "Data Analyst", "Cybersecurity Analyst"]
    },
    design: {
        name: "Design",
        icon: "🎨",
        description: "You may enjoy creativity, visual communication and designing for people.",
        careers: ["UI/UX Designer", "Graphic Designer"]
    },
    healthcare: {
        name: "Healthcare",
        icon: "🏥",
        description: "You may enjoy helping people and understanding health and wellbeing.",
        careers: ["Doctor", "Nurse"]
    },
    business: {
        name: "Business",
        icon: "💼",
        description: "You may enjoy leadership, strategy and making practical decisions.",
        careers: ["Business Manager"]
    },
    education: {
        name: "Education",
        icon: "📚",
        description: "You may enjoy teaching, guiding people and helping them learn.",
        careers: ["Teacher"]
    },
    law: {
        name: "Law",
        icon: "⚖️",
        description: "You may enjoy justice, research and understanding people’s rights.",
        careers: ["Lawyer"]
    },
    creative: {
        name: "Creative Arts",
        icon: "🎬",
        description: "You may enjoy expressing ideas through storytelling, visuals and media.",
        careers: ["Content Creator", "Photographer"]
    }
};

const assessmentQuestions = [
    {
        title: "Interests",
        prompt: "Which activities interest you most? Choose up to 3.",
        options: [
            { label: "Coding and digital problem-solving", scores: { "software-developer": 3, "data-analyst": 2, "cybersecurity-analyst": 2 } },
            { label: "Designing visuals or digital experiences", scores: { "ui-ux-designer": 3, "graphic-designer": 2, "content-creator": 1 } },
            { label: "Helping people and supporting wellbeing", scores: { "doctor": 3, "nurse": 3, "teacher": 1 } },
            { label: "Leading projects and making decisions", scores: { "business-manager": 3, "teacher": 1, "lawyer": 1 } }
        ]
    },
    {
        title: "Strengths",
        prompt: "Which strengths feel most natural to you?",
        options: [
            { label: "Analytical thinking and logic", scores: { "software-developer": 3, "data-analyst": 3, "cybersecurity-analyst": 2 } },
            { label: "Creativity and visual thinking", scores: { "ui-ux-designer": 3, "graphic-designer": 3, "photographer": 2 } },
            { label: "Empathy and communication", scores: { "doctor": 3, "nurse": 3, "teacher": 2, "lawyer": 1 } },
            { label: "Planning, leadership and strategy", scores: { "business-manager": 3, "lawyer": 2, "teacher": 1 } }
        ]
    },
    {
        title: "Work Preferences",
        prompt: "What kind of work environment suits you best?",
        options: [
            { label: "Independent problem-solving with technology", scores: { "software-developer": 2, "cybersecurity-analyst": 2, "data-analyst": 2 } },
            { label: "Creative studio and visual work", scores: { "ui-ux-designer": 3, "graphic-designer": 3, "content-creator": 2 } },
            { label: "People-focused and service-oriented roles", scores: { "doctor": 3, "nurse": 3, "teacher": 2 } },
            { label: "Structured teams and business goals", scores: { "business-manager": 3, "lawyer": 2, "teacher": 1 } }
        ]
    },
    {
        title: "Academic Preferences",
        prompt: "Which subjects or activities do you enjoy most?",
        options: [
            { label: "Mathematics, computer science and logic", scores: { "software-developer": 3, "data-analyst": 3, "cybersecurity-analyst": 2 } },
            { label: "Art, design and media work", scores: { "ui-ux-designer": 3, "graphic-designer": 3, "content-creator": 2, "photographer": 2 } },
            { label: "Biology, health and life sciences", scores: { "doctor": 3, "nurse": 2 } },
            { label: "Business, social studies and public communication", scores: { "business-manager": 3, "teacher": 2, "lawyer": 2 } }
        ]
    },
    {
        title: "Career Priorities",
        prompt: "What matters most to you in a career?",
        options: [
            { label: "Creative expression and originality", scores: { "ui-ux-designer": 3, "graphic-designer": 2, "content-creator": 3, "photographer": 2 } },
            { label: "Stable growth and professional impact", scores: { "doctor": 3, "lawyer": 2, "business-manager": 3, "teacher": 2 } },
            { label: "Problem-solving and technical innovation", scores: { "software-developer": 3, "data-analyst": 3, "cybersecurity-analyst": 3 } },
            { label: "Flexibility and meaningful work", scores: { "teacher": 2, "nurse": 2, "content-creator": 2, "ui-ux-designer": 2 } }
        ]
    }
];

const resourceCollections = [
    {
        title: "Career Guidance & Jobs",
        icon: "🧭",
        description: "Government career services and job-search support.",
        links: [
            {
                name: "National Career Service",
                provider: "Ministry of Labour & Employment",
                description: "Explore career services, counsellors and current job listings.",
                url: "https://www.ncs.gov.in/"
            }
        ]
    },
    {
        title: "Courses & Skill Building",
        icon: "🎓",
        description: "Explore learning options; check each course for cost, eligibility and certification details.",
        links: [
            {
                name: "SWAYAM",
                provider: "Government of India",
                description: "Online courses across engineering, design, health, law, management and more.",
                url: "https://swayam.gov.in/"
            },
            {
                name: "Skill India Digital Hub",
                provider: "Government of India",
                description: "Explore skill-development courses, schemes and opportunities.",
                url: "https://www.skillindiadigital.gov.in/"
            }
        ]
    },
    {
        title: "Scholarship Support",
        icon: "🎓",
        description: "Use official portals to check current schemes, eligibility and application windows.",
        links: [
            {
                name: "National Scholarship Portal",
                provider: "Government of India",
                description: "Find and apply for participating central and state scholarship schemes.",
                url: "https://scholarships.gov.in/"
            }
        ]
    },
    {
        title: "Official Study & Licensing Checks",
        icon: "🏛️",
        description: "Confirm regulated education and admission requirements with the responsible authority.",
        links: [
            {
                name: "National Testing Agency",
                provider: "Government of India",
                description: "Official notices and information about national entrance examinations.",
                url: "https://nta.ac.in/"
            },
            {
                name: "National Medical Commission",
                provider: "Medical education regulator",
                description: "Medical education updates and information about approved institutions.",
                url: "https://www.nmc.org.in/"
            },
            {
                name: "University Grants Commission",
                provider: "Higher education regulator",
                description: "University education standards and official higher-education information.",
                url: "https://www.ugc.gov.in/"
            },
            {
                name: "National Council for Teacher Education",
                provider: "Teacher education regulator",
                description: "Teacher education regulations and programme information.",
                url: "https://web.ncte.gov.in/en"
            },
            {
                name: "Indian Nursing Council",
                provider: "Nursing education regulator",
                description: "Nursing programme, institution and admission notifications.",
                url: "https://indiannursingcouncil.org/"
            },
            {
                name: "Bar Council of India",
                provider: "Legal education regulator",
                description: "Official information for legal education and professional regulation.",
                url: "https://www.barcouncilofindia.org/"
            }
        ]
    },
    {
        title: "Career Glossary",
        icon: "📖",
        description: "A few useful terms to help you navigate career planning.",
        items: [
            "Career pathway: a possible route through learning and work toward a career.",
            "Skill gap: an area to develop for a particular role or goal.",
            "Portfolio: selected work that shows your process, skills and growth.",
            "Interdisciplinary career: work that combines knowledge from multiple fields."
        ]
    }
];

const pathwayData = {
    "software-developer": {
        route: "STEM pathway",
        overview: "Build a strong foundation in mathematics, logic and computing before specialising in backend, frontend or full-stack work.",
        subjects: ["Mathematics", "Computer Science", "Physics", "Economics"],
        steps: [
            "Class 11–12: focus on mathematics, coding and basic problem-solving.",
            "Undergraduate study: pursue B.E., B.Tech or equivalent training in software engineering.",
            "Build projects: create apps, websites and problem-solving portfolios.",
            "Certifications: improve skills with JavaScript, Python, cloud or data structures courses.",
            "Internships: gain practical experience in product teams or startups."
        ],
        certifications: ["Python", "JavaScript", "Git/GitHub", "AWS/Azure fundamentals", "DSA"]
    },
    "data-analyst": {
        route: "Analytical pathway",
        overview: "A strong base in statistics, analytics and communication helps you translate raw numbers into useful decisions.",
        subjects: ["Mathematics", "Statistics", "Economics", "Computer Applications"],
        steps: [
            "Choose subjects with a strong quantitative base.",
            "Study statistics, economics or business analytics at college level.",
            "Practice Excel, SQL and data visualisation tools.",
            "Create mini-projects from public datasets and business case studies.",
            "Apply for internships in business, finance or analytics teams."
        ],
        certifications: ["Excel", "SQL", "Power BI", "Tableau", "Statistics"]
    },
    "ui-ux-designer": {
        route: "Creative + user-centred pathway",
        overview: "Blend design thinking, research and prototyping to create experiences that people understand and enjoy.",
        subjects: ["Art", "Design", "Psychology", "Communication"],
        steps: [
            "Learn visual design, layout and user behaviour.",
            "Build a portfolio with wireframes, prototypes and case studies.",
            "Use design tools like Figma and Adobe products.",
            "Study UX research and testing methods.",
            "Create internship-ready projects with user feedback."
        ],
        certifications: ["Figma", "Adobe XD", "UX research", "Design systems", "Portfolio review"]
    },
    "doctor": {
        route: "Medical pathway",
        overview: "Medical careers require years of science-based study, practical training and patient-focused learning.",
        subjects: ["Biology", "Chemistry", "Physics", "English"],
        steps: [
            "Prepare for medical entrance exams after Class 12.",
            "Complete MBBS through a recognised medical institution.",
            "Develop clinical knowledge and patient communication skills.",
            "Specialise through postgraduate training and internships.",
            "Continue learning through residencies and professional practice."
        ],
        certifications: ["NEET preparation", "Clinical rotations", "Postgraduate specialisation", "Medical licensing"]
    },
    "business-manager": {
        route: "Leadership pathway",
        overview: "Business and management careers reward planning, communication and an understanding of operations and people.",
        subjects: ["Business Studies", "Economics", "Mathematics", "English"],
        steps: [
            "Study commerce, management or business administration.",
            "Build leadership and communication skills through projects and events.",
            "Seek internships in operations, marketing or HR.",
            "Learn finance, analytics and decision-making.",
            "Advance into supervisor, manager or analyst roles."
        ],
        certifications: ["Business strategy", "Finance basics", "Project management", "Communication skills"]
    },
    "teacher": {
        route: "Education pathway",
        overview: "Teaching careers focus on communication, lesson planning and helping learners build confidence and understanding.",
        subjects: ["Education", "Psychology", "Language", "Subject specialism"],
        steps: [
            "Choose a subject specialism and build strong academic foundations.",
            "Complete a B.Ed. or relevant teacher education qualification.",
            "Gain classroom experience through practicum and internships.",
            "Learn lesson design, classroom management and student engagement.",
            "Continue professional development through workshops and training."
        ],
        certifications: ["B.Ed.", "Teaching practicum", "Classroom strategy", "Mentoring"]
    },
    "lawyer": {
        route: "Legal pathway",
        overview: "Legal careers demand strong writing, argumentation and a careful understanding of law and public policy.",
        subjects: ["History", "Political Science", "English", "Economics"],
        steps: [
            "Develop reading, debate and writing abilities.",
            "Complete a law degree and internship experience.",
            "Build legal research and case analysis skills.",
            "Understand professional obligations and ethics.",
            "Prepare for registration or licensure depending on jurisdiction."
        ],
        certifications: ["Law degree", "Legal internships", "Research skills", "Advocacy practice"]
    },
    "content-creator": {
        route: "Media pathway",
        overview: "Content creation rewards storytelling, digital fluency and the ability to connect with audiences over time.",
        subjects: ["Communication", "Media", "English", "Design"],
        steps: [
            "Develop a strong portfolio of writing, editing or video samples.",
            "Learn digital platforms, branding and audience engagement.",
            "Practice storytelling and content strategy.",
            "Build a personal brand through projects or freelance work.",
            "Exploit social media, analytics and collaborations to grow."
        ],
        certifications: ["Video editing", "Content strategy", "SEO basics", "Branding"]
    },
    "photographer": {
        route: "Visual storytelling pathway",
        overview: "Photography mixes creative vision with technical camera skills, composition and a practical portfolio.",
        subjects: ["Art", "Media", "Design", "Communication"],
        steps: [
            "Learn camera techniques and composition fundamentals.",
            "Practice with internships, personal projects and event shoots.",
            "Build a portfolio around consistent themes and techniques.",
            "Understand editing, marketing and client management.",
            "Develop a niche such as wedding, commercial or editorial photography."
        ],
        certifications: ["Camera fundamentals", "Photo editing", "Portfolio building", "Commercial practice"]
    }
};

const beyondCareers = [
    { title: "Bioinformatics Scientist", combo: "Biology + Technology", description: "Combines biology, data and computational tools to study living systems." },
    { title: "UX Researcher", combo: "Psychology + Design", description: "Explores how people think, behave and feel while using products and services." },
    { title: "Game Designer", combo: "Art + Technology", description: "Designs gameplay systems, characters and interactive experiences for games." },
    { title: "Business Analyst", combo: "Business + Data", description: "Uses data and strategy to improve business operations and decision-making." },
    { title: "Environmental Consultant", combo: "Environment + Engineering", description: "Helps organisations reduce environmental impact and meet sustainability goals." },
    { title: "Forensic Scientist", combo: "Science + Investigation", description: "Analyses evidence to support legal and criminal investigations." }
];

const skillGapProfiles = {
    "ui-ux-designer": {
        skills: ["User research", "Wireframing", "Prototyping", "Visual design", "Usability testing", "Communication"],
        suggestions: [
            "Practice research interviews and turn findings into insight summaries.",
            "Create a beginner portfolio with at least three interface redesigns.",
            "Use Figma to build interactive prototypes and gather feedback."
        ]
    },
    "software-developer": {
        skills: ["Problem-solving", "Coding logic", "Debugging", "Version control", "Testing", "Team collaboration"],
        suggestions: [
            "Build a small app project using JavaScript or Python.",
            "Practice debugging by reviewing code and fixing errors systematically.",
            "Use Git and GitHub to manage version history and teamwork."
        ]
    },
    "doctor": {
        skills: ["Science fundamentals", "Patient communication", "Clinical reasoning", "Empathy", "Decision-making", "Teamwork"],
        suggestions: [
            "Strengthen basic science knowledge through regular revision.",
            "Practise patient-centred communication with role-play and reflection.",
            "Work on calm decision-making by reviewing case-based scenarios."
        ]
    },
    "business-manager": {
        skills: ["Strategy", "Leadership", "Communication", "Planning", "Finance awareness", "Problem-solving"],
        suggestions: [
            "Lead a small team project and reflect on decisions made.",
            "Study good business case examples and compare strategies.",
            "Improve financial literacy using simple business scenarios."
        ]
    }
};

const scenarioLibrary = [
    {
        id: "ux-designer",
        title: "UX Designer",
        prompt: "A student portal has confusing menus and students cannot find deadlines or notices. What is the best first move?",
        choices: [
            { label: "Map the student journey and identify the most confusing steps.", feedback: "Strong choice. User research and task mapping are essential for identifying where the experience breaks down." },
            { label: "Redesign every screen visually without gathering feedback.", feedback: "A visual redesign helps, but without understanding the problem, the fix may miss the real frustration points." },
            { label: "Add more links everywhere to make navigation easier.", feedback: "This may add clutter. A clear information hierarchy is more effective than overwhelming users with extras." }
        ],
        skill: "User research"
    },
    {
        id: "business-analyst",
        title: "Business Analyst",
        prompt: "A retail brand is losing customers because sales are falling despite increased marketing budgets. What should you investigate first?",
        choices: [
            { label: "Analyse sales trends, customer behaviour and recent campaigns.", feedback: "Excellent. Data-informed analysis helps identify whether the issue is product fit, pricing, positioning or channel performance." },
            { label: "Increase the marketing budget immediately.", feedback: "This is risky without understanding the real cause. Strategy works best when backed by evidence." },
            { label: "Change the product without customer research.", feedback: "Without evidence, this can create more problems and reduce trust." }
        ],
        skill: "Data analysis"
    },
    {
        id: "journalist",
        title: "Journalist",
        prompt: "You are writing a story about a new campus initiative. What makes the most newsworthy angle?",
        choices: [
            { label: "Focus on how the initiative affects students and the community.", feedback: "This is a strong human-interest angle that connects the issue to real people and outcomes." },
            { label: "Only repeat the official announcement text.", feedback: "This is not enough depth. Readers need context, evidence and impact." },
            { label: "Write a long background essay without interviews.", feedback: "A story is stronger when it includes direct voices and concrete examples." }
        ],
        skill: "Storytelling"
    }
];

let skillGapState = {};
let currentScenarioChoice = "";

let currentAssessmentIndex = 0;
let assessmentSelections = [];

function getSavedCareers() {
    try {
        return JSON.parse(localStorage.getItem("careerCompassSaved") || "[]");
    } catch (error) {
        return [];
    }
}

function setSavedCareers(savedIds) {
    localStorage.setItem("careerCompassSaved", JSON.stringify(savedIds));
}

function getCareerById(id) {
    return careers.find(career => career.id === id);
}

function toggleSavedCareer(careerId) {
    const savedCareers = getSavedCareers();
    const isSaved = savedCareers.includes(careerId);
    const nextSaved = isSaved
        ? savedCareers.filter(id => id !== careerId)
        : [...savedCareers, careerId];

    setSavedCareers(nextSaved);
    renderDashboard();
    refreshSavedButtons();
}

function refreshSavedButtons() {
    const savedIds = new Set(getSavedCareers());
    document.querySelectorAll("[data-save-career]").forEach(button => {
        const careerId = button.dataset.saveCareer;
        const saved = savedIds.has(careerId);
        button.textContent = saved ? "Saved ✓" : "Save Career";
        button.classList.toggle("saved", saved);
    });
}

function hideQuizWelcome() {
    const welcome = document.getElementById("quizWelcome");
    const content = document.getElementById("quizContent");
    if (welcome) welcome.hidden = true;
    if (content) content.hidden = false;
}

function startAssessment() {
    currentAssessmentIndex = 0;
    assessmentSelections = assessmentQuestions.map(() => []);
    hideQuizWelcome();
    renderAssessmentStep();
}

function renderAssessmentStep() {
    const quizContent = document.getElementById("quizContent");
    if (!quizContent) return;

    const question = assessmentQuestions[currentAssessmentIndex];
    const selected = assessmentSelections[currentAssessmentIndex];

    const progress = ((currentAssessmentIndex + 1) / assessmentQuestions.length) * 100;

    quizContent.innerHTML = `
        <div class="assessment-card">
            <p class="subtitle">${question.title.toUpperCase()} · STEP ${currentAssessmentIndex + 1} OF ${assessmentQuestions.length}</p>
            <div class="quiz-progress"><div style="width: ${progress}%"></div></div>
            <h2 class="quiz-question">${question.prompt}</h2>

            <div class="assessment-options">
                ${question.options.map((option, optionIndex) => {
                    const active = selected.includes(optionIndex);
                    return `
                        <button
                            class="assessment-option ${active ? "selected" : ""}"
                            type="button"
                            data-assessment-index="${currentAssessmentIndex}"
                            data-option-index="${optionIndex}"
                        >
                            ${option.label}
                        </button>
                    `;
                }).join("")}
            </div>

            <div class="assessment-actions">
                <button class="secondary-button" type="button" id="backAssessment" ${currentAssessmentIndex === 0 ? "disabled" : ""}>Back</button>
                <button class="main-button" type="button" id="nextAssessment">${currentAssessmentIndex === assessmentQuestions.length - 1 ? "See My Matches" : "Next"}</button>
            </div>
        </div>
    `;

    quizContent.querySelectorAll(".assessment-option").forEach(button => {
        button.addEventListener("click", () => {
            const selectedIndex = Number(button.dataset.optionIndex);
            const currentChoices = assessmentSelections[currentAssessmentIndex];
            const selectedAlready = currentChoices.includes(selectedIndex);

            if (selectedAlready) {
                assessmentSelections[currentAssessmentIndex] = currentChoices.filter(index => index !== selectedIndex);
            } else {
                if (currentChoices.length >= 3) {
                    return;
                }
                assessmentSelections[currentAssessmentIndex] = [...currentChoices, selectedIndex];
            }

            renderAssessmentStep();
        });
    });

    const backButton = document.getElementById("backAssessment");
    if (backButton) {
        backButton.addEventListener("click", () => {
            if (currentAssessmentIndex > 0) {
                currentAssessmentIndex -= 1;
                renderAssessmentStep();
            }
        });
    }

    const nextButton = document.getElementById("nextAssessment");
    if (nextButton) {
        nextButton.addEventListener("click", () => {
            if (assessmentSelections[currentAssessmentIndex].length === 0) {
                return;
            }

            if (currentAssessmentIndex === assessmentQuestions.length - 1) {
                showAssessmentResults();
            } else {
                currentAssessmentIndex += 1;
                renderAssessmentStep();
            }
        });
    }
}

function showAssessmentResults() {
    const quizContent = document.getElementById("quizContent");
    if (!quizContent) return;

    const scoreMap = {};

    assessmentQuestions.forEach((question, index) => {
        assessmentSelections[index].forEach(selectedIndex => {
            const option = question.options[selectedIndex];
            Object.entries(option.scores).forEach(([careerId, score]) => {
                scoreMap[careerId] = (scoreMap[careerId] || 0) + score;
            });
        });
    });

    const rankedCareers = Object.entries(scoreMap)
        .map(([careerId, score]) => ({ career: getCareerById(careerId), score }))
        .filter(result => result.career)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4);

    const bestMatch = rankedCareers[0];

    const resultSummary = rankedCareers.length > 0
        ? rankedCareers.map((result, index) => {
            const percentage = Math.max(35, Math.min(95, Math.round((result.score / (assessmentQuestions.length * 3)) * 100)));
            return `
                <article class="result-card">
                    <span class="career-rank">${index === 0 ? "🥇 Best match" : index === 1 ? "🥈 Strong match" : index === 2 ? "🥉 Good fit" : "⭐ Explore"}</span>
                    <div class="result-icon">${careerIconMarkup(result.career)}</div>
                    <h3>${result.career.name}</h3>
                    <div class="result-score"><div style="width: ${percentage}%"></div></div>
                    <p><strong>${percentage}% compatibility</strong></p>
                    <p>${result.career.description}</p>
                    <div class="result-details">
                        <h4>Why this matches you</h4>
                        <ul>
                            <li>${result.career.interests[0]} and ${result.career.strengths[0]}</li>
                            <li>Supports your preferred work environment: ${result.career.environment}</li>
                        </ul>
                    </div>
                </article>
            `;
        }).join("")
        : "";

    quizContent.innerHTML = `
        <div class="assessment-results">
            <p class="subtitle">ASSESSMENT RESULTS</p>
            <h2 class="quiz-question">Your strongest career directions</h2>
            <p class="quiz-message">These recommendations reflect your interests, strengths and work preferences. They are guidance, not fixed outcomes.</p>

            <div class="results-grid">
                ${resultSummary}
            </div>

            <div class="insight-panel">
                <h3>Why this matches you</h3>
                <p>${bestMatch ? `Your responses point most strongly toward ${bestMatch.career.name}. This fit is based on your natural interests, preferred work style and likely strengths.` : "Your responses suggest a broad set of opportunities. Explore several areas before deciding."}</p>
            </div>

            <div class="assessment-actions result-actions">
                <button class="main-button" id="retakeAssessment">Retake Assessment</button>
                <a class="main-button" href="explore.html">Explore Careers</a>
            </div>
        </div>
    `;

    document.getElementById("retakeAssessment").addEventListener("click", () => {
        startAssessment();
    });
}

function displayCareers() {
    const grid = document.getElementById("exploreCareerGrid");
    if (!grid) return;

    const search = document.getElementById("careerSearch");
    const filter = document.getElementById("careerFilter");
    const count = document.getElementById("careerCount");
    const noCareers = document.getElementById("noCareers");

    function updateCareers() {
        const searchValue = search.value.toLowerCase().trim();
        const filterValue = filter.value;

        const filtered = careers.filter(career => {
            const textSearch = `${career.name} ${career.description} ${career.skills}`.toLowerCase();
            const matchesSearch = textSearch.includes(searchValue);
            const matchesCategory = filterValue === "all" || career.category === filterValue;
            return matchesSearch && matchesCategory;
        });

        grid.innerHTML = filtered.map(career => `
            <article class="explore-career-card">
                <div class="explore-icon">${careerIconMarkup(career)}</div>
                <h3>${career.name}</h3>
                <p>${career.description}</p>
                <h4>Important Skills</h4>
                <p>${career.skills}</p>
                <div class="card-actions">
                    <button class="secondary-button" type="button" data-save-career="${career.id}">${getSavedCareers().includes(career.id) ? "Saved ✓" : "Save Career"}</button>
                    <a href="compare.html" class="text-link">Compare</a>
                </div>
            </article>
        `).join("");

        count.textContent = `${filtered.length} careers found`;
        noCareers.hidden = filtered.length !== 0;
        refreshSavedButtons();

        document.querySelectorAll("[data-save-career]").forEach(button => {
            button.addEventListener("click", () => toggleSavedCareer(button.dataset.saveCareer));
        });
    }

    if (search && filter && count && noCareers) {
        search.addEventListener("input", updateCareers);
        filter.addEventListener("change", updateCareers);
        updateCareers();
    }
}

function renderDashboard() {
    const dashboardList = document.getElementById("savedCareerList");
    const assessmentSummary = document.getElementById("assessmentSummary");
    const recentList = document.getElementById("recentCareerList");
    if (!dashboardList && !assessmentSummary && !recentList) return;

    const savedIds = getSavedCareers();
    const savedCareers = careers.filter(career => savedIds.includes(career.id));

    if (dashboardList) {
        dashboardList.innerHTML = savedCareers.length > 0
            ? savedCareers.map(career => `
                <li class="dashboard-item">
                    <div>
                        <div class="dashboard-career-info">
                            <span class="dashboard-career-icon">${careerIconMarkup(career)}</span>
                            <span><strong>${career.name}</strong><small>${career.category}</small></span>
                        </div>
                    </div>
                    <button type="button" class="secondary-button small-button" data-save-career="${career.id}">Remove</button>
                </li>
            `).join("")
            : '<li class="empty-state">No careers saved yet. Explore the directory to bookmark options you like.</li>';

        document.querySelectorAll("[data-save-career]").forEach(button => {
            const careerId = button.dataset.saveCareer;
            if (careerId && button.textContent.includes("Remove")) {
                button.addEventListener("click", () => toggleSavedCareer(careerId));
            }
        });
    }

    if (assessmentSummary) {
        const highest = savedCareers[0] || careers[0];
        assessmentSummary.innerHTML = `
            <div class="summary-stat">
                <span>Top direction</span>
                <strong>${highest.name}</strong>
            </div>
            <div class="summary-stat">
                <span>Saved careers</span>
                <strong>${savedCareers.length}</strong>
            </div>
            <div class="summary-stat">
                <span>Focus</span>
                <strong>${highest.category}</strong>
            </div>
        `;
    }

    if (recentList) {
        const recent = careers.slice(0, 4);
        recentList.innerHTML = recent.map(career => `
            <li class="mini-card">
                <span class="mini-career-icon">${careerIconMarkup(career)}</span>
                <div>
                    <strong>${career.name}</strong>
                    <small>${career.description}</small>
                </div>
            </li>
        `).join("");
    }
}

function renderComparison() {
    const selects = document.querySelectorAll(".compare-select");
    if (!selects.length) return;

    const selected = Array.from(selects).map(select => select.value).filter(Boolean);
    const comparisonRows = [
        { key: "Responsibilities", value: career => career.description },
        { key: "Skills", value: career => career.skills },
        { key: "Work environment", value: career => career.environment },
        { key: "Qualifications", value: career => career.education },
        {
            key: "Pay information",
            value: () => 'Not estimated here. Pay varies by location, experience and employer. <a href="https://www.ncs.gov.in/" target="_blank" rel="noopener noreferrer">Check current NCS listings</a>.'
        },
        { key: "Key challenges", value: career => career.challenges }
    ];

    const container = document.getElementById("comparisonGrid");
    if (!container) return;

    const chosenCareers = selected.map(id => getCareerById(id)).filter(Boolean);

    if (chosenCareers.length === 0) {
        container.innerHTML = `
            <div class="compare-empty-state">
                <span aria-hidden="true">⇄</span>
                <h2>Your comparison will appear here</h2>
                <p>Choose a career above to see its profile, or add more careers for a side-by-side look.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = chosenCareers.map((career, index) => `
        <article class="comparison-career-card">
            <div class="comparison-career-heading">
                <span class="comparison-career-icon">${careerIconMarkup(career)}</span>
                <div>
                    <span class="comparison-option-label">OPTION ${index + 1}</span>
                    <h2>${career.name}</h2>
                </div>
            </div>
            ${comparisonRows.map(row => `
                <div class="comparison-detail">
                    <span>${row.key}</span>
                    <p>${row.value(career)}</p>
                </div>
            `).join("")}
        </article>
    `).join("");
}

function renderResources() {
    const resourceGrid = document.getElementById("resourceGrid");
    if (!resourceGrid) return;

    resourceGrid.innerHTML = resourceCollections.map(card => `
        <article class="resource-card">
            <span class="resource-icon">${card.icon}</span>
            <h3>${card.title}</h3>
            <p class="resource-description">${card.description}</p>
            ${card.links ? `
                <div class="resource-links">
                    ${card.links.map(link => `
                        <a class="resource-link" href="${link.url}" target="_blank" rel="noopener noreferrer">
                            <span>
                                <strong>${link.name}</strong>
                                <small>${link.description}</small>
                                <small class="resource-provider">${link.provider}</small>
                            </span>
                            <span class="resource-arrow" aria-hidden="true">↗</span>
                        </a>
                    `).join("")}
                </div>
            ` : ""}
            ${card.items ? `<ul>${card.items.map(item => `<li>${item}</li>`).join("")}</ul>` : ""}
        </article>
    `).join("");
}

function renderPathwayExplorer() {
    const select = document.getElementById("pathwayCareer");
    const container = document.getElementById("pathwayDetails");
    if (!select || !container) return;

    const id = select.value || "software-developer";
    const pathway = pathwayData[id];

    container.innerHTML = `
        <div class="pathway-summary">
            <div>
                <p class="subtitle">${pathway.route.toUpperCase()}</p>
                <h3>${getCareerById(id).name}</h3>
            </div>
            <p>${pathway.overview}</p>
        </div>

        <div class="pathway-grid">
            <div class="pathway-box">
                <h4>Suggested subjects</h4>
                <ul>
                    ${pathway.subjects.map(subject => `<li>${subject}</li>`).join("")}
                </ul>
            </div>
            <div class="pathway-box">
                <h4>Relevant certifications</h4>
                <ul>
                    ${pathway.certifications.map(cert => `<li>${cert}</li>`).join("")}
                </ul>
            </div>
        </div>

        <div class="pathway-steps">
            <h4>Step-by-step roadmap</h4>
            ${pathway.steps.map((step, index) => `
                <div class="roadmap-step">
                    <span>${index + 1}</span>
                    <p>${step}</p>
                </div>
            `).join("")}
        </div>
    `;
}

function renderBeyondCareers() {
    const container = document.getElementById("beyondGrid");
    if (!container) return;

    container.innerHTML = beyondCareers.map(item => `
        <article class="beyond-card">
            <span class="career-rank">${item.combo}</span>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
        </article>
    `).join("");
}

function renderSkillGap() {
    const select = document.getElementById("skillGapCareer");
    const container = document.getElementById("skillGapForm");
    if (!select || !container) return;

    const careerId = select.value || "ui-ux-designer";
    const profile = skillGapProfiles[careerId] || skillGapProfiles["ui-ux-designer"];

    if (!skillGapState[careerId]) {
        skillGapState[careerId] = {};
    }

    const totalSkills = profile.skills.length;
    const selectedStates = Object.values(skillGapState[careerId]);
    const confidentCount = selectedStates.filter(state => state === "confident").length;
    const learningCount = selectedStates.filter(state => state === "learning").length;
    const focusCount = totalSkills - confidentCount - learningCount;

    const summary = `
        <div class="skill-summary">
            <div><strong>${confidentCount}</strong><span>Confident</span></div>
            <div><strong>${learningCount}</strong><span>Learning</span></div>
            <div><strong>${focusCount}</strong><span>Focus</span></div>
        </div>
    `;

    container.innerHTML = `
        ${summary}
        <div class="skill-gap-grid">
            ${profile.skills.map(skill => {
                const currentState = skillGapState[careerId][skill] || "learning";
                return `
                    <div class="skill-row">
                        <div>
                            <h4>${skill}</h4>
                            <p>${currentState === "confident" ? "Strong area" : currentState === "learning" ? "Currently developing" : "Needs attention"}</p>
                        </div>
                        <div class="skill-actions">
                            <button class="skill-level-btn ${currentState === "confident" ? "active" : ""}" type="button" data-skill="${skill}" data-state="confident">Confident</button>
                            <button class="skill-level-btn ${currentState === "learning" ? "active" : ""}" type="button" data-skill="${skill}" data-state="learning">Learning</button>
                            <button class="skill-level-btn ${currentState === "needs-support" ? "active" : ""}" type="button" data-skill="${skill}" data-state="needs-support">Need support</button>
                        </div>
                    </div>
                `;
            }).join("")}
        </div>
        <div class="skill-suggestions">
            <h4>Suggested next steps</h4>
            <ul>
                ${profile.suggestions.map(suggestion => `<li>${suggestion}</li>`).join("")}
            </ul>
        </div>
    `;

    document.querySelectorAll(".skill-level-btn").forEach(button => {
        button.addEventListener("click", () => {
            const skill = button.dataset.skill;
            const state = button.dataset.state;
            skillGapState[careerId][skill] = state;
            renderSkillGap();
        });
    });
}

function renderScenario() {
    const select = document.getElementById("scenarioSelect");
    const scene = document.getElementById("scenarioTask");
    if (!select || !scene) return;

    const scenario = scenarioLibrary.find(item => item.id === select.value) || scenarioLibrary[0];
    scene.innerHTML = `
        <div class="scenario-intro">
            <p class="subtitle">SCENARIO</p>
            <h3>${scenario.title}</h3>
            <p>${scenario.prompt}</p>
        </div>

        <div class="scenario-options">
            ${scenario.choices.map(choice => `
                <button class="scenario-option" type="button" data-feedback="${choice.feedback.replace(/"/g, '&quot;')}">${choice.label}</button>
            `).join("")}
        </div>

        <div id="scenarioFeedback" class="scenario-feedback">
            Pick an option to see how your decision applies to the profession.
        </div>
    `;

    document.querySelectorAll(".scenario-option").forEach(button => {
        button.addEventListener("click", () => {
            const feedback = button.dataset.feedback;
            const info = document.getElementById("scenarioFeedback");
            if (info) {
                info.innerHTML = `<strong>Skill involved:</strong> ${scenario.skill}<br><br>${feedback}`;
            }
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const beginButton = document.getElementById("beginQuiz");
    if (beginButton) {
        beginButton.addEventListener("click", startAssessment);
    }

    displayCareers();
    renderDashboard();
    renderResources();
    renderComparison();
    renderPathwayExplorer();
    renderBeyondCareers();
    renderSkillGap();
    renderScenario();

    document.querySelectorAll(".compare-select").forEach(select => {
        select.addEventListener("change", renderComparison);
    });

    const pathwaySelect = document.getElementById("pathwayCareer");
    if (pathwaySelect) {
        pathwaySelect.addEventListener("change", renderPathwayExplorer);
    }

    const skillSelect = document.getElementById("skillGapCareer");
    if (skillSelect) {
        skillSelect.addEventListener("change", renderSkillGap);
    }

    const scenarioSelect = document.getElementById("scenarioSelect");
    if (scenarioSelect) {
        scenarioSelect.addEventListener("change", renderScenario);
    }

    const savedIds = new Set(getSavedCareers());
    document.querySelectorAll("[data-save-career]").forEach(button => {
        const careerId = button.dataset.saveCareer;
        const saved = careerId && savedIds.has(careerId);
        button.classList.toggle("saved", saved);
        button.addEventListener("click", () => toggleSavedCareer(careerId));
    });
});