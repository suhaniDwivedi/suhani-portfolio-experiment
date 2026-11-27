
import { motion } from "motion/react";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-gray-950 px-6 pt-24"
    >
      <div className="absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-5 font-medium tracking-widest text-purple-400">
            HELLO, WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="whitespace-nowrap text-4xl font-bold leading-tight text-white md:text-5xl">
            Hi, I'm{" "}
            <span className="text-purple-400">Suhani Dwivedi</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-gray-300 md:text-3xl">
            Software Engineer & Full Stack Developer
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            I'm a third-year Computer Science student passionate about
            building useful web applications and exploring how AI can
            make digital experiences smarter.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-purple-600 px-7 py-3 font-semibold text-white transition hover:bg-purple-500"
            >
              View My Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-gray-600 px-7 py-3 font-semibold text-white transition hover:border-purple-400 hover:text-purple-400"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-9 flex gap-6">
            <a
              href="https://github.com/suhaniDwivedi"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-purple-400"
            >
              GitHub ↗
            </a>

            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-purple-400"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="flex h-72 w-72 items-center justify-center rounded-full border border-purple-400/30 bg-gradient-to-br from-purple-500/20 to-blue-500/10 shadow-2xl shadow-purple-900/30 md:h-96 md:w-96">
            <div className="text-center">
              <p className="text-8xl font-bold text-purple-400 md:text-9xl">
                S.
              </p>

              <p className="mt-3 tracking-widest text-gray-400">
                BUILD · CREATE · INNOVATE
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 animate-bounce text-2xl text-gray-400 hover:text-purple-400"
      >
        ↓
      </a>
    </section>
  );
}

export default Hero;
