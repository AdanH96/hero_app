import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { HeroeApp } from '../HeroeApp'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HeroeApp/>
  </StrictMode>
)
