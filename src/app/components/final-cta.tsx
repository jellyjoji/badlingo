import { motion } from "motion/react";
import { Download, Apple, Smartphone } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function FinalCTA() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Neon background */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1622200337670-ec35ac7b1959?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZW9uJTIwc2lnbiUyMHN0cmVldCUyMG5pZ2h0fGVufDF8fHx8MTc3MDMxOTkwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Neon city"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-purple-950/90 to-slate-950" />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-pink-600/40 rounded-full blur-3xl animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-purple-600/40 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="container mx-auto max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="mb-8">
            <div className="inline-block text-7xl mb-6 animate-bounce">
              💬
            </div>
            <h2 className="text-4xl md:text-6xl mb-6 text-white leading-tight">
              Ready to learn<br />
              <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
                the fun way?
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto">
              Stop learning like a robot. Start talking like a human.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-5 bg-black hover:bg-slate-900 text-white rounded-2xl text-lg transition-all duration-300 shadow-2xl border border-slate-700 flex items-center justify-center gap-3"
            >
              <Apple className="w-6 h-6" />
              <div className="text-left">
                <div className="text-xs text-slate-400">Download on the</div>
                <div className="font-semibold">App Store</div>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-5 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white rounded-2xl text-lg transition-all duration-300 shadow-2xl shadow-pink-500/50 flex items-center justify-center gap-3"
            >
              <Smartphone className="w-6 h-6" />
              <div className="text-left">
                <div className="text-xs text-pink-100">Get it on</div>
                <div className="font-semibold">Google Play</div>
              </div>
            </motion.button>
          </div>

          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-4 text-slate-400">
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                <span>10K+ downloads</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <span>⭐️⭐️⭐️⭐️⭐️</span>
                <span>4.8/5</span>
              </div>
            </div>

            <div className="inline-block bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20 rounded-full px-6 py-3">
              <p className="text-sm text-slate-300">
                🎉 <span className="text-pink-400">Free to download</span> • Start learning in 60 seconds
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-24 pt-12 border-t border-slate-800 relative z-10"
      >
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
                bad-lingo
              </h3>
              <p className="text-slate-400 text-sm">Language learning, unfiltered.</p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-pink-400 transition-colors">About</a>
              <a href="#" className="hover:text-pink-400 transition-colors">Privacy</a>
              <a href="#" className="hover:text-pink-400 transition-colors">Terms</a>
              <a href="#" className="hover:text-pink-400 transition-colors">Contact</a>
              <a href="#" className="hover:text-pink-400 transition-colors">FAQ</a>
            </div>
          </div>

          <div className="text-center text-sm text-slate-500 pb-8">
            <p>© 2026 Bad-lingo. All rights reserved. • 18+ Only • Not affiliated with Duolingo.</p>
          </div>
        </div>
      </motion.footer>
    </section>
  );
}