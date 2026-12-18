import points from '@/lib/collectie/pluspunten.json'
import styles from './Pluspunten.module.css'

const byProduct: Record<string, string[]> = points

export default function Pluspunten({ slug }: { slug: string }) {
  const benefits = byProduct[slug]
  if (!benefits) return null
  return (
    <ul className={styles.points} aria-label="Vier productkenmerken" role="list">
      {benefits.map((text) => (
        <li key={text}>
          <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8.5 6 12 14 4" stroke="currentColor" strokeWidth="1.6" fill="none" />
          </svg>
          <span>{text}</span>
        </li>
      ))}
    </ul>
  )
}
