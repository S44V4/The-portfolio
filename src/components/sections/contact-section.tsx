import { motion } from "framer-motion";
import { Mail, Phone, Send } from "lucide-react";
import StarBorder from "../ui/star-border";
import { GithubIcon, LinkedinIcon } from "../ui/icons";

export default function ContactSection() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;
    
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n---\nReply to: ${email}`);
    
    window.location.href = `mailto:salwansubair7@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <StarBorder
          as={motion.div}
          color="rgba(14, 165, 233, 0.8)"
          thickness={2}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ type: "spring", stiffness: 40, damping: 20, mass: 1 }}
          className="relative rounded-3xl"
        >
          <div className="w-full h-full border border-white/20 bg-slate-900/40 backdrop-blur-2xl overflow-hidden p-10 md:p-16 shadow-2xl shadow-sky-900/10 group hover:bg-slate-900/60 transition-colors duration-500 rounded-[inherit]">
          {/* Decorative glowing blobs */}
          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-white/60 blur-[80px] pointer-events-none group-hover:bg-white/70 transition-colors duration-1000" />
          <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-sky-200/60 blur-[80px] pointer-events-none group-hover:bg-sky-300/60 transition-colors duration-1000" />

          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-start">
            {/* Left */}
            <div className="flex-1 space-y-4">
              <p className="text-sm font-bold tracking-widest uppercase text-slate-300 drop-shadow-sm">Get in touch</p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white drop-shadow-md">
                Let's build something remarkable.
              </h2>
              <p className="text-slate-200 leading-relaxed font-medium drop-shadow-sm">
                Open to work. Also happy to discuss research collaborations, open-source projects, or the Dop platform.
              </p>

              <div className="pt-4 space-y-3">
                <a href="mailto:salwansubair7@gmail.com" className="flex items-center gap-3 text-sm text-white font-bold hover:text-sky-300 transition-colors group/link drop-shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 shadow-sm flex items-center justify-center group-hover/link:bg-white/20 transition-all">
                    <Mail className="w-4 h-4 text-white" />
                  </div>
                  salwansubair7@gmail.com
                </a>
                <a href="tel:+918157005592" className="flex items-center gap-3 text-sm text-white font-bold hover:text-sky-300 transition-colors group/link drop-shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 shadow-sm flex items-center justify-center group-hover/link:bg-white/20 transition-all">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  +91 8157005592
                </a>
                <a href="https://github.com/S44V4" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-white font-bold hover:text-sky-300 transition-colors group/link drop-shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 shadow-sm flex items-center justify-center group-hover/link:bg-white/20 transition-all">
                    <GithubIcon className="w-4 h-4 text-white" />
                  </div>
                  github.com/S44V4
                </a>
                <a href="https://linkedin.com/in/salwan-subair" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-white font-bold hover:text-sky-300 transition-colors group/link drop-shadow-sm">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 shadow-sm flex items-center justify-center group-hover/link:bg-white/20 transition-all">
                    <LinkedinIcon className="w-4 h-4 text-white" />
                  </div>
                  linkedin.com/in/salwan-subair
                </a>
              </div>
            </div>

            {/* Right — Email Form */}
            <form onSubmit={handleSubmit} className="flex-1 w-full space-y-4">
              <div className="space-y-4">
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="peer w-full h-14 px-5 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md text-white placeholder:text-transparent focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/20 transition-all font-medium shadow-sm"
                  />
                  <label className="absolute left-5 top-1/2 -translate-y-1/2 text-sm text-slate-300 font-bold transition-all peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-white peer-focus:bg-slate-800 peer-focus:px-2 peer-focus:rounded-full peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:-translate-y-1/2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-white peer-[:not(:placeholder-shown)]:bg-slate-800 peer-[:not(:placeholder-shown)]:px-2 peer-[:not(:placeholder-shown)]:rounded-full pointer-events-none">
                    Your name
                  </label>
                </div>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className="peer w-full h-14 px-5 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md text-white placeholder:text-transparent focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/20 transition-all font-medium shadow-sm"
                  />
                  <label className="absolute left-5 top-1/2 -translate-y-1/2 text-sm text-slate-300 font-bold transition-all peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-white peer-focus:bg-slate-800 peer-focus:px-2 peer-focus:rounded-full peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:-translate-y-1/2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-white peer-[:not(:placeholder-shown)]:bg-slate-800 peer-[:not(:placeholder-shown)]:px-2 peer-[:not(:placeholder-shown)]:rounded-full pointer-events-none">
                    your@email.com
                  </label>
                </div>
                <div className="relative">
                  <textarea
                    name="message"
                    required
                    placeholder="Your message..."
                    rows={4}
                    className="peer w-full px-5 py-4 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md text-white placeholder:text-transparent focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white/20 transition-all resize-none font-medium shadow-sm"
                  />
                  <label className="absolute left-5 top-4 text-sm text-slate-300 font-bold transition-all peer-focus:-top-2 peer-focus:text-[10px] peer-focus:text-white peer-focus:bg-slate-800 peer-focus:px-2 peer-focus:rounded-full peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:text-white peer-[:not(:placeholder-shown)]:bg-slate-800 peer-[:not(:placeholder-shown)]:px-2 peer-[:not(:placeholder-shown)]:rounded-full pointer-events-none">
                    Your message...
                  </label>
                </div>
              </div>
              <motion.button 
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full h-14 rounded-2xl bg-sky-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-sky-900/10 hover:shadow-xl hover:bg-sky-400 transition-all"
              >
                <Send className="w-4 h-4" />
                Send Message
              </motion.button>
            </form>
          </div>
          </div>
        </StarBorder>
      </div>
    </section>
  );
}
