import { Link } from "react-router-dom";

const featuredProjects = [
    {
        title: "DECON+",
        description: "Scheduling application used by the USSF's Laser Clearing House (LCH) for satellite-avoidance scheduling of astronomical laser guide stars (LGS)",
        link: "/projects",
    },
    {
        title: "COMET",
        description: "Crew Scheduling application adopted by multiple USSF Deltas for operational crew management",
        link: "/projects",
    },
    {
        title: "VAT",
        description: "Platform One ron Bank’s centralized system for tracking, reviewing, and justifying CVEs and security findings across all DoD-approved hardened container images",
        link: "/projects",
    },
];

export default function Home() {
    return (
        <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white">
            {/* Hero Section */}
            <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 py-32 md:py-40 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
                <h1 className="text-6xl md:text-7xl font-extrabold mb-4">Hi, I'm Kyle</h1>
                <p className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-6 max-w-2xl">
                    Full-Stack Software Engineer
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-xl">
                    I build scalable web applications and backend systems. Passionate about writing clean code, designing robust architecture, and solving complex problems.
                </p>
                <a
                    href="#contact"
                    className="px-8 py-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                >
                    Get in Touch
                </a>

              {/* Scroll Indicator */}
              <div className="absolute bottom-8 flex justify-center w-full">
                <a href="#featured-projects" className="animate-bounce">
                  <svg
                    className="w-6 h-6 text-gray-700 dark:text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </a>
              </div>
            </section>

            {/* Featured Projects */}
            <section className="px-6 py-24 max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12">Featured Projects</h2>
                <div className="grid gap-8 md:grid-cols-3">
                    {featuredProjects.map((project, idx) => (
                        <div
                            key={idx}
                            className="p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800 transform transition hover:-translate-y-2 hover:shadow-2xl"
                        >
                            <h3 className="text-2xl font-semibold mb-2">{project.title}</h3>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                            <Link
                                to={project.link}
                                className="text-blue-600 dark:text-blue-400 font-medium hover:underline"
                            >
                                View Project
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

          {/* Skills */}
          <section id="skills" className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white py-24">
            <div className="container mx-auto px-6">
              <h2 className="text-3xl font-bold mb-12 text-center">Skills</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Frontend */}
                <div className="p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800 transform transition hover:-translate-y-2 hover:shadow-2xl">
                  <h3 className="text-xl font-semibold mb-4">Frontend</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Vite", "React", "Material UI", "Tailwind", "Bootstrap", "HTML & CSS", "UI/UX Design", "Vitest", "Jest"].map((skill) => (
                      <span
                        key={skill}
                        className="bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-100 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Backend / Languages */}
                <div className="p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800 transform transition hover:-translate-y-2 hover:shadow-2xl">
                  <h3 className="text-xl font-semibold mb-4">Backend / Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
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
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-100 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* DevOps / Security */}
                <div className="p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800 transform transition hover:-translate-y-2 hover:shadow-2xl">
                  <h3 className="text-xl font-semibold mb-4">DevOps / Security</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "DevSecOps",
                      "Containerization",
                      "Vulnerability Management",
                      "Authentication & Authorization",
                      "Compliance & Security Standards",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-100 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Collaboration & Tools */}
                <div className="p-6 rounded-xl shadow-lg bg-white dark:bg-gray-800 transform transition hover:-translate-y-2 hover:shadow-2xl">
                  <h3 className="text-xl font-semibold mb-4">Collaboration & Tools</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Git, GitHub, GitLab",
                      "Agile / Scrum Methodologies",
                      "Technical Leadership",
                      "Documentation",
                      "Slack, Mattermost",
                      "Microsoft Suite",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-100 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Contact CTA */}
            <section id="contact" className="px-6 py-24 text-center">
                <h2 className="text-4xl font-bold mb-6">Let's Work Together</h2>
                <p className="mb-8 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
                    Interested in collaborating or hiring me? Reach out and let's chat!
                </p>
                <a
                    href="mailto:imkyle.dev@gmail.com"
                    className="px-8 py-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition"
                >
                    Contact Me
                </a>
            </section>
        </div>
    );
}
