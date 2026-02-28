import { motion } from "motion/react";
import { ArrowRight, Briefcase } from "lucide-react";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop, behavior: "smooth" });
    } else {
      console.warn(`Element with id "${id}" not found`);
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-purple-50 px-6 lg:px-12"
    >
      <div className="max-w-5xl mx-auto w-full py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center space-y-8"
        >
          {/* Intro */}
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-600"
            >
              Hi, I am
            </motion.p>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent leading-tight">
              Renu Deepya
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="inline-block px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-blue-200 rounded-full"
            >
              <p className="text-lg md:text-xl font-semibold text-gray-800">
                Data Analyst / Business Intelligence Analyst
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto"
            >
              Transforming complex datasets into actionable insights through
              data engineering, statistical modeling, and strategic analytics.
              I build trustworthy AI systems that drive real business impact.
            </motion.p>
          </div>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex gap-4 flex-wrap justify-center pt-8"
          >
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center gap-2 rounded-lg shadow-lg hover:shadow-xl font-medium"
            >
              <Briefcase className="w-5 h-5" />
              Get in Touch
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="px-8 py-4 border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-300 flex items-center gap-2 rounded-lg font-medium"
            >
              View My Work
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}