'use client'

import { useState } from 'react'

type Feedback = {
  tone: string
  clarity: string
  suggestions: string[]
  revised: string
}

export default function Home() {
  const [text, setText] = useState<string>('')
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string>('')
  const [copied, setCopied] = useState(false)

  async function handleReview() {
    if (!text.trim()) return

    setLoading(true)
    setError('')
    setFeedback(null)

    try {
      const res = await fetch('/api/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Something went wrong.')
        return
      }

      setFeedback(data)
    } catch {
      setError('Failed to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  async function copyRevised() {
    if (!feedback?.revised) return
    await navigator.clipboard.writeText(feedback.revised)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen" style={{ background: '#0d1117', color: '#e6edf3' }}>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        <span className="font-mono text-lg font-bold tracking-wider" style={{ color: '#f0883e' }}>
          SNAPREVIEW
        </span>
        <span className="text-sm" style={{ color: '#8b949e' }}>
          by Kimberly Tiro
        </span>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-3">AI Writing Feedback</h1>
          <p style={{ color: '#8b949e' }} className="text-lg">
            Paste any text — bio, email, cover letter, README — and get instant feedback on tone, clarity, and improvements.
          </p>
        </div>

        {/* Textarea */}
        <div className="rounded-lg border p-4 mb-6" style={{ background: '#161b22', borderColor: 'rgba(255,255,255,0.07)' }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your text here..."
            rows={8}
            className="w-full bg-transparent font-mono text-sm resize-none outline-none placeholder-gray-500"
            style={{ color: '#e6edf3' }}
          />
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs font-mono" style={{ color: '#8b949e' }}>
              {text.length} characters
            </span>
            <button
              onClick={handleReview}
              disabled={!text.trim() || loading}
              className="px-5 py-2 rounded-md font-mono text-sm font-semibold transition-opacity disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              style={{ background: '#f0883e', color: '#0d1117' }}
            >
              {loading ? 'Reviewing...' : 'Review →'}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-lg border p-4 mb-6 text-sm" style={{ background: 'rgba(248,81,73,0.1)', borderColor: 'rgba(248,81,73,0.3)', color: '#f85149' }}>
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <p className="text-center animate-pulse mb-6" style={{ color: '#8b949e' }}>
            Claude is reviewing your text...
          </p>
        )}

        {/* Results */}
        {feedback && (
          <div className="grid gap-4">
            {/* Tone */}
            <div className="rounded-lg border p-4" style={{ background: '#161b22', borderColor: 'rgba(255,255,255,0.07)' }}>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider" style={{ color: '#f0883e' }}>
                Tone
              </span>
              <p className="mt-2 text-sm">{feedback.tone}</p>
            </div>

            {/* Clarity */}
            <div className="rounded-lg border p-4" style={{ background: '#161b22', borderColor: 'rgba(255,255,255,0.07)' }}>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider" style={{ color: '#58a6ff' }}>
                Clarity
              </span>
              <p className="mt-2 text-sm">{feedback.clarity}</p>
            </div>

            {/* Suggestions */}
            <div className="rounded-lg border p-4" style={{ background: '#161b22', borderColor: 'rgba(255,255,255,0.07)' }}>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider" style={{ color: '#39d353' }}>
                Suggestions
              </span>
              <ol className="mt-2 text-sm list-decimal list-inside space-y-1">
                {feedback.suggestions.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>

            {/* Revised Version */}
            <div className="rounded-lg border p-4" style={{ background: '#161b22', borderColor: 'rgba(255,255,255,0.07)' }}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider" style={{ color: '#bc8cff' }}>
                  Revised Version
                </span>
                <button
                  onClick={copyRevised}
                  className="text-xs font-mono px-3 py-1 rounded border transition-colors cursor-pointer"
                  style={{ borderColor: 'rgba(255,255,255,0.07)', color: '#8b949e' }}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <p className="mt-2 text-sm whitespace-pre-wrap">{feedback.revised}</p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center py-8 text-sm" style={{ color: '#8b949e' }}>
        Built by Kimberly Tiro
      </footer>
    </div>
  )
}
