import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
const user={
  name:"sania",
  course:"cse",
  marks:90
}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App user={user}/>
  </StrictMode>,
)
