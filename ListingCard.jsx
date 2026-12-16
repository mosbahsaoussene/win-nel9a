import cats from '../data/categories.json'
import {dzd} from '../utils/i18n'
export default function ListingCard({l,app,full}){
  const {lang,T,geo,favs,toggle}=app,i=lang==='fr'?1:0
  const c=cats.find(x=>x.id===l.cat),w=geo.find(x=>x[0]===l.wilaya),m=w?.[3].find(x=>x[1]===l.commune),on=favs.includes(l.id)
  return <article className="card">
    <div className="top"><span className="ico">{c.icon}</span>
      <button className="heart" aria-pressed={on} aria-label={T(on?'unsave':'save')} onClick={()=>toggle(l.id)}>{on?'♥':'♡'}</button></div>
    <h3>{l.name[lang]}</h3>
    <p className="muted">{c[lang]} | {w?.[1+i]}، {m?.[i]||l.commune}</p>
    <p>{l.description[lang]}</p>
    <p className="muted">{full&&<b>{T('address')}: </b>}{l.address[lang]}</p>
    {l.hours&&<p className="muted">{full&&<b>{T('hours')}: </b>}<bdi>{l.hours}</bdi></p>}
    {l.price!=null&&<p className="price">{T('from')} <bdi>{dzd(l.price,lang)}</bdi></p>}
    <div className="actions">
      {!full&&<a className="btn" href={'#/listing/'+l.id}>{T('details')}</a>}
      {l.phone&&<a className="btn" href={'tel:'+l.phone}>{T('call')}</a>}
      {l.coords&&<a className="btn alt" target="_blank" rel="noreferrer" href={'https://www.google.com/maps?q='+l.coords.join(',')}>{T('map')}</a>}
    </div>
    {full&&!l.phone&&!l.coords&&<p className="muted">{T('noc')}</p>}
  </article>
}
