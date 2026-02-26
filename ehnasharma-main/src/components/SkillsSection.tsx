import { motion } from 'framer-motion';
import { Code, Database, Wrench, Cpu } from 'lucide-react';

const skillCategories = [
  {
    icon: Code,
    title: 'Programming & Development',
    skills: [
      { name: 'C', level: 80 },
      { name: 'C++', level: 75 },
      { name: 'JavaScript', level: 70 },
      { name: 'React', level: 65 },
      { name: 'HTML/CSS', level: 85 },
    ],
  },
  {
    icon: Database,
    title: 'Core Computer Science',
    skills: [
      { name: 'Data Structures', level: 75 },
      { name: 'Algorithms', level: 70 },
      { name: 'OOP Concepts', level: 80 },
      { name: 'Problem Solving', level: 75 },
    ],
  },
  {
    icon: Wrench,
    title: 'Tools & Platforms',
    skills: [
      { name: 'Git', level: 70 },
      { name: 'GitHub', level: 75 },
      { name: 'VS Code', level: 85 },
      { name: 'Terminal/CLI', level: 65 },
    ],
  },
  {
    icon: Cpu,
    title: 'Hardware & Embedded',
    skills: [
      { name: 'Arduino Programming', level: 70 },
      { name: 'Circuit Design', level: 60 },
      { name: 'IoT Basics', level: 55 },
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Skills</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">
            Technical Expertise
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="glass-card rounded-2xl p-6 h-full hover:border-primary/30 transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <category.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                      viewport={{ once: true }}
                    >
                      <div className="flex justify-between mb-1.5">
                        <span className="text-sm text-foreground">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 0.8, delay: (categoryIndex * 0.1) + (skillIndex * 0.05) }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
