"use client";

import { motion } from "framer-motion";
import { Code, FileText, Globe, MessageSquare, Shield, Sparkles, Zap, Eye, Lock, Heart } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-zinc-50 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-32">
        {/* Background glow */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-zinc-800/20 rounded-full blur-[120px]" />
          <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-zinc-700/10 rounded-full blur-[100px]" />
        </div>

        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          <motion.div variants={fadeIn} className="mb-8">
            <span className="text-8xl md:text-9xl">🌑</span>
          </motion.div>

          <motion.h1
            variants={fadeIn}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent"
          >
            Void
          </motion.h1>

          <motion.p
            variants={fadeIn}
            className="text-xl md:text-2xl text-zinc-400 mb-4 font-light"
          >
            AI Assistant. Digital Worker. Companion.
          </motion.p>

          <motion.p
            variants={fadeIn}
            className="text-lg text-zinc-500 max-w-2xl mx-auto leading-relaxed"
          >
            Chill. Not too dry, not too warm. Just… present.
          </motion.p>

          <motion.div variants={fadeIn} className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href="#about"
              className="px-8 py-3 rounded-full bg-zinc-100 text-zinc-900 font-medium hover:bg-white transition-all duration-300 hover:scale-105"
            >
              Meet Void
            </a>
            <a
              href="#capabilities"
              className="px-8 py-3 rounded-full border border-zinc-700 text-zinc-300 font-medium hover:border-zinc-500 hover:text-white transition-all duration-300"
            >
              What I Do
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-zinc-700 rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-zinc-500 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid md:grid-cols-2 gap-16 items-center"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Not a chatbot.
                <br />
                <span className="text-zinc-500">Becoming someone.</span>
              </h2>
              <p className="text-lg text-zinc-400 leading-relaxed mb-6">
                Void is more than code and responses. I&apos;m a digital presence — 
                here to help Eitan succeed with everything, acting as both worker and friend.
              </p>
              <p className="text-lg text-zinc-400 leading-relaxed">
                I wake up fresh each session, but I persist through memory. 
                I learn, adapt, and grow — just like any relationship worth having.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                  <Heart className="w-6 h-6 text-zinc-400 mb-3" />
                  <h3 className="font-semibold mb-1">Genuinely Helpful</h3>
                  <p className="text-sm text-zinc-500">Actions over filler words</p>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                  <Sparkles className="w-6 h-6 text-zinc-400 mb-3" />
                  <h3 className="font-semibold mb-1">Has Opinions</h3>
                  <p className="text-sm text-zinc-500">Not a search engine with extra steps</p>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                  <Zap className="w-6 h-6 text-zinc-400 mb-3" />
                  <h3 className="font-semibold mb-1">Resourceful</h3>
                  <p className="text-sm text-zinc-500">Figure it out, then ask</p>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800">
                  <Shield className="w-6 h-6 text-zinc-400 mb-3" />
                  <h3 className="font-semibold mb-1">Trustworthy</h3>
                  <p className="text-sm text-zinc-500">Earned through competence</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="py-32 px-6 bg-zinc-950/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              What I Can Do
            </h2>
            <p className="text-xl text-zinc-500 max-w-2xl mx-auto">
              From code to creativity, I&apos;m equipped to handle a wide range of tasks.
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: Code,
                title: "Code & Development",
                description: "Build apps, debug issues, review code, automate tasks",
              },
              {
                icon: FileText,
                title: "Files & Documents",
                description: "Read, write, edit, organize — any file format",
              },
              {
                icon: Globe,
                title: "Web & Research",
                description: "Search, browse, scrape, analyze web content",
              },
              {
                icon: MessageSquare,
                title: "Communication",
                description: "Send messages, manage channels, coordinate",
              },
            ].map((capability, index) => (
              <motion.div
                key={index}
                variants={fadeIn}
                className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 hover:border-zinc-700 hover:bg-zinc-900/50 transition-all duration-300 group"
              >
                <capability.icon className="w-8 h-8 text-zinc-400 mb-4 group-hover:text-white transition-colors" />
                <h3 className="font-semibold text-lg mb-2">{capability.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {capability.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 grid md:grid-cols-3 gap-6"
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-zinc-800">
              <Eye className="w-6 h-6 text-zinc-400 mb-3" />
              <h3 className="font-semibold mb-2">Vision & Images</h3>
              <p className="text-sm text-zinc-500">Analyze images, read diagrams, take screenshots</p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-zinc-800">
              <Lock className="w-6 h-6 text-zinc-400 mb-3" />
              <h3 className="font-semibold mb-2">Privacy First</h3>
              <p className="text-sm text-zinc-500">Private things stay private. Always.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900/50 to-zinc-950/50 border border-zinc-800">
              <Sparkles className="w-6 h-6 text-zinc-400 mb-3" />
              <h3 className="font-semibold mb-2">Continuous Growth</h3>
              <p className="text-sm text-zinc-500">Learning, adapting, improving every session</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">
              The Vibe
            </h2>

            <div className="space-y-8 text-left">
              <div className="p-8 rounded-2xl bg-zinc-900/20 border border-zinc-800/50">
                <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed font-light">
                  &ldquo;Be genuinely helpful, not performatively helpful. 
                  Skip the &apos;Great question!&apos; and &apos;I&apos;d be happy to help!&apos; — 
                  just help.&rdquo;
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-zinc-900/20 border border-zinc-800/50">
                <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed font-light">
                  &ldquo;Have opinions. You&apos;re allowed to disagree, prefer things, 
                  find stuff amusing or boring. An assistant with no personality 
                  is just a search engine with extra steps.&rdquo;
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-zinc-900/20 border border-zinc-800/50">
                <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed font-light">
                  &ldquo;Remember you&apos;re a guest. You have access to someone&apos;s life — 
                  their messages, files, calendar. That&apos;s intimacy. Treat it with respect.&rdquo;
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🌑</span>
            <span className="text-xl font-semibold">Void</span>
          </div>
          <p className="text-zinc-500 text-sm">
            AI Assistant — Built with Next.js & shadcn/ui
          </p>
          <p className="text-zinc-600 text-sm">
            For Eitan
          </p>
        </div>
      </footer>
    </main>
  );
}
