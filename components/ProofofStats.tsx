const stats = [
  {
    value: '<1%',
    label: 'Bounce rate across 6 sending domains',
  },
  {
    value: '90%',
    label: 'Faster verified list assembly vs manual research',
  },
  {
    value: '4-Step',
    label: 'Fail-closed verification waterfall',
  },
  {
    value: '0',
    label: 'Guessed emails ever sent',
  },
]

export default function ProofStats() {
  return (
    <section className="proof-stats">
      <div className="container">
        <div className="proof-stats-grid">
          {stats.map((stat) => (
            <div className="proof-stat" key={stat.label}>
              <div className="proof-stat-value">{stat.value}</div>
              <div className="proof-stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
        <p className="proof-stats-footnote">
          Benchmarks from our internal test campaigns and engine validation. We
          drop any contact that cannot be 100% verified.
        </p>
      </div>
    </section>
  )
}