// Stroke glyph set. Every path is drawn on a 24x24 box with round caps.
const P = {
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 6.5h7"/><path d="M9 10h5"/>',
  mic: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11v.6a6.5 6.5 0 0 0 13 0V11"/><path d="M12 18.1V21"/>',
  wallet: '<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6H18a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path d="M3 9V7a2 2 0 0 1 2-2h11"/><circle cx="17" cy="13.5" r="1.3" fill="currentColor" stroke="none"/>',
  receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6"/><path d="M9 12h6"/><path d="M9 16h3"/>',
  record: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6" fill="currentColor" stroke="none"/>',
  cap: '<path d="M2.5 8.5 12 4l9.5 4.5L12 13z"/><path d="M6.5 10.8V16c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3v-5.2"/><path d="M21.5 8.5v5"/>',
  stethoscope: '<path d="M6 3v5a4.5 4.5 0 0 0 9 0V3"/><path d="M4.5 3h3"/><path d="M13.5 3h3"/><path d="M10.5 12.5v3a4.5 4.5 0 0 0 9 0v-2.6"/><circle cx="19.5" cy="10.2" r="2.3"/>',
  cart: '<circle cx="9.5" cy="19.5" r="1.6"/><circle cx="17.5" cy="19.5" r="1.6"/><path d="M2.5 3h2.2l2.6 11.2h11.4l2-8H6"/>',
  pill: '<rect x="2.5" y="9" width="19" height="6.5" rx="3.25" transform="rotate(-40 12 12)"/><path d="M9 15 15 9"/>',
  wrench: '<path d="M14.5 6.2a4.6 4.6 0 0 0 6 6L13 19.7a3.1 3.1 0 0 1-4.4-4.4z"/><path d="M9.8 5.4 6.4 2 3 5.4l3.4 3.4"/>',
  users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.6 20a6.4 6.4 0 0 1 12.8 0"/><path d="M16.4 5.2a3.4 3.4 0 0 1 0 6.6"/><path d="M18 20a6 6 0 0 0-2.2-4.6"/>',
  shield: '<path d="M12 21.5s7.6-3.6 7.6-9.4V5.4L12 2.5 4.4 5.4V12c0 5.8 7.6 9.5 7.6 9.5z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
  utensils: '<path d="M6 2.5v8a2.5 2.5 0 0 0 5 0v-8"/><path d="M8.5 10.5V21.5"/><path d="M17.5 2.5c-1.6 1.4-2.4 3.2-2.4 5.4 0 1.9.8 3 2.4 3.4v10.2"/>',
  tools: '<path d="M14.7 3.3a4.6 4.6 0 0 0-6.2 6.2L3 15v6h6l5.5-5.5a4.6 4.6 0 0 0 6.2-6.2l-3 3-2.9-2.9z"/>',
  sofa: '<path d="M4 11V8a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 8v3"/><path d="M3 11.5a2 2 0 0 1 2 2V16h14v-2.5a2 2 0 0 1 4 0V19H1v-5.5a2 2 0 0 1 2-2z"/>',
  fish: '<path d="M2.5 12c3-4.2 6.3-6 10-6 4.4 0 7.4 2.6 9 6-1.6 3.4-4.6 6-9 6-3.7 0-7-1.8-10-6z"/><circle cx="16.4" cy="10.6" r="1" fill="currentColor" stroke="none"/><path d="M2.5 12 6 8.6M2.5 12 6 15.4"/>',
  droplet: '<path d="M12 2.7 6.6 9.2a7.3 7.3 0 1 0 10.8 0z"/>',
  game: '<path d="M8.6 8h6.8a5 5 0 0 1 4.9 4l.6 3.4a2.5 2.5 0 0 1-4.5 1.6L15.2 16H8.8l-1.2 1a2.5 2.5 0 0 1-4.5-1.6L3.7 12a5 5 0 0 1 4.9-4z"/><path d="M8 11v2.6"/><path d="M6.7 12.3h2.6"/><circle cx="15.6" cy="11.6" r=".9" fill="currentColor" stroke="none"/><circle cx="17.4" cy="13.4" r=".9" fill="currentColor" stroke="none"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  briefcase: '<rect x="2.6" y="7" width="18.8" height="13" rx="2.4"/><path d="M8.6 7V5.2A2.2 2.2 0 0 1 10.8 3h2.4a2.2 2.2 0 0 1 2.2 2.2V7"/><path d="M2.6 12.5h18.8"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/><path d="M6 15h4"/>',
  heart: '<path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 1 0-7.4 7.4L12 21l8.8-8a5.2 5.2 0 0 0 0-7.4z"/>',
  bag: '<path d="M4.5 8h15l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H7.5a1.8 1.8 0 0 1-1.8-1.6z"/><path d="M8.6 8V6.2a3.4 3.4 0 0 1 6.8 0V8"/>',
  search: '<circle cx="11" cy="11" r="7.2"/><path d="M16.4 16.4 21 21"/>',
  close: '<path d="M18 6 6 18"/><path d="M6 6l12 12"/>',
  back: '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>',
  share: '<circle cx="18" cy="5.2" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="18.8" r="2.6"/><path d="M8.3 10.7 15.7 6.5l.9 1.6-7.4 4.2zM8.3 13.3l7.4 4.2.9-1.6-7.4-4.2z"/>',
  chevron: '<path d="M9 18l6-6-6-6"/>',
  lock: '<rect x="4" y="10.5" width="16" height="10.5" rx="2.4"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
  cloud: '<path d="M18 10h-1.3A7 7 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2.2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.2"/>',
  smiley: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="10" r=".9" fill="currentColor" stroke="none"/><circle cx="15" cy="10" r=".9" fill="currentColor" stroke="none"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3.2 9.5h17.6M3.2 14.5h17.6"/><path d="M12 3c-2.4 2.6-3.6 5.6-3.6 9s1.2 6.4 3.6 9c2.4-2.6 3.6-5.6 3.6-9S14.4 5.6 12 3z"/>',
  sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6"/>',
  moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/>',
  filter: '<path d="M4 6h16"/><path d="M7 12h10"/><path d="M10 18h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none"/>'
}

export function Icon({ name, size = 22, color = 'currentColor', sw = 1.9, style }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
      strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}
      dangerouslySetInnerHTML={{ __html: P[name] || P.grid }} />
  )
}

export function Star({ size = 10, color = '#5f6368' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 17.3 18.2 21l-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7 2 9.3l5.5 4.7-1.7 7z" />
    </svg>
  )
}

export function Stars({ n = 4, size = 11, color = '#5f6368' }) {
  return (
    <span className="stars">
      {[0, 1, 2, 3, 4].map(i => (
        <Star key={i} size={size} color={i < n ? color : '#dadce0'} />
      ))}
    </span>
  )
}

export function AppIcon({ app, size = 52, radius }) {
  const r = radius === undefined ? Math.round(size * 0.24) : radius
  return (
    <div className="ico" style={{
      width: size, height: size, borderRadius: r,
      background: `linear-gradient(145deg, ${app.c[0]}, ${app.c[1]})`
    }}>
      <Icon name={app.glyph} size={Math.round(size * 0.5)} color="#fff" sw={1.85} />
    </div>
  )
}
