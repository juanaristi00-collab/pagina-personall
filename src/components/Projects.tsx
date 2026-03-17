'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Database, LineChart, Globe, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const projects = [
  {
    title: "CRM Structuration",
    role: "Project Leader",
    description: "Implementation of a CRM system with automations to optimize the sales team workflow.",
    icon: Database,
    tags: ["CRM", "Automation", "Optimization"],
    color: "from-[#ff8c00]/20 to-orange-500/20"
  },
  {
    title: "Dairy Sector Web Analysis",
    role: "Researcher & Developer",
    description: "Web development supported by AI tools to visualize the dairy sector analysis in Colombia.",
    icon: Globe,
    tags: ["Next.js", "AI", "Data Viz"],
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "Finance Analysis",
    role: "Financial Analyst",
    description: "In-depth analysis of financial indicators for a construction company to guide political decision making.",
    icon: LineChart,
    tags: ["Finance", "Indicators", "Strategy"],
    color: "from-purple-500/20 to-pink-500/20"
  }
];

export default function Projects() {
  return (
    <section className="relative min-h-screen bg-black py-32 px-4 md:px-8">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#ff8c00]/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-7xl font-bold text-white tracking-tight mb-4">
            Selected <span className="text-[#ff8c00]">Work</span>
          </h2>
          <p className="text-zinc-500 text-lg md:text-xl max-w-2xl">
            A collection of innovative projects spanning from financial engineering to digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className={cn(
                "h-full p-8 rounded-3xl border border-white/10 bg-zinc-900/50 backdrop-blur-xl",
                "transition-all duration-500 hover:border-[#ff8c00]/30 hover:bg-zinc-800/60 overflow-hidden"
              )}>
                {/* Glow effect */}
                <div className={cn(
                  "absolute -inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500",
                  project.color
                )} />

                <div className="relative z-10 flex flex-col h-full">
                  <div className="p-3 w-fit rounded-2xl bg-zinc-800 border border-white/5 mb-6 group-hover:scale-110 group-hover:bg-[#ff8c00]/10 transition-transform duration-500">
                    <project.icon className="w-6 h-6 text-[#ff8c00]" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#ff8c00] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#ff8c00]/70 text-sm font-medium mb-4">
                    {project.role}
                  </p>
                  <p className="text-zinc-400 leading-relaxed mb-8 flex-grow">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-500 uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button className="flex items-center gap-2 text-white font-medium group/btn">
                    View Details
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
