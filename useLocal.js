import {useEffect,useState} from 'react'
export default function useLocal(key,init){
  const [v,set]=useState(()=>{try{const s=JSON.parse(localStorage.getItem('wn:'+key));
    return s!==null&&(!Array.isArray(init)||Array.isArray(s))?s:init}catch{return init}})
  useEffect(()=>{try{localStorage.setItem('wn:'+key,JSON.stringify(v))}catch{}},[key,v])
  return [v,set]
}
