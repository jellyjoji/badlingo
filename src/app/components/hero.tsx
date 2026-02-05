import { motion } from "motion/react";
import { Download, MessageSquare } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-20">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-900/20 via-transparent to-cyan-900/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse" />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/30 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-full"
            >
              <span className="text-pink-300 text-sm font-medium">
                18+ Only • Unfiltered Learning
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl md:text-7xl mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent"
            >
              BAD-LINGO
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl md:text-2xl text-slate-300 mb-4 max-w-xl mx-auto lg:mx-0"
            >
              Language learning, unfiltered.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-lg md:text-xl text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0"
            >
              Learn how people <em>actually</em> talk. Slang, sarcasm, and real
              conversations — no textbook BS.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button className="group px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white rounded-full text-lg transition-all duration-300 shadow-lg shadow-pink-500/50 hover:shadow-pink-500/70 hover:scale-105 flex items-center justify-center gap-2">
                <Download className="w-5 h-5" />
                Download Now
              </button>
              <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full text-lg transition-all duration-300 flex items-center justify-center gap-2">
                <MessageSquare className="w-5 h-5" />
                See Examples
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-8 flex items-center gap-6 justify-center lg:justify-start text-sm text-slate-400"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 border-2 border-slate-950" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 border-2 border-slate-950" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-pink-500 border-2 border-slate-950" />
                </div>
                <span>10K+ downloads</span>
              </div>
              <div>⭐️ 4.8/5 rating</div>
            </motion.div>
          </motion.div>

          {/* Right content - App mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative"
          >
            <div className="relative mx-auto max-w-sm">
              {/* Glow effect behind phone */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 blur-3xl opacity-50 scale-110" />

              {/* Phone mockup */}
              <div className="relative bg-slate-900 rounded-[3rem] p-4 shadow-2xl border-4 border-slate-800">
                <div className="bg-slate-950 rounded-[2.5rem] overflow-hidden">
                  {/* Notch */}
                  <div className="h-6 bg-slate-950 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl" />
                  </div>

                  {/* App content */}
                  <div className="bg-gradient-to-b from-purple-900 to-slate-900 p-6 min-h-[600px]">
                    <div className="text-center mb-8">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center text-3xl">
                        💬
                      </div>
                      <h3 className="text-white text-xl mb-2">Daily Lesson</h3>
                      <p className="text-purple-300 text-sm">
                        Level 3: Street Spanish
                      </p>
                    </div>

                    <div className="bg-slate-800/50 rounded-2xl p-4 mb-4 border border-purple-500/30">
                      <p className="text-white mb-3">Translate this phrase:</p>
                      <p className="text-2xl text-pink-400 mb-4">
                        "That's fire! 🔥"
                      </p>
                      <div className="space-y-2">
                        {[
                          "¡Eso está fuego!",
                          "¡Está increíble!",
                          "¡Qué chido!",
                        ].map((option, i) => (
                          <button
                            key={i}
                            className="w-full p-3 bg-slate-700/50 hover:bg-purple-600/30 text-white rounded-xl text-left transition-colors border border-slate-600/50"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 justify-center">
                      <div className="w-12 h-1 bg-purple-500 rounded-full" />
                      <div className="w-12 h-1 bg-purple-500/30 rounded-full" />
                      <div className="w-12 h-1 bg-purple-500/30 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
