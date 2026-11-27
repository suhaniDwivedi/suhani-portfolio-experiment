
import { motion } from "motion/react";

function Experience() {
  return (
    <section
      id="experience"
      className="bg-gray-950 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 font-medium tracking-widest text-purple-400">
            MY PROFESSIONAL JOURNEY
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Work <span className="text-purple-400">Experience</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-purple-500" />
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl border border-white/10 bg-white/5 p-8 md:p-10"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row">

            <div>
              <p className="mb-3 inline-block rounded-full bg-purple-500/10 px-4 py-2 text-sm text-purple-400">
                Internship
              </p>

              <h3 className="text-2xl font-bold text-white md:text-3xl">
                Software Engineer Intern
              </h3>

              <p className="mt-2 text-lg font-medium text-purple-400">
                Yuvro Software Private Limited
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Hyderabad, India · Remote
              </p>
            </div>

            <div className="text-sm text-gray-400 md:text-right">
              May 2026 – November 2026
            </div>

          </div>

          <div className="my-8 h-px bg-white/10" />

          <h4 className="mb-5 text-lg font-semibold text-white">
            Key Contributions
          </h4>

          <ul className="space-y-4 text-gray-400">

            <li className="flex gap-3 leading-7">
              <span className="text-purple-400">✦</span>
              Developed full-stack features using React, TypeScript,
              Tailwind CSS, Django and PostgreSQL.
            </li>

            <li className="flex gap-3 leading-7">
              <span className="text-purple-400">✦</span>
              Worked on Yuvro Code and YuvroLabs platform features.
            </li>

            <li className="flex gap-3 leading-7">
              <span className="text-purple-400">✦</span>
              Built and integrated REST APIs for application functionality.
            </li>

            <li className="flex gap-3 leading-7">
              <span className="text-purple-400">✦</span>
              Worked with JWT authentication and role-based access control.
            </li>

          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Django",
              "PostgreSQL",
              "REST APIs",
              "JWT",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-300"
              >
                {tech}
              </span>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
