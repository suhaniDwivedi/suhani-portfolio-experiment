
import { motion } from "motion/react";

function About() {
  return (
    <section
      id="about"
      className="bg-gray-950 px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="mb-3 font-medium tracking-widest text-purple-400">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            About <span className="text-purple-400">Me</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-purple-500" />
        </motion.div>

        {/* About content */}
        <div className="grid items-center gap-12 md:grid-cols-2">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8"
          >
            <h3 className="mb-5 text-2xl font-bold text-white">
              A Little About Myself
            </h3>

            <p className="mb-5 leading-8 text-gray-400">
              I'm a third-year Computer Science student at Sri Indu
              College of Engineering and Technology, passionate about
              software development and building meaningful digital products.
            </p>

            <p className="mb-5 leading-8 text-gray-400">
              I enjoy working with technologies like React, Django,
              Python, Java and databases to create practical web applications.
            </p>

            <p className="leading-8 text-gray-400">
              I've gained hands-on experience through my software
              engineering internship and hackathon projects. I'm also
              interested in exploring how Artificial Intelligence can
              improve modern web applications.
            </p>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-5"
          >
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition hover:border-purple-400/50">
              <h3 className="text-4xl font-bold text-purple-400">3rd</h3>
              <p className="mt-3 text-sm text-gray-400">
                Year B.Tech Student
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition hover:border-purple-400/50">
              <h3 className="text-4xl font-bold text-purple-400">10+</h3>
              <p className="mt-3 text-sm text-gray-400">
                Knowledge Sessions
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition hover:border-purple-400/50">
              <h3 className="text-4xl font-bold text-purple-400">2+</h3>
              <p className="mt-3 text-sm text-gray-400">
                Development Projects
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition hover:border-purple-400/50">
              <h3 className="text-4xl font-bold text-purple-400">AI</h3>
              <p className="mt-3 text-sm text-gray-400">
                Exploring AI Integration
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;
