import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
//import Master from './Master.jsx'
//import User from './user.jsx'
//import Employeeform from './Employeeform'
//import Employeeforms from './Employeeforms'
//import icecream from './icecream'
import Icecreamapp from './icecreamapp'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Icecreamapp/>
  </StrictMode>,
)
