import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Building2, Cog, BookOpen, School, ArrowRight } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/ui/StaggerContainer'
import AnimatedCard from '../components/ui/AnimatedCard'

export default function FacilityServices() {
  const { locale } = useParams<{ locale: string }>()
  const { t } = useTranslation(['services', 'common'])
  const currentLocale = locale || 'en'

  const services = [
    {
      slug: 'center-setup',
      icon: Building2,
      name: t('facilityServices.setup.name'),
      description: t('facilityServices.setup.description'),
      features: t('facilityServices.setup.features'),
    },
    {
      slug: 'center-operations',
      icon: Cog,
      name: t('facilityServices.operations.name'),
      description: t('facilityServices.operations.description'),
      features: t('facilityServices.operations.features'),
    },
    {
      slug: 'speech-therapy-packages',
      icon: BookOpen,
      name: t('facilityServices.packages.name'),
      description: t('facilityServices.packages.description'),
      features: t('facilityServices.packages.features'),
    },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-50 to-secondary-50 py-16">
        <div className="container">
          <FadeIn>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">{t('facilityServices.title')}</h1>
            <p className="text-xl text-gray-600">{t('facilityServices.subtitle')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <StaggerItem key={service.slug}>
                <AnimatedCard className="border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:border-accent-200 bg-white">
                  <Icon className="w-12 h-12 text-accent-500 mb-4" />
                  <h3 className="text-2xl font-bold mb-3">{service.name}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  <div className="mb-6">
                    <h4 className="font-bold mb-3">{t('common:labels.includes')}</h4>
                    <ul className="space-y-2">
                      {Array.isArray(service.features) && service.features.map((feature: string, idx: number) => (
                        <li key={idx} className="text-gray-600 flex items-start gap-2">
                          <span className="text-accent-500 font-bold mt-1">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to={`/${currentLocale}/services/business/${service.slug}`}
                    className="text-accent-500 font-bold flex items-center gap-2 group"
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

      {/* School Partnerships */}
      <section className="py-20 bg-gray-50">
        <FadeIn direction="left">
        <div className="container">
          <div className="bg-white p-12 rounded-xl border-l-4 border-secondary-500">
            <div className="flex items-start gap-6">
              <School className="w-12 h-12 text-secondary-500 flex-shrink-0" />
              <div>
                <h2 className="text-3xl font-bold mb-4">{t('common:facilityServices.schoolPartnership.title')}</h2>
                <p className="text-gray-600 mb-6">
                  {t('common:facilityServices.schoolPartnership.description')}
                </p>
                <ul className="space-y-3 mb-6">
                  {(t('common:facilityServices.schoolPartnership.features', { returnObjects: true }) as string[]).map((feat: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="text-secondary-500 font-bold mt-1">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/${currentLocale}/inquiry`}
                  className="text-secondary-500 font-bold flex items-center gap-2 hover:gap-3 transition-all"
                >
                  {t('common:cta.inquirePartnership')} <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
        </FadeIn>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-accent-500 to-secondary-500 text-white">
        <FadeIn>
        <div className="container text-center">
          <h2 className="text-4xl font-bold mb-6">{t('common:facilityServices.ctaTitle')}</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            {t('common:facilityServices.ctaDescription')}
          </p>
          <Link to={`/${currentLocale}/inquiry`} className="bg-white text-accent-500 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 inline-block">
            {t('common:cta.submitInquiry')}
          </Link>
        </div>
        </FadeIn>
      </section>
    </div>
  )
}
