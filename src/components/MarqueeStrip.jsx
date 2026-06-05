const MARQUEE_ITEMS = [
  'Frontend Dev',
  '✦',
  'Wordpress Development',
  '✦',
  'Canva Design',
  '✦',
  'UI/UX Design',
  '✦',
  'Brand Identity',
  '✦',
  'Prototyping',
  '✦',
]

export default function MarqueeStrip() {
  return (
    <div
      style={{
        borderTop: '1px solid rgba(26,26,26,0.12)',
        borderBottom: '1px solid rgba(26,26,26,0.12)',
        padding: '14px 0',
        overflow: 'hidden',
      }}
    >
      <div className="marquee-track">
        {[...Array(2)].map((_, i) =>
          MARQUEE_ITEMS.map((item, j) => (
            <span
              key={`${i}-${j}`}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 11,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: item === '✦' ? '#C4BFB5' : '#5A5750',
              }}
            >
              {item}
            </span>
          ))
        )}
      </div>
    </div>
  )
}
