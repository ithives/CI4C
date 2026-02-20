import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react'

export default function PatientIntake() {
  const { locale } = useParams<{ locale: string }>()
  const { t } = useTranslation(['forms', 'common'])
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<Record<string, any>>({})
  const [submitted, setSubmitted] = useState(false)

  const totalSteps = 12
  const steps = Object.values(t('patientIntake.steps', { returnObjects: true }))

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
      // Form submitted
    }, 500)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 py-20">
        <div className="container max-w-2xl">
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <CheckCircle className="w-20 h-20 text-primary-500 mx-auto mb-6" />
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{t('common:labels.thankYou')}</h1>
            <p className="text-xl text-gray-600 mb-6">
              {t('forms:patientIntake.successMessage', 'Your intake form has been submitted successfully. Our team will review your information and contact you within 24 hours.')}
            </p>
            <p className="text-gray-600 mb-8">
              {t('forms:patientIntake.successHint', 'In the meantime, you can explore our AI assessment tool or learn more about our services.')}
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href={`/${locale}/assessment`} className="btn-primary">
                {t('common:cta.aiAssessment')}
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
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 py-20">
      <div className="container max-w-2xl">
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Header */}
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{t('patientIntake.title')}</h1>
          <p className="text-gray-600 mb-8">{t('patientIntake.subtitle')}</p>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-bold text-gray-600">
                {t('forms:patientIntake.stepOf', { current: currentStep, total: totalSteps, defaultValue: `Step ${currentStep} of ${totalSteps}` })}
              </span>
              <span className="text-sm font-bold text-primary-500">
                {Math.round((currentStep / totalSteps) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-primary-500 to-accent-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Step Indicator */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {steps[currentStep - 1]}
            </h2>

            {/* Form Fields - Simplified for demo */}
            <div className="space-y-6">
              {currentStep === 1 && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('patientIntake.fields.name')}
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.assessorName || ''}
                      onChange={(e) => handleInputChange('assessorName', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('patientIntake.fields.jobTitle')}
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.jobTitle || ''}
                      onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                    />
                  </div>
                </>
              )}

              {currentStep === 2 && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('patientIntake.fields.name')}
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.childName || ''}
                      onChange={(e) => handleInputChange('childName', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      {t('patientIntake.fields.dateOfBirth')}
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      value={formData.childDOB || ''}
                      onChange={(e) => handleInputChange('childDOB', e.target.value)}
                    />
                  </div>
                </>
              )}

              {currentStep > 2 && currentStep < 12 && (
                <div className="p-6 bg-gray-50 rounded-lg text-center text-gray-600">
                  <p>{t('forms:patientIntake.demoPlaceholder', 'Form fields for this step would appear here in the full implementation.')}</p>
                  <p className="text-sm mt-2">{t('forms:patientIntake.demoNote', 'This is a demo showing the wizard flow.')}</p>
                </div>
              )}

              {currentStep === 12 && (
                <div className="p-6 bg-gray-50 rounded-lg">
                  <h3 className="font-bold text-lg mb-4">{t('common:labels.reviewInfo')}</h3>
                  <div className="space-y-3 text-sm">
                    <p><strong>Child Name:</strong> {formData.childName || 'Not provided'}</p>
                    <p><strong>Date of Birth:</strong> {formData.childDOB || 'Not provided'}</p>
                    <p><strong>Assessor:</strong> {formData.assessorName || 'Not provided'}</p>
                  </div>
                  <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      ✓ By submitting this form, you consent to share this information with CL4C for assessment and follow-up purposes.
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
                className="flex items-center gap-2 px-6 py-2 bg-primary-500 text-white rounded-lg font-bold hover:bg-primary-600"
              >
                {t('forms:buttons.next')} <ChevronRight size={20} />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-6 py-2 bg-primary-500 text-white rounded-lg font-bold hover:bg-primary-600"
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
