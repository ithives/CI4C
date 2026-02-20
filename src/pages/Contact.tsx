import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Mail, Phone, MapPin, MessageCircle, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import FadeIn from '../components/ui/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/ui/StaggerContainer'
import AnimatedCard from '../components/ui/AnimatedCard'

export default function Contact() {
  const { t } = useTranslation('forms')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 py-20">
        <div className="container max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-lg p-12 text-center"
          >
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring' }}>
              <CheckCircle className="w-20 h-20 text-primary-500 mx-auto mb-6" />
            </motion.div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('contact.thankYou')}</h1>
            <p className="text-xl text-gray-600">
              {t('contact.messageSent')}
            </p>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <div className="container">
          <FadeIn>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">{t('contact.title')}</h1>
            <p className="text-xl text-gray-600">{t('contact.subtitle')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <div className="container">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Contact Info Cards */}
            <StaggerItem>
            <AnimatedCard className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all">
              <Phone className="w-12 h-12 text-primary-500 mb-4" />
              <h3 className="font-bold text-lg mb-2">{t('contact.phoneLabel')}</h3>
              <p className="text-gray-600">+966 50 000 0000</p>
              <p className="text-gray-600 text-sm mt-2">{t('contact.phoneHours')}</p>
            </AnimatedCard>
            </StaggerItem>
            <StaggerItem>
            <AnimatedCard className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all">
              <Mail className="w-12 h-12 text-accent-500 mb-4" />
              <h3 className="font-bold text-lg mb-2">{t('contact.emailLabel')}</h3>
              <p className="text-gray-600">info@cl4c.com</p>
              <p className="text-gray-600 text-sm mt-2">{t('contact.emailResponse')}</p>
            </AnimatedCard>
            </StaggerItem>
            <StaggerItem>
            <AnimatedCard className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-all">
              <MessageCircle className="w-12 h-12 text-secondary-500 mb-4" />
              <h3 className="font-bold text-lg mb-2">{t('contact.whatsappLabel')}</h3>
              <p className="text-gray-600">+966 50 000 0000</p>
              <p className="text-gray-600 text-sm mt-2">{t('contact.whatsappQuick')}</p>
            </AnimatedCard>
            </StaggerItem>
          </StaggerContainer>

          {/* Contact Form */}
          <FadeIn delay={0.2}>
          <div className="max-w-2xl mx-auto bg-gray-50 p-12 rounded-xl">
            <h2 className="text-3xl font-bold mb-8">{t('contact.sendMessage')}</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  {t('contact.fields.name')}
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    {t('contact.fields.email')}
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    {t('contact.fields.phone')}
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  {t('contact.fields.subject')}
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  {t('contact.fields.message')}
                </label>
                <textarea
                  required
                  rows={6}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                ></textarea>
              </div>
              <button type="submit" className="btn-primary w-full">
                {t('buttons.submit')}
              </button>
            </form>
          </div>
          </FadeIn>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <FadeIn>
            <h2 className="text-3xl font-bold mb-8 text-center">{t('contact.ourLocations')}</h2>
          </FadeIn>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
            <AnimatedCard className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all">
              <MapPin className="w-8 h-8 text-primary-500 mb-4" />
              <h3 className="font-bold text-lg mb-2">Jeddah</h3>
              <p className="text-gray-600">Al-Rawdah District, Jeddah</p>
              <p className="text-gray-600 text-sm mt-2">+966 50 000 0001</p>
            </AnimatedCard>
            </StaggerItem>
            <StaggerItem>
            <AnimatedCard className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all">
              <MapPin className="w-8 h-8 text-accent-500 mb-4" />
              <h3 className="font-bold text-lg mb-2">Riyadh</h3>
              <p className="text-gray-600">Al-Nakheel District, Riyadh</p>
              <p className="text-gray-600 text-sm mt-2">+966 50 000 0002</p>
            </AnimatedCard>
            </StaggerItem>
            <StaggerItem>
            <AnimatedCard className="bg-white p-8 rounded-xl shadow-sm hover:shadow-xl transition-all">
              <MapPin className="w-8 h-8 text-secondary-500 mb-4" />
              <h3 className="font-bold text-lg mb-2">Eastern Province</h3>
              <p className="text-gray-600">Al-Khobar, Eastern Province</p>
              <p className="text-gray-600 text-sm mt-2">+966 50 000 0003</p>
            </AnimatedCard>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>
    </div>
  )
}
