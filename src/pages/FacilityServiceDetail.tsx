import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowRight, CheckCircle } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/ui/StaggerContainer'

export default function FacilityServiceDetail() {
  const { locale, slug } = useParams<{ locale: string; slug: string }>()
  const { t } = useTranslation(['services', 'common'])
  const currentLocale = locale || 'en'

  const serviceMap: Record<string, any> = {
    'center-setup': t('facilityServices.setup'),
    'center-operations': t('facilityServices.operations'),
    'speech-therapy-packages': t('facilityServices.packages'),
  }

  const service = serviceMap[slug || ''] || serviceMap['center-setup']

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-50 to-secondary-50 py-16">
        <FadeIn>
        <div className="container">
          <Link to={`/${currentLocale}/services/business`} className="text-accent-500 font-bold mb-4 flex items-center gap-2 group">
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
                <h2 className="text-3xl font-bold mb-6">{t('common:labels.whatsIncluded')}</h2>
              </FadeIn>
              <StaggerContainer className="space-y-4 mb-12">
                {Array.isArray(service.features) && service.features.map((feature: string, idx: number) => (
                  <StaggerItem key={idx}>
                    <div className="flex items-start gap-4">
                      <CheckCircle className="w-6 h-6 text-accent-500 flex-shrink-0 mt-1" />
                      <p className="text-gray-600">{feature}</p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <FadeIn>
                <h2 className="text-3xl font-bold mb-6">{t('common:labels.ourProcess')}</h2>
              </FadeIn>
              <StaggerContainer className="space-y-6 mb-12">
                <StaggerItem>
                <div className="border-l-4 border-accent-500 pl-6 hover:bg-accent-50/50 rounded-r-lg py-2 transition-colors">
                  <h3 className="font-bold text-lg mb-2">{t('common:facilityDetail.processSteps.consultation.title')}</h3>
                  <p className="text-gray-600">{t('common:facilityDetail.processSteps.consultation.description')}</p>
                </div>
                </StaggerItem>
                <StaggerItem>
                <div className="border-l-4 border-secondary-500 pl-6 hover:bg-secondary-50/50 rounded-r-lg py-2 transition-colors">
                  <h3 className="font-bold text-lg mb-2">{t('common:facilityDetail.processSteps.assessment.title')}</h3>
                  <p className="text-gray-600">{t('common:facilityDetail.processSteps.assessment.description')}</p>
                </div>
                </StaggerItem>
                <StaggerItem>
                <div className="border-l-4 border-accent-500 pl-6 hover:bg-accent-50/50 rounded-r-lg py-2 transition-colors">
                  <h3 className="font-bold text-lg mb-2">{t('common:facilityDetail.processSteps.implementation.title')}</h3>
                  <p className="text-gray-600">{t('common:facilityDetail.processSteps.implementation.description')}</p>
                </div>
                </StaggerItem>
                <StaggerItem>
                <div className="border-l-4 border-secondary-500 pl-6 hover:bg-secondary-50/50 rounded-r-lg py-2 transition-colors">
                  <h3 className="font-bold text-lg mb-2">{t('common:facilityDetail.processSteps.monitoring.title')}</h3>
                  <p className="text-gray-600">{t('common:facilityDetail.processSteps.monitoring.description')}</p>
                </div>
                </StaggerItem>
              </StaggerContainer>

              <h2 className="text-3xl font-bold mb-6">{t('common:labels.idealFor')}</h2>
              <ul className="space-y-3 text-gray-600">
                {(t('common:facilityDetail.idealFor', { returnObjects: true }) as string[]).map((item: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-accent-500 font-bold mt-1">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar */}
            <FadeIn direction="right" delay={0.3}>
            <div>
              <div className="bg-gray-50 p-8 rounded-xl sticky top-24">
                <h3 className="text-2xl font-bold mb-6">{t('common:labels.getInTouch')}</h3>
                <p className="text-gray-600 mb-6">
                  {t('common:facilityDetail.sidebarInterested')}
                </p>
                <Link
                  to={`/${currentLocale}/inquiry`}
                  className="btn-primary block text-center flex items-center justify-center gap-2 mb-4"
                >
                  {t('common:cta.submitInquiry')} <ArrowRight size={20} />
                </Link>

                <div className="mt-8 pt-8 border-t">
                  <h4 className="font-bold mb-4">{t('common:labels.directContact')}</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    {t('common:facilityDetail.speakBizDev')}
                  </p>
                  <a href="tel:+966500000000" className="text-accent-500 font-bold hover:underline block mb-2">
                    +966 50 000 0000
                  </a>
                  <a href="mailto:business@cl4c.com" className="text-accent-500 font-bold hover:underline">
                    business@cl4c.com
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
