import { Route, Routes } from "react-router"
import Editor from "./Component/Editor/Editor"
import Home from './Pages/Home/Home'
import About from './Pages/About/About'
import Gallery from "./Component/Gallery/Gallery"
import Submission from "./Component/Submission/Submission"
import Works from "./Pages/Works/Works"


function Finder() {


  return (
    <>
      <Routes>
        <Route path="/" Component={Home} />
        <Route path="/about" Component={About} />
        <Route path="/works" Component={Works} />
        <Route path="/editor/:slopSlog" Component={Editor}/>
        <Route path="/sumissions" Component={Gallery} />
        <Route path="/sumission/:id" Component={Submission} />
      </Routes>
    </>
  )
}

export default Finder
