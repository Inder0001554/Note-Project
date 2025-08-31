import React from 'react'
import {Route, Routes} from 'react-router'
import Homepage from "./pages/Homepage.jsx"
import Createpage from "./pages/Createpage.jsx"
import Notedetails from "./pages/Notedetails.jsx"

const App = () => {
  return (
    <div data-theme= "silk">
      <Routes>
        <Route path='/' element= {<Homepage />}  />
        <Route path='/create' element= {<Createpage />}  />
        <Route path='/note/:id' element= {<Notedetails />}  />+
      </Routes>
    </div>
  )
}

export default App
