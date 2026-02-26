import { motion } from 'framer-motion';
import { Users, BookOpen, Heart, Sparkles } from 'lucide-react';

const experiences = [
  {
    icon: BookOpen,
    title: 'Secretariat - Literary Society',
    organization: 'Banasthali Vidyapith',
    description: 'Leading literary initiatives and organizing events that foster creative expression and intellectual discourse among students.',
    skills: ['Leadership', 'Event Management', 'Communication'],
  },
  {
    icon: Sparkles,
    title: 'Active Tech Community Member',
    organization: 'On-Campus Tech Communities',
    description: 'Engaging with fellow tech enthusiasts, participating in workshops, hackathons, and collaborative projects to enhance technical skills.',
    skills: ['Collaboration', 'Technical Learning', 'Networking'],
  },
  {
    icon: Heart,
    title: 'Volunteer',
    organization: 'AIC Banasthali',
    description: 'Contributing to the Atal Incubation Centre, supporting startup initiatives and innovation-driven projects within the campus ecosystem.',
    skills: ['Initiative', 'Community Service', 'Innovation Support'],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Experience</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4">
            Leadership & Involvement
          </h2>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm border border-accent/20">
            <Users className="w-4 h-4" />
            <span>Fresher with Strong Initiative</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="glass-card rounded-2xl p-6 h-full hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <exp.icon className="w-6 h-6 text-primary" />
                  </div>
                  
                  <h3 className="font-display font-semibold text-lg mb-1">{exp.title}</h3>
                  <p className="text-sm text-primary mb-3">{exp.organization}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{exp.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 rounded-md bg-muted text-muted-foreground text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
