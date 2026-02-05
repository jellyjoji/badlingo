import { motion } from "motion/react";
import { Heart, Laugh, MessageCircle, Flame } from "lucide-react";

export function WhatYouLearn() {
  const lessons = [
    {
      icon: MessageCircle,
      category: "Casual Talk",
      color: "from-cyan-500 to-blue-500",
      examples: [
        { phrase: "What's good?", translation: "¿Qué onda?", flag: "🇪🇸" },
        { phrase: "My bad", translation: "Colpa mia", flag: "🇮🇹" },
        { phrase: "No cap", translation: "Sin mentiras", flag: "🇪🇸" }
      ]
    },
    {
      icon: Laugh,
      category: "Humor & Sarcasm",
      color: "from-yellow-500 to-orange-500",
      examples: [
        { phrase: "That's sus", translation: "È sospetto", flag: "🇮🇹" },
        { phrase: "Big yikes", translation: "Qué vergüenza", flag: "🇪🇸" },
        { phrase: "I'm dead", translation: "Sto morendo (dal ridere)", flag: "🇮🇹" }
      ]
    },
    {
      icon: Heart,
      category: "Flirting",
      color: "from-pink-500 to-rose-500",
      examples: [
        { phrase: "You're hot", translation: "Estás buenísimo/a", flag: "🇪🇸" },
        { phrase: "Slide into DMs", translation: "Mandare un messaggio", flag: "🇮🇹" },
        { phrase: "Catch feels", translation: "Pillarse por alguien", flag: "🇪🇸" }
      ]
    },
    {
      icon: Flame,
      category: "Spicy Language",
      color: "from-red-500 to-purple-500",
      examples: [
        { phrase: "Holy sh*t!", translation: "Madonna!", flag: "🇮🇹" },
        { phrase: "That's dope", translation: "Está de puta madre", flag: "🇪🇸" },
        { phrase: "F*ck yeah!", translation: "Cazzo sì!", flag: "🇮🇹" }
      ]
    }
  ];

  return (
    <section className="relative py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6 text-white">
            What you'll <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">actually learn</span>
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Real phrases for real life — not "The cat is under the table"
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {lessons.map((lesson, index) => {
            const Icon = lesson.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-8 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 bg-gradient-to-br ${lesson.color} rounded-2xl`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl text-white">{lesson.category}</h3>
                </div>

                <div className="space-y-4">
                  {lesson.examples.map((example, i) => (
                    <div
                      key={i}
                      className="bg-slate-900/50 rounded-xl p-4 border border-slate-700/30 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <span className="text-lg text-white font-medium">{example.phrase}</span>
                        <span className="text-2xl">{example.flag}</span>
                      </div>
                      <p className="text-slate-400">→ {example.translation}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-2xl p-6">
            <p className="text-lg text-slate-300">
              <span className="text-pink-400">15+ languages</span> • <span className="text-purple-400">1000+ phrases</span> • <span className="text-cyan-400">Daily updates</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}