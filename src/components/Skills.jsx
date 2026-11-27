
import { motion } from "motion/react";

function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      skills: ["Java", "Python", "JavaScript"],
    },
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      skills: ["Django", "REST APIs"],
    },
    {
      title: "Databases",
      skills: ["MySQL", "PostgreSQL"],
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "Docker", "VS Code"],
    },
  ];

  return (
    <section id="skills" className="bg-gray-950 px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 font-medium tracking-widest text-purple-400">
            WHAT I WORK WITH
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            My <span className="text-purple-400">Skills</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-purple-500" />
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-2 hover:border-purple-400/50"
            >
              <h3 className="mb-6 text-xl font-semibold text-white">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300"
                  >
                    {skill}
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

export default Skills;
