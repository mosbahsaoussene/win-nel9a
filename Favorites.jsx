import data from '../data/listings.json'
import ListingCard from '../components/ListingCard'
export default function Favorites({app,id}){
  const {T,favs}=app
  if(id){const l=data.find(x=>x.id===id)
    return <><p><a href="#/explore">{T('back')}</a></p>{l?<ListingCard l={l} app={app} full/>:<p className="empty">{T('gone')}</p>}</>}
  const list=data.filter(l=>favs.includes(l.id))
  return <><h2>{T('fav')} ({list.length})</h2>{list.length?<div className="grid">{list.map(l=><ListingCard key={l.id} l={l} app={app}/>)}</div>:<p className="empty">{T('nofav')}</p>}</>
}
