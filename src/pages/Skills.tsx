import { FaReact, FaDatabase, FaCloud, FaTools } from "react-icons/fa";

const skillsData = [
  {
    category: "Frontend",
    icon: <FaReact className="text-blue-600 w-10 h-10" />,
    skills: [
      "Vite",
      "React",
      "Material UI",
      "Tailwind",
      "Bootstrap",
      "HTML & CSS",
      "UI/UX Design",
      "Responsive Design",
      "Accessibility",
      "Vitest",
      "Jest"
    ],
  },
  {
    category: "Backend / Languages",
    icon: <FaDatabase className="text-blue-600 w-10 h-10" />,
    skills: [
      "Golang",
      "JavaScript",
      "TypeScript",
      "Python",
      "Microservices",
      "System Design",
      "Software Architecture",
      "TDD",
      "CI/CD",
      "MySQL",
      "MariaDB",
      "PostgreSQL",
      "MongoDB",
      "REST APIs",
      "Authentication & Authorization"
    ],
  },
  {
    category: "DevOps / Security",
    icon: <FaCloud className="text-blue-600 w-10 h-10" />,
    skills: [
      "DevSecOps",
      "Containerization (Docker/Kubernetes)",
      "Vulnerability Management",
      "Logging & Monitoring",
      "Security Compliance & Standards"
    ],
  },
  {
    category: "Collaboration / Tools",
    icon: <FaTools className="text-blue-600 w-10 h-10" />,
    skills: [
      "Git, GitHub, GitLab",
      "Agile / Scrum Methodologies",
      "Technical Leadership",
      "Documentation",
      "Code Reviews & Mentoring",
      "Process Improvement & Optimization",
      "Technical Interviews",
      "Slack, Mattermost",
      "Microsoft Suite"
    ],
  },
];

export default function SkillsPage() {
  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white py-20">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-16">Technical Expertise</h1>
        <p className="text-center text-lg mb-20 max-w-2xl mx-auto">
          A detailed overview of my skills across frontend, backend, DevOps, and collaboration
        </p>

        <div className="space-y-20">
          {skillsData.map((section) => (
            <div key={section.category}>
              {/* Section Header */}
              <div className="flex items-center space-x-4 mb-8">
                <div className="bg-blue-100 dark:bg-blue-800 p-3 rounded-full">{section.icon}</div>
                <h2 className="text-4xl font-extrabold">{section.category}</h2>
              </div>

              {/* Skill Pills */}
              <div className="flex flex-wrap gap-4 justify-start">
                {section.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="bg-blue-600 dark:bg-blue-700 text-white px-5 py-3 rounded-full font-semibold shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}