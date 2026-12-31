(() => {
    "use strict";

    const app = document.getElementById("app");
    const query = new URLSearchParams(window.location.search);
    const careerPath = window.location.pathname.replace(/\/+$/, "");
    const careerPathArea = careerPath === "/cloud-computing/career" ? "cloud" : careerPath === "/data-science/career" ? "data-science" : "";
    const sitePrefix = careerPathArea ? "../../" : "";
    const area = careerPathArea || (query.get("area") === "cloud" ? "cloud" : "data-science");
    const page = careerPathArea ? "career-progress" : query.get("page") || "home";
    let storageError = "";

    const dsModules = [
        { id: 1, title: "Introduction to Data Science", category: "Core Data Science", description: "Foundations of data science, problem framing, data lifecycle, and the role of AI across modern analytics workflows.", pdf: "pdfs/module-1.pdf", youtube: "https://www.youtube.com/watch?v=FsSrzmRawUg" },
        { id: 2, title: "Data Collection & Preprocessing", category: "Core Data Science", description: "Techniques for gathering structured and unstructured data, cleaning issues, handling missing values, and preparing datasets for analysis.", pdf: "pdfs/module-2.pdf", youtube: "https://www.youtube.com/watch?v=RWgG8fvwKh0" },
        { id: 3, title: "Exploratory Data Analysis & Visualization", category: "Visualization", description: "Summarizing trends, visual inspection, feature understanding, and building compelling charts with Python libraries.", pdf: "pdfs/module-3.pdf", youtube: "https://www.youtube.com/watch?v=-o3AxdVcUtQ" },
        { id: 4, title: "Statistics & Machine Learning", category: "Machine Learning", description: "Probability, statistical inference, model evaluation, and predictive learning techniques for practical data science solutions.", pdf: "pdfs/module-4.pdf", youtube: "https://www.youtube.com/watch?v=8ZI55Inh1_A" },
        { id: 5, title: "Advanced Data Science Applications", category: "Artificial Intelligence", description: "Real-world applications of data science in forecasting, NLP, recommendation systems, and intelligent decision support systems.", pdf: "pdfs/module-5.pdf", youtube: "https://www.youtube.com/watch?v=l5lFXSqRv4s" }
    ];

    const cloudModules = [
        { id: 1, title: "Cloud Computing Fundamentals", description: "Understand cloud characteristics, benefits, limitations, and shared responsibility.", topics: ["On-demand services, elasticity, and measured usage", "Regions, availability zones, and service availability", "Shared responsibility and common cloud use cases"], goal: "Explain what makes a service a cloud service and identify its main trade-offs." },
        { id: 2, title: "Service and Deployment Models", description: "Compare service layers and ways organizations deploy cloud infrastructure.", topics: ["Infrastructure, platform, and software as a service", "Public, private, hybrid, and community cloud models", "Choosing a model based on control and operational needs"], goal: "Choose and justify a suitable cloud model for a simple scenario." },
        { id: 3, title: "Virtualization and Containers", description: "Learn how virtual machines and containers package and isolate workloads.", topics: ["Hypervisors, virtual machines, and resource allocation", "Container images, registries, and runtime basics", "Container orchestration concepts and scaling"], goal: "Describe when a virtual machine or a container may be appropriate." },
        { id: 4, title: "Cloud Compute and Serverless", description: "Explore virtual machines, application platforms, functions, and scaling basics.", topics: ["Compute instances and machine images", "Managed application platforms and serverless functions", "Autoscaling concepts and workload selection"], goal: "Match a basic application workload to a compute option and explain why." },
        { id: 5, title: "Cloud Storage and Databases", description: "Choose storage and database patterns for common application data.", topics: ["Object, block, and file storage", "Relational and NoSQL managed database concepts", "Durability, backup, recovery, and data lifecycle"], goal: "Select a storage type for a simple use case and identify a backup consideration." },
        { id: 6, title: "Cloud Networking and Content Delivery", description: "Understand how cloud resources communicate securely and efficiently.", topics: ["Virtual networks, subnets, routes, and gateways", "DNS, load balancing, and network access controls", "Content delivery networks and caching fundamentals"], goal: "Sketch a basic network path between a user and a hosted application." },
        { id: 7, title: "Cloud Security and Identity", description: "Apply foundational access, data protection, and security monitoring practices.", topics: ["Identity, roles, permissions, and least privilege", "Encryption in transit and at rest", "Security groups, audit logs, and incident awareness"], goal: "Identify basic ways to reduce unnecessary access to a cloud resource." },
        { id: 8, title: "Deployment, Monitoring, and Cost", description: "Learn how teams deploy changes, observe systems, and manage cloud spending.", topics: ["Infrastructure as code and repeatable deployments", "Version control and continuous integration concepts", "Metrics, logs, alerts, budgets, and resource cleanup"], goal: "Outline a basic deployment and monitoring checklist for a small project." }
    ];

    const cloudSkills = [
        ["cloud-fundamentals", "Cloud Fundamentals", "Core cloud characteristics, service models, regions, shared responsibility, and cost awareness.", "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html"],
        ["aws", "AWS", "A guided starting point for core AWS services, account safety, and official learning paths.", "https://aws.amazon.com/getting-started/"],
        ["azure", "Microsoft Azure", "Explore Azure concepts and beginner learning paths from Microsoft Learn.", "https://learn.microsoft.com/training/azure/"],
        ["google-cloud", "Google Cloud Platform", "Start with Google Cloud's official documentation and training resources.", "https://cloud.google.com/docs"],
        ["linux", "Linux", "Practice command-line basics, files, permissions, processes, and package management in a controlled environment.", "https://training.linuxfoundation.org/resources/"],
        ["networking", "Networking", "Study IP addressing, DNS, routing, subnets, firewalls, and load balancing.", "https://cloud.google.com/learn/what-is-cloud-networking"],
        ["virtualization", "Virtualization", "Understand virtual machines, hypervisors, isolation, and resource allocation.", "https://learn.microsoft.com/en-us/virtualization/"],
        ["docker", "Docker", "Learn container images and the Docker workflow using official guides.", "https://docs.docker.com/get-started/"],
        ["kubernetes", "Kubernetes", "Learn container orchestration concepts and use the official interactive tutorials.", "https://kubernetes.io/docs/tutorials/"],
        ["devops", "DevOps", "Explore collaboration, CI/CD, automation, and delivery practices.", "https://learn.microsoft.com/en-us/devops/"],
        ["cloud-security", "Cloud Security", "Study identity, least privilege, encryption, shared responsibility, and monitoring.", "https://cloud.google.com/security/best-practices"]
    ];

    const cloudLabs = [
        { id: 1, title: "Installation of VirtualBox and Ubuntu", objective: "Install Oracle VirtualBox and Ubuntu, create a virtual machine, and verify that Ubuntu starts successfully.", provider: "Oracle VirtualBox and Ubuntu Desktop ISO from their official websites", pdf: "pdfs/Ubuntu_VirtualBox_Merged_Procedure.pdf", steps: ["Open a web browser, enter https://www.virtualbox.org in the address bar, and press Enter to visit the official VirtualBox website.", "Open the Downloads page, choose Windows hosts, download the installer, and run it using the recommended options.", "Download the Ubuntu Desktop ISO from ubuntu.com/download/desktop.", "In VirtualBox, create a new virtual machine, choose Linux and Ubuntu (64-bit), and allocate memory and disk space appropriate for your computer.", "Attach the downloaded Ubuntu ISO as the virtual optical disk and start the virtual machine.", "Follow the Ubuntu installer prompts, then restart the virtual machine and confirm Ubuntu loads. Eject the ISO if prompted."] },
        { id: 2, title: "Configure Cloud Storage", objective: "Create a private storage bucket or container and control who can access a test file.", provider: "AWS S3, Microsoft Azure Blob Storage, or Google Cloud Storage", steps: ["Create a private test bucket or container.", "Upload a non-sensitive sample file.", "Use a least-privilege access rule for the test identity.", "Try an authorized access and a denied access.", "Remove the test file and bucket or container."] },
        { id: 3, title: "Deploy a Static Website", objective: "Publish a simple static page using an object-storage or web-hosting service.", provider: "AWS, Microsoft Azure, or Google Cloud", steps: ["Create a small HTML and CSS website locally.", "Create a test storage location configured for static hosting.", "Upload the website files.", "Open the public or assigned test URL.", "Review access settings and remove the hosted resources."] },
        { id: 4, title: "Set Up Identity and Access", objective: "Create a test role or user and practice granting only the permissions needed for a task.", provider: "AWS IAM, Microsoft Entra ID, or Google Cloud IAM", steps: ["Create a separate test identity.", "Assign a limited read-only or sample role.", "Try one permitted action and one denied action.", "Review audit or activity logs.", "Remove the test identity and unnecessary permissions."] },
        { id: 5, title: "Build a Docker Container", objective: "Create a container image for a simple web application and run it locally or in a sandbox.", provider: "Docker Desktop or a controlled Linux environment", steps: ["Install Docker in an environment you control.", "Create a minimal application and Dockerfile.", "Build the container image.", "Run the container and open it on the local host.", "Stop the container and remove the test image if it is no longer needed."] },
        { id: 6, title: "Monitor and Clean Up Resources", objective: "Review metrics and logs for a test resource, then remove unused services.", provider: "AWS, Microsoft Azure, or Google Cloud", steps: ["Start or use a small test resource.", "Open the provider's metrics and activity logs.", "Set a budget or cost alert where available.", "Check for unused storage, compute, or network resources.", "Delete test resources and confirm cleanup."] }
    ];

    const careers = [
        ["cloud-engineer", "Cloud Engineer", "Build and maintain cloud infrastructure and deployment workflows.", ["Linux and networking fundamentals", "One cloud provider's core services", "Infrastructure as code and monitoring"], "AWS, Azure, or Google Cloud documentation"],
        ["cloud-architect", "Cloud Architect", "Design cloud solutions around reliability, security, performance, and cost.", ["Architecture and design trade-offs", "Networking, identity, data, and resilience", "Clear technical communication"], "Provider architecture frameworks"],
        ["cloud-administrator", "Cloud Administrator", "Manage access, resources, configuration, and day-to-day operations.", ["Identity and access management", "Operating systems and networking", "Monitoring, backup, and documentation"], "Provider administrator learning paths"],
        ["devops-engineer", "DevOps Engineer", "Improve repeatable software delivery and operational feedback loops.", ["Version control and scripting", "CI/CD and infrastructure automation", "Containers and observability"], "Official DevOps learning resources"],
        ["cloud-security-engineer", "Cloud Security Engineer", "Help protect cloud workloads, identities, data, and operational processes.", ["Security fundamentals and threat modeling", "Identity, encryption, and logging", "Risk communication and incident practices"], "Provider security documentation"],
        ["site-reliability-engineer", "Site Reliability Engineer", "Use engineering practices to improve service reliability and operations.", ["Linux and distributed systems basics", "Monitoring, incident response, and automation", "Reliability goals and capacity planning"], "Google SRE books and documentation"],
        ["cloud-support-engineer", "Cloud Support Engineer", "Help diagnose cloud service, configuration, networking, and access issues.", ["Troubleshooting and customer communication", "Networking and operating systems", "Cloud service and permission fundamentals"], "Provider support documentation"]
    ];

    const dsLabs = [
        { id: 1, title: "Exploratory Data Analysis & Data Cleaning", objective: "Perform missing-value imputation, outlier detection, and statistical summaries on a housing dataset using Pandas.", dataset: "housing_prices.csv (sample data in the existing lab template)", code: `import pandas as pd\nimport numpy as np\n\ndata = {\n    "Price": [250000, 300000, np.nan, 450000, 1200000],\n    "Bedrooms": [3, 4, 2, 4, 5],\n    "Age": [10, 5, 15, np.nan, 2]\n}\ndf = pd.DataFrame(data)\ndf["Price"] = df["Price"].fillna(df["Price"].median())\ndf["Age"] = df["Age"].fillna(df["Age"].mean())\nprint(df.describe())` },
        { id: 2, title: "Supervised Linear Regression Model", objective: "Build, fit, and evaluate an ordinary least-squares linear regression model to predict test outcomes.", dataset: "student_performance.csv (example values in the existing lab template)", code: `import numpy as np\n\nhours = np.array([1, 2, 3, 4, 5])\nscores = np.array([50, 55, 65, 70, 85])\nslope, intercept = np.polyfit(hours, scores, 1)\nprediction = slope * 6 + intercept\nprint(f"Predicted score for 6 hours: {prediction:.2f}")` },
        { id: 3, title: "K-Means Clustering for Market Segmentation", objective: "Use K-Means clustering to explore customer purchasing behavior patterns.", dataset: "customer_data.csv (sample points in the existing lab template)", code: `import numpy as np\n\npoints = np.array([[1, 2], [1, 4], [1, 0], [10, 2], [10, 4], [10, 0]])\ncentroids = np.array([[1, 1], [10, 1]])\n\ndef assign_clusters(points, centroids):\n    return np.array([\n        np.argmin([np.linalg.norm(point - center) for center in centroids])\n        for point in points\n    ])\n\nprint(assign_clusters(points, centroids))` }
    ];

    const assignments = [
        { id: "assign-1", title: "Data Cleaning & Feature Scaling", description: "Normalize a numerical feature array using Min-Max scaling.", pdf: "assignments/11.pdf", requirements: ["Input list: [10, 25, 40, 60, 90]", "Use (x - min) / (max - min)", "Print scaled values rounded to 3 decimal places."] },
        { id: "assign-2", title: "Decision Tree Splitting Logic", description: "Compute Gini impurity for a binary classification dataset split.", pdf: "assignments/21.pdf", requirements: ["Class A = 3 and Class B = 7 (total = 10)", "Use Gini = 1 - sum(p_i^2)", "Output the resulting Gini score."] },
        { id: "assign-3", title: "Data Science Assignment", description: "Open the supplied Data Science assignment PDF.", pdf: "assignments/31.pdf", requirements: [] }
    ];

    const dsResources = [
        ["Introduction to Statistical Learning", "Textbook", "Essential textbook covering statistical learning and practical applications.", "https://www.statlearning.com/"],
        ["Deep Learning Book", "Textbook", "A comprehensive reference on mathematical foundations of deep learning.", "https://www.deeplearningbook.org/"],
        ["UCI Machine Learning Repository", "Dataset", "Research datasets for machine-learning experiments.", "https://archive.ics.uci.edu/"],
        ["MIT Introduction to Deep Learning", "Video course", "Lecture series and course materials from MIT.", "http://introtodeeplearning.com/"]
    ];

    const cloudDocs = [
        ["AWS Documentation", "Official service documentation and learning guides.", "https://docs.aws.amazon.com/"],
        ["Microsoft Azure Learn", "Official Azure learning modules and documentation.", "https://learn.microsoft.com/azure/"],
        ["Google Cloud Documentation", "Official Google Cloud product documentation.", "https://cloud.google.com/docs"]
    ];

    const dataScienceTools = [
        ["Python", "A beginner-friendly programming language used for data analysis and machine learning.", "https://www.python.org/", "fa-brands fa-python"],
        ["Jupyter Notebook", "Create interactive notebooks that combine code, notes, and visualizations.", "https://jupyter.org/", "fa-solid fa-book-open"],
        ["Google Colab", "Run Python notebooks in your browser without installing software.", "https://colab.research.google.com/", "fa-brands fa-google"],
        ["Anaconda", "Install Python and manage environments and packages for data science.", "https://www.anaconda.com/", "fa-solid fa-terminal"],
        ["R Programming", "Use R for statistics, data analysis, and visual reports.", "https://www.r-project.org/", "fa-brands fa-r-project"],
        ["RStudio", "Write and organize R code in an integrated development environment.", "https://posit.co/", "fa-solid fa-laptop-code"],
        ["NumPy", "Work with arrays and fast numerical operations in Python.", "https://numpy.org/", "fa-solid fa-square-root-variable"],
        ["Pandas", "Clean, organize, and analyze tabular data with Python.", "https://pandas.pydata.org/", "fa-solid fa-table"],
        ["Matplotlib", "Build charts and plots to understand and present data.", "https://matplotlib.org/", "fa-solid fa-chart-line"],
        ["Seaborn", "Create clear statistical charts using simple Python commands.", "https://seaborn.pydata.org/", "fa-solid fa-chart-area"],
        ["Scikit-learn", "Practice common machine-learning methods with Python.", "https://scikit-learn.org/", "fa-solid fa-robot"],
        ["TensorFlow", "Build and train machine-learning models with an open-source toolkit.", "https://www.tensorflow.org/", "fa-solid fa-brain"],
        ["Power BI", "Create interactive reports and dashboards from data.", "https://www.microsoft.com/power-platform/products/power-bi/", "fa-solid fa-chart-pie"],
        ["Tableau", "Explore data and communicate findings with visual dashboards.", "https://www.tableau.com/", "fa-solid fa-chart-column"],
        ["SQL", "Learn to query and manage information in relational databases.", "https://www.w3schools.com/sql/", "fa-solid fa-database"],
        ["PyTorch", "Build and experiment with machine-learning models in Python.", "https://pytorch.org/", "fa-solid fa-microchip"],
        ["Apache Spark", "Process large datasets with a distributed data-engineering engine.", "https://spark.apache.org/", "fa-solid fa-server"]
    ];

    const subjects = [
        ["core-data-science", "Core Data Science", "Data science foundations, data collection, and preprocessing."],
        ["visualization", "Visualization", "Exploratory data analysis and visualization."],
        ["machine-learning", "Machine Learning", "Statistics, model evaluation, and predictive learning."],
        ["artificial-intelligence", "Artificial Intelligence", "Applications including forecasting, NLP, and recommendations."]
    ];

    const dataScienceSkills = [
        { id: "foundations", title: "Explain data science foundations", detail: "Describe problem framing, the data lifecycle, and how analytics can support a question." },
        { id: "preprocessing", title: "Collect and prepare data", detail: "Identify common data-quality issues, handle missing values, and prepare data for analysis." },
        { id: "visualization", title: "Explore and visualize data", detail: "Summarize a dataset, identify patterns, and select a suitable visualization." },
        { id: "machine-learning", title: "Apply statistics and machine learning", detail: "Explain basic statistical ideas and assess a predictive model using an appropriate evaluation measure." },
        { id: "applications", title: "Recognize data science applications", detail: "Describe how forecasting, NLP, or recommendation systems can support real-world tasks." }
    ];

    const careerRoadmaps = {
        "data-science": [
            "Python Programming", "Java Basics", "SQL and DBMS", "Statistics and Mathematics",
            "NumPy and Pandas", "Data Visualization", "Machine Learning", "Deep Learning",
            "Data Science Projects", "Internship Preparation"
        ],
        cloud: [
            "Computer Networks", "Linux Fundamentals", "Cloud Computing Basics", "AWS",
            "Microsoft Azure", "Google Cloud", "Virtualization", "Cloud Storage", "Cloud Security",
            "Docker and Kubernetes", "Cloud Projects", "Internship Preparation"
        ]
    };

    const careerDefaults = {
        "data-science": {
            percent: 90,
            completed: careerRoadmaps["data-science"].slice(0, 9).map(careerTopicId)
        },
        cloud: {
            percent: 20,
            completed: careerRoadmaps.cloud.slice(0, 2).map(careerTopicId)
        }
    };

    const pageNames = {
        home: "Home", semesters: "Semesters", semester: "Semester", subjects: "Subjects", subject: "Subject",
        modules: "Modules", module: "Module", notes: "Notes and Study Materials", youtube: "YouTube Resources",
        laboratory: "Laboratory", assignments: "Assignments", attendance: "Attendance", calculator: "SGPA and CGPA Calculator",
        search: "Search", "student-profile": "Student Profile", "faculty-profile": "Faculty Profile",
        about: "About Us", contact: "Contact Us", projects: "Projects", project: "Project",
        hackathons: "Hackathons", skills: "Skills Checklist", skill: "Skill", learn: "Learn", careers: "Careers",
        internships: "Internships",
        career: "Career", "career-progress": "Career Progress", resources: "Learning Resources", tools: "Tools"
    };

    function escapeHtml(value) {
        return String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[char]);
    }

    function href(targetArea, targetPage, params = {}) {
        const search = new URLSearchParams({ area: targetArea, page: targetPage });
        Object.keys(params).forEach((key) => search.set(key, String(params[key])));
        return `${sitePrefix}library.html?${search.toString()}`;
    }

    function siteFile(path) {
        return `${sitePrefix}${path}`;
    }

    function currentHref(targetPage, params = {}) {
        return href(area, targetPage, params);
    }

    function external(url, label, description = "", type = "Open resource") {
        return `<a class="resource-row" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
            <span><strong>${escapeHtml(label)}</strong><small>${escapeHtml(description)}</small></span>
            <span class="resource-type">${escapeHtml(type)} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></span>
        </a>`;
    }

    function internalCard(targetPage, title, description, icon, params = {}, targetArea = area, meta = "") {
        return `<a class="card" href="${href(targetArea, targetPage, params)}">
            <span class="card-icon" aria-hidden="true"><i class="fa-solid ${escapeHtml(icon)}"></i></span>
            ${meta ? `<span class="card-meta">${escapeHtml(meta)}</span>` : ""}
            <h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>
            <span class="card-link">Open page <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
        </a>`;
    }

    function getDsModules() {
        const saved = readStorage("mbu_modules", []);
        if (!Array.isArray(saved)) return dsModules;
        const customs = saved.filter((entry) => entry && entry.title && !dsModules.some((item) => String(item.id) === String(entry.id) || item.title === entry.title));
        return dsModules.concat(customs.map((entry) => ({
            id: entry.id,
            title: entry.title,
            category: entry.category || "Additional Data Science",
            description: entry.description || "Additional module saved in this browser.",
            pdf: entry.link || "",
            youtube: entry.youtube || ""
        })));
    }

    function readStorage(key, fallback) {
        try {
            const value = window.localStorage.getItem(key);
            return value ? JSON.parse(value) : fallback;
        } catch (error) {
            storageError = `Some saved browser data could not be read (${key}). It has not been changed.`;
            console.error(`Unable to read local storage key "${key}".`, error);
            return fallback;
        }
    }

    function writeStorage(key, value) {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error(`Unable to save local storage key "${key}".`, error);
            const status = document.getElementById("form-status");
            if (status) status.textContent = "Could not save this change in this browser. Check storage settings and try again.";
            return false;
        }
    }

    function safePdf(path) {
        return typeof path === "string" && /^((pdfs|assignments)\/[a-zA-Z0-9._-]+\.pdf)$/.test(path) ? path : "";
    }

    function safeYoutube(url) {
        try {
            const parsed = new URL(url);
            return parsed.protocol === "https:" && (parsed.hostname === "youtube.com" || parsed.hostname === "www.youtube.com" || parsed.hostname === "youtu.be") ? parsed.href : "";
        } catch (_) {
            return "";
        }
    }

    function flipbookHref(path, title) {
        const readerQuery = new URLSearchParams({ openPdf: path, title: title });
        return `${sitePrefix}data-science.html?${readerQuery.toString()}`;
    }

    function pdfResource(path, title, description) {
        const safePath = safePdf(path);
        if (!safePath) return `<div class="empty-state">${escapeHtml(title)}: no local PDF is available.</div>`;
        return `<div class="resource-row"><span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(description)}</small></span>
            <span class="resource-type"><a href="${escapeHtml(flipbookHref(safePath, title))}">Read flipbook</a> · <a href="${escapeHtml(safePath)}" target="_blank" rel="noopener noreferrer">Original PDF</a></span></div>`;
    }

    function navLink(targetArea, targetPage, label, selected) {
        const aria = selected ? ' aria-current="page"' : "";
        return `<a href="${href(targetArea, targetPage)}"${aria}>${escapeHtml(label)}</a>`;
    }

    function header() {
        const common = [
            ["notes", "Notes and Study Materials"],
            ["youtube", "YouTube Resources"],
            ["laboratory", "Laboratory"],
            ["assignments", "Assignments"],
            ["attendance", "Attendance"],
            ["calculator", "SGPA and CGPA Calculator"],
            ["search", "Search"],
            ["student-profile", "Student Profile"],
            ["faculty-profile", "Faculty Profile"],
            ["about", "About Us"],
            ["contact", "Contact Us"]
        ];
        return `<header class="site-header">
            <div class="header-inner">
                <a class="brand" href="${href(area, "home")}" aria-label="Karishma Digital Library home">
                    <span class="brand-mark" aria-hidden="true">MBU</span>
                    <span class="brand-label">KARISHMA DIGITAL LIBRARY<small>${area === "cloud" ? "Cloud Computing" : area === "all" ? "All Subjects" : "Data Science"}</small></span>
                </a>
                <button class="mobile-menu-button" type="button" aria-label="Toggle navigation" aria-expanded="false"><i class="fa-solid fa-bars"></i></button>
                <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">
                    <a href="${siteFile("index.html")}">Home</a>
                    ${area === "all"
                        ? `${navLink("data-science", "home", "Data Science", false)}
                           ${navLink("cloud", "home", "Cloud Computing", false)}`
                        : `${area === "data-science" ? navLink("data-science", "home", "Data Science", page === "home") : ""}
                    ${navLink("cloud", "home", "Cloud Computing", area === "cloud" && page === "home")}
                    ${area === "cloud"
                        ? `${navLink(area, "modules", "Modules", page === "modules" || page === "module")}
                           ${navLink(area, "subjects", "Subjects", page === "subjects" || page === "subject")}
                           ${navLink(area, "laboratory", "Laboratory", page === "laboratory")}
                           ${navLink(area, "hackathons", "Hackathons", page === "hackathons")}
                           ${navLink(area, "projects", "Projects", page === "projects" || page === "project")}
                           ${navLink(area, "skills", "Skills", page === "skills" || page === "skill")}
                           ${navLink(area, "learn", "Learn", page === "learn")}
                           ${navLink(area, "careers", "Careers", page === "careers" || page === "career")}
                           ${navLink(area, "internships", "Internships", page === "internships")}`
                        : `${navLink(area, "semesters", "Semesters", page === "semesters" || page === "semester")}
                           ${navLink(area, "subjects", "Subjects", page === "subjects" || page === "subject")}
                           ${navLink(area, "modules", "Modules", page === "modules" || page === "module")}`}
                    `}
                    <details class="nav-more">
                        <summary>More <i class="fa-solid fa-chevron-down" aria-hidden="true"></i></summary>
                        <div class="nav-more-menu">${common.map(([route, label]) => navLink(area, route, label, page === route)).join("")}
                            ${navLink(area, area === "cloud" ? "learn" : "resources", area === "cloud" ? "Learning Paths" : "Learning Resources", page === (area === "cloud" ? "learn" : "resources"))}
                            ${area === "data-science" ? navLink(area, "skills", "Skills Checklist", page === "skills") : ""}
                            ${area === "data-science" ? navLink(area, "tools", "Data Science Tools", page === "tools") : ""}
                        </div>
                    </details>
                    <a class="switch-link" href="${siteFile("index.html")}">Course selector</a>
                </nav>
            </div>
        </header>`;
    }

    function breadcrumbs(label = pageNames[page] || "Page", parentPage = "home", parentLabel = pageNames[parentPage]) {
        const homeTarget = href(area, "home");
        return `<nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="${homeTarget}">Home</a><span aria-hidden="true">/</span>
            ${parentPage !== "home" ? `<a href="${href(area, parentPage)}">${escapeHtml(parentLabel)}</a><span aria-hidden="true">/</span>` : ""}
            <span class="breadcrumb-current" aria-current="page">${escapeHtml(label)}</span>
        </nav>`;
    }

    function footer() {
        return `<footer class="site-footer"><div class="footer-inner">
            <span>Karishma Digital Library · Mohan Babu University</span>
            <nav class="footer-links" aria-label="Footer navigation">
                <a href="${href(area, "about")}">About Us</a><a href="${href(area, "contact")}">Contact Us</a>
                <a href="${href(area, "search")}">Search</a><a href="${siteFile("index.html")}">Course selector</a>
            </nav>
        </div></footer>`;
    }

    function heading(title, description, kicker = area === "cloud" ? "Cloud Computing" : "Data Science") {
        return `<header class="page-heading"><span class="page-kicker">${escapeHtml(kicker)}</span><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></header>`;
    }

    function wrap(content, label, parent = "home", parentLabel) {
        const warning = storageError ? `<div class="notice" role="status">${escapeHtml(storageError)}</div>` : "";
        return `${header()}<main class="page-shell">${breadcrumbs(label, parent, parentLabel)}${warning}${content}</main>${footer()}`;
    }

    function homePage() {
        if (area === "cloud") {
            const links = [
                ["modules", "Modules", "Study eight topic outlines with a dedicated page for each module.", "fa-cubes"],
                ["subjects", "Subjects", "View Cloud Computing as a separate subject and its available study structure.", "fa-book"],
                ["hackathons", "Hackathons", "Find current events through external organizers and review preparation guidance.", "fa-people-group"],
                ["projects", "Projects", "Explore cloud project ideas with their own learning pages.", "fa-diagram-project"],
                ["skills", "Skills", "Open practical learning pages for cloud and supporting skills.", "fa-laptop-code"],
                ["learn", "Learn", "Follow beginner-to-advanced learning paths and provider documentation.", "fa-route"],
                ["careers", "Careers", "Review seven cloud career pathways, skills, and references.", "fa-briefcase"],
                ["internships", "Internships", "Find cloud internship programs and prepare your application.", "fa-user-graduate"],
                ["laboratory", "Laboratory", "Complete safe hands-on Cloud Computing practice exercises.", "fa-flask"]
            ];
            return wrap(`<section class="hero"><div class="hero-content"><span class="page-kicker">Learn · Build · Explore</span><h1>Cloud Computing</h1><p>A dedicated learning hub for cloud concepts, practice, skills, projects, and careers.</p><div class="hero-actions"><a class="button-primary" href="${currentHref("modules")}">Explore modules <i class="fa-solid fa-arrow-right"></i></a><a class="button-secondary" href="${currentHref("learn")}">Start learning</a></div></div></section>
                ${careerProgressSummary()}
                <h2 class="section-title">Explore Cloud Computing</h2><div class="content-grid">${links.map(([route, title, desc, icon]) => internalCard(route, title, desc, icon)).join("")}</div>`,
                "Cloud Computing", "home");
        }
        return wrap(`<section class="hero"><div class="hero-content"><span class="page-kicker">Karishma Digital Library</span><h1>Data Science Digital Library</h1><p>Explore the existing Data Science notes, module videos, laboratory exercises, assignments, tools, and student profile.</p><div class="hero-actions"><a class="button-primary" href="${currentHref("modules")}">Browse modules <i class="fa-solid fa-arrow-right"></i></a><a class="button-secondary" href="${currentHref("notes")}">Study materials</a></div></div></section>
            ${careerProgressSummary()}
            ${dataScienceToolsSection()}
            <h2 class="section-title">Library sections</h2><div class="content-grid">
                ${internalCard("semesters", "Semesters", "Open semester pages. Official semester-to-subject mappings have not been supplied.", "fa-calendar")}
                ${internalCard("subjects", "Subjects", "Browse the subject categories represented by the existing Data Science modules.", "fa-book-open")}
                ${internalCard("modules", "Modules", "Open each of the five supplied modules and its notes and video.", "fa-layer-group")}
                ${internalCard("notes", "Notes and Study Materials", "Open the five bundled module PDFs and assignment PDFs.", "fa-file-pdf")}
                ${internalCard("youtube", "YouTube Resources", "Open the module-specific video links already included in the library.", "fa-circle-play")}
                ${internalCard("laboratory", "Laboratory", "Read the three Data Science lab exercises and their sample code.", "fa-flask")}
                ${internalCard("assignments", "Assignments", "Access the supplied assignment PDFs and task summaries.", "fa-clipboard-check")}
                ${internalCard("projects", "Projects", "Project material is not currently present in the supplied library files.", "fa-diagram-project")}
                ${internalCard("skills", "Skills Checklist", "Track which Data Science skills you have completed.", "fa-list-check")}
                ${internalCard("tools", "Data Science Tools", "Explore the existing tool list and its official websites.", "fa-screwdriver-wrench")}
            </div>`, "Data Science Digital Library", "home");
    }

    function semesterPage() {
        if (area === "cloud") {
            return wrap(`${heading("Cloud Computing subject", "The current project does not include an official semester mapping for Cloud Computing. The available subject and module outlines are presented without assigning them to a semester.")}<div class="notice">No official semester-specific subject list was provided. Open the subject page to browse the available Cloud Computing material.</div><div class="content-grid">${internalCard("subjects", "Cloud Computing (CC)", "View the current subject overview and its available modules.", "fa-cloud")}</div>`, "Semester subjects", "subjects");
        }
        const number = Math.max(1, Math.min(8, parseInt(query.get("number") || "1", 10)));
        if (page === "semesters") {
            return wrap(`${heading("Semesters", "Open a semester page. The current library files do not provide an official semester-to-subject mapping, so the existing modules are kept unassigned rather than placed into an assumed semester.")}<div class="content-grid">${Array.from({ length: 8 }, (_, index) => internalCard("semester", `Semester ${index + 1}`, "View semester information and the available, unassigned Data Science subjects.", "fa-calendar-days", { number: index + 1 }, area, "Data Science")).join("")}</div>`, "Semesters");
        }
        return wrap(`${heading(`Semester ${number}`, "No official subjects or modules are mapped to this semester in the materials currently provided. Browse the existing subject pages without assuming a course-semester assignment.")}<div class="empty-state">There is no verified semester syllabus mapping in the current project. <a href="${currentHref("subjects")}">Browse available Data Science subjects</a>.</div>`, `Semester ${number}`, "semesters");
    }

    function subjectCard(title, description, item, icon = "fa-book-open", targetArea = area) {
        return `<article class="card subject-rating-card">
            <a href="${href(targetArea, "subject", { item })}">
                <span class="card-icon" aria-hidden="true"><i class="fa-solid ${escapeHtml(icon)}"></i></span>
                <h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p>
                <span class="card-link">Open subject <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
            </a>
        </article>`;
    }

    function subjectList() {
        if (area === "cloud") {
            return wrap(`${heading("Cloud Computing subjects", "Browse the Cloud Computing subject and available study materials. No official semester placement was provided.")}<div class="content-grid">${subjectCard("Cloud Computing (CC)", "Foundations, models, virtualization, storage, networking, security, deployment, and operations.", "cloud-computing", "fa-cloud")}</div>`, "Subjects");
        }
        return wrap(`${heading("Data Science subjects", "Browse the subject categories represented by the existing Data Science modules. These learning groups are not official catalog mappings.")}<div class="notice">Official semester and course-code mappings were not included in the project materials.</div><div class="content-grid">${subjects.map(([id, title, description]) => subjectCard(title, description, id)).join("")}</div>`, "Subjects");
    }

    function subjectPage() {
        const selected = query.get("item") || "";
        if (area === "cloud") {
            return wrap(`${heading("Cloud Computing (CC)", "The available Cloud Computing hub currently contains this subject, with module outlines and official provider learning resources.")}<div class="content-grid">${internalCard("modules", "Cloud Computing modules", "Open the eight existing Cloud Computing study outlines.", "fa-layer-group")}${internalCard("learn", "Learning resources", "Visit official provider documentation and beginner learning paths.", "fa-compass")}${internalCard("projects", "Cloud project ideas", "View practical project ideas and their learning steps.", "fa-diagram-project")}</div>`, "Cloud Computing (CC)", "subjects");
        }
        const group = subjects.find(([id]) => id === selected);
        if (!group) return subjectList();
        const items = getDsModules().filter((module) => module.category === group[1] || (group[0] === "core-data-science" && module.category === "Core Data Science"));
        return wrap(`${heading(group[1], group[2], "Data Science subject group")}<div class="content-grid">${items.length ? items.map((module) => internalCard("module", module.title, module.description || "Open module resources.", "fa-book-open", { item: module.id })).join("") : `<div class="empty-state">No supplied modules are currently assigned to this group.</div>`}</div><h2 class="section-title">More study resources</h2><div class="content-grid">${internalCard("notes", "Notes and Study Materials", "Browse available local PDFs.", "fa-file-pdf")}${internalCard("youtube", "YouTube Resources", "Browse module video links.", "fa-circle-play")}</div>`, group[1], "subjects");
    }

    function moduleList() {
        if (area === "cloud") {
            return wrap(`${heading("Cloud Computing modules", "Eight study outlines are available. They are learning outlines and are not represented as official university course materials.")}<div class="notice">Before using any cloud account for practice, review provider pricing, set budget controls where available, and remove test resources when finished.</div><div class="content-grid">${cloudModules.map((module) => internalCard("module", module.title, module.description, "fa-cloud", { item: module.id }, area, `Module ${String(module.id).padStart(2, "0")}`)).join("")}</div>`, "Modules");
        }
        const modules = getDsModules();
        return wrap(`${heading("Data Science modules", "Open a module to find its supplied description, local PDF when available, and YouTube resource.")}<div class="content-grid">${modules.map((module) => internalCard("module", module.title, module.description || "Open module learning resources.", "fa-chart-line", { item: module.id }, area, module.category || "Data Science")).join("")}</div>`, "Modules");
    }

    function modulePage() {
        const id = query.get("item") || "";
        if (area === "cloud") {
            const module = cloudModules.find((item) => String(item.id) === id);
            if (!module) return moduleList();
            return wrap(`${heading(`Module ${String(module.id).padStart(2, "0")}: ${module.title}`, module.description, "Cloud Computing module")}
                <div class="card"><h2>Topics</h2><ul>${module.topics.map((topic) => `<li>${escapeHtml(topic)}</li>`).join("")}</ul><h3>Learning goal</h3><p>${escapeHtml(module.goal)}</p></div>
                <h2 class="section-title">Related learning resources</h2><div class="content-grid">${internalCard("learn", "Cloud learning path", "Continue with the beginner-to-advanced learning sequence.", "fa-route")}${internalCard("resources", "Official documentation", "Open AWS, Azure, and Google Cloud documentation.", "fa-book")}</div>
                <div class="notice">No Cloud Computing PDF or module-specific video was supplied in the project files. Use the official documentation links for further study.</div>`, module.title, "modules");
        }
        const module = getDsModules().find((item) => String(item.id) === id);
        if (!module) return moduleList();
        const pdf = safePdf(module.pdf || module.link);
        const video = safeYoutube(module.youtube);
        return wrap(`${heading(module.title, module.description || "", "Data Science module")}
            <div class="content-grid two">
                <article class="card"><span class="card-meta">Topic group</span><h2>${escapeHtml(module.category || "Data Science")}</h2><p>${escapeHtml(module.description || "Module learning material.")}</p></article>
                <article class="card"><span class="card-meta">Available materials</span><h2>Continue studying</h2>
                    ${pdf ? `<p><a class="button-primary" href="${escapeHtml(flipbookHref(pdf, module.title))}"><i class="fa-solid fa-book-open"></i> Read module flipbook</a></p><p><a class="button-secondary" href="${escapeHtml(pdf)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-file-pdf"></i> Open original PDF</a></p>` : `<p>No local PDF is linked to this module.</p>`}
                    ${video ? `<p><a class="button-secondary" href="${escapeHtml(video)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-youtube"></i> Watch the YouTube resource</a></p>` : `<p>No module-specific YouTube link is available.</p>`}
                </article>
            </div><h2 class="section-title">Other learning resources</h2><div class="content-grid">${internalCard("laboratory", "Laboratory", "Review the available Data Science lab work.", "fa-flask")}${internalCard("assignments", "Assignments", "Open the assignment materials.", "fa-clipboard-check")}${internalCard("resources", "Additional resources", "Browse textbooks and external study resources.", "fa-book-open")}</div>`, module.title, "modules");
    }

    function notesPage() {
        if (area === "cloud") {
            return wrap(`${heading("Cloud Computing study materials", "No Cloud Computing PDFs or uploaded notes were present in the project files. The links below point to official provider documentation.")}<div class="resource-list">${cloudDocs.map(([name, description, url]) => external(url, name, description, "Documentation")).join("")}</div><div class="notice">No university syllabus, subject notes, or important-question PDFs were supplied for Cloud Computing.</div>`, "Notes and Study Materials");
        }
        const moduleRows = getDsModules().map((module) => {
            const pdf = safePdf(module.pdf || module.link);
            return pdf ? pdfResource(pdf, module.title, module.category || "Data Science module notes.") : `<div class="empty-state">${escapeHtml(module.title)}: no local PDF is linked.</div>`;
        }).join("");
        const assignmentRows = assignments.map((item) => pdfResource(item.pdf, item.title, item.description)).join("");
        return wrap(`${heading("Notes and Study Materials", "Open the PDF notes already bundled with the Data Science library. PDFs open in the browser's built-in viewer.")}<h2 class="section-title">Module notes</h2><div class="resource-list">${moduleRows}</div><h2 class="section-title">Assignment PDFs</h2><div class="resource-list">${assignmentRows}</div>`, "Notes and Study Materials");
    }

    function youtubePage() {
        if (area === "cloud") {
            const modules = cloudModules.map((module) => {
                const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(`cloud computing ${module.title} tutorial`)}`;
                return external(url, module.title, "YouTube search for tutorials on this topic. Check each video's source and accuracy.", "Search YouTube");
            });
            return wrap(`${heading("Cloud Computing YouTube resources", "No specific Cloud Computing videos were supplied. Each link opens a YouTube search for the corresponding study topic.")}<div class="resource-list">${modules.join("")}</div>`, "YouTube Resources");
        }
        const rows = getDsModules().map((module) => {
            const url = safeYoutube(module.youtube);
            return url ? external(url, module.title, `Video link for ${module.category || "Data Science"}.`, "YouTube video") : `<div class="empty-state">${escapeHtml(module.title)}: no video link is available.</div>`;
        });
        return wrap(`${heading("YouTube Resources", "These module-specific YouTube links were included in the existing Data Science library.")}<div class="resource-list">${rows.join("")}</div>`, "YouTube Resources");
    }

    function labPage() {
        if (area === "cloud") {
            const id = query.get("lab");
            if (id) {
                const lab = cloudLabs.find((item) => String(item.id) === id);
                if (lab) {
                    return wrap(`${heading(lab.title, lab.objective, `Cloud Computing laboratory ${lab.id}`)}
                        <div class="card">
                            <span class="card-meta">Provider or environment</span>
                            <p>${escapeHtml(lab.provider)}</p>
                            <h2 class="section-title">Lab procedure</h2>
                            <ol>${lab.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
                        </div>
                        ${lab.pdf ? `<div class="card">
                            <span class="card-meta">Full illustrated procedure</span>
                            <p><a class="button-primary" href="${escapeHtml(flipbookHref(lab.pdf, lab.title))}"><i class="fa-solid fa-book-open"></i> Read as a page-turning flipbook</a>
                            <a class="button-secondary" href="${escapeHtml(lab.pdf)}" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-file-pdf"></i> Open PDF</a></p>
                            <iframe title="${escapeHtml(lab.title)} procedure PDF" src="${escapeHtml(lab.pdf)}" style="width:100%;height:75vh;min-height:520px;border:0" loading="lazy"></iframe>
                        </div>` : ""}
                        <div class="notice">Use only accounts and resources you control. Check pricing, set budget alerts where available, and delete test resources after the lab.</div>
                        <div class="content-grid">${internalCard("skills", "Review cloud skills", "Review supporting skills before the lab.", "fa-laptop-code")}${internalCard("learn", "Official learning resources", "Open provider learning and documentation pages.", "fa-book-open")}</div>`,
                        lab.title, "laboratory", "Laboratory");
                }
            }
            return wrap(`${heading("Cloud Computing Laboratory", "Open a hands-on lab, follow its procedure, and complete it using a safe test environment.")}
                <div class="notice">Practice only in accounts and environments you control. Check current prices, configure budgets, and clean up every created resource.</div>
                <div class="content-grid">${cloudLabs.map((lab) => internalCard("laboratory", lab.title, lab.objective, "fa-flask", { lab: lab.id }, area, `Lab ${lab.id}`)).join("")}</div>
                <h2 class="section-title">Official practice guides</h2>
                <div class="resource-list">${cloudDocs.map(([name, description, url]) => external(url, name, description, "Documentation")).join("")}</div>`,
                "Laboratory");
        }
        const id = query.get("lab");
        if (id) {
            const lab = dsLabs.find((item) => String(item.id) === id);
            if (lab) return wrap(`${heading(lab.title, lab.objective, "Data Science laboratory")}<div class="card"><span class="card-meta">Dataset</span><p>${escapeHtml(lab.dataset)}</p><h2 class="section-title">Sample code</h2><pre><code>${escapeHtml(lab.code)}</code></pre><p class="small-muted">The code is a learning template. The sample dataset described above is not bundled as a separate file.</p></div>`, lab.title, "laboratory", "Laboratory");
        }
        return wrap(`${heading("Data Science Laboratory", "Open each of the three laboratory exercises and review its objective, dataset description, and sample code.")}<div class="content-grid">${dsLabs.map((lab) => internalCard("laboratory", lab.title, lab.objective, "fa-flask", { lab: lab.id }, area, `Lab ${lab.id}`)).join("")}</div>`, "Laboratory");
    }

    function assignmentsPage() {
        if (area === "cloud") {
            return wrap(`${heading("Cloud Computing assignments", "No Cloud Computing assignment files were supplied in the project.")}<div class="empty-state">There are no Cloud Computing assignment PDFs in the current library. Explore the module outlines for study goals, or use the official documentation links for practice.</div><div class="content-grid">${internalCard("modules", "Cloud modules", "Review the available module topics and learning goals.", "fa-layer-group")}${internalCard("learn", "Learning resources", "Open official provider guides.", "fa-book-open")}</div>`, "Assignments");
        }
        return wrap(`${heading("Data Science Assignments", "Open the supplied assignment PDFs as flipbooks or in the browser's PDF viewer.")}<div class="resource-list">${assignments.map((item) => pdfResource(item.pdf, item.title, item.description)).join("")}</div><h2 class="section-title">Assignment requirements</h2><div class="content-grid">${assignments.slice(0, 2).map((item) => `<article class="card"><span class="card-meta">${escapeHtml(item.id.replace("-", " "))}</span><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p><ul>${item.requirements.map((req) => `<li>${escapeHtml(req)}</li>`).join("")}</ul></article>`).join("")}</div><p class="small-muted">The interactive assignment editor is preserved in the original Data Science page: <a href="data-science.html">open the original library</a>.</p>`, "Assignments");
    }

    function attendancePage() {
        const records = readStorage("mbu_attendance_records", []);
        const rows = Array.isArray(records) ? records : [];
        return wrap(`${heading("Attendance tracker", "Record your own attendance in this browser. This page does not include institutional attendance records or submit data to the university.")}<div class="card"><form id="attendance-form"><div class="form-grid">
            <div class="field"><label for="attendance-subject">Subject or class</label><input id="attendance-subject" name="subject" required maxlength="80"></div>
            <div class="field"><label for="attendance-date">Date</label><input id="attendance-date" name="date" type="date" required></div>
            <div class="field"><label for="attendance-status">Status</label><select id="attendance-status" name="status"><option value="Present">Present</option><option value="Absent">Absent</option></select></div>
        </div><div class="form-actions"><button class="button-primary" type="submit">Save attendance</button></div><p id="form-status" class="status-message" role="status"></p></form></div>
        <h2 class="section-title">Your saved records</h2>${rows.length ? `<div class="table-wrap"><table><thead><tr><th>Class</th><th>Date</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows.map((record, index) => `<tr><td>${escapeHtml(record.subject)}</td><td>${escapeHtml(record.date)}</td><td>${escapeHtml(record.status)}</td><td><button class="button-secondary remove-attendance" type="button" data-index="${index}">Remove</button></td></tr>`).join("")}</tbody></table></div>` : `<div class="empty-state">No attendance records have been entered in this browser.</div>`}`, "Attendance");
    }

    function calculatorPage() {
        const grades = [["A+", 10], ["A", 9], ["B", 8], ["C", 7], ["D", 6], ["E", 5], ["F", 0]];
        const gradeOptions = grades.map(([grade, points]) => `<option value="${points}">${grade} (${points})</option>`).join("");
        return wrap(`${heading("SGPA and CGPA Calculator", "Calculate an estimated SGPA from course credits and grade points. Add a previous CGPA and completed credits to estimate cumulative CGPA.")}<div class="card"><div id="course-rows">
            ${Array.from({ length: 4 }, (_, index) => courseRow(index + 1, gradeOptions)).join("")}
        </div><div class="form-actions"><button id="add-course" class="button-secondary" type="button"><i class="fa-solid fa-plus"></i> Add course</button></div>
        <div class="form-grid" style="margin-top:18px"><div class="field"><label for="previous-cgpa">Previous CGPA (optional)</label><input id="previous-cgpa" type="number" min="0" max="10" step="0.01" placeholder="e.g. 8.25"></div><div class="field"><label for="completed-credits">Previously completed credits</label><input id="completed-credits" type="number" min="0" step="0.5" placeholder="Required with previous CGPA"></div></div>
        <div class="form-actions"><button id="calculate-result" class="button-primary" type="button">Calculate</button></div><div id="calculator-result" class="calculator-result" role="status" hidden></div></div>
        <p class="small-muted">Results are estimates. Grade-point scales and rounding rules can vary by university; verify against the current MBU regulations.</p>`, "SGPA and CGPA Calculator");
    }

    function courseRow(index, options) {
        return `<div class="calculator-row"><div class="field"><label for="course-name-${index}">Course ${index} name</label><input id="course-name-${index}" class="course-name" maxlength="80" placeholder="Optional"></div><div class="field"><label for="course-credit-${index}">Credits</label><input id="course-credit-${index}" class="course-credit" type="number" min="0.5" step="0.5" required></div><div class="field"><label for="course-grade-${index}">Grade</label><select id="course-grade-${index}" class="course-grade">${options}</select></div><button type="button" class="button-secondary remove-row" aria-label="Remove course">Remove</button></div>`;
    }

    function searchPage() {
        const term = (query.get("q") || "").trim();
        const items = [];
        const add = (title, description, target, params = {}, targetArea = area) => items.push({ title, description, target, params, targetArea });
        if (area === "data-science") {
            getDsModules().forEach((item) => add(item.title, item.description || "Data Science module.", "module", { item: item.id }));
            subjects.forEach(([id, title, description]) => add(title, description, "subject", { item: id }));
            dsLabs.forEach((item) => add(item.title, item.objective, "laboratory", { lab: item.id }));
            assignments.forEach((item) => add(item.title, item.description, "assignments"));
            dsResources.forEach(([title, type, description, url]) => add(title, `${type}: ${description}`, "resources", { q: title }));
            ["Notes and Study Materials", "YouTube Resources", "Attendance", "SGPA and CGPA Calculator", "Student Profile", "Faculty Profile", "About Us", "Contact Us", "Skills Checklist"].forEach((title) => {
                const key = Object.keys(pageNames).find((route) => pageNames[route] === title);
                if (key) add(title, `Open ${title}.`, key);
            });
        } else {
            cloudModules.forEach((item) => add(item.title, item.description, "module", { item: item.id }));
            cloudSkills.forEach(([id, title, description]) => add(title, description, "skill", { item: id }));
            careers.forEach(([id, title, description]) => add(title, description, "career", { item: id }));
            ["subjects", "hackathons", "projects", "learn", "notes", "youtube", "laboratory", "assignments", "attendance", "calculator", "student-profile", "faculty-profile", "about", "contact"].forEach((route) => add(pageNames[route], `Open ${pageNames[route]}.`, route));
        }
        const matches = term ? items.filter((item) => `${item.title} ${item.description}`.toLowerCase().includes(term.toLowerCase())) : [];
        const results = matches.map((item) => internalCard(item.target, item.title, item.description, "fa-magnifying-glass", item.params, item.targetArea)).join("");
        return wrap(`${heading("Search the library", area === "cloud" ? "Search Cloud Computing modules, skills, careers, and learning resources." : "Search Data Science modules, subjects, and learning resources.")}
            <form class="search-form" id="search-form"><input class="search-input" type="search" name="q" value="${escapeHtml(term)}" placeholder="Search modules, subjects, resources..." aria-label="Search terms"><button class="button-primary" type="submit"><i class="fa-solid fa-magnifying-glass"></i> Search</button></form>
            ${term ? `<h2 class="section-title">Results for “${escapeHtml(term)}”</h2>${matches.length ? `<div class="content-grid">${results}</div>` : `<div class="empty-state">No matching pages were found. Try a broader search phrase.</div>`}` : `<div class="empty-state">Enter a search term to find pages and learning resources.</div>`}`, "Search");
    }

    function profilePage() {
        if (page === "faculty-profile") {
            return wrap(`${heading("Faculty Profile", "Faculty profile details were not included in the project files.")}<div class="empty-state">There is no verified faculty directory or faculty profile in the current library. Ask the university or your department for an official profile rather than using unverified personal details.</div>`, "Faculty Profile");
        }
        if (area === "cloud") {
            return wrap(`${heading("Student Profile", "This Cloud Computing area does not have a separate student profile record.")}<div class="empty-state">No Cloud Computing-specific profile details were supplied. This page does not display profile information from another subject area.</div>`, "Student Profile");
        }
        const defaultProfile = {
            name: "Karishma",
            roll: "",
            email: "",
            program: "B.Tech CSE (Data Science)",
            department: "Computer Science & Engineering (Data Science)",
            degree: "B.Tech",
            branch: "Computer Science & Engineering",
            specialization: "Data Science",
            photo: "assets/karishma-profile.jpg"
        };
        const saved = readStorage("mbu_profile", {});
        const profile = Object.assign({}, defaultProfile, saved && typeof saved === "object" ? saved : {});
        const photo = typeof profile.photo === "string" && /^assets\/[a-zA-Z0-9._-]+\.(jpg|jpeg|png|webp)$/i.test(profile.photo) ? profile.photo : "";
        return wrap(`${heading("Student Profile", "View and update the locally saved student profile. Changes are saved only in this browser.")}<div class="profile-layout"><div class="card"><form id="profile-form"><div class="form-grid">
            ${profileField("Full name", "name", profile.name)}
            ${profileField("Roll number", "roll", profile.roll)}
            ${profileField("Email", "email", profile.email, "email")}
            ${profileField("Program", "program", profile.program)}
            ${profileField("Department", "department", profile.department)}
            ${profileField("Degree", "degree", profile.degree)}
            ${profileField("Branch", "branch", profile.branch)}
            ${profileField("Specialization", "specialization", profile.specialization)}
        </div><div class="form-actions"><button class="button-primary" type="submit">Save profile</button></div><p id="form-status" class="status-message" role="status"></p></form></div>
        <aside class="card">${photo ? `<img class="profile-photo" src="${escapeHtml(photo)}" alt="Student profile photo">` : `<div class="empty-state">No profile photo is available.</div>`}<p class="small-muted">Profile information is stored locally in this browser.</p></aside></div>`, "Student Profile");
    }

    function profileField(label, key, value, type = "text") {
        return `<div class="field"><label for="profile-${key}">${escapeHtml(label)}</label><input id="profile-${key}" name="${escapeHtml(key)}" type="${type}" maxlength="120" value="${escapeHtml(value || "")}"></div>`;
    }

    function aboutPage() {
        if (area === "cloud") {
            return wrap(`${heading("About Cloud Computing", "This learning area brings together Cloud Computing study outlines, learning paths, project ideas, skills, career guides, and official provider documentation.")}<div class="content-grid two"><article class="card"><h2>Cloud study outlines</h2><p>Eight topic outlines cover cloud fundamentals, service models, virtualization, compute, storage, networking, security, and operations.</p></article><article class="card"><h2>Learning resources</h2><p>External references lead to official cloud provider documentation and maintained training resources.</p></article></div><div class="notice">Semester mappings, faculty profiles, institutional attendance records, and Cloud Computing PDFs were not present in the source files.</div>`, "About Us");
        }
        return wrap(`${heading("About Us", "The Data Science Digital Library organizes the Data Science materials included in this project.")}<div class="content-grid two"><article class="card"><h2>Data Science Digital Library</h2><p>Contains supplied module PDFs, video links, lab exercises, assignment PDFs, tools, and a locally stored student profile.</p></article><article class="card"><h2>Learning resources</h2><p>Find module notes, videos, practical exercises, assignments, and selected external references.</p></article></div><div class="notice">Semester mappings, faculty profiles, and institutional attendance records were not present in the source files.</div>`, "About Us");
    }

    function contactPage() {
        return wrap(`${heading("Contact Us", "For university services or official academic questions, use the university's verified contact page.")}<div class="content-grid two"><article class="card"><span class="card-icon"><i class="fa-solid fa-building-columns"></i></span><h2>Mohan Babu University</h2><p>Use the official university website for current contact details and service information.</p><a class="button-primary" href="https://mbu.asia/contact-us" target="_blank" rel="noopener noreferrer">Open MBU Contact Page <i class="fa-solid fa-arrow-up-right-from-square"></i></a></article><article class="card"><h2>About this library</h2><p>This site is a static learning resource. It does not submit student or attendance information to the university.</p><a class="button-secondary" href="${currentHref("about")}">About the library</a></article></div>`, "Contact Us");
    }

    function resourcesPage() {
        if (area === "cloud") return wrap(`${heading("Cloud Computing resources", "Official provider documentation and learning resources.")}<div class="resource-list">${cloudDocs.map(([name, description, url]) => external(url, name, description, "Documentation")).join("")}</div>`, "Learning Resources");
        return wrap(`${heading("Additional Data Science resources", "The following external textbooks, datasets, and learning resources were already included in the Data Science library.")}<div class="resource-list">${dsResources.map(([title, type, description, url]) => external(url, title, `${type} · ${description}`, "External resource")).join("")}</div>`, "Learning Resources");
    }

    function toolsPage() {
        return wrap(`${heading("Data Science Tools", "Beginner-friendly tools for programming, data preparation, visualization, databases, and machine learning.")}${dataScienceToolsGrid()}`, "Tools");
    }

    function dataScienceToolsGrid() {
        return `<div class="data-science-tools-grid">${dataScienceTools.map(([title, description, url, icon]) => `<article class="card data-science-tool-card">
            <span class="card-icon" aria-hidden="true"><i class="${escapeHtml(icon)}"></i></span>
            <h2>${escapeHtml(title)}</h2>
            <p>${escapeHtml(description)}</p>
            <div class="data-science-tool-actions">
                <a class="button-secondary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Learn More</a>
                <a class="tool-official-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Official website <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>
            </div>
        </article>`).join("")}</div>`;
    }

    function dataScienceToolsSection() {
        return `<section class="data-science-tools-section" aria-labelledby="data-science-tools-title">
            <div class="data-science-tools-heading"><span class="page-kicker">Learn with the right tools</span><h2 id="data-science-tools-title">Data Science Tools</h2><p>Explore beginner-friendly tools for writing code, analyzing data, and building visualizations.</p></div>
            ${dataScienceToolsGrid()}
        </section>`;
    }

    function dataScienceSkillsPage() {
        if (area !== "data-science") return skillsPage();
        const saved = readStorage("mbu_ds_skill_progress", []);
        const completed = new Set(Array.isArray(saved) ? saved.filter((id) => dataScienceSkills.some((skill) => skill.id === id)) : []);
        const items = dataScienceSkills.map((skill) => {
            const isComplete = completed.has(skill.id);
            return `<li class="skill-checklist-item ${isComplete ? "is-complete" : "is-incomplete"}">
                <label class="skill-checklist-label" for="skill-${escapeHtml(skill.id)}">
                    <input id="skill-${escapeHtml(skill.id)}" class="skill-checklist-input" type="checkbox" value="${escapeHtml(skill.id)}"${isComplete ? " checked" : ""}>
                    <span class="skill-checklist-indicator" aria-hidden="true"><i class="fa-solid ${isComplete ? "fa-circle-check" : "fa-circle-xmark"}"></i></span>
                    <span class="skill-checklist-copy"><strong>${escapeHtml(skill.title)}</strong><small>${escapeHtml(skill.detail)}</small></span>
                    <span class="skill-checklist-status">${isComplete ? "Completed" : "Not completed"}</span>
                </label>
            </li>`;
        }).join("");
        const count = completed.size;
        const percent = Math.round((count / dataScienceSkills.length) * 100);
        return wrap(`${heading("Data Science Skills Checklist", "Mark a skill complete when you feel you can do it. Completed skills appear green; skills still to complete appear red.")}
            <section class="skill-checklist" aria-labelledby="ds-skill-progress-title">
                <div class="skill-checklist-summary">
                    <div><h2 id="ds-skill-progress-title">Your progress</h2><p id="skill-progress-count" role="status" aria-live="polite">${count} of ${dataScienceSkills.length} skills completed</p></div>
                    <strong id="skill-progress-percent">${percent}%</strong>
                </div>
                <div class="skill-checklist-meter" role="progressbar" aria-label="Data Science skills completed" aria-valuemin="0" aria-valuemax="${dataScienceSkills.length}" aria-valuenow="${count}"><span id="skill-progress-fill" style="width:${percent}%"></span></div>
                <ul class="skill-checklist-list">${items}</ul>
                <p id="form-status" class="status-message" role="status" aria-live="polite"></p>
            </section>
            <p class="small-muted">The checklist is based on the five Data Science modules currently in this library. This is your progress tracker, not a graded assessment.</p>`, "Skills Checklist");
    }

    function hackathonsPage() {
        return wrap(`${heading("Cloud Computing Hackathons", "No specific upcoming or past event data was provided. Use the organizers' websites to check current names, themes, eligibility, deadlines, and registration.")}<div class="empty-state">There are no verified hackathon dates or event listings in this library yet.</div><h2 class="section-title">Event directories</h2><div class="resource-list">${external("https://devpost.com/hackathons", "Devpost Hackathons", "Browse event listings and check each organizer's current rules.", "Event directory")}${external("https://mlh.io/events", "Major League Hacking events", "Check the organizer's current event calendar and eligibility.", "Event directory")}</div><h2 class="section-title">Preparation guidance</h2><div class="content-grid">${internalCard("learn", "Learn the fundamentals", "Review topics and official documentation before selecting an event.", "fa-book-open")}${internalCard("projects", "Practice with a project", "Use a small scoped project to practice teamwork and delivery.", "fa-diagram-project")}</div>`, "Hackathons");
    }

    function projectList() {
        if (area === "data-science") {
            return wrap(`${heading("Data Science Projects", "No Data Science project documentation or source code was included in the current project files.")}<div class="empty-state">There are no supplied Data Science project records to display. Use the current modules, labs, and assignments for available practical material.</div><div class="content-grid">${internalCard("laboratory", "Laboratory", "Open the existing Data Science lab exercises.", "fa-flask")}${internalCard("modules", "Modules", "Review the supplied module topics.", "fa-layer-group")}</div>`, "Projects");
        }
        const ideas = [
            ["static-site", "Static site deployment", "Publish a small static website and document hosting, domain, and HTTPS setup.", ["Choose a provider static hosting guide", "Publish a simple page in a controlled account", "Document access, HTTPS, and cleanup steps"]],
            ["storage-explorer", "Cloud storage explorer", "Create a simple interface for browsing sample files, with access restricted to your own test environment.", ["Review object storage and access controls", "Use non-sensitive sample files", "Document permissions and cleanup"]],
            ["health-dashboard", "Service health dashboard", "Build a basic dashboard that displays status information from services you control or public sample data.", ["Choose safe sample status data", "Display status and timestamps", "Document monitoring limitations"]]
        ];
        if (page === "project") {
            const item = ideas.find(([id]) => id === query.get("item"));
            if (!item) return projectList();
            return wrap(`${heading(item[1], item[2], "Cloud Computing project idea")}<div class="card"><span class="card-meta">Suggested learning steps</span><ol>${item[3].map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol><p class="small-muted">This is a project idea, not a supplied completed project or code repository.</p></div><div class="notice">Cloud services can incur charges. Check current pricing and free-tier terms, set a budget, and delete test resources after use.</div>`, item[1], "projects");
        }
        return wrap(`${heading("Cloud Computing project ideas", "Three project ideas from the existing Cloud Computing page, each with a separate detail URL. These are learning prompts, not completed projects.")}<div class="content-grid">${ideas.map(([id, title, description]) => internalCard("project", title, description, "fa-diagram-project", { item: id }, area, "Project idea")).join("")}</div>`, "Projects");
    }

    function skillsPage() {
        if (page === "skill") {
            const [id, title, description, url] = cloudSkills.find(([skillId]) => skillId === query.get("item")) || [];
            if (!id) return skillsPage();
            return wrap(`${heading(title, description, "Cloud Computing skill")}<div class="content-grid two"><article class="card"><h2>Study focus</h2><p>${escapeHtml(description)}</p><h3>Practice</h3><p>Follow the official guide, take notes, and use only accounts or environments you control. Review cost and cleanup guidance before using paid services.</p></article><article class="card"><h2>Official learning resource</h2><p>Continue with the maintained resource for this skill.</p><p><a class="button-primary" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">Open official resource <i class="fa-solid fa-arrow-up-right-from-square"></i></a></p></article></div><h2 class="section-title">Related Cloud Computing topics</h2><div class="content-grid">${internalCard("modules", "Cloud modules", "Connect this skill with the available Cloud Computing study outlines.", "fa-layer-group")}${internalCard("careers", "Career paths", "Explore careers that use cloud skills.", "fa-briefcase")}</div>`, title, "skills");
        }
        return wrap(`${heading("Cloud Computing Skills", "Each skill has a dedicated page with learning guidance and a maintained external reference.")}<div class="content-grid">${cloudSkills.map(([id, title, description]) => internalCard("skill", title, description, "fa-laptop-code", { item: id }, area, "Skill")).join("")}</div>`, "Skills");
    }

    function learnPage() {
        const paths = [
            ["Beginner", "Cloud Fundamentals", "Start with cloud characteristics, service models, shared responsibility, and account safety.", "cloud-fundamentals"],
            ["Foundation", "Core Services", "Explore compute, storage, databases, and networking through provider documentation.", "aws"],
            ["Practice", "Containers and Operations", "Build familiarity with containers, deployment, monitoring, and cleanup.", "docker"],
            ["Next steps", "Security and Careers", "Review cloud security fundamentals and the skills used across cloud roles.", "cloud-security"]
        ];
        return wrap(`${heading("Cloud Computing Learning Paths", "Move from cloud concepts to practical skills, then explore current provider training and certification information.")}<div class="content-grid">${paths.map(([level, title, description, skillId]) => `<article class="card"><span class="card-meta">${escapeHtml(level)}</span><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p><a class="card-link" href="${currentHref("skill", { item: skillId })}">Open learning page <i class="fa-solid fa-arrow-right"></i></a></article>`).join("")}</div><h2 class="section-title">Official training</h2><div class="resource-list">${external("https://aws.amazon.com/training/", "AWS Training", "Official learning and training.", "Training")}${external("https://learn.microsoft.com/training/azure/", "Microsoft Learn for Azure", "Official self-paced Azure learning modules.", "Training")}${external("https://cloud.google.com/learn/training", "Google Cloud Training", "Official Google Cloud training resources.", "Training")}${external("https://aws.amazon.com/certification/", "AWS Certifications", "Check current certification paths and exam requirements.", "Certification")}</div>`, "Learn");
    }

    function careersPage() {
        if (page === "career") {
            const [id, title, description, skills, resourceLabel] = careers.find(([careerId]) => careerId === query.get("item")) || [];
            if (!id) return careersPage();
            return wrap(`${heading(title, description, "Cloud Computing career")}<div class="content-grid two"><article class="card"><h2>Useful foundations</h2><ul>${skills.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}</ul><p class="small-muted">Role expectations vary by employer and experience level.</p></article><article class="card"><h2>Learning reference</h2><p>${escapeHtml(resourceLabel)}.</p><a class="button-primary" href="${careerResource(id)}" target="_blank" rel="noopener noreferrer">Open resource <i class="fa-solid fa-arrow-up-right-from-square"></i></a></article></div><h2 class="section-title">Related learning</h2><div class="content-grid">${internalCard("skills", "Cloud skills", "Build supporting cloud and infrastructure skills.", "fa-laptop-code")}${internalCard("learn", "Learning paths", "Follow a learning sequence from fundamentals onward.", "fa-route")}</div>`, title, "careers");
        }
        return wrap(`${heading("Cloud Computing Careers", "Explore seven career pathways. Role responsibilities and requirements vary between employers; use these as study starting points, not job guarantees.")}<div class="content-grid">${careers.map(([id, title, description]) => internalCard("career", title, description, "fa-briefcase", { item: id }, area, "Career path")).join("")}</div><h2 class="section-title">Internship and job search</h2><div class="notice">Openings change frequently. Verify current roles and eligibility with the employer before applying.</div><div class="content-grid">${internalCard("internships", "Cloud internships", "Explore internship programs, current listings, and application preparation.", "fa-user-graduate")}${externalCard("https://www.linkedin.com/jobs/", "LinkedIn Jobs", "Search current openings and verify each employer's official listing.", "fa-briefcase")}${externalCard("https://www.naukri.com/", "Naukri", "Search current job and internship listings.", "fa-magnifying-glass")}</div>`, "Careers");
    }

    function internshipsPage() {
        return wrap(`${heading("Cloud Computing Internships", "Explore internship programs and search for current Cloud, DevOps, Site Reliability, and cloud-support opportunities.")}<div class="notice">Openings, locations, eligibility, and deadlines change. These links lead to employer or search pages, not guaranteed vacancies; confirm every detail on the official listing.</div>
            <h2 class="section-title">Employer internship programs</h2>
            <div class="content-grid">
                ${externalCard("https://www.amazon.jobs/en/teams/internships-for-students", "Amazon Student Internships", "Browse student internship programs and review role and location requirements.", "fa-briefcase")}
                ${externalCard("https://careers.microsoft.com/v2/global/en/students", "Microsoft Early in Profession", "Explore student and early-career opportunities at Microsoft.", "fa-briefcase")}
                ${externalCard("https://www.ibm.com/careers/internships", "IBM Internships", "Explore internship programs and current openings at IBM.", "fa-briefcase")}
            </div>
            <h2 class="section-title">Search current listings</h2>
            <div class="content-grid">
                ${externalCard("https://internshala.com/internships/", "Internshala", "Search current internships using Cloud Computing, AWS, Azure, DevOps, or Linux as keywords.", "fa-magnifying-glass")}
                ${externalCard("https://www.linkedin.com/jobs/", "LinkedIn Jobs", "Search for cloud and infrastructure internship roles, then verify the employer listing.", "fa-magnifying-glass")}
                ${externalCard("https://www.naukri.com/", "Naukri", "Search current internship listings and confirm details with the hiring organization.", "fa-magnifying-glass")}
            </div>
            <h2 class="section-title">Prepare to apply</h2>
            <div class="content-grid two">
                <article class="card"><h3>Build practical evidence</h3><ul><li>Practice Linux, networking, and one cloud provider's fundamentals.</li><li>Complete a small cloud project and document its architecture, setup, and cleanup.</li><li>Link your project repository and explain your contribution clearly.</li></ul></article>
                <article class="card"><h3>Check before submitting</h3><ul><li>Tailor your resume to the role's listed skills.</li><li>Confirm location, eligibility, application dates, and required documents.</li><li>Use the employer's official application page and never pay to apply.</li></ul></article>
            </div>
            <p><a class="button-secondary" href="${href(area, "career-progress")}">Track internship preparation</a></p>
            <div class="notice">Cloud practice can incur charges. Check pricing, set budget alerts where available, and remove test resources when finished.</div>`, "Internships");
    }

    function careerProgressPage() {
        const topics = careerRoadmaps[area];
        const careerName = area === "cloud" ? "Cloud Computing" : "Data Science";
        const storageKey = `mbu_career_progress_${area}`;
        const state = readCareerProgress(area);
        const completed = state.completed;
        const validTopics = new Set(topics.map(careerTopicId));
        const count = new Set(Array.from(completed).filter((id) => validTopics.has(id))).size;
        const total = topics.length;
        const percent = careerProgressPercent(area, state);
        const completedAngle = (Math.PI * 2 * percent) / 100;
        const chartStart = -Math.PI / 2;
        const checklist = topics.map((topic) => {
            const id = careerTopicId(topic);
            const isComplete = completed.has(id);
            return `<li class="career-topic-item${isComplete ? " is-complete" : ""}">
                <label for="career-topic-${id}">
                    <input id="career-topic-${id}" class="career-topic-input" type="checkbox" value="${id}"${isComplete ? " checked" : ""}>
                    <span>${escapeHtml(topic)}</span>
                </label>
            </li>`;
        }).join("");

        return wrap(`${heading(`${careerName} Career Progress`, "Track your learning roadmap. Your checklist and chart update automatically and are saved in this browser.", `${careerName} career tracker`)}
            <p class="career-page-actions"><a class="button-secondary" href="${href(area, "home")}"><i class="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to Home</a></p>
            <section class="career-progress-dashboard" id="career-progress-tracker" data-career="${area}" data-storage-key="${storageKey}" data-total="${total}">
                <article class="career-progress-card career-progress-summary">
                    <div class="career-progress-card-heading"><div><span class="card-meta">Career dashboard</span><h2>Your progress</h2></div><strong data-career-percent>${percent}%</strong></div>
                    <div class="career-chart-layout">
                        <svg class="career-pie-chart" viewBox="0 0 140 140" role="img" aria-labelledby="career-chart-title career-chart-description">
                            <title id="career-chart-title">${careerName} roadmap completion</title>
                            <desc id="career-chart-description">${count} of ${total} topics completed; ${total - count} remaining.</desc>
                            <path class="career-chart-remaining" data-career-chart-remaining d="${pieWedgePath(70, 70, 60, chartStart + completedAngle, Math.PI * 2 - completedAngle)}"></path>
                            <path class="career-chart-completed" data-career-chart-completed d="${pieWedgePath(70, 70, 60, chartStart, completedAngle)}"></path>
                            <text class="career-chart-percent" data-career-chart-percent x="70" y="76" text-anchor="middle">${percent}%</text>
                        </svg>
                        <div class="career-chart-legend">
                            <p><span class="career-legend-dot completed"></span><span>Completed topics</span><strong data-career-completed>${count}</strong></p>
                            <p><span class="career-legend-dot remaining"></span><span>Remaining topics</span><strong data-career-remaining>${total - count}</strong></p>
                            <p class="career-total-topics">Total topics <strong data-career-total>${total}</strong></p>
                        </div>
                    </div>
                    <div class="career-progress-track" role="progressbar" aria-label="${careerName} career topics completed" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${count}" aria-valuetext="${percent}% complete">
                        <span data-career-progress-fill style="width:${percent}%"></span>
                    </div>
                    <p class="career-progress-count" data-career-progress-count>${count} of ${total} topics completed</p>
                </article>
                <article class="career-progress-card career-roadmap">
                    <div class="career-progress-card-heading"><div><span class="card-meta">Learning roadmap</span><h2>Topics to complete</h2></div><button class="button-secondary career-reset-button" type="button" data-career-reset>Reset progress</button></div>
                    <ul class="career-topic-list">${checklist}</ul>
                    <p class="status-message career-progress-status" data-career-status role="status" aria-live="polite"></p>
                </article>
            </section>`, "Career Progress");
    }

    function careerTopicId(topic) {
        return topic.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    }

    function readCareerProgress(career) {
        const key = `mbu_career_progress_${career}`;
        const previousError = storageError;
        const saved = readStorage(key, null);
        const topics = careerRoadmaps[career];
        const validTopics = new Set(topics.map(careerTopicId));
        if (storageError !== previousError) {
            return { completed: new Set(), started: true };
        }

        if (saved && !Array.isArray(saved) && typeof saved === "object" &&
            Array.isArray(saved.completed) && typeof saved.started === "boolean") {
            return {
                completed: new Set(saved.completed.filter((id) => validTopics.has(id))),
                started: saved.started
            };
        }

        if (Array.isArray(saved)) {
            return {
                completed: new Set(saved.filter((id) => validTopics.has(id))),
                started: true
            };
        }

        if (saved === null) {
            const initialState = {
                completed: new Set(careerDefaults[career].completed),
                started: false
            };
            const savedInitialState = {
                version: 1,
                completed: Array.from(initialState.completed),
                started: false
            };
            if (!writeStorage(key, savedInitialState)) {
                storageError = `Default ${career === "cloud" ? "Cloud Computing" : "Data Science"} progress could not be saved in this browser.`;
            }
            return initialState;
        }

        storageError = `Saved ${career === "cloud" ? "Cloud Computing" : "Data Science"} progress has an invalid format and was not changed.`;
        console.error(`Saved career progress for "${career}" has an invalid format.`);
        return { completed: new Set(), started: true };
    }

    function careerProgressPercent(career, state) {
        return state.started
            ? Math.round((state.completed.size / careerRoadmaps[career].length) * 100)
            : careerDefaults[career].percent;
    }

    function careerProgressSummary() {
        const topics = careerRoadmaps[area];
        const careerName = area === "cloud" ? "Cloud Computing" : "Data Science";
        const state = readCareerProgress(area);
        const completed = state.completed;
        const percent = careerProgressPercent(area, state);
        const remaining = topics.length - completed.size;
        const completedAngle = (Math.PI * 2 * percent) / 100;
        const chartStart = -Math.PI / 2;
        return `<section class="career-home-progress" data-career="${area}" aria-label="${careerName} career progress">
            <div class="career-home-progress-heading">
                <div><span class="card-meta">Career preparation</span><h2>${careerName} progress</h2></div>
            </div>
            <div class="career-home-progress-chart">
                <svg class="career-home-pie-chart" viewBox="0 0 140 140" role="img" aria-labelledby="career-home-chart-title-${area} career-home-chart-description-${area}">
                    <title id="career-home-chart-title-${area}">${careerName} career progress</title>
                    <desc id="career-home-chart-description-${area}">${percent}% complete. ${completed.size} of ${topics.length} topics completed; ${remaining} remaining.</desc>
                    <path class="career-chart-remaining" d="${pieWedgePath(70, 70, 60, chartStart + completedAngle, Math.PI * 2 - completedAngle)}"></path>
                    <path class="career-chart-completed" d="${pieWedgePath(70, 70, 60, chartStart, completedAngle)}"></path>
                    <text class="career-chart-percent" x="70" y="76" text-anchor="middle">${percent}%</text>
                </svg>
                <div class="career-home-progress-legend">
                    <p><span class="career-legend-dot completed"></span><span>Completed topics</span><strong>${completed.size}</strong></p>
                    <p><span class="career-legend-dot"></span><span>Remaining topics</span><strong>${remaining}</strong></p>
                    <p class="career-total-topics">Total topics <strong>${topics.length}</strong></p>
                </div>
            </div>
            <a href="${careerPageHref(area)}">View Career Progress <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        </section>`;
    }

    function careerPageHref(career) {
        return career === "cloud" ? "/cloud-computing/career/" : "/data-science/career/";
    }

    function careerResource(id) {
        if (id === "site-reliability-engineer") return "https://sre.google/books/";
        if (id === "cloud-security-engineer") return "https://cloud.google.com/security/best-practices";
        if (id === "devops-engineer") return "https://learn.microsoft.com/en-us/devops/";
        if (id === "cloud-support-engineer") return "https://docs.aws.amazon.com/";
        if (id === "cloud-architect") return "https://aws.amazon.com/architecture/";
        if (id === "cloud-administrator") return "https://learn.microsoft.com/azure/";
        return "https://aws.amazon.com/getting-started/";
    }

    function externalCard(url, title, description, icon) {
        return `<a class="card" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><span class="card-icon"><i class="fa-solid ${escapeHtml(icon)}"></i></span><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p><span class="card-link">Open site <i class="fa-solid fa-arrow-up-right-from-square"></i></span></a>`;
    }

    function render() {
        const renderers = {
            home: homePage,
            semesters: semesterPage,
            semester: semesterPage,
            subjects: subjectList,
            subject: subjectPage,
            modules: moduleList,
            module: modulePage,
            notes: notesPage,
            youtube: youtubePage,
            laboratory: labPage,
            assignments: assignmentsPage,
            attendance: attendancePage,
            calculator: calculatorPage,
            search: searchPage,
            "student-profile": profilePage,
            "faculty-profile": profilePage,
            about: aboutPage,
            contact: contactPage,
            resources: resourcesPage,
            tools: toolsPage,
            hackathons: hackathonsPage,
            projects: projectList,
            project: projectList,
            internships: internshipsPage,
            skills: area === "cloud" ? skillsPage : dataScienceSkillsPage,
            skill: skillsPage,
            learn: learnPage,
            careers: careersPage,
            career: careersPage,
            "career-progress": careerProgressPage
        };
        const renderer = renderers[page] || homePage;
        app.innerHTML = renderer();
        const progressContainers = app.querySelectorAll("[data-knowledge-progress]");
        if (window.mbuKnowledgeProgress) {
            progressContainers.forEach(window.mbuKnowledgeProgress.render);
        } else {
            progressContainers.forEach((container) => {
                container.textContent = "Knowledge self-ratings are unavailable.";
            });
        }
        const siteName = area === "cloud" ? "Cloud Computing" : "Data Science Digital Library";
        const visibleTitle = app.querySelector("main h1");
        const titleText = visibleTitle ? visibleTitle.textContent.trim() : pageNames[page] || "Home";
        document.title = titleText === siteName ? `${siteName} | Karishma Digital Library` : `${titleText} | ${siteName} | Karishma Digital Library`;
        bindEvents();
    }

    function bindEvents() {
        const menuButton = document.querySelector(".mobile-menu-button");
        const nav = document.getElementById("primary-nav");
        if (menuButton && nav) {
            menuButton.addEventListener("click", () => {
                const expanded = menuButton.getAttribute("aria-expanded") === "true";
                menuButton.setAttribute("aria-expanded", String(!expanded));
                nav.classList.toggle("is-open", !expanded);
            });
        }
        const attendanceForm = document.getElementById("attendance-form");
        if (attendanceForm) attendanceForm.addEventListener("submit", saveAttendance);
        document.querySelectorAll(".remove-attendance").forEach((button) => button.addEventListener("click", removeAttendance));
        const profileForm = document.getElementById("profile-form");
        if (profileForm) profileForm.addEventListener("submit", saveProfile);
        const searchForm = document.getElementById("search-form");
        if (searchForm) searchForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const term = new FormData(searchForm).get("q").toString().trim();
            window.location.href = currentHref("search", term ? { q: term } : {});
        });
        const addCourse = document.getElementById("add-course");
        if (addCourse) addCourse.addEventListener("click", () => {
            const rows = document.getElementById("course-rows");
            const index = rows.querySelectorAll(".calculator-row").length + 1;
            const options = [["A+", 10], ["A", 9], ["B", 8], ["C", 7], ["D", 6], ["E", 5], ["F", 0]].map(([grade, points]) => `<option value="${points}">${grade} (${points})</option>`).join("");
            rows.insertAdjacentHTML("beforeend", courseRow(index, options));
        });
        document.querySelectorAll(".remove-row").forEach((button) => button.addEventListener("click", () => {
            const rows = document.querySelectorAll(".calculator-row");
            if (rows.length > 1) button.closest(".calculator-row").remove();
        }));
        const calculate = document.getElementById("calculate-result");
        if (calculate) calculate.addEventListener("click", calculateGrades);
        const checklist = document.querySelector(".skill-checklist");
        if (checklist && area === "data-science") {
            checklist.querySelectorAll(".skill-checklist-input").forEach((input) => {
                input.addEventListener("change", updateDataScienceSkills);
            });
        }
        const careerTracker = document.getElementById("career-progress-tracker");
        if (careerTracker) {
            careerTracker.querySelectorAll(".career-topic-input").forEach((input) => {
                input.addEventListener("change", () => updateCareerProgress(careerTracker));
            });
            careerTracker.querySelector("[data-career-reset]").addEventListener("click", () => resetCareerProgress(careerTracker));
        }
        window.addEventListener("storage", (event) => {
            if (event.key === `mbu_career_progress_${area}`) window.location.reload();
        });
        window.addEventListener("pageshow", (event) => {
            if (event.persisted && document.querySelector(".career-home-progress")) window.location.reload();
        });
    }

    function updateCareerProgress(tracker) {
        const career = tracker.dataset.career;
        const topics = careerRoadmaps[career];
        const completed = Array.from(tracker.querySelectorAll(".career-topic-input:checked"), (input) => input.value);
        const status = tracker.querySelector("[data-career-status]");
        if (!writeStorage(tracker.dataset.storageKey, { version: 1, completed: completed, started: true })) {
            status.textContent = "Progress could not be saved in this browser.";
            return;
        }
        renderCareerProgress(tracker, topics, completed.length);
        status.textContent = "Progress saved in this browser.";
    }

    function resetCareerProgress(tracker) {
        const career = tracker.dataset.career;
        const careerName = career === "cloud" ? "Cloud Computing" : "Data Science";
        if (!window.confirm(`Reset all ${careerName} career progress?`)) return;
        if (!writeStorage(tracker.dataset.storageKey, { version: 1, completed: [], started: true })) {
            tracker.querySelector("[data-career-status]").textContent = "Progress could not be reset in this browser.";
            return;
        }
        tracker.querySelectorAll(".career-topic-input").forEach((input) => { input.checked = false; });
        renderCareerProgress(tracker, careerRoadmaps[career], 0);
        tracker.querySelector("[data-career-status]").textContent = "Progress reset.";
    }

    function pieWedgePath(centerX, centerY, radius, startAngle, sweepAngle) {
        const fullCircle = Math.PI * 2;
        if (sweepAngle <= 0) return `M ${centerX} ${centerY} Z`;
        if (sweepAngle >= fullCircle - 0.0001) {
            return `M ${centerX - radius} ${centerY} A ${radius} ${radius} 0 1 0 ${centerX + radius} ${centerY} A ${radius} ${radius} 0 1 0 ${centerX - radius} ${centerY} Z`;
        }
        const startX = centerX + radius * Math.cos(startAngle);
        const startY = centerY + radius * Math.sin(startAngle);
        const endAngle = startAngle + sweepAngle;
        const endX = centerX + radius * Math.cos(endAngle);
        const endY = centerY + radius * Math.sin(endAngle);
        const largeArc = sweepAngle > Math.PI ? 1 : 0;
        return `M ${centerX} ${centerY} L ${startX} ${startY} A ${radius} ${radius} 0 ${largeArc} 1 ${endX} ${endY} Z`;
    }

    function renderCareerProgress(tracker, topics, completedCount) {
        const total = topics.length;
        const remaining = total - completedCount;
        const percent = Math.round((completedCount / total) * 100);
        const completedAngle = (Math.PI * 2 * completedCount) / total;
        const chartStart = -Math.PI / 2;
        tracker.querySelector("[data-career-percent]").textContent = `${percent}%`;
        tracker.querySelector("[data-career-chart-percent]").textContent = `${percent}%`;
        tracker.querySelector("[data-career-completed]").textContent = String(completedCount);
        tracker.querySelector("[data-career-remaining]").textContent = String(remaining);
        tracker.querySelector("[data-career-total]").textContent = String(total);
        tracker.querySelector("[data-career-progress-count]").textContent = `${completedCount} of ${total} topics completed`;
        tracker.querySelector("[data-career-progress-fill]").style.width = `${percent}%`;
        tracker.querySelector(".career-progress-track").setAttribute("aria-valuenow", String(completedCount));
        tracker.querySelector(".career-progress-track").setAttribute("aria-valuetext", `${percent}% complete`);
        tracker.querySelector("[data-career-chart-completed]").setAttribute("d", pieWedgePath(70, 70, 60, chartStart, completedAngle));
        tracker.querySelector("[data-career-chart-remaining]").setAttribute("d", pieWedgePath(70, 70, 60, chartStart + completedAngle, Math.PI * 2 - completedAngle));
        tracker.querySelector("#career-chart-description").textContent = `${completedCount} of ${total} topics completed; ${remaining} remaining.`;
        tracker.querySelectorAll(".career-topic-item").forEach((item) => {
            item.classList.toggle("is-complete", item.querySelector(".career-topic-input").checked);
        });
    }

    function updateDataScienceSkills() {
        const completed = Array.from(document.querySelectorAll(".skill-checklist-input:checked"), (input) => input.value);
        const status = document.getElementById("form-status");
        if (!writeStorage("mbu_ds_skill_progress", completed)) return;
        const percent = Math.round((completed.length / dataScienceSkills.length) * 100);
        document.querySelectorAll(".skill-checklist-item").forEach((item) => {
            const checkbox = item.querySelector(".skill-checklist-input");
            const icon = item.querySelector(".skill-checklist-indicator i");
            const label = item.querySelector(".skill-checklist-status");
            const isComplete = checkbox.checked;
            item.classList.toggle("is-complete", isComplete);
            item.classList.toggle("is-incomplete", !isComplete);
            icon.className = `fa-solid ${isComplete ? "fa-circle-check" : "fa-circle-xmark"}`;
            label.textContent = isComplete ? "Completed" : "Not completed";
        });
        document.getElementById("skill-progress-count").textContent = `${completed.length} of ${dataScienceSkills.length} skills completed`;
        document.getElementById("skill-progress-percent").textContent = `${percent}%`;
        document.getElementById("skill-progress-fill").style.width = `${percent}%`;
        document.querySelector(".skill-checklist-meter").setAttribute("aria-valuenow", String(completed.length));
        if (status) status.textContent = "Progress saved in this browser.";
    }

    function saveAttendance(event) {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const subject = String(data.get("subject") || "").trim();
        const date = String(data.get("date") || "");
        const status = String(data.get("status") || "");
        if (!subject || !date || !["Present", "Absent"].includes(status)) return;
        const records = readStorage("mbu_attendance_records", []);
        const next = Array.isArray(records) ? records.slice() : [];
        next.push({ subject, date, status });
        if (writeStorage("mbu_attendance_records", next)) {
            window.location.reload();
        }
    }

    function removeAttendance(event) {
        const index = Number(event.currentTarget.dataset.index);
        const records = readStorage("mbu_attendance_records", []);
        if (!Array.isArray(records) || !Number.isInteger(index) || index < 0 || index >= records.length) return;
        records.splice(index, 1);
        if (writeStorage("mbu_attendance_records", records)) window.location.reload();
    }

    function saveProfile(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const previous = readStorage("mbu_profile", {});
        const profile = Object.assign({}, previous && typeof previous === "object" ? previous : {});
        ["name", "roll", "email", "program", "department", "degree", "branch", "specialization"].forEach((key) => {
            profile[key] = String(form.get(key) || "").trim();
        });
        if (writeStorage("mbu_profile", profile)) {
            const status = document.getElementById("form-status");
            if (status) status.textContent = "Profile saved in this browser.";
        }
    }

    function calculateGrades() {
        const result = document.getElementById("calculator-result");
        const rows = Array.from(document.querySelectorAll(".calculator-row"));
        let totalCredits = 0;
        let weightedPoints = 0;
        for (const row of rows) {
            const credits = Number(row.querySelector(".course-credit").value);
            const points = Number(row.querySelector(".course-grade").value);
            if (!Number.isFinite(credits) || credits <= 0 || !Number.isFinite(points) || points < 0 || points > 10) {
                result.hidden = false;
                result.textContent = "Enter a valid credit value greater than zero for every course.";
                return;
            }
            totalCredits += credits;
            weightedPoints += credits * points;
        }
        if (!totalCredits) {
            result.hidden = false;
            result.textContent = "Enter credits for at least one course.";
            return;
        }
        const sgpa = weightedPoints / totalCredits;
        const previous = document.getElementById("previous-cgpa").value;
        const completedCredits = Number(document.getElementById("completed-credits").value);
        let output = `Estimated SGPA: ${sgpa.toFixed(2)}`;
        if (previous !== "") {
            const previousCgpa = Number(previous);
            if (!Number.isFinite(previousCgpa) || previousCgpa < 0 || previousCgpa > 10 || !Number.isFinite(completedCredits) || completedCredits <= 0) {
                result.hidden = false;
                result.textContent = "Enter a previous CGPA from 0 to 10 and the completed credits to estimate CGPA.";
                return;
            }
            const cgpa = ((previousCgpa * completedCredits) + weightedPoints) / (completedCredits + totalCredits);
            output += ` · Estimated CGPA: ${cgpa.toFixed(2)}`;
        }
        result.hidden = false;
        result.textContent = output;
    }

    render();
})();
