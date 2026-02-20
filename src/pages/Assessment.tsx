import { useState, useRef, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Send, AlertCircle, CheckCircle, Download, Brain, MessageSquare, FileText, ArrowRight, Bot, User, Sparkles, Shield, TrendingUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import FadeIn from '../components/ui/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/ui/StaggerContainer'

export default function Assessment() {
  const { locale } = useParams<{ locale: string }>()
  const { t } = useTranslation(['assessment', 'common'])
  const [started, setStarted] = useState(false)
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([])
  const [input, setInput] = useState('')
  const [complete, setComplete] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const mockConversation = [
    { role: 'assistant' as const, content: 'Hello! I\'m CL4C\'s AI assessment assistant. I\'ll ask you some questions about your child to help identify potential areas that may benefit from intervention. This is a preliminary screening tool only and does not constitute a medical diagnosis. Shall we begin?' },
    { role: 'user' as const, content: 'Yes, let\'s start.' },
    { role: 'assistant' as const, content: 'Great! First, what is your child\'s name and age?' },
    { role: 'user' as const, content: 'His name is Omar and he\'s 4 years old.' },
    { role: 'assistant' as const, content: 'Thank you! Now, have you noticed any challenges with speech or language development?' },
    { role: 'user' as const, content: 'Yes, he has difficulty expressing himself and understanding complex instructions.' },
    { role: 'assistant' as const, content: 'I see. Based on your responses, I\'ve identified some areas of concern. Let me generate your assessment report.' },
  ]

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, isTyping])

  const handleStart = () => {
    setStarted(true)
    setIsTyping(true)
    setTimeout(() => {
      setMessages([mockConversation[0]])
      setIsTyping(false)
    }, 1200)
  }

  const handleSendMessage = () => {
    if (!input.trim()) return

    const newMessages = [...messages, { role: 'user' as const, content: input }]
    setMessages(newMessages)
    setInput('')

    setIsTyping(true)
    setTimeout(() => {
      const nextIndex = newMessages.length
      if (nextIndex < mockConversation.length) {
        setMessages([...newMessages, mockConversation[nextIndex]])
        setIsTyping(false)
        if (nextIndex === mockConversation.length - 1) {
          setTimeout(() => setComplete(true), 1500)
        }
      } else {
        setIsTyping(false)
      }
    }, 1200)
  }

  const progressPercent = Math.min(Math.round((messages.length / mockConversation.length) * 100), 100)

  // ──────────────────────────────────────────────
  // INTRO SCREEN
  // ──────────────────────────────────────────────
  if (!started) {
    const stepIcons = [MessageSquare, Brain, FileText]
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 relative overflow-hidden">
        {/* Decorative orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary-500/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 py-16">
          <div className="container max-w-4xl">
            {/* Hero header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center mb-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                className="w-20 h-20 bg-gradient-to-br from-primary-400 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary-500/30"
              >
                <Brain className="w-10 h-10 text-white" />
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{t('title')}</h1>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">{t('subtitle')}</p>
            </motion.div>

            {/* Steps cards */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10" staggerDelay={0.15}>
              {(t('assessment:steps', { returnObjects: true }) as string[]).map((step: string, idx: number) => {
                const Icon = stepIcons[idx] || MessageSquare
                return (
                  <StaggerItem key={idx}>
                    <motion.div
                      whileHover={{ y: -4, scale: 1.02 }}
                      className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center group hover:bg-white/15 transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-500 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:shadow-lg group-hover:shadow-primary-500/30 transition-shadow">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-xs font-bold text-primary-300 uppercase tracking-wider mb-2">
                        {t('assessment:howItWorks')} {idx + 1}
                      </div>
                      <p className="text-white/80 text-sm">{step}</p>
                    </motion.div>
                  </StaggerItem>
                )
              })}
            </StaggerContainer>

            {/* Main card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-lg border border-white/15 rounded-2xl p-8 md:p-10 max-w-2xl mx-auto"
            >
              {/* Disclaimer */}
              <div className="bg-blue-500/10 border border-blue-400/20 rounded-xl p-5 mb-8 flex gap-4">
                <AlertCircle className="w-5 h-5 text-blue-300 flex-shrink-0 mt-0.5" />
                <p className="text-blue-200 text-sm leading-relaxed">{t('disclaimer')}</p>
              </div>

              {/* Features row */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="text-center">
                  <Shield className="w-5 h-5 text-primary-300 mx-auto mb-1" />
                  <p className="text-xs text-gray-400">Private & Secure</p>
                </div>
                <div className="text-center">
                  <Sparkles className="w-5 h-5 text-accent-300 mx-auto mb-1" />
                  <p className="text-xs text-gray-400">AI-Powered</p>
                </div>
                <div className="text-center">
                  <TrendingUp className="w-5 h-5 text-secondary-300 mx-auto mb-1" />
                  <p className="text-xs text-gray-400">Evidence-Based</p>
                </div>
              </div>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(79, 179, 213, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStart}
                className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 text-lg shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-shadow"
              >
                <Sparkles className="w-5 h-5" />
                {t('intro.startButton')}
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    )
  }

  // ──────────────────────────────────────────────
  // RESULTS SCREEN
  // ──────────────────────────────────────────────
  if (complete) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 relative overflow-hidden">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />

        <div className="relative z-10 py-16">
          <div className="container max-w-3xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {/* Success header */}
              <div className="text-center mb-10">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="w-20 h-20 bg-gradient-to-br from-green-400 to-primary-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30"
                >
                  <CheckCircle className="w-10 h-10 text-white" />
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-3xl md:text-4xl font-bold text-white mb-3"
                >
                  {t('completion.heading')}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-gray-300 max-w-lg mx-auto"
                >
                  {t('completion.description')}
                </motion.p>
              </div>

              {/* Concerns card */}
              <FadeIn delay={0.3}>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 mb-6">
                  <h3 className="font-bold text-lg text-white mb-5 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-accent-400" />
                    {t('completion.concerns')}
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-white/5 rounded-xl p-5 border border-white/5 hover:border-primary-400/30 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-bold text-white">{t('assessment:results.communication.title')}</p>
                        <span className="text-xs font-bold bg-accent-500/20 text-accent-300 px-3 py-1 rounded-full">Moderate</span>
                      </div>
                      <p className="text-sm text-gray-400">{t('assessment:results.communication.description')}</p>
                      <div className="mt-3 h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '65%' }}
                          transition={{ delay: 0.8, duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-accent-500 to-accent-400 rounded-full"
                        />
                      </div>
                    </div>
                    <div className="bg-white/5 rounded-xl p-5 border border-white/5 hover:border-primary-400/30 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-bold text-white">{t('assessment:results.language.title')}</p>
                        <span className="text-xs font-bold bg-primary-500/20 text-primary-300 px-3 py-1 rounded-full">Mild</span>
                      </div>
                      <p className="text-sm text-gray-400">{t('assessment:results.language.description')}</p>
                      <div className="mt-3 h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: '40%' }}
                          transition={{ delay: 1, duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Recommended Services card */}
              <FadeIn delay={0.5}>
                <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 mb-8">
                  <h3 className="font-bold text-lg text-white mb-5 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary-400" />
                    {t('completion.recommendedServices')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="bg-gradient-to-br from-primary-500/20 to-primary-500/5 border border-primary-400/20 rounded-xl p-5 hover:border-primary-400/40 transition-all"
                    >
                      <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center mb-3">
                        <MessageSquare className="w-5 h-5 text-primary-300" />
                      </div>
                      <p className="font-bold text-white mb-1">{t('assessment:results.speechTherapy.title')}</p>
                      <p className="text-xs text-gray-400">{t('assessment:results.speechTherapy.description')}</p>
                    </motion.div>
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="bg-gradient-to-br from-accent-500/20 to-accent-500/5 border border-accent-400/20 rounded-xl p-5 hover:border-accent-400/40 transition-all"
                    >
                      <div className="w-10 h-10 bg-accent-500/20 rounded-lg flex items-center justify-center mb-3">
                        <Brain className="w-5 h-5 text-accent-300" />
                      </div>
                      <p className="font-bold text-white mb-1">{t('assessment:results.autismProgram.title')}</p>
                      <p className="text-xs text-gray-400">{t('assessment:results.autismProgram.description')}</p>
                    </motion.div>
                  </div>
                </div>
              </FadeIn>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.4 }}
                className="flex gap-4 flex-wrap justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-to-r from-primary-500 to-accent-500 text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2 shadow-lg shadow-primary-500/25"
                >
                  <Download size={18} /> {t('completion.downloadReport')}
                </motion.button>
                <Link to={`/${locale}/intake`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold py-3 px-6 rounded-xl flex items-center gap-2 hover:bg-white/15 transition-colors"
                  >
                    {t('common:cta.startIntake')} <ArrowRight size={18} />
                  </motion.div>
                </Link>
                <Link to={`/${locale}/`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white/5 border border-white/10 text-gray-300 font-bold py-3 px-6 rounded-xl flex items-center gap-2 hover:bg-white/10 transition-colors"
                  >
                    {t('common:cta.backToHome')}
                  </motion.div>
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    )
  }

  // ──────────────────────────────────────────────
  // CHAT INTERFACE
  // ──────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-secondary-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 py-6 md:py-10">
        <div className="container max-w-3xl">
          {/* Chat header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-secondary-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white font-bold text-sm">CL4C AI Assistant</h2>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-xs text-gray-400">Online</span>
                </div>
              </div>
            </div>
            {/* Progress bar */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 hidden sm:inline">{progressPercent}%</span>
              <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.5 }}
                  className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Chat container */}
          <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl overflow-hidden flex flex-col" style={{ height: 'calc(100vh - 200px)', maxHeight: '650px' }}>
            {/* Messages area */}
            <div className="flex-grow overflow-y-auto p-5 md:p-6 space-y-5 scrollbar-thin">
              <AnimatePresence>
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 15, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
                    className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                      msg.role === 'assistant'
                        ? 'bg-gradient-to-br from-primary-400 to-secondary-500'
                        : 'bg-gradient-to-br from-accent-400 to-accent-600'
                    }`}>
                      {msg.role === 'assistant'
                        ? <Bot className="w-4 h-4 text-white" />
                        : <User className="w-4 h-4 text-white" />
                      }
                    </div>
                    {/* Bubble */}
                    <div
                      className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-tr-md'
                          : 'bg-white/10 text-gray-200 border border-white/5 rounded-tl-md'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="flex gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-secondary-500 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white/10 border border-white/5 rounded-2xl rounded-tl-md px-5 py-3 flex items-center gap-1.5">
                      <motion.span
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
                        className="w-2 h-2 bg-primary-400 rounded-full"
                      />
                      <motion.span
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                        className="w-2 h-2 bg-primary-400 rounded-full"
                      />
                      <motion.span
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
                        className="w-2 h-2 bg-primary-400 rounded-full"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={chatEndRef} />
            </div>

            {/* Input area */}
            <div className="border-t border-white/10 p-4 bg-white/5">
              <div className="flex gap-3 items-center">
                <input
                  type="text"
                  placeholder={t('chat.placeholder')}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleSendMessage(); } }}
                  disabled={isTyping}
                  className="flex-grow bg-white/10 border border-white/10 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 focus:outline-none transition-all disabled:opacity-50"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isTyping}
                  className="bg-gradient-to-r from-primary-500 to-accent-500 text-white p-3 rounded-xl hover:shadow-lg hover:shadow-primary-500/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  <Send size={20} />
                </motion.button>
              </div>
              <p className="text-[10px] text-gray-600 mt-2 text-center">
                AI screening tool • Not a medical diagnosis
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
