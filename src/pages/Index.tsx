import { Helmet, HelmetProvider } from 'react-helmet-async';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ServicesSection from '@/components/ServicesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Ehna Sharma | Aspiring Software Engineer & Tech Enthusiast</title>
        <meta 
          name="description" 
          content="Portfolio of Ehna Sharma - B.Tech EEE student at Banasthali Vidyapith, aspiring software engineer passionate about web development, hardware programming, and creating impactful solutions." 
        />
        <meta name="keywords" content="Ehna Sharma, Software Engineer, Web Developer, Portfolio, React, JavaScript, B.Tech" />
        <link rel="canonical" href="https://ehnasharma.com" />
      </Helmet>

      <div className="min-h-screen bg-background text-foreground">
        <Navigation />
        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <SkillsSection />
          <ProjectsSection />
          <ServicesSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </HelmetProvider>
  );
};

export default Index;
