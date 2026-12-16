import React from 'react'
import {createRoot} from 'react-dom/client'
import App from './App'
import './styles/app.css'
class Guard extends React.Component{
  state={bad:false}
  static getDerivedStateFromError(){return{bad:true}}
  render(){return this.state.bad?<p className="empty">صرا مشكل / Une erreur est survenue. <button onClick={()=>location.reload()}>↻</button></p>:this.props.children}
}
createRoot(document.getElementById('root')).render(<Guard><App/></Guard>)
