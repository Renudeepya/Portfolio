import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import meImg from '../../assets/Renu.jpeg';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="min-h-screen flex items-center bg-white px-6 lg:px-12 py-32">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl">
              <ImageWithFallback
                src={meImg} 
                alt="Renu Deepya Iska - Data Analyst"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full blur-3xl opacity-50"></div>
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-50"></div>
          </motion.div>

          {/* Right Column - Content */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                About Me
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-xl text-gray-900 leading-relaxed">
                My work bridges rigorous engineering, statistical modeling, and storytelling: leading 
                enterprise data-governance initiatives to 95% lineage coverage with zero audit findings, 
                automating quality controls that cut manual effort by 40%, and translating complex 
                datasets into compliant, real-time business decisions.
              </p>
              
              <p className="text-xl text-gray-900 leading-relaxed">
                I hold a Dual Degree in Sports Technology & Digital Transformation from Escuela 
                Universitaria Real Madrid – Universidad Europea (with intensive coursework in Big Data 
                & AI for Sports Management) and a Master's in Information Systems (Business Analytics) 
                from Stevens Institute of Technology.
              </p>

              <p className="text-xl text-gray-900 leading-relaxed">
                My research curiosity began with implementing Low-Density Parity-Check codes in Python 
                and MATLAB and continues through projects in causal inference, clustering, and predictive 
                analytics.
              </p>

              <p className="text-xl text-gray-900 leading-relaxed">
                Beyond data, I create watercolor cityscapes and explore abstract emotions, 
                sketch everyday moments, and write poetry about memory, 
                migration, and quiet city life. These practices help me 
                notice patterns and share insights clearly. I also design reliable, 
                scalable AI systems for high-stakes areas like financial risk, 
                sports analytics, and sustainable decision-making.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}