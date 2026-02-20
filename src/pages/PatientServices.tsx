import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Brain, Focus, MessageCircle, Users, ArrowRight } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/ui/StaggerContainer'
import AnimatedCard from '../components/ui/AnimatedCard'

export default function PatientServices() {
  const { locale } = useParams<{ locale: string }>()
  const { t } = useTranslation(['services', 'common'])
  const currentLocale = locale || 'en'

  const services = [
    {
      slug: 'autism-rehabilitation',
      icon: Brain,
      name: t('patientServices.autism.name'),
      description: t('patientServices.autism.description'),
      features: t('patientServices.autism.features'),
    },
    {
      slug: 'adhd-program',
      icon: Focus,
      name: t('patientServices.adhd.name'),
      description: t('patientServices.adhd.description'),
      features: t('patientServices.adhd.features'),
    },
    {
      slug: 'speech-therapy',
      icon: MessageCircle,
      name: t('patientServices.speech.name'),
      description: t('patientServices.speech.description'),
      features: t('patientServices.speech.features'),
    },
    {
      slug: 'shadow-teaching',
      icon: Users,
      name: t('patientServices.shadow.name'),
      description: t('patientServices.shadow.description'),
      features: t('patientServices.shadow.features'),
    },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <div className="container">
          <FadeIn>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">{t('patientServices.title')}</h1>
            <p className="text-xl text-gray-600">{t('patientServices.subtitle')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <StaggerItem key={service.slug}>
                <AnimatedCard className="border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:border-primary-200 bg-white">
                  <Icon className="w-12 h-12 text-primary-500 mb-4" />
                  <h3 className="text-2xl font-bold mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="mb-6">
                    <h4 className="font-bold mb-3">{t('common:labels.keyFeatures')}</h4>
                    <ul className="space-y-2">
                      {Array.isArray(service.features) && service.features.map((feature: string, idx: number) => (
                        <li key={idx} className="text-gray-600 flex items-start gap-2">
                          <span className="text-primary-500 font-bold mt-1">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to={`/${currentLocale}/services/parents/${service.slug}`}
                    className="text-primary-500 font-bold flex items-center gap-2 group"
                  >
                    {t('common:cta.learnMore')} <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                </AnimatedCard>
                </StaggerItem>
              )
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <FadeIn>
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">{t('common:patientServices.ctaTitle')}</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            {t('common:patientServices.ctaDescription')}
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to={`/${currentLocale}/intake`} className="btn-primary">
              {t('common:cta.patientIntake')}
            </Link>
            <Link to={`/${currentLocale}/assessment`} className="btn-secondary">
              {t('common:cta.aiAssessment')}
            </Link>
          </div>
        </div>
        </FadeIn>
      </section>
    </div>
  )
}
