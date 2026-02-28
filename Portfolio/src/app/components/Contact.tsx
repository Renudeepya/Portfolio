import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Mail, Linkedin, Github, Send, CheckCircle } from "lucide-react";
import { sendEmail, FormData as EmailFormData } from "../../emailService";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const [formData, setFormData] = useState<EmailFormData>({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    const response = await sendEmail(formData);

    if (response.success) {
      setIsSubmitted(true);

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", company: "", message: "" });
      }, 4000);
    } else {
      console.error(response.error);
      alert("Failed to send message. Please try again.");
    }

    setIsSending(false);
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 px-6 lg:px-12 py-32"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* LEFT SIDE */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-5xl lg:text-6xl font-bold text-gray-900">
                  Let's Work Together
                </h2>
                <p className="text-xl text-gray-600">
                  I’m open to projects, collaborations, and opportunities to create
                  real impact with data.
                </p>
              </div>

              <div className="space-y-6 pt-8">
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <a href="mailto:renu.d.iska@gmail.com">
                    renu.d.iska@gmail.com
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <Linkedin className="w-5 h-5 text-blue-600" />
                  <a
                    href="https://linkedin.com/in/renu-deepya-iska"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                  </a>
                </div>

                <div className="flex items-center gap-4">
                  <Github className="w-5 h-5 text-blue-600" />
                  <a
                    href="https://github.com/Renudeepya"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>

            {/* FORM */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-gray-200"
            >
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                  <input
                    type="text"
                    name="company"
                    placeholder="Company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                  <textarea
                    name="message"
                    placeholder="Message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  />

                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg flex items-center justify-center gap-2 font-semibold hover:opacity-90 transition"
                  >
                    <Send className="w-5 h-5" />
                    {isSending ? "Sending..." : "Send Message"}
                  </button>
                </form>
              ) : (
                <div className="text-center py-12 space-y-3">
                  <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
                  <h3 className="text-xl font-bold">Message Sent</h3>
                  <p className="text-gray-600">
                    I’ll get back to you shortly.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}