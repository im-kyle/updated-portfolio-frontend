import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap, FaAward } from "react-icons/fa";

const experienceData = [
  {
    type: "job",
    title: "Software Engineering Consultant",
    company: "Oteemo Inc.",
    start: "Mar 2023",
    end: "Oct 2025",
    description: [
      "Microservices transition lead: refactored JS monolith into Golang microservices for scalability & fault isolation.",
      "Implemented hexagonal architecture for technology-agnostic communication between VAT backend services & external sources.",
      "Redesigned frontend: migrated Bootstrap to Material UI, created custom global theme, consolidated SCSS styles.",
      "Collaborated with DevSecOps teams to deliver container security info for 1600+ hardened images.",
    ],
  },
  {
    type: "job",
    title: "Lead Software Engineer / Z-Prefix Coded Position",
    company: "U.S. Space Force - Supra Coder (Approx. 100 Members)",
    start: "Feb 2021",
    end: "Sep 2023",
    description: [
      "Provided high-level assistance in frontend/backend development using Agile practices.",
      "Transformed React app styling from Tailwind to Material UI with reusable dynamic components.",
      "Collaborated with designers, managers, and developers to define scopes and manage resources.",
    ],
  },
  {
    type: "job",
    title: "Cybersecurity Supervisor",
    company: "U.S. Space Force - 65th Cyber Squadron",
    start: "Oct 2020",
    end: "Feb 2021",
    description: [
      "Led Vulnerability Management Team to enforce cybersecurity policies and security controls.",
      "Managed Log4J vulnerability mitigation for 2,500+ secure info systems.",
      "Developed DoD-compliant information security architecture for enterprise IT.",
    ],
  },
  {
    type: "job",
    title: "Knowledge Management Supervisor",
    company: "U.S. Air Force - 30th Communications Squadron",
    start: "Feb 2018",
    end: "Feb 2021",
    description: [
      "Managed flow, lifecycle, and disposal of communications and information.",
      "Created SharePoint sites, trained POCs, and ensured federal website accessibility compliance.",
      "Managed 120 base publications and thousands of official government records across 40+ units.",
    ],
  },
  {
    type: "job",
    title: "Teacher's Assistant & Summer Camp Counselor",
    company: "The Gift of Kids (Private Pre-school/Kindergarten)",
    start: "2014",
    end: "2017",
    description: [
      "Assisted in classroom management and learning activities for preschool/kindergarten students.",
      "Supported summer camp programs, organizing activities and supervising children.",
    ],
  },
];

const educationData = [
  {
    type: "education",
    title: "B.S. Software Development",
    institution: "Western Governor's University",
    start: "Jul 2022",
    end: "Present",
  },
  {
    type: "education",
    title: "Software Engineering Bootcamp",
    institution: "Galvanize",
    start: "Feb 2021",
    end: "Jun 2021",
  },
  {
    type: "education",
    title: "Security+ (SY-601)",
    institution: "CompTIA",
    start: "Jan 2018",
    end: "Present",
  },
  {
    type: "education",
    title: "ITIL Foundation",
    institution: "PeopleCert",
    start: "Sep 2021",
    end: "Present",
  },
  {
    type: "education",
    title: "Certified DevSecOps Practitioner",
    institution: "Practical DevSecOps",
    start: "Mar 2023",
    end: "Present",
  },
];

const notableAwards = [
  "Early Promotion: 'Below-the-Zone' (BTZ) — awarded to only the top 1% of eligible applicants.",
  "2x Air Force Achievement Medals",
  "Airman of the Year (2019)",
  "4x Airman of the Quarter",
];

const TimelineItem = ({ item }: { item: any }) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="mb-12 relative bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md"
  >
    <div className="absolute left-[-1.25rem] top-6">
      {item.type === "job" ? (
        <FaBriefcase className="text-blue-500 w-6 h-6" />
      ) : (
        <FaGraduationCap className="text-green-500 w-6 h-6" />
      )}
    </div>
    <div className="ml-8">
      <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.title}</h3>
      <p className="text-sm italic text-gray-700 dark:text-gray-300">
        {item.company || item.institution} | {item.start} - {item.end}
      </p>
      {item.description && (
        <ul className="mt-2 list-disc list-inside text-gray-800 dark:text-gray-200 leading-relaxed space-y-1">
          {item.description.map((desc: string, idx: number) => (
            <li key={idx}>{desc}</li>
          ))}
        </ul>
      )}
    </div>
  </motion.div>
);

export default function CareerPage() {
  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white py-20">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-16">Career Journey</h1>

        <div className="relative border-l-2 border-gray-400 dark:border-gray-600 pl-8">
          {/* Experience */}
          <h2 className="text-3xl font-bold mb-8">Experience</h2>
          {experienceData.map((item) => (
            <TimelineItem key={item.title} item={item} />
          ))}

          {/* Education */}
          <h2 className="text-3xl font-bold mt-16 mb-8">Education & Certifications</h2>
          {educationData.map((item) => (
            <TimelineItem key={item.title} item={item} />
          ))}

          {/* Notable Awards */}
          <h2 className="text-3xl font-bold mt-16 mb-8 flex items-center space-x-3">
            <FaAward className="w-6 h-6 text-yellow-500" />
            <span>Notable Accomplishments & Awards</span>
          </h2>
          <ul className="list-disc list-inside ml-8 space-y-2">
            {notableAwards.map((award, idx) => (
              <li key={idx}>{award}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
