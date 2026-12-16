import cats from '../data/categories.json'
export const norm=s=>String(s||'').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g,'').replace(/ة/g,'ه').replace(/ى/g,'ي').trim()
export function search(list,q,geo){
  const words=norm(q).split(/\s+/).filter(Boolean)
  return list.filter(l=>{
    const c=cats.find(x=>x.id===l.cat),w=geo.find(x=>x[0]===l.wilaya),m=w?.[3].find(x=>x[1]===l.commune)
    const hay=norm([l.name.ar,l.name.fr,l.products.ar,l.products.fr,l.description.ar,l.description.fr,c.ar,c.fr,w?.[1],w?.[2],m?.[0],l.commune].join(' '))
    return words.every(t=>hay.includes(t))
  })
}
