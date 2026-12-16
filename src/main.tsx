import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router'
import Finder from './Finder.tsx'
import SlopViewer from './SlopDesign/Slop1/rander.tsx'

createRoot(document.getElementById('root')!).render(
  
  <StrictMode>
    <BrowserRouter>
      <Finder />
    </BrowserRouter>
  </StrictMode>,
)
