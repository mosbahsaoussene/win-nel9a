import {useState} from 'react'
import cats from '../data/categories.json'
import data from '../data/listings.json'
import ListingCard from '../components/ListingCard'
import LocationSelect from '../components/LocationSelect'
export default function Home({app}){
  const {T,lang,run}=app,[q,setQ]=useState('')
  const grid=a=><div className="grid">{a.map(l=><ListingCard key={l.id} l={l} app={app}/>)}</div>
  return <>
    <section className="hero"><h1>{T('ask')}</h1><p>{T('sub')}</p>
      <form className="search" onSubmit={e=>{e.preventDefault();run(q)}}>
        <input aria-label={T('ph')} placeholder={T('ph')} value={q} onChange={e=>setQ(e.target.value)}/><button>{T('go')}</button></form>
      <LocationSelect {...app}/></section>
    <h2>{T('cats')}</h2><div className="cats">{cats.map(c=><button key={c.id} onClick={()=>run('',c.id)}><span>{c.icon}</span>{c[lang]}</button>)}</div>
    <h2>{T('feat')}</h2>{grid(data.filter(l=>l.featured))}
    <h2>{T('recent')}</h2>{grid([...data].sort((a,b)=>b.created.localeCompare(a.created)).slice(0,3))}
    <h2>{T('popular')}</h2><div className="chips">{(lang==='fr'?['écran','impression','tissu','plomberie']:['شاشة','طباعة','قماش','سباكة']).map(s=><button key={s} onClick={()=>run(s)}>{s}</button>)}</div>
    <section className="how"><h2>{T('how')}</h2><ol><li>{T('s1')}</li><li>{T('s2')}</li><li>{T('s3')}</li></ol></section>
  </>
}
