type P = { size?: number }
const base = (size = 18) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true })
export const Arrow = ({ size }: P) => <svg {...base(size)}><path d="M5 12h14M13 6l6 6-6 6"/></svg>
export const Truck = ({ size }: P) => <svg {...base(size)}><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/></svg>
export const Split = ({ size }: P) => <svg {...base(size)}><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17"/><path d="M12 12h8.5" opacity=".5"/></svg>
export const Shield = ({ size }: P) => <svg {...base(size)}><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>
export const Drop = ({ size }: P) => <svg {...base(size)}><path d="M12 3.5c3 4 6 7.2 6 10.5a6 6 0 0 1-12 0c0-3.3 3-6.5 6-10.5z"/></svg>
export const Leaf = ({ size }: P) => <svg {...base(size)}><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/></svg>
export const Label = ({ size }: P) => <svg {...base(size)}><path d="M4 4h9l7 7-9 9-7-7z"/><circle cx="8.5" cy="8.5" r="1.3"/></svg>
export const Check = ({ size }: P) => <svg {...base(size)}><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
export const Plus = ({ size }: P) => <svg {...base(size)}><path d="M12 5v14M5 12h14"/></svg>
export const Spark = ({ size = 12 }: P) => <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z"/></svg>
