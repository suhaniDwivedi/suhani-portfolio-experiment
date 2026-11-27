
import { motion } from "motion/react";

function Achievements() {
  const achievements = [
    {
      number: "01",
      title: "Microsoft AI Innovators Hub",
      role: "Volunteer",
      description:
        "Hosted and coordinated 10+ knowledge-sharing sessions, with each session reaching 200+ attendees.",
      tag: "AI Community",
    },
    {
      number: "02",
      title: "GDG Hyderabad Agentathon",
      role: "Hackathon Participant",
      description:
        "Collaborated on RecruitAI, an AI-powered recruitment platform, during a 36-hour hackathon.",
      tag: "Hackathon",
    },
    {
      number: "03",
      title: "Cyber Club",
      role: "College Volunteer",
      description:
        "Helped organize and facilitate 3+ major college events, reaching more than 500 students.",
      tag: "Community",
    },
  ];

  return (
    <section
      id="achievements"
      className="bg-gray-950 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 font-medium tracking-widest text-purple-400">
            BEYOND THE CLASSROOM
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Achievements & <span className="text-purple-400">Activities</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-purple-500" />
        </motion.div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-2 hover:border-purple-400/50"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="text-3xl font-bold text-purple-400/60">
                  {item.number}
                </span>

                <span className="rounded-full bg-purple-500/10 px-4 py-2 text-xs text-purple-300">
                  {item.tag}
                </span>
              </div>

              <h3 className="mb-2 text-xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mb-4 font-medium text-purple-400">
                {item.role}
              </p>

              <p className="leading-7 text-gray-400">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Achievements;
