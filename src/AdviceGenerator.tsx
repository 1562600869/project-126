import { useState, useEffect, useCallback } from 'react'

interface AdviceSlip {
  slip: {
    id: number
    advice: string
  }
}

export default function AdviceGenerator() {
  const [advice, setAdvice] = useState<string | null>(null)
  const [adviceId, setAdviceId] = useState<number | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchAdvice = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch('https://api.adviceslip.com/advice', {
        cache: 'no-cache',
      })
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`)
      }
      const data: AdviceSlip = await response.json()
      setAdvice(data.slip.advice)
      setAdviceId(data.slip.id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch advice')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAdvice()
  }, [fetchAdvice])

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Advice Generator</h1>

        {loading && <p style={styles.loading}>Loading...</p>}

        {error && (
          <div style={styles.error}>
            <p>{error}</p>
            <button onClick={fetchAdvice} style={styles.retryButton}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && advice === null && (
          <p style={styles.empty}>No advice available.</p>
        )}

        {!loading && !error && advice !== null && (
          <blockquote style={styles.advice}>
            <span style={styles.adviceId}>#{adviceId}</span>
            <p style={styles.adviceText}>"{advice}"</p>
          </blockquote>
        )}

        <button
          onClick={fetchAdvice}
          disabled={loading}
          style={{
            ...styles.button,
            ...(loading ? styles.buttonDisabled : {}),
          }}
        >
          {loading ? 'Loading...' : 'Get New Advice'}
        </button>
      </div>
    </div>
  )
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#1f2937',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    margin: 0,
    padding: 20,
  },
  card: {
    background: '#374151',
    borderRadius: 12,
    padding: '40px 32px',
    maxWidth: 500,
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
  },
  title: {
    color: '#6ee7b7',
    fontSize: 14,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 24,
  },
  loading: {
    color: '#9ca3af',
    fontSize: 18,
    padding: '32px 0',
  },
  error: {
    color: '#fca5a5',
    padding: '24px 0',
  },
  retryButton: {
    marginTop: 12,
    padding: '8px 20px',
    background: 'transparent',
    color: '#fca5a5',
    border: '1px solid #fca5a5',
    borderRadius: 6,
    cursor: 'pointer',
    fontSize: 14,
  },
  empty: {
    color: '#9ca3af',
    fontSize: 16,
    padding: '32px 0',
    fontStyle: 'italic',
  },
  advice: {
    margin: '24px 0 32px',
    border: 'none',
    padding: 0,
    position: 'relative',
  },
  adviceId: {
    color: '#6ee7b7',
    fontSize: 13,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  adviceText: {
    color: '#e5e7eb',
    fontSize: 24,
    lineHeight: 1.5,
    marginTop: 12,
    fontWeight: 600,
  },
  button: {
    padding: '14px 32px',
    background: '#6ee7b7',
    color: '#1f2937',
    border: 'none',
    borderRadius: 8,
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'opacity 0.2s',
  },
  buttonDisabled: {
    opacity: 0.5,
    cursor: 'not-allowed',
  },
}
