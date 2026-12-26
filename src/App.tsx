import { MotionConfig } from 'framer-motion'
import { AppLayout } from './components/layout/AppLayout'
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider'
import { ThemeProvider } from './context/ThemeContext'
import { HomeSection } from './components/sections/HomeSection'
import { AboutSection } from './components/sections/AboutSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { TechInterestsSection } from './components/sections/TechInterestsSection'
import { ContactSection } from './components/sections/ContactSection'
import { SectionExpandTransition } from './components/ui/SectionExpandTransition'

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <SmoothScrollProvider>
          <AppLayout>
            <HomeSection />
            <AboutSection />
            <SectionExpandTransition transitionId="about-to-projects">
              <ProjectsSection />
            </SectionExpandTransition>
            <SectionExpandTransition transitionId="projects-to-experience">
              <ExperienceSection />
            </SectionExpandTransition>
            <SectionExpandTransition transitionId="experience-to-tech">
              <TechInterestsSection />
            </SectionExpandTransition>
            <SectionExpandTransition transitionId="tech-to-contact">
              <ContactSection />
            </SectionExpandTransition>
          </AppLayout>
        </SmoothScrollProvider>
      </MotionConfig>
    </ThemeProvider>
  )
}
