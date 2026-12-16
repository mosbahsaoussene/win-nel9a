import {useEffect,useState} from 'react'
import useLocal from './hooks/useLocal'
import {t} from './utils/i18n'
import Home from './pages/Home'
import Explore from './pages/Explore'
import Favorites from './pages/Favorites'
export default function App(){
  const [lang,setLang]=useLocal('lang','ar'),[wilaya,setWilaya]=useLocal('wilaya',0),[commune,setCommune]=useLocal('commune','')
  const [favs,setFavs]=useLocal('favs',[]),[history,setHistory]=useLocal('history',[])
  const [q,setQ]=useState(''),[cat,setCat]=useState(''),[hash,setHash]=useState(location.hash),[geo,setGeo]=useState(null),[toast,setToast]=useState('')
  const T=t(lang)
  useEffect(()=>{import('./data/wilayas.json').then(m=>setGeo(m.default)).catch(()=>setGeo([]))},[])
  useEffect(()=>{const f=()=>{setHash(location.hash);scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[])
  useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr'},[lang])
  useEffect(()=>{if(!toast)return;const id=setTimeout(()=>setToast(''),2000);return()=>clearTimeout(id)},[toast])
  const remember=s=>s.trim()&&setHistory(h=>[s.trim(),...h.filter(x=>x!==s.trim())].slice(0,5))
  const run=(s,c='')=>{setQ(s);setCat(c);remember(s);location.hash='#/explore'}
  const toggle=id=>{const on=favs.includes(id);setFavs(on?favs.filter(x=>x!==id):[...favs,id]);setToast(T(on?'removed':'saved'))}
  const app={lang,T,geo,wilaya,setWilaya,commune,setCommune,favs,toggle,history,setHistory,remember,q,setQ,cat,setCat,run}
  const [,page='',id]=hash.split('/')
  const nav=(p,k)=><a href={'#/'+p} aria-current={page===p?'page':undefined}>{T(k)}</a>
  return <>
    <header><a className="logo" href="#/"><b>Win Nl9a</b> <span>وين نلقى؟</span></a>
      <nav>{nav('','home')}{nav('explore','explore')}{nav('favorites','fav')}</nav>
      <select aria-label="Language" value={lang} onChange={e=>setLang(e.target.value)}><option value="ar">العربية</option><option value="fr">Français</option></select></header>
    <p className="notice">{T('demo')}</p>
    <main>{!geo?<p className="empty">{T('loading')}</p>:page==='explore'?<Explore app={app}/>:page==='favorites'||page==='listing'?<Favorites app={app} id={id}/>:<Home app={app}/>}</main>
    <footer>Win Nl9a – وين نلقى؟ © 2026</footer>
    {toast&&<div className="toast" role="status">{toast}</div>}
  </>
}
