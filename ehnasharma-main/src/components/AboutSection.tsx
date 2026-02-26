import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Sparkles } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">About Me</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3">
            Get to Know Me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-accent" />
                <h3 className="font-display text-xl font-semibold">Who I Am</h3>
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                I'm a curious and driven B.Tech student specializing in Electrical and Electronics Engineering 
                at Banasthali Vidyapith, Rajasthan. As a tech enthusiast and aspiring software engineer, 
                I'm passionate about bridging the gap between hardware and software.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                My journey in technology is fueled by an insatiable curiosity to understand how things work 
                and a desire to create meaningful solutions. I believe in continuous learning and am always 
                eager to explore new technologies and methodologies in the ever-evolving tech landscape.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Education Card */}
            <div className="glass-card rounded-2xl p-6 group hover:border-primary/30 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-lg mb-1">B.Tech in Electrical & Electronics Engineering</h4>
                  <p className="text-muted-foreground mb-2">Banasthali Vidyapith</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      Rajasthan, India
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Expected 2028
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card rounded-xl p-6 text-center group hover:border-primary/30 transition-all duration-300">
                <div className="text-3xl font-display font-bold gradient-text mb-2">3+</div>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
              <div className="glass-card rounded-xl p-6 text-center group hover:border-primary/30 transition-all duration-300">
                <div className="text-3xl font-display font-bold gradient-text mb-2">5+</div>
                <p className="text-sm text-muted-foreground">Technologies</p>
              </div>
            </div>

            {/* Interests */}
            <div className="glass-card rounded-2xl p-6">
              <h4 className="font-display font-semibold mb-4">Areas of Interest</h4>
              <div className="flex flex-wrap gap-2">
                {['Software Development', 'Web Technologies', 'Hardware Programming', 'Data Structures', 'IoT'].map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm border border-primary/20"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
