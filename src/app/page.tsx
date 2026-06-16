import HeroSection from '@/components/hero/HeroSection'
import AboutSection from '@/components/about/AboutSection'
import ExperienceSection from '@/components/experience/ExperienceSection'
import SkillsSection from '@/components/skills/SkillsSection'
import ProjectsSection from '@/components/projects/ProjectsSection'
import CertificationsSection from '@/components/certifications/CertificationsSection'
import AIDashboardSection from '@/components/dashboard/AIDashboardSection'
import ContactSection from '@/components/contact/ContactSection'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificationsSection />
      <AIDashboardSection />
      <ContactSection />
      
      <footer className="w-full py-8 text-center text-gray-500 border-t border-white/5 bg-[#050505]">
        <p className="mb-2">Ranjitha © 2026</p>
        <p className="text-sm italic">"Building the future through AI and Software Engineering"</p>
      </footer>
    </main>
  )
}
