
import { motion } from "motion/react";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "RecruitAI",
      category: "AI-Powered Recruitment Platform",
      description:
        "An agent-driven recruitment platform that automates the candidate journey using AI agents, interview workflows and candidate state transitions.",
      contribution:
        "Worked on interview orchestration, interview readiness checks, adaptive AI voice interviews, scheduling and transcript generation.",
      technologies: [
        "React",
        "TypeScript",
        "Django",
        "Python",
        "AI Agents",
        "REST APIs",
      ],
      achievement: "GDG Hyderabad · 36-Hour Hackathon",
    },
    {
      number: "02",
      title: "Student Management System",
      category: "Full Stack Web Application",
      description:
        "A student management application designed to organize student information and manage records through a structured web interface.",
      contribution:
        "Learning and implementing backend functionality, database operations and application management using Django.",
      technologies: [
        "Python",
        "Django",
        "MySQL",
        "HTML",
        "CSS",
      ],
      achievement: "Personal Learning Project",
    },
  ];

  return (
    <section id="projects" className="bg-gray-950 px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 font-medium tracking-widest text-purple-400">
            WHAT I'VE BUILT
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            My <span className="text-purple-400">Projects</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-purple-500" />

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            A collection of projects where I explore technologies,
            solve problems and turn ideas into working applications.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 transition hover:-translate-y-2 hover:border-purple-400/40"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="text-4xl font-bold text-purple-400/60">
                  {project.number}
                </span>

                <span className="rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs text-purple-300">
                  {project.achievement}
                </span>
              </div>

              <p className="mb-2 text-sm font-medium text-purple-400">
                {project.category}
              </p>

              <h3 className="mb-5 text-3xl font-bold text-white">
                {project.title}
              </h3>

              <p className="mb-5 leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mb-7 rounded-xl border border-white/10 bg-gray-900/70 p-5">
                <h4 className="mb-2 font-semibold text-white">
                  My Contribution
                </h4>
                <p className="text-sm leading-7 text-gray-400">
                  {project.contribution}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-2 text-xs text-purple-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;
