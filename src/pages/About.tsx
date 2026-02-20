import { useTranslation } from 'react-i18next'
import { Award, Users, Target } from 'lucide-react'
import { motion } from 'framer-motion'
import FadeIn from '../components/ui/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/ui/StaggerContainer'
import AnimatedCard from '../components/ui/AnimatedCard'
import CountUp from '../components/ui/CountUp'

export default function About() {
  const { t } = useTranslation('common')

  const team = t('about.team', { returnObjects: true }) as Array<{ name: string; role: string; specialty: string }>

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <div className="container">
          <FadeIn>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">{t('about.title')}</h1>
            <p className="text-xl text-gray-600">{t('about.subtitle')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-white">
        <div className="container">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <StaggerItem>
              <AnimatedCard className="p-8 border-l-4 border-primary-500 bg-white rounded-r-xl hover:shadow-lg transition-all">
                <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                  <Target className="w-12 h-12 text-primary-500 mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">{t('about.mission.title')}</h3>
                <p className="text-gray-600">{t('about.mission.description')}</p>
              </AnimatedCard>
            </StaggerItem>
            <StaggerItem>
              <AnimatedCard className="p-8 border-l-4 border-accent-500 bg-white rounded-r-xl hover:shadow-lg transition-all">
                <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                  <Award className="w-12 h-12 text-accent-500 mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">{t('about.vision.title')}</h3>
                <p className="text-gray-600">{t('about.vision.description')}</p>
              </AnimatedCard>
            </StaggerItem>
            <StaggerItem>
              <AnimatedCard className="p-8 border-l-4 border-secondary-500 bg-white rounded-r-xl hover:shadow-lg transition-all">
                <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 0.3 }}>
                  <Users className="w-12 h-12 text-secondary-500 mb-4" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-4">{t('about.values.title')}</h3>
                <p className="text-gray-600">{t('about.values.description')}</p>
              </AnimatedCard>
            </StaggerItem>
          </StaggerContainer>

          <FadeIn delay={0.2}>
            <div className="bg-gray-50 p-12 rounded-xl">
              <h2 className="text-3xl font-bold mb-6">{t('about.storyTitle')}</h2>
              <p className="text-gray-600 mb-4">{t('about.storyP1')}</p>
              <p className="text-gray-600 mb-4">{t('about.storyP2')}</p>
              <p className="text-gray-600">{t('about.storyP3')}</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <FadeIn>
            <h2 className="section-title text-center mb-12">{t('about.teamTitle')}</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Array.isArray(team) && team.map((member, idx) => (
              <StaggerItem key={idx}>
                <AnimatedCard className="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition-all text-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full mx-auto mb-4"
                  />
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary-500 font-medium mb-2">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.specialty}</p>
                </AnimatedCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-accent-500 text-white">
        <div className="container">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center" staggerDelay={0.2}>
            <StaggerItem>
              <p className="text-5xl font-bold mb-2"><CountUp end={500} suffix="+" /></p>
              <p className="text-lg">{t('about.stats.families')}</p>
            </StaggerItem>
            <StaggerItem>
              <p className="text-5xl font-bold mb-2"><CountUp end={50} suffix="+" /></p>
              <p className="text-lg">{t('about.stats.specialists')}</p>
            </StaggerItem>
            <StaggerItem>
              <p className="text-5xl font-bold mb-2"><CountUp end={15} suffix="+" /></p>
              <p className="text-lg">{t('about.stats.experience')}</p>
            </StaggerItem>
            <StaggerItem>
              <p className="text-5xl font-bold mb-2"><CountUp end={10} suffix="+" /></p>
              <p className="text-lg">{t('about.stats.centers')}</p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>
    </div>
  )
}
