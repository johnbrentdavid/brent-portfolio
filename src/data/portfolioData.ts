import type { PortfolioData } from '../types';

export const portfolioData: PortfolioData = {
    name: "Brent David",
    title: "AI Engineer",
    aboutMe: "Solutions-driven Software Engineer with hands-on experience in developing and integrating solutions specializing in Workforce Management. Expertise in test automation, CI/CD pipeline integration, and API development across multiple platforms. Skilled in collaborating with cross-functional teams to deliver high-quality software, ensuring efficient workflows, and streamlining testing processes.",
    socials: [
        {
            platform: "LinkedIn",
            url: "https://www.linkedin.com/in/john-brent-david/",
            icon: "FaLinkedin"
        },
        {
            platform: "GitHub",
            url: "https://github.com/johnbrentdavid",
            icon: "FaGithub"
        },
        {
            platform: "Email",
            url: "mailto:johnbrent725@gmail.com",
            icon: "FaEnvelope"
        }
    ],
    experience: [
        {
            id: "exp-1",
            title: "AI Developer",
            company: "SpinifexIT Philippines",
            dateRange: "Feb 2025 - Present",
            description: [
                "Design Serverless Architecture for GenAI using AWS services such as/but not limited to Bedrock, SageMaker, Lambda, S3, DynamoDB, OpenSearch, and API Gateway.",
                "Create chatbot proof of concepts working closely with two product CTOs, with products related to SAP HCM to develop a data-driven chatbot to automate repetitive task and guide users in using the applications.",
                "Develop a deployable version of created proof of concepts using the designed architecture in AWS service.",
                "Write architecture, implementation, and technical documentation for the developed chatbot application.",
                "Collaborated with multiple teams: Development, DevOps, Quality Assurance, Sales, Technical Consulting, and Writing team."
            ]
        },
        {
            id: "exp-2",
            title: "Software Engineer | Software Development Engineer in Test",
            company: "Concentrix Global",
            dateRange: "Nov 2023 - Nov 2024",
            description: [
                "Backend development for Workforce Management, and e-SAT modules using Angular and .NET framework.",
                "Utilizes Azure OpenAI to create new solutions that integrates with relational databases (MySQL), non-relational databases (MongoDB), and Application Programming Interfaces in .NET.",
                "Created new API endpoints that cater to Generative AI related usage specifically written in .NET.",
                "Part of the SDET team that spearheaded writing test automation scripts using Playwright in Typescript.",
                "Worked on Gitlab CI/CD pipelines that integrates Gitlab pipeline to Atlassian Jira and the integration of XRAY test management in Jira."
            ]
        }
    ],
    certificates: [
        {
            id: "cert-linkedin-1",
            name: "AWS Certified AI Practitioner",
            provider: "Amazon Web Services (AWS)",
            year: "2025",
            location: "Online",
            techStack: ["AWS", "AI"]
        },
        {
            id: "cert-linkedin-2",
            name: "AWS Partner: Generative AI Essentials - Training Badge",
            provider: "Amazon Web Services (AWS)",
            year: "2025",
            location: "Online",
            techStack: ["AWS", "Generative AI"]
        },
        {
            id: "cert-linkedin-3",
            name: "AWS Partner: Generative AI Technical - Training Badge",
            provider: "Amazon Web Services (AWS)",
            year: "2025",
            location: "Online",
            techStack: ["AWS", "Generative AI"]
        },
        {
            id: "cert-linkedin-4",
            name: "AWS Cloud Quest: Cloud Practitioner",
            provider: "Amazon Web Services (AWS)",
            year: "2025",
            location: "Online",
            techStack: ["AWS", "Cloud"]
        },
        {
            id: "cert-linkedin-5",
            name: "DOST-SEI Scholars Leadership Camp 2023",
            provider: "Department of Science and Technology",
            year: "2023",
            location: "Philippines",
            techStack: ["Leadership"]
        },
        {
            id: "cert-linkedin-6",
            name: "Introduction to Game Design",
            provider: "California Institute of the Arts",
            year: "2022",
            location: "Online",
            techStack: ["Game Design"]
        },
        {
            id: "cert-linkedin-7",
            name: "Game Theory with Python",
            provider: "Coursera",
            year: "2022",
            location: "Online",
            techStack: ["Python", "Game Theory"]
        },
        {
            id: "cert-linkedin-8",
            name: "Mathematics for Machine Learning Specialization",
            provider: "Imperial College London",
            year: "2022",
            location: "Online",
            techStack: ["Machine Learning", "Math"]
        },
        {
            id: "cert-linkedin-9",
            name: "Problem Solving, Python Programming, and Video Games",
            provider: "University of Alberta",
            year: "2022",
            location: "Online",
            techStack: ["Python", "Game Dev"]
        },
        {
            id: "cert-linkedin-10",
            name: "Introduction to Calculus",
            provider: "University of Sydney",
            year: "2021",
            location: "Online",
            techStack: ["Calculus"]
        },
        {
            id: "cert-linkedin-11",
            name: "1st Place C Programming Competition",
            provider: "Integrated Southern Tagalog Association of Information Technology Educators",
            year: "2021",
            location: "Philippines",
            techStack: ["C"]
        },
        {
            id: "cert-linkedin-12",
            name: "Eagle Scout Rank",
            provider: "Boy Scouts of the Philippines",
            year: "2017",
            location: "Philippines",
            techStack: ["Leadership", "Scouting"]
        },
        {
            id: "cert-linkedin-13",
            name: "World Scout Environment Badge",
            provider: "WOSM",
            year: "2017",
            location: "Philippines",
            techStack: ["Environment", "Scouting"]
        }
    ],
    education: [
        {
            id: "edu-1",
            university: "Lyceum of the Philippines University",
            degree: "BS in Computer Science",
            dateRange: "2020-2024",
            honors: ["Cum Laude", "DOST Scholar", "Best Research Presenter"],
            activities: ["Organization President | Advisor"]
        }
    ],
    events: [
        {
            id: "event-1",
            name: "GDG Cloud Manila DevFest 2025",
            date: "2025",
            location: "Manila, Philippines"
        }
    ],
    contact: {
        email: "johnbrent725@gmail.com",
        phone: ["(+63) 967 551 1539", "(+49) 15756105944"],
        linkedin: "linkedin.com/in/john-brent-david"
    },
    techHighlights: [
        {
            category: "AI",
            skills: ["OpenAI", "Anthropic", "SAP AI"]
        },
        {
            category: "Frameworks",
            skills: ["Angular", "Flask", "FastAPI", ".NET Core"]
        },
        {
            category: "Cloud",
            skills: ["AWS", "GCP"]
        },
        {
            category: "DB",
            skills: ["MySQL", "MongoDB", "OpenSearch"]
        },
        {
            category: "Others",
            skills: ["CI/CD", "RAG", "MCP"]
        }
    ]
};
