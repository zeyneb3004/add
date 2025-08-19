import React from 'react'
import Students from './pages/Students/Students'
import Teachers from './pages/Teachers/Teachers'
import SideBar from './components/Sidebar/Sidebar'
import NotFound from './pages/NotFound/NotFound'
import Home from './pages/Home/Home' 
import { BrowserRouter as  Router ,
  Routes ,
  Route
    } 
from 'react-router-dom'
import './App.css'
function App() {


  return (
    <>
<h2>University Application</h2>
  <SideBar/>
  <Teachers/>
  <NotFound/>
<Router>
  <Routes>
    <Route path='/Students' element={<Students/>}/>
    <Route path='/*' element={<NotFound/>}/>
  </Routes>
</Router>
    </>
  )
}

export default App
