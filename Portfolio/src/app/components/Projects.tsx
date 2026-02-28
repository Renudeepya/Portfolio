import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const projects = [
  {
    title: "Traffic Crash Data Analysis",
    description: "Analyzed traffic crash characteristics and injury severity using clustering techniques. Optimized data modeling to reduce retrieval time by 25%.",
    tags: ["Python", "Clustering", "Data Modeling"],
    image: "https://images.unsplash.com/photo-1698907388777-237c13c7a084?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFmZmljJTIwZGF0YSUyMHVyYmFuJTIwY2l0eXxlbnwxfHx8fDE3NzIwMjc4NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "https://github.com/Renudeepya/Traffic-Crash-Analysis",
  },
  {
    title: "Nike Sports Apparel Analytics",
    description: "Performed sales analytics and forecasting using Python and Tableau, improving forecast accuracy by 12%.",
    tags: ["Python", "Tableau", "Forecasting"],
    image: "https://images.unsplash.com/photo-1763002658028-aebfce5ba5ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBhbmFseXRpY3MlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3MjAyNzg1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "https://github.com/Renudeepya/Nike-Sports-Apparel-Analytics",
  },
  {
    title: "Property Management Database",
    description: "Designed an ER-based database improving retrieval time by 25% and system efficiency by 30%.",
    tags: ["Database Design", "SQL", "Optimization"],
    image: "https://images.unsplash.com/photo-1621062788722-0c8569f61e4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhYmFzZSUyMHNlcnZlciUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzIwMjc4NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "https://github.com/Renudeepya/Property-management-project",
  },
  {
    title: "Marketing Analytics Case Studies",
    description: "Developed segmentation and predictive analytics case studies using Enginius.",
    tags: ["Segmentation", "Predictive Analytics", "Enginius"],
    image: "https://images.unsplash.com/photo-1758691736545-5c33b6255dca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBhbmFseXRpY3MlMjBjaGFydHN8ZW58MXx8fHwxNzcyMDI3ODUzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    link: "https://github.com/Renudeepya/Marketing-Analytics-Case-Studies",
  },
];

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section
      id="projects"
      className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 px-6 lg:px-12 py-32"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
              Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl">
              Selected work in data analytics, machine learning, and system
              optimization
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((project, index) => (
              <a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
                  }
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="bg-white border-2 border-gray-200 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 overflow-hidden rounded-xl">
                    {/* Project Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Project Content */}
                    <div className="p-8 lg:p-10">
                      <div className="flex justify-between items-start mb-4">
                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="w-6 h-6 text-blue-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform flex-shrink-0 ml-2" />
                      </div>

                      <p className="text-gray-600 leading-relaxed mb-6">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 text-sm font-medium text-blue-700 bg-blue-100 border border-blue-200 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}