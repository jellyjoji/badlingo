import { motion } from "motion/react";
import { X, Check } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function WhyBadLingo() {
  const comparisons = [
    {
      traditional: "The library is open on Tuesday",
      badlingo: "Wanna hang out this weekend?",
      usage: "What you'll actually say",
    },
    {
      traditional: "I am very pleased to meet you",
      badlingo: "Yo, what's up?",
      usage: "How people really greet",
    },
    {
      traditional: "May I have a glass of water, please?",
      badlingo: "Gimme a sec, I'm busy",
      usage: "Real casual speech",
    },
    {
      traditional: "The weather is quite pleasant today",
      badlingo: "It's hot AF outside",
      usage: "How friends actually talk",
    },
  ];

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1758272134268-8f94128049a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGFkdWx0cyUyMGxhdWdoaW5nJTIwcGFydHl8ZW58MXx8fHwxNzcwMzE5OTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Young adults having fun"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-purple-950/80 to-slate-950" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl mb-6 text-white">
            Why{" "}
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              Bad-Lingo
            </span>
            ?
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Because textbook language is cute, but it won't help you make
            friends, get dates, or understand memes.
          </p>
        </motion.div>

        <div className="space-y-6 mb-16">
          {comparisons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="grid md:grid-cols-2 gap-4"
            >
              {/* Traditional */}
              <div className="bg-slate-800/30 border border-red-500/30 rounded-2xl p-6 relative">
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                  <X className="w-4 h-4 text-white" />
                </div>
                <div className="text-xs text-red-400 mb-2 font-semibold uppercase tracking-wider">
                  Traditional Apps
                </div>
                <p className="text-lg text-slate-300 italic">
                  "{item.traditional}"
                </p>
              </div>

              {/* Bad-lingo */}
              <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/50 rounded-2xl p-6 relative">
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <div className="text-xs text-purple-300 mb-2 font-semibold uppercase tracking-wider">
                  Bad-Lingo
                </div>
                <p className="text-lg text-white font-medium">
                  "{item.badlingo}"
                </p>
                <p className="text-sm text-purple-300 mt-2">💡 {item.usage}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            { stat: "10K+", label: "Active learners", emoji: "👥" },
            { stat: "15+", label: "Languages", emoji: "🌍" },
            { stat: "1000+", label: "Real phrases", emoji: "💬" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-2xl p-8 text-center"
            >
              <div className="text-4xl mb-3">{item.emoji}</div>
              <div className="text-4xl md:text-5xl bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent mb-2">
                {item.stat}
              </div>
              <div className="text-slate-400">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
