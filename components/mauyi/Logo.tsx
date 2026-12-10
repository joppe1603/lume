/** MAUYI mark as printed on the flacon: a thin champagne crescent over a spaced serif wordmark. */
export function Moon({ size = 22 }: { size?: number }) {
  return <svg className="mx-moon" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M20.6 3.4A13 13 0 1 0 28.6 22.6 11.2 11.2 0 0 1 20.6 3.4Z" fill="currentColor"/>
  </svg>
}

export function Wordmark() {
  return <span className="mx-logo"><Moon/><span>MAUYI</span></span>
}
