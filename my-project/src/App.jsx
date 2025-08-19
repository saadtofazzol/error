import { Route, Routes } from "react-router-dom"
import Home from "./Home/Home"
import About from "./About/About"
import Navber from "./Navber/Navber"


function App() {
  

  return (
    <>
      
    <Routes>
       <Route path="/" element={<Navber/>}/>
      <Route path="/Home" element={<Home/>}/>
       <Route path="/About" element={<About/>}/>
    </Routes>

    </>
  )
}

export default App
