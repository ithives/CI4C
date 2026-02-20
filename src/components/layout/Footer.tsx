import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Mail, Phone, MessageCircle } from 'lucide-react'
import StaggerContainer, { StaggerItem } from '../ui/StaggerContainer'

export default function Footer() {
  const { t } = useTranslation('common')
  const { locale } = useParams<{ locale: string }>()
  const currentLocale = locale || 'en'

  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container py-12">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <StaggerItem>
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 via-accent-500 to-secondary-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white font-bold">CL4C</span>
            </div>
            <p className="text-gray-400">{t('footer.brandDescription')}</p>
          </StaggerItem>

          {/* Quick Links */}
          <StaggerItem>
            <h3 className="font-bold mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href={`/${currentLocale}/`} className="hover:text-white hover:translate-x-1 inline-block transition-all">{t('nav.home')}</a></li>
              <li><a href={`/${currentLocale}/about`} className="hover:text-white hover:translate-x-1 inline-block transition-all">{t('nav.about')}</a></li>
              <li><a href={`/${currentLocale}/blog`} className="hover:text-white hover:translate-x-1 inline-block transition-all">{t('nav.blog')}</a></li>
              <li><a href={`/${currentLocale}/contact`} className="hover:text-white hover:translate-x-1 inline-block transition-all">{t('nav.contact')}</a></li>
            </ul>
          </StaggerItem>

          {/* Contact */}
          <StaggerItem>
            <h3 className="font-bold mb-4">{t('footer.contactTitle')}</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+966 50 000 0000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@cl4c.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle size={16} />
                <span>{t('footer.whatsappSupport')}</span>
              </li>
            </ul>
          </StaggerItem>

          {/* Newsletter */}
          <StaggerItem>
            <h3 className="font-bold mb-4">{t('footer.newsletter')}</h3>
            <div className="flex">
              <input
                type="email"
                placeholder={t('footer.newsletterPlaceholder')}
                className="flex-grow px-4 py-2 rounded-l-lg text-gray-900"
              />
              <button className="bg-primary-500 hover:bg-primary-600 px-4 py-2 rounded-r-lg font-medium">
                {t('footer.subscribe')}
              </button>
            </div>
          </StaggerItem>
        </StaggerContainer>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>{t('footer.copyright')}</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href={`/${currentLocale}/privacy`} className="hover:text-white transition-colors">{t('footer.privacy')}</a>
              <a href="#" className="hover:text-white transition-colors">{t('footer.terms')}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
