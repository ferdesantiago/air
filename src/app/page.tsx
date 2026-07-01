import { AdvisorList } from '@/components/AdvisorList'

export default function Home() {
  return (
    <main className="min-h-screen flex items-start justify-center pt-16 pb-16 px-6">
      <div className="w-full max-w-2xl">
        <header className="mb-10 text-center">
          <h1 className="text-2xl font-bold text-ink tracking-tight">
            Advisor Availability
          </h1>
          <p className="mt-2 text-sm text-ink-subtle">
            Availability refreshes every 30 seconds
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-sm border border-border">
          <AdvisorList />
        </div>
      </div>
    </main>
  )
}
