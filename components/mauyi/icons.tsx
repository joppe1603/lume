type Size = { size?: number }

function stroke(size = 22) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
}

export const Search = ({ size }: Size) => (
  <svg {...stroke(size)}>
    <circle cx="10.5" cy="10.5" r="7.5" />
    <path d="m16 16 5 5" />
  </svg>
)
export const Menu = ({ size }: Size) => (
  <svg {...stroke(size)}>
    <path d="M2 8h20M2 16h20" />
  </svg>
)
export const Close = ({ size }: Size) => (
  <svg {...stroke(size)}>
    <path d="M4.5 4.5l15 15M4.5 19.5l15-15" />
  </svg>
)
export const Bag = ({ size }: Size) => (
  <svg {...stroke(size)}>
    <path d="M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3" />
  </svg>
)
export const Check = ({ size }: Size) => (
  <svg {...stroke(size)}>
    <path d="m4 12 5 5L20 6" />
  </svg>
)
export const Plus = ({ size }: Size) => (
  <svg {...stroke(size)}>
    <path d="M4 12h16" />
    <path d="M12 4v16" />
  </svg>
)
export const Zoom = ({ size }: Size) => (
  <svg {...stroke(size)}>
    <circle cx="10.5" cy="10.5" r="7.5" />
    <path d="m16 16 5 5M7 10.5h7m-3.5-3.5v7" />
  </svg>
)
export const Sun = ({ size }: Size) => (
  <svg {...stroke(size)}>
    <circle cx="12" cy="12" r="4.25" />
    <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4.2 4.2l2.2 2.2m11.2 11.2 2.2 2.2m0-15.6-2.2 2.2M6.4 17.6l-2.2 2.2" />
  </svg>
)
export const Moon = ({ size }: Size) => (
  <svg {...stroke(size)}>
    <path d="M20.9 14.5A9.2 9.2 0 0 1 9.5 3.1a9.2 9.2 0 1 0 11.4 11.4Z" />
  </svg>
)
