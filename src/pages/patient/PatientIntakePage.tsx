import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload, User, Users, Heart, Baby,
  FileCheck, ChevronRight, ChevronLeft, CheckCircle,
  Stethoscope, Brain, DollarSign
} from 'lucide-react'
import DocumentUploader from '../../components/ui/DocumentUploader'
import type { UploadedDocument } from '../../types/patient'

// ── Step definitions ────────────────────────────────────────────────────────
const STEPS = [
  { id: 1,  icon: Upload,       label: 'Documents',            labelAr: 'الوثائق الرسمية' },
  { id: 2,  icon: User,         label: 'Case ID',              labelAr: 'تعريف الحالة' },
  { id: 3,  icon: Users,        label: 'Family Info',          labelAr: 'معلومات الأسرة' },
  { id: 4,  icon: DollarSign,   label: 'Socio-Economic',       labelAr: 'الوضع المادي' },
  { id: 5,  icon: Heart,        label: 'Family Health',        labelAr: 'صحة الأسرة' },
  { id: 6,  icon: Stethoscope,  label: 'Pregnancy & Birth',    labelAr: 'الحمل والولادة' },
  { id: 7,  icon: Baby,         label: 'Development',          labelAr: 'التطور' },
  { id: 8,  icon: Brain,        label: 'Current Abilities',    labelAr: 'القدرات الحالية' },
  { id: 9,  icon: FileCheck,    label: 'Review & Submit',      labelAr: 'مراجعة وإرسال' },
]

// ── Reusable field styles ───────────────────────────────────────────────────
const input = 'w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 outline-none transition-all bg-white'
const selectCls = input
const label = 'block text-sm font-medium text-gray-700 mb-1.5'
const req = <span className="text-red-500">*</span>

function SectionTitle({ icon: Icon, title, subtitle }: { icon: React.ElementType; title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
        <Icon size={20} className="text-primary-500" />{title}
      </h2>
      {subtitle && <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>}
    </div>
  )
}

function CheckRow({ checked, onChange, label: lbl }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group py-1">
      <div
        onClick={() => onChange(!checked)}
        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${checked ? 'bg-primary-500 border-primary-500' : 'border-gray-300 group-hover:border-primary-400'}`}
      >
        {checked && <CheckCircle size={11} className="text-white" />}
      </div>
      <span className="text-sm text-gray-700">{lbl}</span>
    </label>
  )
}

export default function PatientIntakePage() {
  const { locale } = useParams<{ locale: string }>()
  const navigate = useNavigate()
  const isAr = locale === 'ar'

  const [currentStep, setCurrentStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  // ── Step 1: Documents ──────────────────────────────────────────────────────
  const [documents, setDocuments] = useState<UploadedDocument[]>([])

  // ── Step 2: Case Identification ───────────────────────────────────────────
  const [childName, setChildName] = useState('')
  const [childGender, setChildGender] = useState('')
  const [childDob, setChildDob] = useState('')
  const [childNationality, setChildNationality] = useState('')
  const [childBirthplace, setChildBirthplace] = useState('')
  const [guardianName, setGuardianName] = useState('')
  const [guardianPhone, setGuardianPhone] = useState('')
  const [guardianAddress, setGuardianAddress] = useState('')
  const [referralReason, setReferralReason] = useState('')
  const [caseSummary, setCaseSummary] = useState('')

  // ── Step 3: Family Information ────────────────────────────────────────────
  const [fatherName, setFatherName] = useState('')
  const [fatherDob, setFatherDob] = useState('')
  const [fatherEducation, setFatherEducation] = useState('')
  const [fatherOccupation, setFatherOccupation] = useState('')
  const [fatherPhone, setFatherPhone] = useState('')
  const [motherName, setMotherName] = useState('')
  const [motherDob, setMotherDob] = useState('')
  const [motherEducation, setMotherEducation] = useState('')
  const [motherOccupation, setMotherOccupation] = useState('')
  const [motherPhone, setMotherPhone] = useState('')
  const [livesWith, setLivesWith] = useState('')
  const [consanguinity, setConsanguinity] = useState('')
  const [siblingsBoys, setSiblingsBoys] = useState('')
  const [siblingsGirls, setSiblingsGirls] = useState('')
  const [parentsSeparated, setParentsSeparated] = useState('')

  // ── Step 4: Socio-Economic ────────────────────────────────────────────────
  const [incomeSource, setIncomeSource] = useState('')
  const [incomeType, setIncomeType] = useState('')
  const [totalSalary, setTotalSalary] = useState('')
  const [familyPressure, setFamilyPressure] = useState('')

  // ── Step 5: Family Health History ────────────────────────────────────────
  const [famEpilepsy, setFamEpilepsy] = useState(false)
  const [famMotorDelay, setFamMotorDelay] = useState(false)
  const [famHearing, setFamHearing] = useState(false)
  const [famVision, setFamVision] = useState(false)
  const [famLearning, setFamLearning] = useState(false)
  const [famIntellectual, setFamIntellectual] = useState(false)
  const [famAutism, setFamAutism] = useState(false)
  const [famHyperactivity, setFamHyperactivity] = useState(false)
  const [famLanguageDelay, setFamLanguageDelay] = useState(false)
  const [famBehavioral, setFamBehavioral] = useState(false)

  // ── Step 6: Pregnancy & Birth ─────────────────────────────────────────────
  const [motherAgeAtPregnancy, setMotherAgeAtPregnancy] = useState('')
  const [pregnancyDuration, setPregnancyDuration] = useState('')
  const [compBloodPoisoning, setCompBloodPoisoning] = useState(false)
  const [compBloodPressure, setCompBloodPressure] = useState(false)
  const [compAnemia, setCompAnemia] = useState(false)
  const [compRubella, setCompRubella] = useState(false)
  const [compMalnutrition, setCompMalnutrition] = useState(false)
  const [compXray, setCompXray] = useState(false)
  const [motherMedications, setMotherMedications] = useState('')
  const [smokingInHouse, setSmokingInHouse] = useState(false)
  const [smokingMother, setSmokingMother] = useState(false)
  const [birthPlace, setBirthPlace] = useState('')
  const [deliveryMethod, setDeliveryMethod] = useState('')
  const [birthWeight, setBirthWeight] = useState('')
  const [oxygenDeficiency, setOxygenDeficiency] = useState('')
  const [criedAtBirth, setCriedAtBirth] = useState('')
  const [incubator, setIncubator] = useState('')
  const [incubatorDuration, setIncubatorDuration] = useState('')

  // ── Step 7: Developmental History ────────────────────────────────────────
  const [devFirstWord, setDevFirstWord] = useState('')
  const [devTwoWordSentence, setDevTwoWordSentence] = useState('')
  const [devSmiling, setDevSmiling] = useState('')
  const [devImitation, setDevImitation] = useState('')
  const [devTeething, setDevTeething] = useState('')
  const [devCrawling, setDevCrawling] = useState('')
  const [devSitting, setDevSitting] = useState('')
  const [devStanding, setDevStanding] = useState('')
  const [devWalking, setDevWalking] = useState('')
  const [devBabbling, setDevBabbling] = useState('')

  // ── Step 8: Current Abilities ─────────────────────────────────────────────
  const [abilToilet, setAbilToilet] = useState('')
  const [abilEating, setAbilEating] = useState('')
  const [abilDressing, setAbilDressing] = useState('')
  const [abilWalking, setAbilWalking] = useState('')
  const [abilRunning, setAbilRunning] = useState('')
  const [abilStairs, setAbilStairs] = useState('')
  const [abilPenGrip, setAbilPenGrip] = useState('')
  const [abilVerbal, setAbilVerbal] = useState('')
  const [abilSpeechProblems, setAbilSpeechProblems] = useState(false)
  const [abilEcholalia, setAbilEcholalia] = useState(false)
  const [abilReading, setAbilReading] = useState('')
  const [abilWriting, setAbilWriting] = useState('')
  const [abilMath, setAbilMath] = useState('')
  const [abilSpelling, setAbilSpelling] = useState('')

  // ── Step 9: Consent ────────────────────────────────────────────────────────
  const [consent, setConsent] = useState(false)

  // ── Validation ─────────────────────────────────────────────────────────────
  const canAdvance = () => {
    if (currentStep === 1) return documents.length > 0
    if (currentStep === 2) return !!(childName && childGender && childDob && guardianName && guardianPhone && referralReason && caseSummary)
    if (currentStep === 9) return consent
    return true
  }

  const handleSubmit = () => { if (consent) setSubmitted(true) }

  // ── Milestone field helper ─────────────────────────────────────────────────
  const MilestoneField = ({ lbl, val, setter }: { lbl: string; val: string; setter: (v: string) => void }) => (
    <div>
      <label className={label}>{lbl}</label>
      <input type="text" value={val} onChange={(e) => setter(e.target.value)} placeholder="Age in months"
        className={input} />
    </div>
  )

  const AbilityField = ({ lbl, val, setter, opts }: { lbl: string; val: string; setter: (v: string) => void; opts?: string[] }) => (
    <div>
      <label className={label}>{lbl}</label>
      {opts ? (
        <select value={val} onChange={(e) => setter(e.target.value)} className={selectCls}>
          <option value="">Select level</option>
          {opts.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : (
        <input type="text" value={val} onChange={(e) => setter(e.target.value)} className={input} />
      )}
    </div>
  )

  const abilityLevels = ['Independent', 'With assistance', 'Unable']

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto text-center py-16">
        <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30">
          <CheckCircle className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          {isAr ? 'تم إرسال الاستمارة!' : 'Intake Submitted!'}
        </h2>
        <p className="text-gray-500 mb-8">
          {isAr
            ? 'استمارتك قيد المراجعة. سيتواصل معك فريقنا خلال 24-48 ساعة.'
            : 'Your intake form is now under review. Our team will contact you within 24-48 hours.'}
        </p>
        <button onClick={() => navigate(`/${locale}/patient/dashboard`)}
          className="bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold px-8 py-3 rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-xl transition-all">
          {isAr ? 'العودة للوحة التحكم' : 'Back to Dashboard'}
        </button>
      </motion.div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {isAr ? 'استمارة دراسة الحالة' : 'Patient Case Study Form'}
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          {isAr ? 'يرجى تعبئة جميع الخانات بدقة لضمان أفضل خدمة لطفلك'
            : 'Complete all sections accurately to ensure the best service for your child'}
        </p>
      </div>

      {/* Step progress — compact pill strip */}
      <div className="flex items-center gap-1 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        {STEPS.map((step, i) => {
          const Icon = step.icon
          const isActive = currentStep === step.id
          const isDone = currentStep > step.id
          return (
            <div key={step.id} className="flex items-center gap-1 flex-shrink-0">
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                isDone ? 'bg-green-100 text-green-700' :
                isActive ? 'bg-primary-500 text-white shadow-md shadow-primary-500/30' :
                'bg-gray-100 text-gray-400'
              }`}>
                {isDone ? <CheckCircle size={12} /> : <Icon size={12} />}
                <span className="hidden sm:inline">{isAr ? step.labelAr : step.label}</span>
                <span className="sm:hidden">{step.id}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`w-3 h-0.5 flex-shrink-0 ${isDone ? 'bg-green-300' : 'bg-gray-200'}`} />}
            </div>
          )
        })}
      </div>

      {/* Step content */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
        <AnimatePresence mode="wait">

          {/* ── STEP 1: Official Documents (GATED) ──────────────────────── */}
          {currentStep === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <SectionTitle icon={Upload}
                title={isAr ? 'رفع الوثائق الرسمية' : 'Upload Official Documents'}
                subtitle={isAr
                  ? 'يجب رفع وثيقة رسمية واحدة على الأقل للمتابعة (تقرير طبي، خطاب إحالة، تقييم نفسي)'
                  : 'Upload at least one official document to proceed. E.g. medical report, referral letter, psychological evaluation.'} />
              <DocumentUploader value={documents} onChange={setDocuments}
                label={isAr ? 'الوثائق الرسمية' : 'Official Documents'}
                hint={isAr ? 'تقارير طبية، خطابات إحالة، تشخيصات' : 'Medical reports, referral letters, diagnoses'} />
            </motion.div>
          )}

          {/* ── STEP 2: Case Identification ──────────────────────────────── */}
          {currentStep === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
              <SectionTitle icon={User}
                title={isAr ? 'معلومات تعريفية بالحالة' : 'Case Identification'}
                subtitle={isAr ? 'البيانات الأساسية للطفل وولي الأمر' : 'Basic information about the child and guardian'} />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className={label}>Child's Full Name (Quadrinominal) / اسم الطفل الرباعي {req}</label>
                  <input type="text" value={childName} onChange={(e) => setChildName(e.target.value)} className={input} placeholder="First Middle Grand Family" />
                </div>
                <div>
                  <label className={label}>Gender / الجنس {req}</label>
                  <select value={childGender} onChange={(e) => setChildGender(e.target.value)} className={selectCls}>
                    <option value="">Select / اختر</option>
                    <option value="male">Male / ذكر</option>
                    <option value="female">Female / أنثى</option>
                  </select>
                </div>
                <div>
                  <label className={label}>Date of Birth / تاريخ الميلاد {req}</label>
                  <input type="date" value={childDob} onChange={(e) => setChildDob(e.target.value)} className={input} />
                </div>
                <div>
                  <label className={label}>Nationality / الجنسية</label>
                  <input type="text" value={childNationality} onChange={(e) => setChildNationality(e.target.value)} className={input} placeholder="Saudi / سعودي" />
                </div>
                <div>
                  <label className={label}>Place of Birth / مكان الميلاد</label>
                  <input type="text" value={childBirthplace} onChange={(e) => setChildBirthplace(e.target.value)} className={input} placeholder="City / المدينة" />
                </div>
              </div>

              <hr className="border-gray-100 my-2" />
              <h3 className="font-semibold text-gray-800 text-sm">Guardian Information / معلومات ولي الأمر</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={label}>Guardian's Name / اسم ولي الأمر {req}</label>
                  <input type="text" value={guardianName} onChange={(e) => setGuardianName(e.target.value)} className={input} />
                </div>
                <div>
                  <label className={label}>Contact Numbers / أرقام للاتصال {req}</label>
                  <input type="tel" value={guardianPhone} onChange={(e) => setGuardianPhone(e.target.value)} className={input} placeholder="+966 5X XXX XXXX" />
                </div>
                <div className="md:col-span-2">
                  <label className={label}>Address / عنوان الحالة</label>
                  <input type="text" value={guardianAddress} onChange={(e) => setGuardianAddress(e.target.value)} className={input} placeholder="City, District / المدينة، الحي" />
                </div>
                <div className="md:col-span-2">
                  <label className={label}>Reason for Referral / سبب التحويل {req}</label>
                  <input type="text" value={referralReason} onChange={(e) => setReferralReason(e.target.value)} className={input}
                    placeholder="e.g. Speech delay / تأخر في النطق، ASD diagnosis" />
                </div>
                <div className="md:col-span-2">
                  <label className={label}>Summary of Case Problem / ملخص مشكلة الحالة {req}</label>
                  <textarea value={caseSummary} onChange={(e) => setCaseSummary(e.target.value)} rows={4}
                    className={`${input} resize-none`}
                    placeholder="Describe the child's condition, challenges, and what support you are seeking..." />
                </div>
              </div>
            </motion.div>
          )}

          {/* ── STEP 3: Family Information ────────────────────────────────── */}
          {currentStep === 3 && (
            <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
              <SectionTitle icon={Users}
                title={isAr ? 'معلومات الأسرة' : 'Family Information'}
                subtitle={isAr ? 'معلومات الوالدين والوضع الأسري' : 'Parents information and family situation'} />

              {/* Parents comparison table */}
              {[
                { role: 'Father / الأب', name: fatherName, setName: setFatherName, dob: fatherDob, setDob: setFatherDob, edu: fatherEducation, setEdu: setFatherEducation, occ: fatherOccupation, setOcc: setFatherOccupation, phone: fatherPhone, setPhone: setFatherPhone },
                { role: 'Mother / الأم', name: motherName, setName: setMotherName, dob: motherDob, setDob: setMotherDob, edu: motherEducation, setEdu: setMotherEducation, occ: motherOccupation, setOcc: setMotherOccupation, phone: motherPhone, setPhone: setMotherPhone },
              ].map((p) => (
                <div key={p.role} className="border border-gray-100 rounded-2xl p-4">
                  <p className="font-semibold text-gray-700 text-sm mb-3">{p.role}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className={label}>Name / الاسم</label>
                      <input type="text" value={p.name} onChange={(e) => p.setName(e.target.value)} className={input} />
                    </div>
                    <div>
                      <label className={label}>Date of Birth / تاريخ الميلاد</label>
                      <input type="date" value={p.dob} onChange={(e) => p.setDob(e.target.value)} className={input} />
                    </div>
                    <div>
                      <label className={label}>Education Level / المستوى التعليمي</label>
                      <select value={p.edu} onChange={(e) => p.setEdu(e.target.value)} className={selectCls}>
                        <option value="">Select</option>
                        <option>Primary / ابتدائي</option>
                        <option>Intermediate / متوسط</option>
                        <option>Secondary / ثانوي</option>
                        <option>Bachelor / بكالوريوس</option>
                        <option>Postgraduate / دراسات عليا</option>
                      </select>
                    </div>
                    <div>
                      <label className={label}>Occupation / المهنة</label>
                      <input type="text" value={p.occ} onChange={(e) => p.setOcc(e.target.value)} className={input} />
                    </div>
                    <div>
                      <label className={label}>Phone / رقم الهاتف</label>
                      <input type="tel" value={p.phone} onChange={(e) => p.setPhone(e.target.value)} className={input} />
                    </div>
                  </div>
                </div>
              ))}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={label}>Child lives with / مع من يقيم الطفل؟</label>
                  <select value={livesWith} onChange={(e) => setLivesWith(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="father">Father / الأب</option>
                    <option value="mother">Mother / الأم</option>
                    <option value="both">Both / كلاهما</option>
                    <option value="other">Other / آخر</option>
                  </select>
                </div>
                <div>
                  <label className={label}>Consanguinity / صلة القرابة بين الوالدين</label>
                  <select value={consanguinity} onChange={(e) => setConsanguinity(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="none">None / لا يوجد</option>
                    <option value="first_cousin">First Cousins / أبناء عم/خال</option>
                    <option value="second_cousin">Second Cousins / أبناء عم/خال من الدرجة الثانية</option>
                    <option value="other">Other relative / قريب آخر</option>
                  </select>
                </div>
                <div>
                  <label className={label}>Siblings — Boys / الإخوة ذكور</label>
                  <input type="number" min="0" value={siblingsBoys} onChange={(e) => setSiblingsBoys(e.target.value)} className={input} placeholder="0" />
                </div>
                <div>
                  <label className={label}>Siblings — Girls / الإخوة إناث</label>
                  <input type="number" min="0" value={siblingsGirls} onChange={(e) => setSiblingsGirls(e.target.value)} className={input} placeholder="0" />
                </div>
                <div className="md:col-span-2">
                  <label className={label}>Are parents separated? / هل الأبوان منفصلان؟</label>
                  <select value={parentsSeparated} onChange={(e) => setParentsSeparated(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="no">No / لا</option>
                    <option value="yes">Yes / نعم</option>
                    <option value="deceased_father">Father deceased / الأب متوفى</option>
                    <option value="deceased_mother">Mother deceased / الأم متوفاة</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── STEP 4: Socio-Economic Status ─────────────────────────────── */}
          {currentStep === 4 && (
            <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
              <SectionTitle icon={DollarSign}
                title={isAr ? 'الوضع المادي والاجتماعي' : 'Socio-Economic Status'}
                subtitle={isAr ? 'هذه المعلومات سرية وتُستخدم لتقديم الدعم المناسب' : 'This information is confidential and used to provide appropriate support'} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={label}>Source of Family Income / مصدر دخل الأسرة</label>
                  <select value={incomeSource} onChange={(e) => setIncomeSource(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="father">Father / الأب</option>
                    <option value="mother">Mother / الأم</option>
                    <option value="both">Both / كلاهما</option>
                    <option value="other">Other / آخر</option>
                  </select>
                </div>
                <div>
                  <label className={label}>Income Type / نوع الدخل</label>
                  <select value={incomeType} onChange={(e) => setIncomeType(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="current">Current salary / حالي</option>
                    <option value="pension">Pension / تقاعدي</option>
                    <option value="commercial">Commercial / تجاري</option>
                    <option value="social_support">Social support / ضمان اجتماعي</option>
                  </select>
                </div>
                <div>
                  <label className={label}>Total Salary (SAR) / مجموع الراتب</label>
                  <input type="number" value={totalSalary} onChange={(e) => setTotalSalary(e.target.value)} className={input} placeholder="e.g. 8000" />
                </div>
                <div>
                  <label className={label}>Family under psychological pressure? / ضغوط نفسية؟</label>
                  <select value={familyPressure} onChange={(e) => setFamilyPressure(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="no">No / لا</option>
                    <option value="mild">Mild / خفيفة</option>
                    <option value="moderate">Moderate / متوسطة</option>
                    <option value="severe">Severe / شديدة</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── STEP 5: Family Health History ────────────────────────────── */}
          {currentStep === 5 && (
            <motion.div key="s5" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <SectionTitle icon={Heart}
                title={isAr ? 'التاريخ الصحي للعائلة' : 'Family Health History'}
                subtitle={isAr ? 'هل يوجد أقارب مصابون بالحالات التالية؟' : 'Are there relatives with any of the following conditions?'} />
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700 mb-4">
                Check all that apply among blood relatives (grandparents, aunts, uncles, siblings)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
                <CheckRow checked={famEpilepsy}     onChange={setFamEpilepsy}     label="Epilepsy / نوبات صرع" />
                <CheckRow checked={famMotorDelay}   onChange={setFamMotorDelay}   label="Motor Delay / تأخر حركي" />
                <CheckRow checked={famHearing}      onChange={setFamHearing}      label="Hearing Impairment / إعاقة سمعية" />
                <CheckRow checked={famVision}       onChange={setFamVision}       label="Visual Impairment / إعاقة بصرية" />
                <CheckRow checked={famLearning}     onChange={setFamLearning}     label="Learning Disabilities / صعوبات تعلم" />
                <CheckRow checked={famIntellectual} onChange={setFamIntellectual} label="Intellectual Disability / إعاقة عقلية" />
                <CheckRow checked={famAutism}       onChange={setFamAutism}       label="Autism Disorders / اضطرابات توحد" />
                <CheckRow checked={famHyperactivity}onChange={setFamHyperactivity}label="Hyperactivity / نشاط زائد" />
                <CheckRow checked={famLanguageDelay}onChange={setFamLanguageDelay}label="Language Delay / تأخر في اللغة" />
                <CheckRow checked={famBehavioral}   onChange={setFamBehavioral}   label="Behavioral Problems / مشكلات سلوكية" />
              </div>
            </motion.div>
          )}

          {/* ── STEP 6: Pregnancy & Birth ─────────────────────────────────── */}
          {currentStep === 6 && (
            <motion.div key="s6" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
              <SectionTitle icon={Stethoscope}
                title={isAr ? 'التاريخ الصحي (الحمل والولادة)' : 'Medical History — Pregnancy & Birth'} />

              <h3 className="font-semibold text-gray-700 text-sm border-b border-gray-100 pb-2">Pregnancy / مرحلة الحمل</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={label}>Mother's age at pregnancy / عمر الأم عند الحمل</label>
                  <input type="number" value={motherAgeAtPregnancy} onChange={(e) => setMotherAgeAtPregnancy(e.target.value)} className={input} placeholder="e.g. 28" />
                </div>
                <div>
                  <label className={label}>Pregnancy duration (weeks) / مدة الحمل</label>
                  <input type="number" value={pregnancyDuration} onChange={(e) => setPregnancyDuration(e.target.value)} className={input} placeholder="e.g. 38" />
                </div>
              </div>
              <div>
                <label className={label}>Pregnancy complications / مضاعفات الحمل (check all that apply)</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-1 mt-2">
                  <CheckRow checked={compBloodPoisoning} onChange={setCompBloodPoisoning} label="Blood poisoning / تسمم دم" />
                  <CheckRow checked={compBloodPressure}  onChange={setCompBloodPressure}  label="Blood pressure / ضغط دم" />
                  <CheckRow checked={compAnemia}         onChange={setCompAnemia}         label="Anemia / فقر دم" />
                  <CheckRow checked={compRubella}        onChange={setCompRubella}        label="German Measles / الحصبة الألمانية" />
                  <CheckRow checked={compMalnutrition}   onChange={setCompMalnutrition}   label="Malnutrition / سوء تغذية" />
                  <CheckRow checked={compXray}           onChange={setCompXray}           label="X-ray exposure / تعرض للأشعة" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={label}>Mother took medications/stabilizers? / تناولت الأم أدوية؟</label>
                  <input type="text" value={motherMedications} onChange={(e) => setMotherMedications(e.target.value)} className={input} placeholder="List medications or 'None'" />
                </div>
                <div>
                  <label className={label}>Smoking / التدخين</label>
                  <div className="flex gap-4 mt-1">
                    <CheckRow checked={smokingInHouse} onChange={setSmokingInHouse} label="In the house / في المنزل" />
                    <CheckRow checked={smokingMother}  onChange={setSmokingMother}  label="Mother / الأم" />
                  </div>
                </div>
              </div>

              <h3 className="font-semibold text-gray-700 text-sm border-b border-gray-100 pb-2 mt-2">Birth / مرحلة الولادة</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={label}>Place of birth / مكان الولادة</label>
                  <input type="text" value={birthPlace} onChange={(e) => setBirthPlace(e.target.value)} className={input} placeholder="Hospital name / اسم المستشفى" />
                </div>
                <div>
                  <label className={label}>Delivery method / طريقة الولادة</label>
                  <select value={deliveryMethod} onChange={(e) => setDeliveryMethod(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="normal">Normal / طبيعية</option>
                    <option value="csection">C-section / قيصرية</option>
                    <option value="vacuum">Vacuum / شفط</option>
                    <option value="forceps">Forceps / ملقط</option>
                  </select>
                </div>
                <div>
                  <label className={label}>Birth weight (kg) / وزن الطفل عند الولادة</label>
                  <input type="number" step="0.1" value={birthWeight} onChange={(e) => setBirthWeight(e.target.value)} className={input} placeholder="e.g. 3.2" />
                </div>
                <div>
                  <label className={label}>Oxygen deficiency? / نقص أوكسجين؟</label>
                  <select value={oxygenDeficiency} onChange={(e) => setOxygenDeficiency(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="no">No / لا</option>
                    <option value="yes">Yes / نعم</option>
                  </select>
                </div>
                <div>
                  <label className={label}>Cried at birth? / صرخ عند الولادة؟</label>
                  <select value={criedAtBirth} onChange={(e) => setCriedAtBirth(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="yes_immediately">Yes, immediately / نعم، فوراً</option>
                    <option value="yes_delayed">Yes, delayed / نعم، مع تأخر</option>
                    <option value="no">No / لا</option>
                  </select>
                </div>
                <div>
                  <label className={label}>Placed in incubator? / وضع في حضانة؟</label>
                  <select value={incubator} onChange={(e) => setIncubator(e.target.value)} className={selectCls}>
                    <option value="">Select</option>
                    <option value="no">No / لا</option>
                    <option value="yes">Yes / نعم</option>
                  </select>
                </div>
                {incubator === 'yes' && (
                  <div>
                    <label className={label}>Incubator duration & reason / المدة والسبب</label>
                    <input type="text" value={incubatorDuration} onChange={(e) => setIncubatorDuration(e.target.value)} className={input} placeholder="e.g. 2 weeks, jaundice" />
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ── STEP 7: Developmental History ───────────────────────────────── */}
          {currentStep === 7 && (
            <motion.div key="s7" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <SectionTitle icon={Baby}
                title={isAr ? 'التاريخ التطوري' : 'Developmental History'}
                subtitle={isAr ? 'العمر عند ظهور كل مهارة (بالأشهر)' : 'Age when each skill appeared (in months)'} />
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-700">
                Enter the age in months when the skill first appeared. Leave blank if not yet achieved or unknown.
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <MilestoneField lbl="First word / نطق أول كلمة"         val={devFirstWord}        setter={setDevFirstWord} />
                <MilestoneField lbl="Two-word sentence / جملة من كلمتين" val={devTwoWordSentence}   setter={setDevTwoWordSentence} />
                <MilestoneField lbl="Babbling / المناغاة"                val={devBabbling}         setter={setDevBabbling} />
                <MilestoneField lbl="Smiling / الابتسام"                 val={devSmiling}          setter={setDevSmiling} />
                <MilestoneField lbl="Imitation / التقليد"                val={devImitation}        setter={setDevImitation} />
                <MilestoneField lbl="Teething / التسنين"                 val={devTeething}         setter={setDevTeething} />
                <MilestoneField lbl="Crawling / الحبو"                   val={devCrawling}         setter={setDevCrawling} />
                <MilestoneField lbl="Sitting / الجلوس"                   val={devSitting}          setter={setDevSitting} />
                <MilestoneField lbl="Standing / الوقوف"                  val={devStanding}         setter={setDevStanding} />
                <MilestoneField lbl="Walking / المشي"                    val={devWalking}          setter={setDevWalking} />
              </div>
            </motion.div>
          )}

          {/* ── STEP 8: Current Abilities ─────────────────────────────────── */}
          {currentStep === 8 && (
            <motion.div key="s8" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
              <SectionTitle icon={Brain}
                title={isAr ? 'القدرات والمهارات الحالية' : 'Current Abilities & Skills'}
                subtitle={isAr ? 'وصف مستوى الطفل الحالي في كل مجال' : 'Describe the child\'s current level in each domain'} />

              <div className="border border-gray-100 rounded-2xl p-4 space-y-3">
                <p className="font-semibold text-gray-700 text-sm">Self-Reliance / الاستقلال الذاتي</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <AbilityField lbl="Toilet use / دخول الحمام"  val={abilToilet}   setter={setAbilToilet}   opts={abilityLevels} />
                  <AbilityField lbl="Eating alone / الأكل"       val={abilEating}   setter={setAbilEating}   opts={abilityLevels} />
                  <AbilityField lbl="Dressing / اللبس"           val={abilDressing} setter={setAbilDressing} opts={abilityLevels} />
                </div>
              </div>

              <div className="border border-gray-100 rounded-2xl p-4 space-y-3">
                <p className="font-semibold text-gray-700 text-sm">Motor Skills / المهارات الحركية</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <AbilityField lbl="Walking / المشي"          val={abilWalking}  setter={setAbilWalking}  opts={abilityLevels} />
                  <AbilityField lbl="Running / الجري"          val={abilRunning}  setter={setAbilRunning}  opts={abilityLevels} />
                  <AbilityField lbl="Stairs / صعود السلم"      val={abilStairs}   setter={setAbilStairs}   opts={abilityLevels} />
                  <AbilityField lbl="Pen grip / مسك القلم"     val={abilPenGrip}  setter={setAbilPenGrip}  opts={abilityLevels} />
                </div>
              </div>

              <div className="border border-gray-100 rounded-2xl p-4 space-y-3">
                <p className="font-semibold text-gray-700 text-sm">Communication / التواصل</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <AbilityField lbl="Verbal expression / التعبير اللفظي" val={abilVerbal} setter={setAbilVerbal}
                    opts={['Age-appropriate', 'Delayed', 'Non-verbal']} />
                </div>
                <div className="flex gap-6 mt-2">
                  <CheckRow checked={abilSpeechProblems} onChange={setAbilSpeechProblems} label="Speech problems / مشكلات النطق" />
                  <CheckRow checked={abilEcholalia}      onChange={setAbilEcholalia}      label="Echolalia / المصاداة" />
                </div>
              </div>

              <div className="border border-gray-100 rounded-2xl p-4 space-y-3">
                <p className="font-semibold text-gray-700 text-sm">Academic Skills / المهارات الأكاديمية</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <AbilityField lbl="Reading / القراءة"   val={abilReading}  setter={setAbilReading}  opts={abilityLevels} />
                  <AbilityField lbl="Writing / الكتابة"   val={abilWriting}  setter={setAbilWriting}  opts={abilityLevels} />
                  <AbilityField lbl="Math / الحساب"       val={abilMath}     setter={setAbilMath}     opts={abilityLevels} />
                  <AbilityField lbl="Spelling / الإملاء"  val={abilSpelling} setter={setAbilSpelling} opts={abilityLevels} />
                </div>
              </div>
            </motion.div>
          )}

          {/* ── STEP 9: Review & Submit ───────────────────────────────────── */}
          {currentStep === 9 && (
            <motion.div key="s9" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
              <SectionTitle icon={FileCheck}
                title={isAr ? 'مراجعة وإرسال' : 'Review & Submit'}
                subtitle={isAr ? 'راجع المعلومات قبل الإرسال' : 'Review the key details before submitting'} />

              <div className="space-y-3">
                {[
                  { title: `Documents (${documents.length})`, items: documents.map((d) => d.name) },
                  { title: 'Child', items: [`${childName} | ${childGender} | DOB: ${childDob}`, `Nationality: ${childNationality || '—'}`, `Birthplace: ${childBirthplace || '—'}`] },
                  { title: 'Guardian', items: [`${guardianName} | ${guardianPhone}`, `Address: ${guardianAddress || '—'}`] },
                  { title: 'Referral', items: [referralReason, caseSummary] },
                  { title: 'Family', items: [`Father: ${fatherName || '—'} | Mother: ${motherName || '—'}`, `Lives with: ${livesWith || '—'} | Siblings: ${siblingsBoys || '0'}B ${siblingsGirls || '0'}G`] },
                  { title: 'Birth', items: [`Delivery: ${deliveryMethod || '—'} | Weight: ${birthWeight || '—'} kg`, `Oxygen deficiency: ${oxygenDeficiency || '—'}`] },
                ].map((section) => (
                  <div key={section.title} className="bg-gray-50 rounded-xl p-4">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">{section.title}</p>
                    {section.items.map((item, i) => item && <p key={i} className="text-sm text-gray-700">• {item}</p>)}
                  </div>
                ))}
              </div>

              <label className="flex items-start gap-3 cursor-pointer p-4 bg-primary-50 border border-primary-200 rounded-xl mt-2">
                <div
                  onClick={() => setConsent(!consent)}
                  className={`w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center mt-0.5 transition-all ${consent ? 'bg-primary-500 border-primary-500' : 'border-primary-300'}`}>
                  {consent && <CheckCircle size={12} className="text-white" />}
                </div>
                <span className="text-sm text-gray-700">
                  {isAr
                    ? 'أقر بأن جميع المعلومات المقدمة دقيقة وأوافق على استخدام CI4C لهذه المعلومات لتقديم الخدمات لطفلي.'
                    : 'I confirm all information is accurate and consent to CI4C using this information to provide services to my child.'}
                </span>
              </label>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
          <button
            onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
            disabled={currentStep === 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} /> {isAr ? 'السابق' : 'Back'}
          </button>
          <span className="text-xs text-gray-400">{currentStep} / {STEPS.length}</span>
          {currentStep < STEPS.length ? (
            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
              onClick={() => setCurrentStep((s) => s + 1)}
              disabled={!canAdvance()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white text-sm font-semibold shadow-lg shadow-primary-500/25 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {isAr ? 'التالي' : 'Next'} <ChevronRight size={16} />
            </motion.button>
          ) : (
            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
              onClick={handleSubmit} disabled={!canAdvance()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-green-500 to-primary-500 text-white text-sm font-semibold shadow-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {isAr ? 'إرسال الاستمارة' : 'Submit Intake'} <CheckCircle size={16} />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  )
}
