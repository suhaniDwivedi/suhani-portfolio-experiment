
import { motion } from "motion/react";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-gray-950 px-6 py-24"
    >
      <div className="mx-auto max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 font-medium tracking-widest text-purple-400">
            LET'S CONNECT
          </p>

          <h2 className="text-4xl font-bold text-white md:text-5xl">
            Get In <span className="text-purple-400">Touch</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-purple-500" />

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            I'm always interested in connecting with people,
            exploring opportunities and discussing exciting projects.
            Feel free to reach out!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center md:p-12"
        >
          <h3 className="mb-4 text-2xl font-bold text-white">
            Have an opportunity in mind?
          </h3>

          <p className="mb-8 text-gray-400">
            Let's discuss how I can contribute to your team.
          </p>

          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            className="inline-block rounded-full bg-purple-600 px-8 py-3 font-semibold text-white transition hover:bg-purple-500"
          >
            Email Me →
          </a>

          <div className="mt-10 flex flex-wrap justify-center gap-8">
            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 transition hover:text-purple-400"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/in/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
              className="text-gray-300 transition hover:text-purple-400"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;
