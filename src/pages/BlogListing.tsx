import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Calendar, User, Clock } from 'lucide-react'
import FadeIn from '../components/ui/FadeIn'
import StaggerContainer, { StaggerItem } from '../components/ui/StaggerContainer'

export default function BlogListing() {
  const { locale } = useParams<{ locale: string }>()
  const { t } = useTranslation(['blog', 'forms'])
  const currentLocale = locale || 'en'

  const mockPosts = [
    {
      slug: 'understanding-autism-early-signs',
      title: 'Understanding Autism: Early Signs Every Parent Should Know',
      excerpt: 'Recognizing early signs of autism can help parents seek intervention sooner. Learn about the key developmental milestones and warning signs.',
      category: 'Autism',
      author: 'Dr. Sarah Ahmed',
      date: '2026-02-15',
      readingTime: 7,
    },
    {
      slug: 'adhd-vs-autism',
      title: 'ADHD vs Autism: Key Differences and Similarities',
      excerpt: 'While ADHD and autism often co-occur, they are distinct conditions. Understanding the differences can help with accurate diagnosis and intervention.',
      category: 'ADHD',
      author: 'Mohammed Al-Rashid',
      date: '2026-02-10',
      readingTime: 10,
    },
    {
      slug: 'speech-therapy-benefits',
      title: 'The Benefits of Early Speech Therapy Intervention',
      excerpt: 'Speech therapy can significantly improve communication outcomes when started early. Discover the evidence-based benefits and what to expect.',
      category: 'Speech Therapy',
      author: 'Fatima Al-Saud',
      date: '2026-02-05',
      readingTime: 8,
    },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 py-16">
        <div className="container">
          <FadeIn>
            <h1 className="text-5xl font-bold text-gray-900 mb-4">{t('title')}</h1>
            <p className="text-xl text-gray-600">{t('subtitle')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="py-20 bg-white">
        <div className="container">
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockPosts.map((post) => (
              <StaggerItem key={post.slug}>
              <Link
                to={`/${currentLocale}/blog/${post.slug}`}
                className="block border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-primary-100 to-accent-100 h-48 flex items-center justify-center">
                  <span className="text-gray-400 font-bold text-lg">{t('forms:contact.featuredImage')}</span>
                </div>
                <div className="p-6">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-bold">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="space-y-2 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      <span>{post.readingTime} {t('readingTime')}</span>
                    </div>
                  </div>
                </div>
              </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>
    </div>
  )
}
