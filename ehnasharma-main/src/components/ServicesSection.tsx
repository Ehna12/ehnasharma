import { motion } from 'framer-motion';
import { Globe, PenTool, GraduationCap, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Creating responsive, modern websites and web applications using React, JavaScript, and cutting-edge technologies.',
    features: ['Responsive Design', 'React Applications', 'Modern UI/UX'],
  },
  {
    icon: PenTool,
    title: 'Content Writing',
    description: 'Crafting engaging, well-researched content for blogs, technical documentation, and marketing materials.',
    features: ['Blog Posts', 'Technical Writing', 'Copywriting'],
  },
  {
    icon: GraduationCap,
    title: 'Teaching & Mentoring',
    description: 'Helping students and beginners learn programming concepts, web development, English Language and communication skills.',
    features: ['Programming Basics', 'Web Fundamentals', 'One-on-One Sessions'],
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-medium tracking-wider uppercase">Services</span>
          <h2 className="font-display text-3xl md:text-4xl font-bold mt-3 mb-4">
            What I Offer
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Leveraging my skills and passion to deliver value through various services
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="glass-card rounded-2xl p-8 h-full hover:border-primary/30 transition-all duration-300 relative overflow-hidden">
                {/* Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-primary" />
                  </div>

                  {/* Title */}
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-xl font-semibold">{service.title}</h3>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-300" />
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
