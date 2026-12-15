import React, { useMemo, useState } from 'react'
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, Check, CheckCircle2,
  ChevronDown, CircleHelp, Clock3, Code2, Copy, Database, Download, Gauge,
  HeartPulse, Home, Layers3, LockKeyhole, Menu, Play, Plus, Search, Settings,
  ShieldCheck, Sparkles, Terminal, TrendingUp, Users, X, Zap, HardDrive,
  MoreHorizontal, AlertTriangle, ListFilter, RefreshCw, ExternalLink
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
  BarChart, Bar
} from 'recharts'

const chartData = [
  { time: '00:00', value: 180 }, { time: '02:00', value: 255 },
  { time: '04:00', value: 220 }, { time: '06:00', value: 330 },
  { time: '08:00', value: 290 }, { time: '10:00', value: 410 },
  { time: '12:00', value: 360 }, { time: '14:00', value: 475 },
  { time: '16:00', value: 430 }, { time: '18:00', value: 560 },
  { time: '20:00', value: 510 }, { time: '22:00', value: 590 }
]
const navItems = [
  { id: 'Dashboard', icon: Home }, { id: 'Query Analyzer', icon: Search },
  { id: 'Index Advisor', icon: Layers3 }, { id: 'Locks & Transactions', icon: LockKeyhole },
  { id: 'Table Health', icon: HardDrive }, { id: 'Connection Monitor', icon: Users },
  { id: 'Optimization Lab', icon: Zap }, { id: 'Reports', icon: Download }
]
const sqlDefault = `SELECT o.id, o.total_amount, c.name
FROM orders o
JOIN customers c ON o.customer_id = c.id
WHERE o.created_at >= NOW() - INTERVAL '30 days'
ORDER BY o.total_amount DESC
LIMIT 100;`

function Brand({ light = false }) {
  return <div className={`brand ${light ? 'brand-light' : ''}`}><Database size={23} strokeWidth={2.8}/><span>DB<span>Guard</span></span></div>
}
function Button({ children, variant = 'primary', onClick, icon: Icon, className = '' }) {
  return <button className={`btn btn-${variant} ${className}`} onClick={onClick}>{Icon && <Icon size={16}/ >}{children}</button>
}
function Metric({ label, value, detail, icon: Icon, tone = 'green', trend }) {
  return <div className="metric-card">
    <div className="metric-top"><span>{label}</span><span className={`metric-icon ${tone}`}><Icon size={17}/></span></div>
    <div className="metric-value">{value}</div>
    <div className="metric-detail">{trend && <b className={trend.startsWith('↑') ? 'positive' : 'negative'}>{trend}</b>} {detail}</div>
  </div>
}
function Sidebar({ active, setActive, onClose }) {
  return <aside className="sidebar">
    <div className="sidebar-brand"><Brand/><button className="icon-btn mobile-close" onClick={onClose}><X size={18}/></button></div>
    <nav>{navItems.map(({id, icon: Icon}) => <button key={id} className={`nav-link ${active === id ? 'active' : ''}`} onClick={() => {setActive(id); onClose?.()}}><Icon size={17}/><span>{id}</span></button>)}</nav>
    <div className="sidebar-bottom">
      <div className="connection-box"><span className="connection-icon"><Database size={17}/></span><div><b>PostgreSQL</b><small><i/> Connected</small></div><Settings size={16} className="muted"/></div>
      <div className="user-row"><div className="avatar">R</div><div><b>Rohit Raj</b><small>Workspace owner</small></div><MoreHorizontal size={18} className="muted"/></div>
    </div>
  </aside>
}
function Landing({ onStart, onDemo }) {
  return <div className="landing">
    <header className="site-nav"><Brand/><nav><a href="#home">Home</a><a href="#features">Features</a><a href="#how">How it Works</a><a href="#pricing">Pricing</a><a href="#docs">Docs</a></nav><div className="nav-actions"><button className="login-link" onClick={onStart}>Login</button><Button onClick={onStart}>Get Started <ArrowRight size={15}/></Button></div></header>
    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-mark"><ArrowRight size={12}/></span> Database Performance Platform</div>
          <h1>Monitor, Analyze &amp;<br/>Optimize <em>Your Database</em></h1>
          <p className="hero-desc">A smart database intelligence platform that detects slow queries, index issues, lock contention and gives actionable optimization recommendations.</p>
          <div className="hero-buttons"><Button onClick={onStart}>Get Started Free <ArrowRight size={16}/></Button><Button variant="outline" onClick={onDemo} icon={Play}>Watch Demo</Button></div>
          <div className="hero-trust"><span><ShieldCheck/> PostgreSQL<br/>Supported</span><span><Activity/> Real-time<br/>Monitoring</span><span><Sparkles/> AI-Powered<br/>Recommendations</span><span><Zap/> Performance<br/>Optimization</span></div>
        </div>
        <div className="hero-art">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="database-visual"><Database size={150} strokeWidth={1.15}/><div className="shield-float"><ShieldCheck size={61}/></div></div>
          <div className="float-tag slow"><Clock3/><span><b>Slow Queries</b><small>3 Detected</small></span></div>
          <div className="float-tag index"><Sparkles/><span><b>Index Suggestions</b><small>5 Available</small></span></div>
          <div className="float-tag locks"><CheckCircle2/><span><b>Lock Issues</b><small>None</small></span></div>
          <div className="float-tag health"><HeartPulse/><span><b>DB Health</b><small>98%</small></span></div>
          <div className="hero-grid-glow"/>
        </div>
      </section>
      <div className="feature-strip" id="features"><span><Database/> PostgreSQL Native</span><span><Activity/> Live Insights</span><span><ShieldCheck/> Safe Recommendations</span><span><Gauge/> Query Intelligence</span></div>
      <section className="landing-bottom" id="how"><div><span className="section-kicker">BUILT FOR DATABASE TEAMS</span><h2>Clarity for every query.<br/><em>Confidence in every change.</em></h2></div><p>Understand what's happening inside your database, find the bottlenecks that matter, and make improvements backed by real execution data.</p><Button onClick={onStart}>Explore Dashboard <ArrowRight size={15}/></Button></section>
    </main>
    <footer className="site-footer"><Brand/><span>Database performance, made visible.</span><span>© 2026 DBGuard</span></footer>
  </div>
}
function Dashboard({ setActive }) {
  return <>
    <div className="page-heading"><div><h1>Dashboard</h1><p>Real-time database health and performance overview</p></div><div className="heading-actions"><button className="select-btn">Last 24 Hours <ChevronDown size={15}/></button><button className="icon-btn"><Bell size={18}/><i className="notification-dot"/></button><div className="avatar">R</div></div></div>
    <div className="metrics-grid">
      <Metric label="DB Health" value="98%" detail="vs last day" trend="↑ +2%" icon={HeartPulse}/>
      <Metric label="Slow Queries" value="3" detail="from yesterday" trend="↓ -4" tone="orange" icon={Clock3}/>
      <Metric label="Active Connections" value="42" detail="74% of 60 max" icon={Users}/>
      <Metric label="Storage Used" value="18.4 GB" detail="vs last week" trend="↑ +6%" icon={Database}/>
    </div>
    <div className="dashboard-grid">
      <section className="panel performance-panel"><div className="panel-head"><div><h3>Query Performance</h3><p>Average query response time</p></div><button className="more-btn"><MoreHorizontal/></button></div><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top:10,right:8,left:-22,bottom:0}}><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#48ec83" stopOpacity={.22}/><stop offset="100%" stopColor="#48ec83" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#1b2922" vertical={false}/><XAxis dataKey="time" tick={{fill:'#748078',fontSize:10}} axisLine={false} tickLine={false}/><YAxis tick={{fill:'#748078',fontSize:10}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:'#111a15',border:'1px solid #293b30',borderRadius:10,color:'#eaf4ed'}}/><Area type="monotone" dataKey="value" stroke="#47e981" strokeWidth={2.5} fill="url(#chartFill)"/></AreaChart></ResponsiveContainer></div></section>
      <section className="panel health-panel"><div className="panel-head"><div><h3>Database Health Score</h3><p>Overall system status</p></div></div><div className="health-content"><div className="health-ring"><div><strong>98%</strong><small>Excellent</small></div></div><div className="health-checks">{['Query Performance','Index Usage','Connection Health','Storage Health'].map(x=><div key={x}>{x}<Check size={15}/></div>)}</div></div></section>
      <section className="panel alerts-panel"><div className="panel-head"><div><h3>Recent Alerts</h3><p>Latest database events</p></div><button className="text-action" onClick={()=>setActive('Reports')}>View All <ArrowRight size={13}/></button></div><div className="alert-list"><div><span className="alert-symbol red"><AlertTriangle/></span><b>Slow query detected (1.8s)</b><small>2 min ago</small></div><div><span className="alert-symbol yellow"><AlertTriangle/></span><b>Missing index on orders.user_id</b><small>10 min ago</small></div><div><span className="alert-symbol blue"><Activity/></span><b>High table bloat on order_items</b><small>25 min ago</small></div></div></section>
      <section className="panel resources-panel"><div className="panel-head"><div><h3>Top Resource Usage</h3><p>Current utilization</p></div></div><div className="resource-list">{[['CPU','62%','62'],['Memory','48%','48'],['Storage','76%','76'],['Connections','74%','74']].map(([n,v,w])=><div className="resource-row" key={n}><span>{n}</span><div className="resource-track"><i style={{width:w+'%'}}/></div><b>{v}</b></div>)}</div></section>
    </div>
  </>
}
function QueryAnalyzer() {
  const [sql,setSql] = useState(sqlDefault), [tab,setTab] = useState('Execution Plan'), [ran,setRan] = useState(false)
  return <><div className="page-heading"><div><h1>Query Analyzer</h1><p>Run, analyze and optimize SQL queries</p></div><div className="heading-actions"><Button variant="outline" icon={Copy} onClick={()=>navigator.clipboard?.writeText(sql)}>Copy SQL</Button><Button icon={Play} onClick={()=>setRan(true)}>Run Query</Button></div></div>
    <section className="panel query-editor"><div className="editor-toolbar"><span><span className="live-dot"/> SQL EDITOR <small>PostgreSQL</small></span><div><button className="small-action">Format</button><button className="small-action">Save</button></div></div><textarea spellCheck="false" value={sql} onChange={e=>setSql(e.target.value)}/><div className="editor-footer"><span>Ln {sql.split('\n').length}, Col 1</span><span>UTF-8&nbsp;&nbsp; SQL</span></div></section>
    <section className="panel query-results"><div className="tabs">{['Results','Execution Plan','Statistics'].map(t=><button className={tab===t?'selected':''} onClick={()=>setTab(t)} key={t}>{t}</button>)}</div>{ran&&<div className="inline-success"><CheckCircle2 size={15}/> Demo query analysis completed successfully</div>}
      <div className="query-stats"><div><small>Execution Time</small><b className="danger-text">1.82 s</b></div><div><small>Planning Cost</small><b>56842.12</b></div><div><small>Rows Returned</small><b>100</b></div><div><small>Plan Nodes</small><b>7</b></div></div>
      {tab==='Execution Plan'?<div className="plan-tree"><div> <span className="tree-dot"/> Seq Scan on orders o <small>(cost: 0.00...43210.50)</small></div><div className="tree-child"><span className="tree-dot"/> Hash Join <small>(cost: 43210.50...56842.12)</small></div><div className="tree-grand"><span className="tree-dot"/> Seq Scan on customers c <small>(cost: 0.00...1250.00)</small></div></div>:<div className="empty-result">{tab==='Results'?'Query result preview will appear here after connecting a database.':'Detailed query statistics will appear here.'}</div>}
    </section>
  </>
}
function IndexAdvisor() {
  const items=[['Add index on orders.user_id','High','Improves join and filtering performance.','8.4x'],['Add index on orders.created_at','High','Speeds up date range queries.','6.1x'],['Consider composite index (user_id, created_at)','Medium','Optimizes frequently filtered queries.','3.2x']]
  return <><div className="page-heading"><div><h1>Index Advisor</h1><p>Get intelligent index recommendations for better performance</p></div><Button icon={RefreshCw}>Analyze Database</Button></div><div className="advisor-tabs"><button className="selected">Recommendations <span>5</span></button><button>Existing Indexes</button><button>Unused Indexes</button></div><div className="recommendations">{items.map(([title,level,desc,speed])=><div className="recommend-card" key={title}><div className="recommend-icon"><Database/></div><div className="recommend-copy"><h3>{title}<span className={`priority ${level.toLowerCase()}`}>{level}</span></h3><p>{desc}</p><small>Estimated speedup: <b>{speed}</b></small></div><Button variant="soft" onClick={e=>e.currentTarget.textContent='Queued'}>Create Index</Button></div>)}</div><div className="notice"><CircleHelp size={17}/><span>Recommendations are based on sample analysis. Review each suggestion before applying it to a production database.</span></div></>
}
function OptimizationLab() {
  return <><div className="page-heading"><div><h1>Optimization Lab</h1><p>Test and compare query optimizations</p></div><Button icon={Play}>Run Comparison</Button></div><div className="comparison-grid"><div className="compare-card before"><span>BEFORE OPTIMIZATION</span><small>Execution Time</small><strong>1.82 s</strong><small>Planning Cost</small><b>56,842</b><small>Rows Returned</small><b>100</b></div><div className="versus">VS</div><div className="compare-card after"><span>AFTER OPTIMIZATION</span><small>Execution Time</small><strong>214 ms</strong><small>Planning Cost</small><b>4,921</b><small>Rows Returned</small><b>100</b></div></div><div className="speed-banner"><Zap size={27}/><div><strong>7.8x Faster</strong><small>Query performance improved after applying the recommended index.</small></div><CheckCircle2 className="speed-check"/></div><section className="panel lab-chart"><h3>Execution time comparison</h3><div className="chart-area"><ResponsiveContainer width="100%" height="100%"><BarChart data={[{name:'Before',time:1820},{name:'After',time:214}]}><CartesianGrid stroke="#1b2922" vertical={false}/><XAxis dataKey="name" tick={{fill:'#87938b'}} axisLine={false}/><YAxis tick={{fill:'#87938b'}} axisLine={false}/><Tooltip contentStyle={{background:'#111a15',border:'1px solid #293b30',borderRadius:10}}/><Bar dataKey="time" fill="#4be985" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></div></section></>
}
function GenericPage({active}) {
  const desc = active==='Locks & Transactions'?'Monitor transaction activity, lock waits and blocked sessions.':active==='Table Health'?'Understand table size, dead tuples and storage health.':active==='Connection Monitor'?'Track database connections and connection pool utilization.':'Review database activity, recommendations and performance summaries.'
  return <><div className="page-heading"><div><h1>{active}</h1><p>{desc}</p></div><Button variant="outline" icon={Download}>Export Report</Button></div><div className="metrics-grid"><Metric label="Healthy" value="24" detail="tables monitored" icon={CheckCircle2}/><Metric label="Warnings" value="2" detail="need attention" tone="orange" icon={AlertTriangle}/><Metric label="Last checked" value="2m ago" detail="automatic refresh" icon={RefreshCw}/><Metric label="Database" value="Online" detail="PostgreSQL connected" icon={Database}/></div><section className="panel placeholder-panel"><div className="placeholder-icon"><Activity size={28}/></div><h3>{active} overview</h3><p>This view is ready for live PostgreSQL data integration. The current frontend uses clearly labeled sample metrics.</p></section></>
}
function App() {
  const [active,setActive]=useState('Dashboard'), [appMode,setAppMode]=useState('landing'), [mobileOpen,setMobileOpen]=useState(false)
  const openApp=()=>{setAppMode('app');setActive('Dashboard');window.scrollTo(0,0)}
  const content=useMemo(()=>active==='Dashboard'?<Dashboard setActive={setActive}/>:active==='Query Analyzer'?<QueryAnalyzer/>:active==='Index Advisor'?<IndexAdvisor/>:active==='Optimization Lab'?<OptimizationLab/>:<GenericPage active={active}/>,[active])
  if(appMode==='landing') return <Landing onStart={openApp} onDemo={openApp}/>
  return <div className="app-shell">{mobileOpen&&<div className="mobile-scrim" onClick={()=>setMobileOpen(false)}/>}<Sidebar active={active} setActive={setActive} onClose={()=>setMobileOpen(false)}/><main className="app-main"><div className="mobile-topbar"><button className="icon-btn" onClick={()=>setMobileOpen(true)}><Menu/></button><Brand/><button className="icon-btn" onClick={()=>setAppMode('landing')}><ExternalLink size={17}/></button></div><div className="app-content">{content}<footer className="app-footer"><span>DBGuard <b>v1.0.0</b></span><span><i/> All systems operational</span></footer></div></main></div>
}
export default App