export default function LocationSelect({geo,lang,T,wilaya,setWilaya,commune,setCommune}){
  const i=lang==='fr'?1:0,w=geo.find(x=>x[0]===wilaya)
  return <div className="loc">
    <label>{T('wilaya')}<select value={wilaya} onChange={e=>{setWilaya(+e.target.value);setCommune('')}}>
      <option value={0}>{T('all')}</option>{geo.map(x=><option key={x[0]} value={x[0]}>{String(x[0]).padStart(2,'0')} - {x[1+i]}</option>)}</select></label>
    <label>{T('commune')}<select value={commune} disabled={!w} onChange={e=>setCommune(e.target.value)}>
      <option value="">{T('all')}</option>{w?.[3].map(c=><option key={c[1]} value={c[1]}>{c[i]}</option>)}</select></label>
  </div>
}
