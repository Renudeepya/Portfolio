import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const researchProjects = [
  {
    title: "Consumer Segmentation with Clustering",
    description: "Identified four distinct credit card customer segments using behavioral clustering techniques to enable targeted marketing strategies.",
    tags: ["Clustering", "Segmentation", "Python"],
    link: "https://github.com/Renudeepya/Research_Projects/blob/main/research-projects/Credit%20Card%20Usage%20Behavior%20v1.pdf",
  },
  {
    title: "In Silico Discovery of GLUT3 Inhibitors",
    description: "Computational drug discovery identifying five potential compounds targeting GLUT3 for pan-cancer therapy applications.",
    tags: ["Computational Biology", "Drug Discovery", "Machine Learning"],
    link: "https://github.com/Renudeepya/Research_Projects/blob/main/research-projects/In%20Silico%20Discovery%20of%20GLUT3%20Inhibitors%20for%20Pan-Cancer%20Therapy%20v1.pdf",
  },
];

export function Research() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="research" className="min-h-screen bg-white px-6 lg:px-12 py-32">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Research
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl">
              Academic and applied research projects exploring machine learning,
              clustering, and computational methods
            </p>
          </div>

          <div className="space-y-8">
            {researchProjects.map((project, index) => (
              <motion.a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="block group"
              >
                <div className="grid md:grid-cols-12 gap-8 p-8 lg:p-10 border-2 border-gray-200 hover:border-purple-500 bg-white hover:shadow-2xl transition-all duration-300 rounded-xl">
                  
                  <div className="md:col-span-5">
                    <div className="flex items-start justify-between">
                      <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors leading-tight">
                        {project.title}
                      </h3>

                      <ArrowUpRight className="w-6 h-6 text-purple-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform mt-1 flex-shrink-0 ml-2" />
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-6">
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-sm font-medium text-purple-700 bg-purple-100 border border-purple-200 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}