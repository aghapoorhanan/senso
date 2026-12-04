import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import { LazyMotion, domAnimation } from 'framer-motion'
import './styles/fonts.css'


import './styles/site.css'
import './styles/interaction.css'
import { Senso } from './pages/Senso'

createRoot(document.getElementById('root')!).render(<StrictMode><HashRouter><LazyMotion features={domAnimation} strict><Senso/></LazyMotion></HashRouter></StrictMode>)
