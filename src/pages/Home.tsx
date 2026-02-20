import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, Heart, Users, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import FadeIn from '../components/ui/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/ui/StaggerContainer'
import AnimatedCard from '../components/ui/AnimatedCard'

export default function Home() {
  const { locale } = useParams<{ locale: string }>()
  const { t } = useTranslation('common')
  const currentLocale = locale || 'en'

  const features = [
    { icon: Heart, title: t('home.features.compassion.title'), description: t('home.features.compassion.description') },
    { icon: Users, title: t('home.features.expert.title'), description: t('home.features.expert.description') },
    { icon: Zap, title: t('home.features.quick.title'), description: t('home.features.quick.description') },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 py-20 overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                className="text-5xl font-bold text-gray-900 mb-6"
              >
                {t('home.heroTitle')}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
                className="text-xl text-gray-600 mb-8"
              >
                {t('home.heroDescription')}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
                className="flex gap-4 flex-wrap"
              >
                <Link
                  to={`/${currentLocale}/assessment`}
                  className="btn-primary flex items-center gap-2 group"
                >
                  {t('cta.getAssessment')} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to={`/${currentLocale}/services/parents`}
                  className="btn-outline flex items-center gap-2 group"
                >
                  {t('cta.ourServices')} <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-primary-500 via-accent-500 to-secondary-500 rounded-2xl h-96 flex items-center justify-center text-white text-center animate-pulse-glow" style={{ backgroundSize: '200% 200%' }}>
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <p className="text-6xl font-bold mb-4">CL4C</p>
                  <p className="text-xl">Children Intervention for Care</p>
                </motion.div>
              </div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-accent-200 rounded-full opacity-60 animate-float" />
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-secondary-200 rounded-full opacity-50 animate-float" style={{ animationDelay: '2s' }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container">
          <FadeIn>
            <h2 className="section-title text-center mb-12">{t('home.whyChoose')}</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => {
              const Icon = feature.icon
              return (
                <StaggerItem key={idx}>
                  <AnimatedCard className="p-8 border border-gray-200 rounded-xl hover:shadow-xl transition-all duration-300 hover:border-primary-200 bg-white">
                    <motion.div whileHover={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 0.5 }}>
                      <Icon className="w-12 h-12 text-primary-500 mb-4" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </AnimatedCard>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <FadeIn>
            <h2 className="section-title text-center mb-12">{t('home.servicesTitle')}</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <FadeIn direction="left" delay={0.1}>
              <AnimatedCard className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-primary-100">
                <h3 className="text-2xl font-bold mb-4 text-primary-500">{t('home.forParents.title')}</h3>
                <p className="text-gray-600 mb-6">{t('home.forParents.description')}</p>
                <Link to={`/${currentLocale}/services/parents`} className="text-primary-500 font-bold flex items-center gap-2 group">
                  {t('cta.exploreServices')} <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </AnimatedCard>
            </FadeIn>
            <FadeIn direction="right" delay={0.2}>
              <AnimatedCard className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-transparent hover:border-accent-100">
                <h3 className="text-2xl font-bold mb-4 text-accent-500">{t('home.forBusiness.title')}</h3>
                <p className="text-gray-600 mb-6">{t('home.forBusiness.description')}</p>
                <Link to={`/${currentLocale}/services/business`} className="text-accent-500 font-bold flex items-center gap-2 group">
                  {t('cta.learnMore')} <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </AnimatedCard>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500 to-accent-500 text-white overflow-hidden">
        <FadeIn>
          <div className="container text-center">
            <h2 className="text-4xl font-bold mb-6">{t('home.ctaTitle')}</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">{t('home.ctaDescription')}</p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex gap-4 justify-center flex-wrap"
            >
              <Link to={`/${currentLocale}/assessment`} className="bg-white text-primary-500 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                {t('cta.startAssessment')}
              </Link>
              <Link to={`/${currentLocale}/intake`} className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-primary-500 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-300">
                {t('cta.patientIntake')}
              </Link>
            </motion.div>
          </div>
        </FadeIn>
      </section>
    </div>
  )
}
