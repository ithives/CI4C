import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, CheckCircle } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/ui/StaggerContainer'

export default function PatientServiceDetail() {
  const { locale, slug } = useParams<{ locale: string; slug: string }>()
  const { t } = useTranslation(['services', 'common'])
  const currentLocale = locale || 'en'

  const serviceMap: Record<string, any> = {
    'autism-rehabilitation': t('patientServices.autism'),
    'adhd-program': t('patientServices.adhd'),
    'speech-therapy': t('patientServices.speech'),
    'shadow-teaching': t('patientServices.shadow'),
  }

  const service = serviceMap[slug || ''] || serviceMap['autism-rehabilitation']

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <FadeIn>
        <div className="container">
          <Link to={`/${currentLocale}/services/parents`} className="text-primary-500 font-bold mb-4 flex items-center gap-2 group">
            {t('common:cta.backToServices')}
          </Link>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">{service.name}</h1>
          <p className="text-xl text-gray-600">{service.description}</p>
        </div>
        </FadeIn>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2">
              <FadeIn>
                <h2 className="text-3xl font-bold mb-6">{t('common:labels.keyFeatures')}</h2>
              </FadeIn>
              <StaggerContainer className="space-y-4 mb-12">
                {Array.isArray(service.features) && service.features.map((feature: string, idx: number) => (
                  <StaggerItem key={idx}>
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-primary-500 flex-shrink-0 mt-1" />
                      <p className="text-gray-600">{feature}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <FadeIn>
                <h2 className="text-3xl font-bold mb-6">{t('common:serviceDetail.howItWorks')}</h2>
              </FadeIn>
              <StaggerContainer className="space-y-6 mb-12">
                <StaggerItem>
                  <div className="border-l-4 border-primary-500 pl-6 hover:bg-primary-50/50 rounded-r-lg py-2 transition-colors">
                    <h3 className="font-bold text-lg mb-2">{t('common:serviceDetail.steps.assessment.title')}</h3>
                    <p className="text-gray-600">{t('common:serviceDetail.steps.assessment.description')}</p>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="border-l-4 border-accent-500 pl-6 hover:bg-accent-50/50 rounded-r-lg py-2 transition-colors">
                    <h3 className="font-bold text-lg mb-2">{t('common:serviceDetail.steps.plan.title')}</h3>
                    <p className="text-gray-600">{t('common:serviceDetail.steps.plan.description')}</p>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="border-l-4 border-secondary-500 pl-6 hover:bg-secondary-50/50 rounded-r-lg py-2 transition-colors">
                    <h3 className="font-bold text-lg mb-2">{t('common:serviceDetail.steps.sessions.title')}</h3>
                    <p className="text-gray-600">{t('common:serviceDetail.steps.sessions.description')}</p>
                  </div>
                </StaggerItem>
                <StaggerItem>
                  <div className="border-l-4 border-primary-500 pl-6 hover:bg-primary-50/50 rounded-r-lg py-2 transition-colors">
                    <h3 className="font-bold text-lg mb-2">{t('common:serviceDetail.steps.family.title')}</h3>
                    <p className="text-gray-600">{t('common:serviceDetail.steps.family.description')}</p>
                  </div>
                </StaggerItem>
              </StaggerContainer>

              <h2 className="text-3xl font-bold mb-6">{t('common:labels.targetAgeRange')}</h2>
              <p className="text-gray-600 mb-12">{t('common:serviceDetail.targetAge')}</p>

              <h2 className="text-3xl font-bold mb-6">{t('common:labels.sessionFormat')}</h2>
              <p className="text-gray-600">{t('common:serviceDetail.sessionFormatDesc')}</p>
            </div>

            {/* Sidebar */}
            <FadeIn direction="right" delay={0.3}>
            <div>
              <div className="bg-gray-50 p-8 rounded-xl sticky top-24">
                <h3 className="text-2xl font-bold mb-6">{t('common:cta.getStarted')}</h3>
                <p className="text-gray-600 mb-6">
                  {t('common:serviceDetail.sidebarReady')}
                </p>
                <div className="space-y-4">
                  <Link
                    to={`/${currentLocale}/intake`}
                    className="btn-primary block text-center flex items-center justify-center gap-2"
                  >
                    {t('common:cta.patientIntake')} <ArrowRight size={20} />
                  </Link>
                  <Link
                    to={`/${currentLocale}/assessment`}
                    className="btn-outline block text-center flex items-center justify-center gap-2"
                  >
                    {t('common:cta.aiAssessment')} <ArrowRight size={20} />
                  </Link>
                </div>

                <div className="mt-8 pt-8 border-t">
                  <h4 className="font-bold mb-4">{t('common:labels.questions')}</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    {t('common:serviceDetail.contactSpecialist')}
                  </p>
                  <a href="tel:+966500000000" className="text-primary-500 font-bold hover:underline">
                    +966 50 000 0000
                  </a>
                </div>
              </div>
            </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  )
}
