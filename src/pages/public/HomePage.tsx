import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export function HomePage() {
  const gallerySlides = [
    { label: 'Graduation Day', image: '/student-1.png' },
    { label: 'Science Fair', image: '/student-2.png' },
    { label: 'Cultural Day', image: '/student-3.png' },
    { label: 'Sports Competition', image: '/student-4.png' },
    { label: 'Prize Giving Day', image: '/student-5.png' },
  ]
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % gallerySlides.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [gallerySlides.length])

  const topPerformers = [
    {
      name: 'Adebayo John',
      result: '320',
      exam: 'JAMB',
      year: '2025',
      image: '/student-1.png',
    },
    {
      name: 'Mary David',
      result: '8 A1',
      exam: 'WAEC',
      year: '2024',
      image: '/student-2.png',
    },
    {
      name: 'Emeka Paul',
      result: '305',
      exam: 'JAMB',
      year: '2025',
      image: '/student-3.png',
    },
    {
      name: 'Sarah Bright',
      result: '7 A1',
      exam: 'WAEC',
      year: '2024',
      image: '/student-4.png',
    },
    {
      name: 'Daniel Musa',
      result: '300',
      exam: 'JAMB',
      year: '2025',
      image: '/student-5.png',
    },
    {
      name: 'Glory James',
      result: '6 A1',
      exam: 'WAEC',
      year: '2024',
      image: '/student-6.png',
    },
    {
      name: 'Ibrahim Bello',
      result: '298',
      exam: 'JAMB',
      year: '2025',
      image: '/student-7.png',
    },
    {
      name: 'Zainab Yusuf',
      result: '5 A1',
      exam: 'WAEC',
      year: '2024',
      image: '/student-8.png',
    },
  ]

  return (
    <div className="space-y-10">
      <section className="grid gap-8 rounded-3xl bg-slate-900 px-6 py-10 text-white md:grid-cols-2 md:px-10">
        <div>
          <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
            Rehoboth School
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight md:text-4xl">
            Building knowledge, character, and outstanding results.
          </h1>
          <p className="mt-3 text-white/80">
            A modern, student-focused learning environment with strong academic
            support for WAEC, JAMB, NECO, and GCE.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/admission"
              className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-emerald-400"
            >
              Apply Now
            </Link>
            <Link
              to="/about"
              className="rounded-xl border border-white/20 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>
        <div className="rounded-2xl bg-white/10 p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="text-sm font-semibold">Motto</div>
            <img
              src="/rehoboth-logo.png"
              alt="Rehoboth College logo"
              className="size-20 rounded-xl border border-white/20 bg-white/95 object-contain p-1"
            />
          </div>
          <div className="mt-2 text-2xl font-bold">Excellence in Learning</div>
          <div className="mt-4 grid gap-3 text-sm text-white/80">
            <div className="rounded-xl bg-white/5 p-4">
              Outstanding coaching for external exams.
            </div>
            <div className="rounded-xl bg-white/5 p-4">
              Safe environment and professional teachers.
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              WAEC / JAMB Outstanding Performance
            </h2>
            <p className="text-sm text-slate-600">
              Celebrating excellent students across recent examination sessions.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topPerformers.map((student) => (
            <div
              key={`${student.name}-${student.exam}`}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <img
                src={student.image}
                alt={`${student.name} portrait`}
                className="h-56 w-full object-cover"
              />
              <div className="p-4">
                <div className="text-sm font-bold text-slate-900">{student.name}</div>
                <div className="mt-1 text-xs text-slate-600">
                  {student.result} {student.exam} ({student.year})
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
        <img
          src="/student-6.png"
          alt="School life environment"
          className="h-72 w-full object-cover md:h-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/45 to-transparent" />
        <div className="absolute inset-0 flex items-end p-6 md:p-8">
          <div className="max-w-xl text-white">
            <div className="text-xs font-semibold uppercase tracking-wide text-cyan-200">
              School Life
            </div>
            <h3 className="mt-2 text-2xl font-bold">A vibrant learning environment</h3>
            <p className="mt-2 text-sm text-slate-100">
              Teaching environment, classroom activities, laboratory sessions, and
              sports opportunities that shape all-round students.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-slate-900">Sliding Gallery</h3>
            <p className="text-sm text-slate-600">
              Moments from key school events and celebrations.
            </p>
          </div>
          <div className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            Auto Slide
          </div>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
          <div className="relative">
            <img
              src={gallerySlides[activeSlide].image}
              alt={gallerySlides[activeSlide].label}
              className="h-72 w-full object-cover md:h-80"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 to-transparent p-4 text-white">
              <div className="text-lg font-semibold">
                {gallerySlides[activeSlide].label}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-2">
          {gallerySlides.map((slide, idx) => (
            <button
              key={slide.label}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={[
                'h-2.5 rounded-full transition-all',
                idx === activeSlide ? 'w-7 bg-indigo-600' : 'w-2.5 bg-slate-300',
              ].join(' ')}
              aria-label={`Show ${slide.label}`}
            />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-slate-900">News / Announcements</h3>
          <p className="text-sm text-slate-600">
            Latest updates for parents, students, and guardians.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            {
              title: 'Resumption Date',
              text: 'School resumes fully on Monday, 15th September 2026.',
            },
            {
              title: 'Exam Timetable',
              text: 'First term examination timetable will be released next week.',
            },
            {
              title: 'PTA Notice',
              text: 'PTA meeting holds on Friday by 10:00 AM in the school hall.',
            },
            {
              title: 'Admission Updates',
              text: 'Admission forms for JSS1 and SS1 are currently available.',
            },
          ].map((news) => (
            <article
              key={news.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="text-sm font-semibold text-slate-900">{news.title}</div>
              <p className="mt-2 text-sm text-slate-600">{news.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

