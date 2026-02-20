import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react'

export default function FacilityInquiry() {
  const { locale } = useParams<{ locale: string }>()
  const { t } = useTranslation(['forms', 'common'])
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [submitted, setSubmitted] = useState(false)

  const totalSteps = 4
  const steps = Object.values(t('facilityInquiry.steps', { returnObjects: true }))

  const handleInputChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    setSubmitted(true)
    setTimeout(() => {
      // Inquiry submitted
    }, 500)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-accent-50 to-secondary-50 py-20">
        <div className="container max-w-2xl">
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <CheckCircle className="w-20 h-20 text-accent-500 mx-auto mb-6" />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('common:labels.thankYou')}</h1>
            <p className="text-xl text-gray-600 mb-6">
              {t('forms:facilityInquiry.successMessage', 'Your inquiry has been submitted successfully. Our business development team will review your information and contact you within 48 hours.')}
            </p>
            <p className="text-gray-600 mb-8">
              {t('forms:facilityInquiry.successHint', 'We look forward to discussing how CL4C can support your organization.')}
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href={`/${locale}/services/business`} className="btn-secondary">
                {t('common:cta.exploreServices')}
              </a>
              <a href={`/${locale}/`} className="btn-outline">
                {t('common:cta.backToHome')}
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent-50 to-secondary-50 py-20">
      <div className="container max-w-2xl">
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Header */}
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{t('facilityInquiry.title')}</h1>
          <p className="text-gray-600 mb-8">{t('facilityInquiry.subtitle')}</p>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-gray-600">
                {t('forms:facilityInquiry.stepOf', { current: currentStep, total: totalSteps, defaultValue: `Step ${currentStep} of ${totalSteps}` })}
              </span>
              <span className="text-sm font-bold text-accent-500">
                {Math.round((currentStep / totalSteps) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-accent-500 to-secondary-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Step Indicator */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {steps[currentStep - 1]}
            </h2>

            {/* Form Fields */}
            <div className="space-y-6">
              {currentStep === 1 && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('facilityInquiry.fields.organizationName')}
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      value={formData.orgName || ''}
                      onChange={(e) => handleInputChange('orgName', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('facilityInquiry.fields.contactPerson')}
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      value={formData.contactPerson || ''}
                      onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('facilityInquiry.fields.email')}
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      value={formData.email || ''}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                    />
                  </div>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('facilityInquiry.fields.serviceType')}
                    </label>
                    <select
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      value={formData.serviceType || ''}
                      onChange={(e) => handleInputChange('serviceType', e.target.value)}
                    >
                      <option value="">Select a service</option>
                      <option value="center_setup">Center Setup Consulting</option>
                      <option value="center_operations">Center Operations Management</option>
                      <option value="speech_therapy_packages">Speech Therapy Packages</option>
                      <option value="school_partnership">School Partnership</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('facilityInquiry.fields.budgetRange')}
                    </label>
                    <select
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      value={formData.budget || ''}
                      onChange={(e) => handleInputChange('budget', e.target.value)}
                    >
                      <option value="">Select budget range</option>
                      <option value="under_100k">Under 100K SAR</option>
                      <option value="100k_500k">100K - 500K SAR</option>
                      <option value="500k_1m">500K - 1M SAR</option>
                      <option value="over_1m">Over 1M SAR</option>
                    </select>
                  </div>
                </>
              )}

              {currentStep === 3 && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('facilityInquiry.fields.targetCapacity')}
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      value={formData.capacity || ''}
                      onChange={(e) => handleInputChange('capacity', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('facilityInquiry.fields.specificRequirements')}
                    </label>
                    <textarea
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                      rows={4}
                      value={formData.requirements || ''}
                      onChange={(e) => handleInputChange('requirements', e.target.value)}
                    ></textarea>
                  </div>
                </>
              )}

              {currentStep === 4 && (
                <div className="p-6 bg-gray-50 rounded-lg">
                  <h3 className="font-bold text-lg mb-4">{t('common:labels.reviewInfo')}</h3>
                  <div className="space-y-3 text-sm">
                    <p><strong>Organization:</strong> {formData.orgName || 'Not provided'}</p>
                    <p><strong>Contact Person:</strong> {formData.contactPerson || 'Not provided'}</p>
                    <p><strong>Email:</strong> {formData.email || 'Not provided'}</p>
                    <p><strong>Service Interest:</strong> {formData.serviceType || 'Not provided'}</p>
                    <p><strong>Budget Range:</strong> {formData.budget || 'Not provided'}</p>
                  </div>
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      ✓ By submitting this inquiry, you consent to be contacted by CL4C regarding your business needs.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 justify-between pt-8 border-t">
            <button
              onClick={handleBack}
              disabled={currentStep === 1}
              className="flex items-center gap-2 px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-bold hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} /> {t('forms:buttons.back')}
            </button>

            {currentStep < totalSteps ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2 bg-accent-500 text-white rounded-lg font-bold hover:bg-accent-600"
              >
                {t('forms:buttons.next')} <ChevronRight size={20} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-6 py-2 bg-accent-500 text-white rounded-lg font-bold hover:bg-accent-600"
              >
                {t('forms:buttons.submit')} <CheckCircle size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
