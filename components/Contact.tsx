import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="container mx-auto px-6 py-20 mb-20">
      <div className="glass-panel rounded-3xl p-8 md:p-16 relative overflow-hidden text-center">
        {/* Background decorative blob */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Let's Create<br />
              <span className="text-gradient">Something Powerful.</span>
            </h2>
            <p className="text-xl text-white/70 mb-12">
              Ready to elevate your visual identity? <br />
              Connect with me directly via WhatsApp or Email.
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            {/* WhatsApp Button */}
            <motion.a
              href="https://wa.me/917736688088"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group w-full md:w-auto px-8 py-4 bg-[#25D366] text-white font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-[#20bd5a] transition-all shadow-lg shadow-[#25D366]/20"
            >
              <MessageCircle size={24} />
              <span>Chat on WhatsApp</span>
              <ArrowRight size={18} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </motion.a>

            {/* Email Button */}
            <motion.a
              href="mailto:ajzalajaxeey@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group w-full md:w-auto px-8 py-4 bg-white/10 backdrop-blur-md border border-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-white/20 transition-all"
            >
              <Mail size={24} />
              <span>Send Email</span>
              <ArrowRight size={18} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </motion.a>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-white/40">
              Email me at <a href="mailto:ajzalajaxeey@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">ajzalajaxeey@gmail.com</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;