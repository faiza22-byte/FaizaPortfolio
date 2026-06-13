import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section style={{
      minHeight: '70vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 24px'
    }}>
      <span className="eyebrow">404</span>
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(32px, 6vw, 64px)',
        margin: '18px 0 24px'
      }}>
        This page doesn&rsquo;t exist.
      </h1>
      <Link to="/" className="btn btn--primary">Back to home</Link>
    </section>
  )
}
