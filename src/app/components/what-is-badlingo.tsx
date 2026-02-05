import { motion } from "motion/react";
import { Sparkles } from "lucide-react";

export function WhatIsBadLingo() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/50 to-transparent" />
      
      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-purple-300 text-sm">What is bad-lingo?</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl mb-6 text-white">
            Language learning,<br />
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              but make it real.
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Most language apps teach you how to order coffee or ask for directions to the library. 
            <span className="text-pink-400"> Cool, we guess.</span>
          </p>
          
          <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent font-semibold">bad-lingo</span> teaches you how people <span className="text-purple-400 font-semibold">actually talk</span> — 
            slang, sarcasm, pickup lines, jokes, and all the stuff that makes conversation fun.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            {[
              {
                emoji: "🗣️",
                title: "Real Conversations",
                description: "Not 'Where is the biblioteca?' — more like 'Wanna grab drinks?'"
              },
              {
                emoji: "😏",
                title: "Slang & Humor",
                description: "Learn the words people use when they're being themselves, not robots"
              },
              {
                emoji: "🔥",
                title: "Adult Content",
                description: "Flirting, swearing, and all the spicy language you won't find in textbooks"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="text-5xl mb-4">{item.emoji}</div>
                <h3 className="text-xl text-white mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}