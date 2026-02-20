import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Calendar, User, Clock, Share2, ArrowLeft } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'

export default function BlogArticle() {
  const { locale } = useParams<{ locale: string; slug: string }>()
  const { t } = useTranslation(['blog', 'common'])
  const currentLocale = locale || 'en'

  const article = {
    title: 'Understanding Autism: Early Signs Every Parent Should Know',
    author: 'Dr. Sarah Ahmed',
    date: '2026-02-15',
    readingTime: 7,
    category: 'Autism',
    content: `
      <h2>Introduction</h2>
      <p>Autism Spectrum Disorder (ASD) is a developmental condition that affects how individuals communicate, interact socially, and process sensory information. Early recognition of autism signs can lead to earlier intervention and better outcomes.</p>

      <h2>Key Early Signs</h2>
      <p>Parents and caregivers should be aware of the following early signs of autism:</p>
      <ul>
        <li>Limited eye contact or unusual gaze patterns</li>
        <li>Delayed speech or language development</li>
        <li>Difficulty with social interaction or understanding social cues</li>
        <li>Repetitive behaviors or interests</li>
        <li>Unusual sensory responses (covering ears, avoiding textures)</li>
        <li>Difficulty with changes in routine</li>
      </ul>

      <h2>When to Seek Help</h2>
      <p>If you notice any of these signs in your child, it's important to consult with a healthcare professional. Early intervention can make a significant difference in developmental outcomes.</p>

      <h2>Next Steps</h2>
      <p>If you're concerned about your child's development, consider starting with our AI assessment tool or scheduling a consultation with one of our specialists.</p>
    `,
    relatedPosts: [
      { slug: 'adhd-vs-autism', title: 'ADHD vs Autism: Key Differences' },
      { slug: 'speech-therapy-benefits', title: 'The Benefits of Early Speech Therapy' },
    ],
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <FadeIn>
        <div className="container max-w-3xl">
          <Link to={`/${currentLocale}/blog`} className="text-primary-500 font-bold mb-4 flex items-center gap-2 group">
            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> {t('backToBlog')}
          </Link>
          <h1 className="text-5xl font-bold text-gray-900 mb-6">{article.title}</h1>
          <div className="flex flex-wrap gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <User size={20} />
              <span>{t('author')} {article.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={20} />
              <span>{t('publishedOn')} {new Date(article.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={20} />
              <span>{article.readingTime} {t('readingTime')}</span>
            </div>
          </div>
        </div>
        </FadeIn>
      </section>

      {/* Featured Image */}
      <section className="bg-gray-100 py-12">
        <div className="container max-w-3xl">
          <div className="bg-gradient-to-br from-primary-100 to-accent-100 h-96 rounded-xl flex items-center justify-center">
            <span className="text-gray-400 font-bold text-lg">{t('blog:featuredImage', 'Featured Image')}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <FadeIn>
        <div className="container max-w-3xl">
          <div className="prose prose-lg max-w-none mb-12">
            <div dangerouslySetInnerHTML={{ __html: article.content }} />
          </div>

          {/* Share Buttons */}
          <div className="border-t pt-8 mb-12">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Share2 size={20} /> {t('shareOn')}
            </h3>
            <div className="flex gap-4">
              <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 hover:shadow-md transform hover:scale-[1.02] active:scale-[0.98] transition-all">Facebook</button>
              <button className="px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 hover:shadow-md transform hover:scale-[1.02] active:scale-[0.98] transition-all">Twitter</button>
              <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 hover:shadow-md transform hover:scale-[1.02] active:scale-[0.98] transition-all">WhatsApp</button>
            </div>
          </div>

          {/* Related Posts */}
          {article.relatedPosts.length > 0 && (
            <div className="border-t pt-12">
              <h3 className="text-2xl font-bold mb-6">{t('relatedPosts')}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {article.relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    to={`/${currentLocale}/blog/${post.slug}`}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                  >
                    <h4 className="font-bold text-lg text-gray-900 hover:text-primary-500">{post.title}</h4>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
        </FadeIn>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <FadeIn>
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-6">{t('common:labels.needSupport')}</h2>
          <p className="text-gray-600 mb-8">
            {t('blog:ctaDescription', "If you'd like to explore our services or get a preliminary assessment, we're here to help.")}
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to={`/${currentLocale}/assessment`} className="btn-primary">
              {t('common:cta.aiAssessment')}
            </Link>
            <Link to={`/${currentLocale}/services/parents`} className="btn-outline">
              {t('common:cta.exploreServices')}
            </Link>
          </div>
        </div>
        </FadeIn>
      </section>
    </div>
  )
}
