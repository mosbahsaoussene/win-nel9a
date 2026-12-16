import {useState} from 'react'
import cats from '../data/categories.json'
import data from '../data/listings.json'
import {search} from '../utils/search'
import ListingCard from '../components/ListingCard'
import LocationSelect from '../components/LocationSelect'
export default function Explore({app}){
  const {T,lang,q,setQ,cat,setCat,wilaya,commune,setWilaya,setCommune,geo,history,setHistory,remember}=app
  const [sort,setSort]=useState('new')
  const res=search(data,q,geo).filter(l=>(!cat||l.cat===cat)&&(!wilaya||l.wilaya===wilaya)&&(!commune||l.commune===commune))
    .sort((a,b)=>sort==='new'?b.created.localeCompare(a.created):a.name[lang].localeCompare(b.name[lang],lang))
  return <>
    <form className="search" onSubmit={e=>{e.preventDefault();remember(q)}}>
      <input aria-label={T('ph')} placeholder={T('ph')} value={q} onChange={e=>setQ(e.target.value)}/><button>{T('go')}</button></form>
    {history.length>0&&<div className="chips">{T('history')}: {history.map(h=><button key={h} onClick={()=>setQ(h)}>{h}</button>)}<button onClick={()=>setHistory([])}>✕ {T('clear')}</button></div>}
    <LocationSelect {...app}/>
    <div className="loc"><label>{T('cat')}<select value={cat} onChange={e=>setCat(e.target.value)}><option value="">{T('all')}</option>{cats.map(c=><option key={c.id} value={c.id}>{c[lang]}</option>)}</select></label>
      <label>{T('sort')}<select value={sort} onChange={e=>setSort(e.target.value)}><option value="new">{T('newest')}</option><option value="az">{T('az')}</option></select></label></div>
    <p role="status">{T('results')}: {res.length}</p>
    {res.length?<div className="grid">{res.map(l=><ListingCard key={l.id} l={l} app={app}/>)}</div>:
      <div className="empty">{T('none')}<br/><button className="btn" onClick={()=>{setQ('');setCat('');setWilaya(0);setCommune('')}}>{T('reset')}</button></div>}
  </>
}
