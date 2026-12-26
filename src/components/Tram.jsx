

function Car({ x }) {
  return (
    <g transform={`translate(${x} 0)`} stroke="#2a251e" strokeWidth="1.4" strokeLinejoin="round">
      <path fill="#f1c37f" d="M4 28Q4 19 14 19H83Q92 19 92 28Z"/>
      <rect x="1" y="25" width="94" height="35" rx="4" fill="#ffedc9"/>
      <path d="M1 44H95V58H1Z" fill="#116455"/>
      <path d="M1 49H95" stroke="#f4bd55"/>
      {[7, 18, 29, 40, 51, 62, 73, 84].map(pos =>
        <rect key={pos} x={pos} y="29" width="7" height="11" rx="1" fill="#284238"/>
      )}
      <path d="M18 26V58M78 26V58" strokeWidth="2"/>
      <rect x="5" y="59" width="86" height="3.5" fill="#392e28"/>
      {[17, 31, 65, 79].map(pos =>
        <g key={pos}><circle cx={pos} cy="64" r="5" fill="#2a251e"/>
        <circle cx={pos} cy="64" r="2" fill="#efc790"/></g>
      )}
    </g>
  )
}

export default function Tram() {
  return (
    <svg className="carriages" viewBox="0 0 204 70" aria-hidden="true">
      <path d="M17 20 48 2H64L40 19M20 2H70M87 55H120" fill="none" stroke="#2a251e" strokeWidth="2"/>
      <Car x={2} />
      <Car x={105} />
      <circle cx="201" cy="51" r="2.5" fill="#f7a921" stroke="#2a251e"/>
    </svg>
  )
}
