import React from "react";
import PROFILE from "./Profile";
import Section from "./Section";
import ProjectCard from "./ProjectCard";
import './Home.css'
import {
  Mail, Phone, MapPin, Github, Linkedin, Globe,
  FileDown, Cpu, Database, Briefcase
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-sky-100 to-white text-slate-800 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 dark:text-slate-100 transition-colors">
      
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-slate-200 bg-white/70 shadow-md dark:bg-slate-900/70 dark:border-slate-700">
        <div className="max-w-8xl mx-auto px-4 h-22 flex items-center justify-between bg-rose-300">
          <div className="font-bold   text-3xl text-blue-700 dark:text-blue-400">{PROFILE.name}</div>
          <nav className="hidden md:flex gap-6  text-2xl font-medium">
            {[
              ["About", "about"],
              ["Education", "education"],
              ["Projects", "projects"],
              ["Skills", "skills"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className="hover:text-blue-600 hover:underline transition-all dark:hover:text-blue-400"
              >
                {label}
              </a>
            ))}
          </nav>
          <a href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="px-4 py-2 text-lg flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg hover:shadow-xl transition-all"
            >
              <FileDown className="w-4 h-4" /> Resume
            </motion.button>
          </a>
        </div>
      </header>

      {/* About */}
      <Section id="about" title="About" icon={<Cpu className="w-6 h-6" />}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg p-6 border rounded-2xl shadow-xl text-slate-700 dark:text-slate-300 leading-relaxed hover:shadow-blue-200 dark:hover:shadow-blue-900 transition-all"
        >
          <img
      src="src/assets/profile.jpg"   // 👈 make sure the image is placed in src/assets/
      alt="Profile"
      className="w-52 h-52 rounded-full object-cover border-4 border-blue-500 shadow-lg hover:scale-105 transition"
    />
          {PROFILE.about}
        </motion.div>
      </Section>

      {/* Education */}
      <Section id="education" title="Education" icon={<Database className="w-6 h-6" />}>
        <div className="grid md:grid-cols-2 gap-6">
          {PROFILE.education.map((ed, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="p-6 bg-white/70 dark:bg-slate-800/70 backdrop-blur-md border rounded-2xl shadow hover:shadow-lg hover:scale-[1.02] transition-all"
            >
              <h3 className="font-semibold text-lg text-blue-700 dark:text-blue-400">{ed.degree}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {ed.institution} · {ed.year}
              </p>
              <ul className="list-disc ml-5 mt-3 text-sm space-y-1">
                {ed.highlights.map((h, j) => <li key={j}>{h}</li>)}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects" icon={<Briefcase className="w-6 h-6" />}>
        <div className="grid md:grid-cols-2 gap-6">
          {PROFILE.projects.map((pr, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <ProjectCard pr={pr} />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" title="Skills" icon={<Cpu className="w-6 h-6" />}>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Technical Stack */}
          <div className="p-6 border rounded-2xl shadow bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg">
            <h3 className="text-lg font-semibold mb-4 text-blue-700 dark:text-blue-400">Technical Stack</h3>
            <div className="flex flex-wrap gap-2">
              {PROFILE.skills.map((s, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs bg-gradient-to-r from-blue-200 to-blue-100 text-blue-800 font-medium rounded-2xl shadow-sm dark:from-blue-900 dark:to-blue-800 dark:text-blue-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Competency Bars */}
          <div className="p-6 border rounded-2xl shadow bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg">
            <h3 className="text-lg font-semibold mb-4 text-blue-700 dark:text-blue-400">Competency</h3>
            <div className="space-y-4">
              {PROFILE.skillLevels.map((sl, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{sl.name}</span>
                    <span>{sl.value}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${sl.value}%` }}
                      transition={{ duration: 1 }}
                      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 shadow-inner"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact" icon={<Mail className="w-6 h-6" />}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="p-6 border rounded-2xl shadow bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg text-slate-700 dark:text-slate-300 text-sm space-y-3"
        >
          <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-blue-600" /> {PROFILE.email}</div>
          <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-blue-600" /> {PROFILE.phone}</div>
          <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-600" /> {PROFILE.location}</div>
          <div className="flex items-center gap-2"><Github className="w-4 h-4 text-blue-600" /> <a href={PROFILE.github} className="hover:underline hover:text-blue-700 dark:hover:text-blue-400">GitHub</a></div>
          <div className="flex items-center gap-2"><Linkedin className="w-4 h-4 text-blue-600" /> <a href={PROFILE.linkedin} className="hover:underline hover:text-blue-700 dark:hover:text-blue-400">LinkedIn</a></div>
          <div className="flex items-center gap-2"><Globe className="w-4 h-4 text-blue-600" /> <a href={PROFILE.website} className="hover:underline hover:text-blue-700 dark:hover:text-blue-400">Website</a></div>
        </motion.div>
      </Section>

      {/* Footer */}
      <footer className="py-10 border-t mt-12 text-center text-sm text-slate-500 dark:text-slate-400">
        © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
      </footer>
    </div>
  );
}
