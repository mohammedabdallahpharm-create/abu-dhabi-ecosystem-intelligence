import { useMemo, useState } from 'react'
import { entities, relationships, sources, journey, statusMeta, type Entity, type EvidenceStatus } from './data'

const statusOptions: EvidenceStatus[] = ['VERIFIED','ANNOUNCED','HISTORICAL','INFERRED','UNVERIFIED']
const layerNames = {centre:'Patient at the centre',organization:'Ecosystem organizations',enabler:'Enabling systems'}

function App() {
  const [selectedId,setSelectedId] = useState('patient')
  const [activeJourney,setActiveJourney] = useState('all')
  const [statusFilter,setStatusFilter] = useState<EvidenceStatus|'ALL'>('ALL')
  const [query,setQuery] = useState('')
  const [showRelations,setShowRelations] = useState(false)
  const [tab,setTab] = useState<'overview'|'journey'|'evidence'>('overview')
  const selected = entities.find(e=>e.id===selectedId) || entities[0]
  const visibleEntities = useMemo(()=>entities.filter(e=>{
    const matchesStatus = statusFilter==='ALL' || e.status===statusFilter
    const matchesJourney = activeJourney==='all' || e.journey.includes(activeJourney)
    const matchesQuery = (e.name+' '+e.category+' '+e.summary).toLowerCase().includes(query.toLowerCase())
    return matchesStatus && matchesJourney && matchesQuery
  }),[statusFilter,activeJourney,query])
  const visibleIds = new Set(visibleEntities.map(e=>e.id))
  const linked = relationships.filter(r=>r.from===selectedId || r.to===selectedId)
  const relatedSources = sources.filter(s=>selected.sources.includes(s.id))
  const journeyItem = journey.find(j=>j.id===activeJourney)
  const selectEntity = (id:string)=>{setSelectedId(id);setTab('overview')}

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark">AE</span><span><b>ABU DHABI</b><small>ECOSYSTEM INTELLIGENCE</small></span></a>
      <nav><button className={tab==='overview'?'nav-active':''} onClick={()=>setTab('overview')}>Observatory</button><button className={tab==='journey'?'nav-active':''} onClick={()=>setTab('journey')}>Patient journey</button><button className={tab==='evidence'?'nav-active':''} onClick={()=>setTab('evidence')}>Evidence registry</button></nav>
      <span className="version">RESEARCH PREVIEW · 0.1</span>
    </header>
    <main>
      <section className="hero">
        <div className="eyebrow"><span className="pulse"></span> AN INDEPENDENT RESEARCH OBSERVATORY</div>
        <h1>Understanding the system.<br/><em>Putting people at the centre.</em></h1>
        <p className="hero-copy">An observatory of the organizations, relationships and forces shaping the future of health in Abu Dhabi — and their implications across the UAE.</p>
        <div className="hero-meta"><span>ABU DHABI, UAE</span><i></i><span>PATIENT-CENTRED SYSTEM VIEW</span><i></i><span>LAST REVIEWED: 14 DEC 2026</span></div>
      </section>

      <section className="metrics">
        <div><strong>{entities.length}</strong><span>Entities in pilot</span></div><div><strong>{relationships.length}</strong><span>Mapped relationships</span></div><div><strong>{sources.length}</strong><span>Source records</span></div><div><strong>{relationships.filter(r=>r.status==='VERIFIED').length}</strong><span>Verified relationships</span></div>
      </section>

      <div className="section-heading"><div><div className="eyebrow">THE OBSERVATORY</div><h2>Explore the ecosystem</h2></div><p>Select an entity to inspect its role, connections and supporting evidence.</p></div>

      <div className="workspace">
        <section className="map-panel">
          <div className="panel-top"><div><span className="panel-kicker">SYSTEM MAP</span><h3>Patient-centred ecosystem</h3></div><button className="ghost-button" onClick={()=>setShowRelations(v=>!v)}>{showRelations?'Hide':'Show'} relationships</button></div>
          <div className="map-wrap">
            <svg className="ecosystem-map" viewBox="0 0 720 620" role="img" aria-label="Concentric map with patient and population at the centre, patient journey, ecosystem organizations and enabling systems">
              <circle cx="360" cy="310" r="270" className="ring ring-outer"/><circle cx="360" cy="310" r="205" className="ring ring-mid"/><circle cx="360" cy="310" r="116" className="ring ring-inner"/>
              <text x="360" y="27" className="ring-label">ENABLING SYSTEMS & STRATEGIC DYNAMICS</text>
              <text x="360" y="91" className="ring-label">ECOSYSTEM ORGANIZATIONS</text>
              <text x="360" y="208" className="ring-label">PATIENT JOURNEY</text>
              {showRelations && relationships.map(r=>{
                const a=mapPosition(r.from),b=mapPosition(r.to)
                return <line key={r.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={r.status==='HISTORICAL'?'relation historical-line':'relation'}/>
              })}
              {journey.map((j,i)=>{
                const angle=(-90+i*40)*Math.PI/180, x=360+158*Math.cos(angle), y=310+158*Math.sin(angle)
                const active=activeJourney===j.id
                return <g key={j.id} className="journey-node" onClick={()=>setActiveJourney(active?'all':j.id)} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){setActiveJourney(active?'all':j.id)}}}>
                  <circle cx={x} cy={y} r={active?23:18} className={active?'journey-dot active':'journey-dot'}/><text x={x} y={y+4} className="journey-number">{i+1}</text>
                </g>
              })}
              <circle cx="360" cy="310" r="64" className="patient-halo"/><circle cx="360" cy="310" r="52" className="patient-core"/>
              <text x="360" y="305" className="patient-title">PATIENT</text><text x="360" y="324" className="patient-sub"> & POPULATION</text>
              {entities.filter(e=>e.layer!=='centre').map(e=>{
                const p=mapPosition(e.id), active=selectedId===e.id, visible=visibleIds.has(e.id)
                return <g key={e.id} onClick={()=>selectEntity(e.id)} className={visible?'entity-node':'entity-node muted-node'} role="button" tabIndex={0} aria-label={'Select '+e.name} onKeyDown={ev=>{if(ev.key==='Enter'||ev.key===' '){selectEntity(e.id)}}}>
                  <circle cx={p.x} cy={p.y} r={active?12:9} className={'entity-dot '+(e.status==='HISTORICAL'?'historical-dot':'')+(active?' selected':'')}/>
                  <text x={p.x} y={p.y-16} className="entity-label">{shortName(e.name)}</text>
                </g>
              })}
            </svg>
            <div className="map-legend"><span><i className="legend-patient"></i>Patient</span><span><i className="legend-journey"></i>Journey stage</span><span><i className="legend-entity"></i>Organization / system</span><span><i className="legend-historical"></i>Historical record</span></div>
          </div>
          <div className="journey-strip"><div className="strip-heading"><b>Patient journey</b><button onClick={()=>{setActiveJourney('all');setTab('journey')}}>Explore all stages ↗</button></div><div className="journey-chips">{journey.map((j,i)=><button key={j.id} className={activeJourney===j.id?'chip active-chip':''} onClick={()=>setActiveJourney(activeJourney===j.id?'all':j.id)}><span>{String(i+1).padStart(2,'0')}</span>{j.short}</button>)}</div></div>
        </section>

        <aside className="detail-panel">
          <div className="detail-head"><span className="panel-kicker">ENTITY PROFILE</span><span className={'status '+statusMeta[selected.status].className}>{statusMeta[selected.status].label}</span></div>
          <div className="entity-category">{selected.category}</div><h3>{selected.name}</h3><p className="entity-summary">{selected.summary}</p>
          <div className="role-box"><span>ROLE IN THE ECOSYSTEM</span><p>{selected.role}</p></div>
          {selected.id!=='patient' && <><div className="detail-section"><div className="detail-section-title">PATIENT JOURNEY TOUCHPOINTS</div><div className="touchpoints">{journey.filter(j=>selected.journey.includes(j.id)).map(j=><span key={j.id}>{j.short}</span>)}</div></div><div className="detail-section"><div className="detail-section-title">CONNECTED RELATIONSHIPS <b>{linked.length}</b></div>{linked.length?linked.map(r=><button className="relationship-row" key={r.id} onClick={()=>selectEntity(r.from===selectedId?r.to:r.from)}><span className="rel-type">{r.type.replaceAll('_',' ')}</span><strong>{entities.find(e=>e.id===(r.from===selectedId?r.to:r.from))?.name}</strong><small>{r.description}</small><span className={'status mini '+statusMeta[r.status].className}>{statusMeta[r.status].label}</span></button>):<p className="muted">No mapped relationships yet.</p>}</div></>}
          <div className="detail-section"><div className="detail-section-title">SUPPORTING SOURCES <b>{relatedSources.length}</b></div>{relatedSources.length?relatedSources.map(s=><a className="source-row" key={s.id} href={s.url} target="_blank" rel="noreferrer"><span>{s.id}</span><div><strong>{s.title}</strong><small>{s.publisher} · {s.date}</small></div><b>↗</b></a>):<p className="muted">The patient is an analytical reference point, not a source-backed organization.</p>}</div>
        </aside>
      </div>

      <section className="lower-grid">
        <div className="content-card">
          <div className="panel-kicker">RESEARCH NAVIGATION</div><h3>{tab==='journey'?'Patient journey explorer':tab==='evidence'?'Evidence registry':'Research filters'}</h3>
          {tab==='journey'?<div className="stage-list">{journey.map((j,i)=><button key={j.id} onClick={()=>setActiveJourney(j.id)} className={activeJourney===j.id?'stage active-stage':''}><span>{String(i+1).padStart(2,'0')}</span><div><b>{j.label}</b><small>{j.description}</small></div><i>→</i></button>)}</div>:tab==='evidence'?<div className="source-list">{sources.map(s=><a key={s.id} href={s.url} target="_blank" rel="noreferrer"><b>{s.id}</b><div><strong>{s.title}</strong><small>{s.publisher} · {s.date}</small><p>{s.note}</p></div><span>↗</span></a>)}</div>:<><p className="card-copy">Filter the map to inspect a slice of the system. Filters affect visibility; they do not imply that unshown entities are irrelevant.</p><label className="search-label">SEARCH ENTITIES<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search organizations, roles, systems…"/></label><label className="search-label">EVIDENCE STATUS<select value={statusFilter} onChange={e=>setStatusFilter(e.target.value as EvidenceStatus|'ALL')}><option value="ALL">All evidence statuses</option>{statusOptions.map(s=><option key={s} value={s}>{statusMeta[s].label}</option>)}</select></label><div className="filter-results"><b>{visibleEntities.length} matching records</b>{visibleEntities.map(e=><button key={e.id} onClick={()=>selectEntity(e.id)}>{e.name}<span className={'status mini '+statusMeta[e.status].className}>{statusMeta[e.status].label}</span></button>)}</div></>}
        </div>
        <div className="content-card principles">
          <div className="panel-kicker">RESEARCH INTEGRITY</div><h3>Evidence before interpretation.</h3><p className="card-copy">The observatory distinguishes what is documented from what is announced, historical, inferred or not yet verified. A relationship is not assumed simply because two organizations exist in the same ecosystem.</p>
          <div className="status-key">{statusOptions.map(s=><div key={s}><span className={'status '+statusMeta[s].className}>{statusMeta[s].label}</span><small>{({VERIFIED:'Supported by an authoritative source.',ANNOUNCED:'Publicly announced; implementation not established.',HISTORICAL:'Previously documented; current status may have changed.',INFERRED:'Analytical interpretation grounded in evidence.',UNVERIFIED:'Insufficient evidence to support a claim.'} as Record<EvidenceStatus,string>)[s]}</small></div>)}</div>
        </div>
      </section>
      <footer><div><b>ABU DHABI ECOSYSTEM INTELLIGENCE</b><p>We document the past. Observe the present. Explore the future.</p></div><span>Independent research prototype · Phase 1 · Data last reviewed 14 Dec 2026</span></footer>
      <div className="disclaimer">This is an independent research prototype, not an official representation of any government entity or organization. Data coverage is partial. Source records and relationship claims require ongoing review.</div>
    </main>
  </div>
}

function shortName(name:string){return name.replace('Department of Health – ','DoH ').replace('Abu Dhabi Health Data Services (ADHDS)','ADHDS').replace('Patient & Population','Patient').replace('Siemens Healthineers','Siemens').replace('Mubadala','Mubadala').replace('Orion Health','Orion')}
function mapPosition(id:string){
 const positions:Record<string,{x:number;y:number}>={doh:{x:360,y:65},m42:{x:530,y:155},adhds:{x:535,y:310},malaffi:{x:470,y:475},riayati:{x:360,y:545},nabidh:{x:250,y:475},siemens:{x:185,y:310},mubadala:{x:210,y:155},g42:{x:450,y:155},seha:{x:115,y:410},orion:{x:605,y:410}}
 return positions[id]||{x:360,y:310}
}
export default App