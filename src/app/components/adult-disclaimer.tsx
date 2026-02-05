import { motion } from "motion/react";
import { AlertTriangle, Shield } from "lucide-react";

export function AdultDisclaimer() {
  return (
    <section className="relative py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-red-900/30 via-orange-900/30 to-yellow-900/30 border-2 border-orange-500/50 rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Warning pattern background */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 35px,
                rgba(255,255,255,0.1) 35px,
                rgba(255,255,255,0.1) 70px
              )`
            }} />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center animate-pulse">
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
            </div>

            <h2 className="text-3xl md:text-5xl text-center mb-6 text-white">
              18+ Only
            </h2>

            <div className="space-y-4 mb-8">
              <div className="bg-slate-900/50 border border-orange-500/30 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xl">⚠️</span>
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Adult Content Warning</h3>
                    <p className="text-slate-300">
                      Bad-lingo contains explicit language, sexual references, profanity, and mature themes. 
                      This app is designed for adults only and is not suitable for minors.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/50 border border-orange-500/30 rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Shield className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl text-white mb-2">Educational Purpose</h3>
                    <p className="text-slate-300">
                      While our content is explicit, it's designed to teach authentic language use in real-world contexts. 
                      Think of it as cultural and linguistic education for grown-ups.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center space-y-3">
              <p className="text-orange-300 text-lg">
                By downloading Bad-lingo, you confirm you are at least 18 years old
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
                <span>🔞 Age Restricted</span>
                <span>•</span>
                <span>💬 Explicit Language</span>
                <span>•</span>
                <span>❤️ Sexual Content</span>
                <span>•</span>
                <span>🌶️ Mature Themes</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
