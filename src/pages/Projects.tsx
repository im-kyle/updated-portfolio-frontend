import { FaGithub } from "react-icons/fa";
import { useEffect, useState } from "react";
import {getProjects} from "../api";

interface Project {
  title: string;
  description: string;
  tech: string[];
  github: string;
}

const projectsData: Project[] = [
  {
    title: "DECON+",
    description:
      "Scheduling application used by the USSF's Laser Clearing House (LCH) for satellite-avoidance scheduling of astronomical laser guide stars (LGS).",
    tech: ["TypeScript", "React", "Material UI", "Express", "MongoDB"],
    github: "#", // confidential
  },
  {
    title: "COMET",
    description:
      "Crew scheduling application adopted by multiple USSF Deltas for operational crew management.",
    tech: ["TypeScript", "React", "MaterialUI", "Express", "MongoDB"],
    github: "#", // confidential
  },
  {
    title: "VAT",
    description:
      "Platform One Iron Bank’s centralized system for tracking, reviewing, and justifying CVEs across all DoD-approved hardened container images.",
    tech: ["Golang", "TypeScript", "React", "Docker", "MariaDB/MySQL", "Vitest"],
    github: "#", // confidential
  },
  {
    title: "ASAT - School Project",
    description:
      "An awards tracking system designed for Air and Space professionals serving in the U.S. Air Force & U.S. Space Force.",
    tech: ["JavaScript", "React", "Express", "PostgreSQL", "Jest"],
    github: "https://github.com/im-kyle/rebels-asats-capstone",
  },
  {
    title: "PokeCard - School Project",
    description:
      "A simple frontend application that leverages the Pokemon API to allow users to generate any existing Pokemon Card.",
    tech: ["JavaScript", "React", "REST APIs"],
    github: "https://github.com/im-kyle/react-poke-card",
  },
  {
    title: "Star Wars Router - School Project",
    description:
      "A simple frontend application that leverages the Star Wars API to allow users to search any Star Wars related topic.",
    tech: ["HTML", "CSS", "REST APIs"],
    github: "https://github.com/im-kyle/star-wars-router",
  },
];

export default function ProjectsPage() {
  // useState hook to hold project data served from backend
  const [projects, setProjects] = useState<Project[]>([]);

  // useEffect hook to execute API call upon component mounting
  useEffect(() => {
    getProjects().then(setProjects).catch(console.error);
  }, [])

  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white py-20">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-16">Projects</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          { /*map projects data into JSX components */ }
          <div>
            {projects.map(p => (
              <div key={p.title}>
                <h2>{p.title}</h2>
                <p>{p.description}</p>
                <ul>
                  {p.tech.map(tech => <li key={tech}>{tech}</li>)}
                </ul>
              </div>
            ))}
          </div>

          {projectsData.map((project, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((techItem, techIdx) => (
                    <span
                      key={techIdx}
                      className="bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 text-xs font-semibold px-2 py-1 rounded-full"
                    >
                      {techItem}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-4">
                {project.github === "#" ? (
                  <span className="text-xs text-gray-500 italic">Confidential — No Public Repository</span>
                ) : (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-blue-500 transition-colors"
                  >
                    <FaGithub/> View Code
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
