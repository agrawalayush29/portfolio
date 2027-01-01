import { useState } from 'react'

const phrases = [
  { said: 'thoda sa', rest: 'namak', ask: 'How much salt is “thoda sa” in your kitchen?', at: 0.22 },
  { said: 'ek mutthi', rest: 'dhaniya', ask: 'How much coriander fits in one of your handfuls?', at: 0.5 },
  { said: 'andaaz se', rest: 'paani', ask: 'How do you tell when there is enough water?', at: 0.78 },
]
const bars = Array.from({ length: 64 }, (_, i) =>
  14 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23 + 1)) * 74 + (i % 3) * 4)

export function Recipe() {
  const [active, setActive] = useState(0)
  const at = phrases[active].at
  return (
    <div className="recipe">
      <div className="choices" role="group" aria-label="Pick something the cook says">
        {phrases.map((x, i) => (
          <button key={x.said} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{x.said}</button>
        ))}
      </div>
      <div className="wave" aria-hidden="true">
        {bars.map((b, i) => (
          <i key={i} className={Math.abs(i / 64 - at) < 0.07 ? 'hit' : ''} style={{ height: `${b}%` }} />
        ))}
      </div>
      <div className="phrases" aria-live="polite">
        {phrases.map((x, i) => (
          <div key={x.said} className={i === active ? 'on' : ''}>
            <p className="said hang"><mark>{x.said}</mark> {x.rest}”</p>
            <p className="ask">{x.ask}</p>
          </div>
        ))}
      </div>
      <small>Example phrases, to show the idea</small>
    </div>
  )
}

// Each cell: raw value, what is wrong with it, cleaned value, what was done.
const rows = [
  [['Pune'], ['34'], ['4 Mar']],
  [['pune', 'lowercase', 'Pune', 'renamed'], ['none', 'missing', '31', 'filled in'], ['5 Mar']],
  [['Noida'], ['310', 'outlier', '31', 'fixed'], ['05/03', 'format', '5 Mar', 'fixed']],
  [['Delhi'], ['28'], ['none', 'missing', '6 Mar', 'filled in']],
]

function Clean() {
  const [clean, setClean] = useState(false)
  return (
    <div className="art clean">
      <div className="choices" role="group" aria-label="Sample table state">
        <button type="button" aria-pressed={!clean} onClick={() => setClean(false)}>Raw</button>
        <button type="button" aria-pressed={clean} onClick={() => setClean(true)}>Cleaned</button>
      </div>
      <table>
        <thead><tr><th>City</th><th>Age</th><th>Date</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map(([raw, problem, fixed, action], j) => (
                <td key={j} className={problem ? (clean ? 'fixed' : 'bad') : ''}>
                  {clean && fixed ? fixed : raw}
                  <span>{clean ? action : problem}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <small>Sample data</small>
    </div>
  )
}

function Clone() {
  return (
    <div className="art clone">
      <div className="pair">
        <pre>{'def total(xs):\n  s = 0\n  for x in xs:\n    s += x\n  return s'}</pre>
        <pre>{'def add_up(nums):\n  return sum(nums)'}</pre>
      </div>
      <ul>
        {['Text', 'Tokens', 'Structure'].map((x) => <li key={x}>{x}<span>differs</span></li>)}
        <li className="match">Meaning<span>matches</span></li>
      </ul>
    </div>
  )
}

function Cpu() {
  return (
    <div className="art cpu">
      <p className="small">Average wait, relative</p>
      {[['Shortest remaining time', 48], ['My model, within 5%', 50], ['Round robin, about double', 100]].map(([name, v], i) => (
        <div key={name} className={i === 1 ? 'mine' : ''}>
          <span>{name}</span>
          <i style={{ width: `${v}%` }} />
        </div>
      ))}
    </div>
  )
}

function Poster() {
  return (
    <div className="art poster">
      <svg viewBox="0 0 320 250" role="img" aria-label="Drawing of a tea advertisement poster with a Hindi slogan">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="var(--tan)" /><stop offset="1" stopColor="var(--coral)" /></linearGradient>
          <clipPath id="sheet"><rect x="78" y="16" width="164" height="218" rx="4" /></clipPath>
        </defs>
        <rect x="86" y="24" width="164" height="218" rx="4" fill="var(--deep-shadow)" />
        <g clipPath="url(#sheet)">
          <rect x="78" y="16" width="164" height="218" fill="url(#sky)" />
          <circle cx="160" cy="134" r="62" fill="var(--peach)" />
          <path d="M78 196q82-26 164 0v40H78z" fill="var(--deep)" />
          <path d="M128 122h64l-9 78q-23 8-46 0z" fill="#fff" />
          <path d="M132 142h56l-6 56q-22 8-44 0z" fill="var(--tea)" />
          <path d="M172 122h20l-9 78q-6 3-14 4z" fill="var(--tea)" opacity=".3" />
          <ellipse cx="160" cy="122" rx="32" ry="6" fill="var(--peach)" />
          <path d="M148 110q-9-13 0-24t0-22M170 110q-9-13 0-24t0-22" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <text x="160" y="50" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--navy)">एक कप सुकून</text>
          <text x="160" y="224" textAnchor="middle" fontSize="14" fontWeight="600" fill="#fff">One cup of calm</text>
        </g>
      </svg>
      <small>Illustration, not model output</small>
    </div>
  )
}

function Fake() {
  return (
    <div className="art fake">
      <ul>
        {Array.from({ length: 8 }, (_, i) => (
          <li key={i}><svg viewBox="0 0 60 70" aria-hidden="true">
            <rect width="60" height="70" rx="5" fill="var(--mist)" />
            <path d="M6 70q2-20 24-20t24 20z" fill="var(--blue)" />
            <path d="M24 42h12v12q-6 5-12 0z" fill="var(--tea)" />
            <ellipse cx="30" cy="31" rx="13" ry="16" fill="var(--tan)" />
            <path d="M16 30q-1-19 14-19t14 19q-4-10-14-10t-14 10z" fill="var(--navy)" />
            {(i === 2 || i === 5) && <path d="M15 27h32v5H11zM13 36h30v4H19z" fill="var(--coral)" />}
          </svg><small>{i === 2 || i === 5 ? 'Altered' : 'Real'}</small></li>
        ))}
      </ul>
      <p className="small">Up to 8 frames are scored per video. This is a drawing, not model output.</p>
    </div>
  )
}

const visuals = { clean: Clean, clone: Clone, cpu: Cpu, poster: Poster, fake: Fake }

export function ProjectVisual({ id }) {
  const Visual = visuals[id]
  return <Visual />
}
