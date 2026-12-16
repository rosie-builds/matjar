import { useEffect, useMemo, useRef, useState } from 'react'
import { APPS, CATEGORIES, PROMOS } from './data'
import { T } from './i18n'
import { Icon, Star, Stars, AppIcon } from './icons'

const byId = id => APPS.find(a => a.id === id)
const name = (a, lang) => (lang === 'ar' && a.nameAr) ? a.nameAr : a.name

/* ---------------------------------------------------------------- chrome */

function StatusBar() {
  return (
    <div className="status">
      <div className="t">9:41</div>
      <div className="ic">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7.5" width="3" height="3.5" rx="1" /><rect x="4.7" y="5.2" width="3" height="5.8" rx="1" />
          <rect x="9.4" y="2.8" width="3" height="8.2" rx="1" /><rect x="14.1" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
          <path d="M8 11.4 5.7 8.9a3.4 3.4 0 0 1 4.6 0z" />
          <path d="M3.6 6.6a6.7 6.7 0 0 1 8.8 0l-1.2 1.3a5 5 0 0 0-6.4 0z" />
          <path d="M1 3.9a10.5 10.5 0 0 1 14 0l-1.2 1.3a8.8 8.8 0 0 0-11.6 0z" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12">
          <rect x="0.6" y="0.6" width="21" height="10.8" rx="3" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.2" />
          <rect x="2.2" y="2.2" width="16.4" height="7.6" rx="1.8" fill="currentColor" />
          <path d="M23.2 4.2v3.6a2.3 2.3 0 0 0 0-3.6z" fill="currentColor" fillOpacity=".45" />
        </svg>
      </div>
    </div>
  )
}

function TopBar({ t, onSearch, onAvatar }) {
  return (
    <div className="topbar">
      <button className="searchpill" onClick={onSearch}>
        <Icon name="search" size={20} color="var(--ink2)" />
        <div className="ph">{t.search}</div>
        <div className="mic"><Icon name="mic" size={19} color="var(--ink2)" /></div>
      </button>
      <button className="avatar" onClick={onAvatar} aria-label={t.settings}>MG</button>
    </div>
  )
}

function Chips({ items, value, onChange }) {
  return (
    <div className="chips">
      {items.map(it => (
        <button key={it.id} className={'chip' + (value === it.id ? ' on' : '')} onClick={() => onChange(it.id)}>
          {it.label}
        </button>
      ))}
    </div>
  )
}

function SectionHead({ title, onMore, t }) {
  return (
    <div className="sec-h">
      <h2>{title}</h2>
      {onMore && (
        <button className="see" onClick={onMore}>{t.seeMore}<Icon name="chevron" size={16} /></button>
      )}
    </div>
  )
}

function Nav({ tab, setTab, t }) {
  const items = [
    { id: 'games', label: t.games, icon: 'game' },
    { id: 'apps', label: t.apps, icon: 'grid' },
    { id: 'books', label: t.books, icon: 'book' },
    { id: 'kids', label: t.kids, icon: 'smiley' }
  ]
  return (
    <nav className="nav">
      {items.map(it => (
        <button key={it.id} className={'nav-item' + (tab === it.id ? ' on' : '')} onClick={() => setTab(it.id)}>
          <Icon name={it.icon} size={23} />
          <div>{it.label}</div>
        </button>
      ))}
    </nav>
  )
}

/* ---------------------------------------------------------------- install */

function useInstall() {
  const [installs, setInstalls] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mj_installs') || '{}') } catch { return {} }
  })
  const [progress, setProgress] = useState({})
  const timers = useRef({})

  useEffect(() => { localStorage.setItem('mj_installs', JSON.stringify(installs)) }, [installs])
  useEffect(() => () => Object.values(timers.current).forEach(clearInterval), [])

  function install(app) {
    if (installs[app.id] || timers.current[app.id]) return
    setProgress(p => ({ ...p, [app.id]: 4 }))
    timers.current[app.id] = setInterval(() => {
      setProgress(p => {
        const cur = (p[app.id] || 0) + 7 + Math.random() * 11
        if (cur >= 100) {
          clearInterval(timers.current[app.id])
          delete timers.current[app.id]
          setInstalls(i => ({ ...i, [app.id]: true }))
          const next = { ...p }
          delete next[app.id]
          return next
        }
        return { ...p, [app.id]: cur }
      })
    }, 150)
  }
  function open(app) {
    if (app.url) window.open(app.url, '_blank', 'noopener')
    return !!app.url
  }
  return { installs, progress, install, open }
}

function InstallBtn({ app, lang, inst, onInstall, onOpen, className = 'btn' }) {
  const t = T[lang]
  const pct = inst.progress[app.id]
  const done = inst.installs[app.id]
  if (pct !== undefined) {
    return (
      <div className={className} style={{ pointerEvents: 'none' }}>
        <span className="fill" style={{ width: pct + '%' }} />
        <span className="lbl">{Math.round(pct)}%</span>
      </div>
    )
  }
  if (done) {
    return (
      <button className={className + ' open'} onClick={e => { e.stopPropagation(); onOpen(app) }}>
        <span className="lbl">{t.open}</span>
      </button>
    )
  }
  return (
    <button className={className} onClick={e => { e.stopPropagation(); onInstall(app) }}>
      <span className="lbl">{app.price ? 'EGP ' + app.price : t.install}</span>
    </button>
  )
}

/* ---------------------------------------------------------------- cards */

function Card({ app, lang, rank, onClick, inst, onInstall, onOpen }) {
  const t = T[lang]
  const pct = inst.progress[app.id]
  const done = inst.installs[app.id]
  return (
    <button className={'card press' + (rank ? ' ranked' : '')} onClick={onClick}>
      {rank ? <div className="rk">{rank}</div> : null}
      <AppIcon app={app} size={60} />
      <div className="nm">{name(app, lang)}</div>
      <div className="rt">{app.rating} <Star size={9} /></div>
      <div className="inst" onClick={e => {
        e.stopPropagation()
        if (pct !== undefined) return
        done ? onOpen(app) : onInstall(app)
      }}>
        {pct !== undefined ? Math.round(pct) + '%' : done ? t.open : (app.price ? 'EGP ' + app.price : t.install)}
      </div>
    </button>
  )
}

function Row({ app, lang, rank, onClick, inst, onInstall, onOpen }) {
  const t = T[lang]
  return (
    <button className="row press" onClick={onClick}>
      {rank ? <div className="rank">{rank}</div> : null}
      <AppIcon app={app} size={52} />
      <div className="meta">
        <div className="nm">{name(app, lang)}</div>
        <div className="sub"><bdi>{app.dev} · {app.rating} <Star size={9} /> · {app.downloads}</bdi></div>
      </div>
      <InstallBtn app={app} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} />
    </button>
  )
}

/* ---------------------------------------------------------------- banner */

function Banner({ promo, lang, onAction }) {
  const tiles = ['game', 'book', 'utensils']
  return (
    <button className="banner" style={{ background: promo.bg }} onClick={() => onAction(promo.action)}>
      <div className="glow" />
      <div className="txt">
        <div className="kick">{promo.kick[lang]}</div>
        <h3>{promo.title[lang]}</h3>
        <p>{promo.body[lang]}</p>
      </div>
      <div className="cta">{promo.cta[lang]}</div>
      <div className="art">
        {tiles.map((g, i) => (
          <div key={g} className={'tile t' + (i + 1)}><Icon name={g} size={i === 0 ? 26 : 24} color="#fff" sw={1.7} /></div>
        ))}
      </div>
    </button>
  )
}

/* ---------------------------------------------------------------- shots */

function ShotArt({ app, kind }) {
  const [c1, c2] = app.c
  const b = (k, l, t, w, h, r, bg, extra) => (
    <div key={k} style={{ position: 'absolute', left: l, top: t, width: w, height: h, borderRadius: r, background: bg, ...(extra || {}) }} />
  )
  const dots = [0, 1, 2].map(i => b('d' + i, 10 + i * 8, 8, 4, 4, 2, 'rgba(0,0,0,.22)'))
  const line = (k, l, t, w, bg) => b(k, l, t, w, 5, 2.5, bg)

  if (kind === 'read') return (
    <>{b('bg', 0, 0, 118, 158, 0, '#fff')}{dots}
      {b('h', 10, 24, 62, 8, 4, c1)}
      {line('l1', 10, 42, 96, 'rgba(0,0,0,.10)')}
      {line('l2', 10, 53, 88, 'rgba(0,0,0,.10)')}
      {line('l3', 10, 64, 94, 'rgba(0,0,0,.10)')}
      {b('gap', 0, 78, 118, 1, 0, 'rgba(0,0,0,.06)')}
      {line('l4', 10, 90, 70, 'rgba(0,0,0,.10)')}
      {line('l5', 10, 101, 96, 'rgba(0,0,0,.10)')}
      {line('l6', 10, 112, 84, 'rgba(0,0,0,.10)')}
      {b('btn', 10, 128, 44, 16, 8, c1)}
    </>
  )
  if (kind === 'list') return (
    <>{b('bg', 0, 0, 118, 158, 0, '#f6f7f9')}{dots}
      {b('h', 10, 24, 52, 8, 4, 'rgba(0,0,0,.55)')}
      {[0, 1, 2, 3].map(i => (
        <span key={'r' + i}>
          {b('s' + i, 10, 42 + i * 28, 22, 22, 7, c1, { opacity: 1 - i * 0.12 })}
          {line('a' + i, 38, 46 + i * 28, 52 - i * 6, 'rgba(0,0,0,.13)')}
          {line('b' + i, 38, 56 + i * 28, 34, 'rgba(0,0,0,.08)')}
        </span>
      ))}
    </>
  )
  if (kind === 'audio') return (
    <>{b('bg', 0, 0, 118, 158, 0, `linear-gradient(160deg,${c2},${c1})`)}
      {b('c', 39, 40, 40, 40, 20, 'rgba(255,255,255,.92)')}
      {b('tri', 55, 54, 0, 0, 0, 'transparent', { borderTop: '6px solid transparent', borderBottom: '6px solid transparent', borderLeft: '10px solid ' + c2, width: 0, height: 0, borderRadius: 0 })}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => b('w' + i, 12 + i * 11, 104 - (i % 3) * 10, 5, 18 + (i % 4) * 9, 2.5, 'rgba(255,255,255,.75)'))}
      {b('t1', 12, 128, 40, 5, 2.5, 'rgba(255,255,255,.6)')}
      {b('t2', 60, 128, 24, 5, 2.5, 'rgba(255,255,255,.35)')}
    </>
  )
  if (kind === 'media') return (
    <>{b('bg', 0, 0, 118, 158, 0, '#fff')}{dots}
      {b('img', 10, 24, 98, 64, 10, `linear-gradient(150deg,${c1},${c2})`)}
      {line('l1', 10, 98, 84, 'rgba(0,0,0,.55)')}
      {line('l2', 10, 110, 96, 'rgba(0,0,0,.10)')}
      {line('l3', 10, 121, 66, 'rgba(0,0,0,.10)')}
      {b('t1', 10, 136, 44, 16, 8, c1, { opacity: .18 })}
      {b('t2', 60, 136, 44, 16, 8, c1, { opacity: .1 })}
    </>
  )
  if (kind === 'dash') return (
    <>{b('bg', 0, 0, 118, 158, 0, '#f6f7f9')}{dots}
      {b('s1', 10, 26, 46, 30, 8, '#fff')}
      {b('s2', 62, 26, 46, 30, 8, '#fff')}
      {line('a', 16, 34, 20, c1)}
      {line('b', 68, 34, 20, 'rgba(0,0,0,.2)')}
      {line('c', 16, 44, 30, 'rgba(0,0,0,.10)')}
      {line('d', 68, 44, 30, 'rgba(0,0,0,.10)')}
      {b('card', 10, 64, 98, 54, 8, '#fff')}
      {[0, 1, 2, 3, 4].map(i => b('bar' + i, 18 + i * 18, 104 - (i % 3) * 12 - 6, 10, 20 + (i % 3) * 12, 3, i === 3 ? c1 : c1 + '55'))}
      {line('e', 10, 128, 60, 'rgba(0,0,0,.12)')}
      {line('f', 10, 139, 44, 'rgba(0,0,0,.08)')}
    </>
  )
  if (kind === 'chart') return (
    <>{b('bg', 0, 0, 118, 158, 0, '#fff')}{dots}
      {b('h', 10, 24, 46, 8, 4, 'rgba(0,0,0,.55)')}
      {b('donut', 30, 44, 58, 58, 29, c1 + '22')}
      {b('donut2', 30, 44, 58, 58, 29, 'transparent', { border: '10px solid ' + c1, borderRightColor: c2, borderBottomColor: 'transparent', transform: 'rotate(30deg)' })}
      {[0, 1, 2].map(i => (
        <span key={'lg' + i}>
          {b('k' + i, 12, 116 + i * 12, 6, 6, 3, i === 0 ? c1 : i === 1 ? c2 : 'rgba(0,0,0,.2)')}
          {line('v' + i, 22, 117 + i * 12, 40 - i * 8, 'rgba(0,0,0,.12)')}
        </span>
      ))}
    </>
  )
  if (kind === 'game') return (
    <>{b('bg', 0, 0, 118, 158, 0, `linear-gradient(180deg,${c2},#101018)`)}
      {b('hud', 10, 10, 40, 6, 3, 'rgba(255,255,255,.5)')}
      {b('hud2', 74, 10, 34, 6, 3, 'rgba(255,255,255,.25)')}
      {b('hero', 34, 58, 50, 44, 12, c1, { opacity: .9, transform: 'rotate(-8deg)' })}
      {b('joy', 12, 116, 30, 30, 15, 'rgba(255,255,255,.16)')}
      {b('joy2', 19, 123, 16, 16, 8, 'rgba(255,255,255,.5)')}
      {b('bt1', 78, 118, 14, 14, 7, 'rgba(255,255,255,.35)')}
      {b('bt2', 96, 130, 14, 14, 7, 'rgba(255,255,255,.2)')}
    </>
  )
  // chat
  return (
    <>{b('bg', 0, 0, 118, 158, 0, '#eef2f6')}{dots}
      {b('b1', 10, 26, 66, 22, 8, '#fff')}
      {line('t1', 16, 32, 46, 'rgba(0,0,0,.12)')}
      {line('t2', 16, 40, 32, 'rgba(0,0,0,.08)')}
      {b('b2', 44, 56, 64, 26, 8, c1)}
      {line('t3', 50, 62, 48, 'rgba(255,255,255,.75)')}
      {line('t4', 50, 71, 30, 'rgba(255,255,255,.45)')}
      {b('b3', 10, 90, 58, 20, 8, '#fff')}
      {line('t5', 16, 97, 40, 'rgba(0,0,0,.1)')}
      {b('input', 10, 128, 98, 18, 9, '#fff')}
      {b('send', 92, 130, 14, 14, 7, c1)}
    </>
  )
}

function Shots({ app }) {
  return (
    <div className="shots">
      {app.shots.map((k, i) => (
        <div className="shot" key={k + i}><ShotArt app={app} kind={k} /></div>
      ))}
    </div>
  )
}

/* ---------------------------------------------------------------- views */

function FeedView({ pool, t, lang, inst, onInstall, onOpen, openApp, openList, setChip }) {
  const recommended = [...pool].sort((a, b) => b.rating - a.rating).slice(0, 6)
  const charts = [...pool].sort((a, b) => parseFloat(b.downloads) - parseFloat(a.downloads) || b.rating - a.rating).slice(0, 6)
  const fresh = [...pool].sort((a, b) => (a.updated < b.updated ? 1 : -1)).slice(0, 4)
  const suggested = pool.filter(a => !recommended.includes(a)).slice(0, 4)

  return (
    <>
      <div className="carousel">
        {PROMOS.map((p, i) => (
          <Banner key={i} promo={p} lang={lang} onAction={id => (byId(id) ? openApp(byId(id)) : setChip('foryou'))} />
        ))}
      </div>
      <div className="sec">
        <SectionHead title={t.recommended} t={t} onMore={() => openList(t.recommended, recommended.map(a => a.id))} />
        <div className="hrow">
          {recommended.map(a => (
            <Card key={a.id} app={a} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />
          ))}
        </div>
      </div>
      <div className="sec">
        <SectionHead title={t.charts} t={t} onMore={() => setChip('charts')} />
        <div className="hrow">
          {charts.map((a, i) => (
            <Card key={a.id} app={a} lang={lang} rank={i + 1} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />
          ))}
        </div>
      </div>
      <div className="sec">
        <SectionHead title={t.newUpdated} t={t} onMore={() => openList(t.newUpdated, fresh.map(a => a.id))} />
        <div className="rows">
          {fresh.map(a => <Row key={a.id} app={a} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />)}
        </div>
      </div>
      <div className="sec">
        <SectionHead title={t.suggested} t={t} onMore={() => openList(t.suggested, suggested.map(a => a.id))} />
        <div className="rows">
          {suggested.map(a => <Row key={a.id} app={a} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />)}
        </div>
      </div>
    </>
  )
}

function ChartsView({ pool, t, lang, inst, onInstall, onOpen, openApp, seg, setSeg }) {
  const list = useMemo(() => {
    const base = [...pool]
    if (seg === 'paid') return base.filter(a => a.price > 0).sort((a, b) => b.rating - a.rating)
    if (seg === 'gross') return base.sort((a, b) => parseFloat(b.downloads) * (b.price || 1) - parseFloat(a.downloads) * (a.price || 1))
    return base.sort((a, b) => parseFloat(b.downloads) - parseFloat(a.downloads) || b.rating - a.rating)
  }, [pool, seg])

  return (
    <>
      <div style={{ padding: '6px 16px 10px' }}>
        <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-.5px' }}>{t.topChartsTitle}</div>
      </div>
      <div className="chips">
        {[['free', t.topFree], ['paid', t.topPaid], ['gross', t.topGrossing]].map(([id, label]) => (
          <button key={id} className={'chip' + (seg === id ? ' on' : '')} onClick={() => setSeg(id)}>{label}</button>
        ))}
      </div>
      <div className="rows">
        {list.map((a, i) => (
          <Row key={a.id} app={a} lang={lang} rank={i + 1} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />
        ))}
        {list.length === 0 && <div className="empty"><div className="big">{t.noResults}</div>{t.noResultsHint}</div>}
      </div>
    </>
  )
}

function CategoriesView({ t, lang, pool, inst, onInstall, onOpen, openApp, cat, setCat }) {
  const list = cat ? pool.filter(a => a.cat === cat) : []
  return (
    <>
      <div className="sec" style={{ paddingTop: 8 }}>
        <SectionHead title={t.browse} t={t} />
        <div className="cats">
          {CATEGORIES.map(c => {
            const on = cat === c.id
            return (
              <button key={c.id} className="cattile press" onClick={() => setCat(on ? null : c.id)}
                style={{ background: c.bg, outline: on ? '2px solid var(--green)' : 'none', outlineOffset: 1 }}>
                <div className="lbl" style={{ color: c.ink }}>{c.id}</div>
                <div className="g" style={{ color: c.ink }}><Icon name={c.glyph} size={26} sw={1.9} /></div>
              </button>
            )
          })}
        </div>
      </div>
      {cat && (
        <div className="sec">
          <SectionHead title={cat} t={t} />
          <div className="rows">
            {list.map(a => <Row key={a.id} app={a} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />)}
            {list.length === 0 && <div className="empty"><div className="big">{t.noResults}</div>{t.noResultsHint}</div>}
          </div>
        </div>
      )}
      {!cat && (
        <div className="sec">
          <SectionHead title={t.allApps} t={t} />
          <div className="rows">
            {pool.map(a => <Row key={a.id} app={a} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />)}
          </div>
        </div>
      )}
    </>
  )
}

function ListView({ title, ids, t, lang, inst, onInstall, onOpen, openApp, back }) {
  const apps = ids.map(byId).filter(Boolean)
  return (
    <>
      <div className="dbar">
        <button onClick={back} style={{ display: 'flex' }} aria-label="back">
          <Icon name="back" size={22} />
        </button>
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-.2px' }}>{title}</div>
      </div>
      <div className="rows" style={{ paddingTop: 6 }}>
        {apps.map(a => <Row key={a.id} app={a} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />)}
      </div>
    </>
  )
}

function DetailView({ app, t, lang, inst, onInstall, onOpen, back, openApp }) {
  const similar = APPS.filter(a => a.cat === app.cat && a.id !== app.id).slice(0, 5)
  const similar2 = similar.length ? similar : APPS.filter(a => a.id !== app.id).slice(0, 5)
  const tags = [app.ads ? t.containsAds : null, app.iap ? t.iap : null].filter(Boolean).join(' · ')
  const priceLabel = app.price ? 'EGP ' + app.price : t.free

  return (
    <div className="fade">
      <div className="dbar">
        <button onClick={back} style={{ display: 'flex' }} aria-label="back"><Icon name="back" size={22} /></button>
        <div className="sp" />
        <Icon name="search" size={21} color="var(--ink)" />
        <Icon name="share" size={21} color="var(--ink)" />
      </div>
      <div className="hero">
        <AppIcon app={app} size={76} />
        <div>
          <h1>{name(app, lang)}</h1>
          <div className="dev">{app.dev}</div>
          <div className="rate">{app.rating} <Stars n={Math.round(app.rating)} size={11} /> <span className="n">{app.reviews} {t.reviews}</span></div>
          {tags ? <div className="tags">{tags}</div> : null}
        </div>
      </div>
      <div className="infostrip">
        <div className="st"><div className="v">{app.downloads}</div><div className="l">{t.downloads}</div></div>
        <div className="st"><div className="v">{app.size}</div><div className="l">{t.size}</div></div>
        <div className="st"><div className="v">{app.version}</div><div className="l">{t.version}</div></div>
        <div className="st"><div className="v"><span style={{ border: '1.4px solid var(--ink2)', borderRadius: 2, fontSize: 9, fontWeight: 700, color: 'var(--ink2)', padding: '0 2px', lineHeight: 1.35 }}>{app.age[0]}</span></div><div className="l">{t.rated}</div></div>
      </div>
      <InstallBtn app={app} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} className="install" />
      <Shots app={app} />
      <div className="about">
        <h2>{t.about}</h2>
        <p>{app.about[lang] || app.about.en}</p>
      </div>
      <div className="datacard">
        <div className="dh">
          <div className="shield"><Icon name="lock" size={15} sw={2} /></div>
          <p>{t.safetyBody}</p>
        </div>
        <div className="ditems">
          <div className="ditem"><Icon name="lock" size={13} sw={2} /><div>{t.noShare}</div></div>
          <div className="ditem"><Icon name="cloud" size={13} sw={2} /><div>{t.encrypted}</div></div>
        </div>
      </div>
      <div className="ratings">
        <h2>{t.ratingsTitle}</h2>
        <div className="rhead">
          <div className="rnum">
            {app.rating}
            <div style={{ marginTop: 5 }}><Stars n={Math.round(app.rating)} size={12} /></div>
            <div className="of">{app.reviews} {t.reviews}</div>
          </div>
          <div className="bars">
            {[78, 14, 4, 2, 2].map((w, i) => (
              <div className="bar" key={i}><span>{5 - i}</span><div className="track"><div className="fill" style={{ width: w + '%' }} /></div></div>
            ))}
          </div>
        </div>
      </div>
      <div className="sec" style={{ paddingTop: 14 }}>
        <SectionHead title={t.similar} t={t} />
        <div className="hrow">
          {similar2.map(a => <Card key={a.id} app={a} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />)}
        </div>
      </div>
      <div style={{ height: 26 }} />
    </div>
  )
}

function SearchView({ t, lang, inst, onInstall, onOpen, openApp, query, setQuery, back }) {
  const q = query.trim().toLowerCase()
  const related = useMemo(() => {
    const pool = CATEGORIES.map(c => c.id).filter(c => c.toLowerCase() !== q)
    const names = APPS.filter(a => !a.name.toLowerCase().includes(q)).slice(0, 3).map(a => a.name)
    return [...names, ...pool].slice(0, 6)
  }, [q])
  const results = useMemo(() => {
    if (!q) return []
    return APPS.filter(a =>
      a.name.toLowerCase().includes(q) ||
      (a.nameAr || '').includes(query.trim()) ||
      a.dev.toLowerCase().includes(q) ||
      a.cat.toLowerCase().includes(q) ||
      (a.about[lang] || '').toLowerCase().includes(q) ||
      (a.tag[lang] || '').toLowerCase().includes(q)
    )
  }, [q, query, lang])

  return (
    <div className="fade">
      <div className="topbar">
        <button onClick={back} style={{ display: 'flex', flex: '0 0 auto' }} aria-label="back"><Icon name="back" size={22} /></button>
        <div className="searchpill">
          <Icon name="search" size={19} color="var(--ink2)" />
          <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search} />
          {query ? <button onClick={() => setQuery('')} style={{ display: 'flex' }}><Icon name="close" size={17} color="var(--ink2)" sw={2.2} /></button> : null}
          <div className="mic"><Icon name="mic" size={19} color="var(--ink2)" /></div>
        </div>
      </div>
      {!q && (
        <div className="sec" style={{ paddingTop: 4 }}>
          <SectionHead title={t.browse} t={t} />
          <div className="cats">
            {CATEGORIES.map(c => (
              <button key={c.id} className="cattile press" onClick={() => setQuery(c.id)} style={{ background: c.bg }}>
                <div className="lbl" style={{ color: c.ink }}>{c.id}</div>
                <div className="g" style={{ color: c.ink }}><Icon name={c.glyph} size={26} sw={1.9} /></div>
              </button>
            ))}
          </div>
        </div>
      )}
      {q && (
        <>
          <div className="sec" style={{ paddingTop: 2 }}>
            <SectionHead title={t.resultsFor + ' "' + query.trim() + '"'} t={t} />
          </div>
          <div className="rows">
            {results.map(a => <Row key={a.id} app={a} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />)}
            {results.length === 0 && <div className="empty"><div className="big">{t.noResults}</div>{t.noResultsHint}</div>}
          </div>
          {results.length > 0 && (
            <>
              <div className="sec">
                <SectionHead title={t.related} t={t} />
                <div className="chips">
                  {related.map(r => (
                    <button key={r} className="chip" onClick={() => setQuery(r)}>{r}</button>
                  ))}
                </div>
              </div>
              <div className="sec">
                <SectionHead title={t.alsoLike} t={t} />
                <div className="hrow">
                  {APPS.filter(a => !results.includes(a)).slice(0, 6).map(a => (
                    <Card key={a.id} app={a} lang={lang} inst={inst} onInstall={onInstall} onOpen={onOpen} onClick={() => openApp(a)} />
                  ))}
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  )
}

function SettingsSheet({ t, lang, setLang, theme, setTheme, onClose }) {
  return (
    <div className="sheet-wrap" onClick={onClose}>
      <div className="sheet" onClick={e => e.stopPropagation()}>
        <div className="grab" />
        <h3>{t.settings}</h3>
        <div className="grp">
          <div className="lb">{t.language}</div>
          <div className="seg">
            <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}><Icon name="globe" size={16} /> English</button>
            <button className={lang === 'ar' ? 'on' : ''} onClick={() => setLang('ar')}><Icon name="globe" size={16} /> العربية</button>
          </div>
        </div>
        <div className="grp">
          <div className="lb">{t.theme}</div>
          <div className="seg">
            <button className={theme === 'system' ? 'on' : ''} onClick={() => setTheme('system')}>{t.system}</button>
            <button className={theme === 'light' ? 'on' : ''} onClick={() => setTheme('light')}><Icon name="sun" size={15} />{t.light}</button>
            <button className={theme === 'dark' ? 'on' : ''} onClick={() => setTheme('dark')}><Icon name="moon" size={15} />{t.dark}</button>
          </div>
        </div>
        <div style={{ padding: '4px 20px 0', fontSize: 11, color: 'var(--ink2)', lineHeight: 1.5 }}>{t.demoNote}</div>
        <div className="close-row">
          <button className="install" style={{ margin: '12px 0 0', width: '100%' }} onClick={onClose}>{t.done}</button>
        </div>
      </div>
    </div>
  )
}

/* ---------------------------------------------------------------- app */

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('mj_lang') || 'en')
  const [theme, setTheme] = useState(() => localStorage.getItem('mj_theme') || 'system')
  const [tab, setTab] = useState('apps')
  const [chip, setChip] = useState('foryou')
  const [seg, setSeg] = useState('free')
  const [cat, setCat] = useState(null)
  const [stack, setStack] = useState([{ t: 'feed' }])
  const [query, setQuery] = useState('')
  const [sheet, setSheet] = useState(false)
  const scrollRef = useRef(null)
  const inst = useInstall()
  const t = T[lang]
  const view = stack[stack.length - 1]

  const standalone = useMemo(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true), [])

  useEffect(() => {
    localStorage.setItem('mj_lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = T[lang].dir
  }, [lang])

  useEffect(() => {
    localStorage.setItem('mj_theme', theme)
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches)
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
      const meta = document.querySelector('meta[name="theme-color"]')
      if (meta) meta.setAttribute('content', dark ? '#131314' : '#01875f')
    }
    apply()
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [theme])

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0
  }, [stack.length, tab, chip])

  const push = v => { setStack(s => [...s, v]); try { window.history.pushState({ mj: 1 }, '') } catch { } }
  const back = () => window.history.back()
  useEffect(() => {
    const onPop = () => setStack(s => (s.length > 1 ? s.slice(0, -1) : s))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  const [toast, setToast] = useState(null)
  const toastT = useRef(null)
  const notify = msg => {
    setToast(msg)
    clearTimeout(toastT.current)
    toastT.current = setTimeout(() => setToast(null), 2400)
  }

  const pool = useMemo(() => {
    if (tab === 'games') return APPS.filter(a => a.cat === 'Games')
    if (tab === 'books') return APPS.filter(a => a.cat === 'Books')
    if (tab === 'kids') return APPS.filter(a => a.kids)
    return APPS
  }, [tab])

  const openApp = a => push({ t: 'detail', id: a.id })
  const openList = (title, ids) => push({ t: 'list', title, ids })
  const openSearch = () => { setQuery(''); push({ t: 'search' }) }

  const onOpen = a => { const ok = inst.open(a); if (!ok) notify(t.noUrl) }
  const shared = { t, lang, inst, onInstall: inst.install, onOpen, openApp }

  return (
    <div className="app" dir={t.dir}>
      {!standalone && <StatusBar />}

      {view.t === 'detail' ? (
        <div className="scroll">
          <DetailView app={byId(view.id)} {...shared} back={back} />
        </div>
      ) : (
        <>
          <div className="scroll with-nav" ref={scrollRef}>
            {view.t === 'search' ? (
              <SearchView {...shared} query={query} setQuery={setQuery} back={back} />
            ) : view.t === 'list' ? (
              <ListView {...shared} title={view.title} ids={view.ids} />
            ) : (
              <div className="fade">
                <TopBar t={t} onSearch={openSearch} onAvatar={() => setSheet(true)} />
                <Chips
                  value={chip}
                  onChange={c => { setChip(c); setCat(null) }}
                  items={[
                    { id: 'foryou', label: t.foryou },
                    { id: 'charts', label: t.charts },
                    { id: 'kids', label: t.kids },
                    { id: 'categories', label: t.categories }
                  ]}
                />
                {chip === 'foryou' && <FeedView {...shared} pool={pool} setChip={setChip} openList={openList} />}
                {chip === 'charts' && <ChartsView {...shared} pool={pool} seg={seg} setSeg={setSeg} />}
                {chip === 'kids' && (
                  <div className="sec" style={{ paddingTop: 0 }}>
                    <SectionHead title={t.kidFriendly} t={t} />
                    <div className="hrow">
                      {pool.map(a => <Card key={a.id} app={a} lang={lang} inst={inst} onInstall={inst.install} onOpen={shared.onOpen} onClick={() => openApp(a)} />)}
                    </div>
                    <div className="rows" style={{ paddingTop: 10 }}>
                      {pool.map(a => <Row key={a.id} app={a} lang={lang} inst={inst} onInstall={inst.install} onOpen={shared.onOpen} onClick={() => openApp(a)} />)}
                    </div>
                  </div>
                )}
                {chip === 'categories' && <CategoriesView {...shared} pool={pool} cat={cat} setCat={setCat} />}
              </div>
            )}
          </div>
          <Nav tab={tab} setTab={x => { setTab(x); setStack([{ t: 'feed' }]); setChip('foryou'); setCat(null) }} t={t} />
        </>
      )}

      {toast && <div className="toast">{toast}</div>}
      {sheet && <SettingsSheet t={t} lang={lang} setLang={setLang} theme={theme} setTheme={setTheme} onClose={() => setSheet(false)} />}
    </div>
  )
}
