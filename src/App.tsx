import { HashRouter, Route, Routes } from "react-router-dom"
// import HomePage from "./views/home/page"
import HomePage2 from "./views/home2/page"


function App() {

  return (
    <>
      <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage2 />} />
        <Route path="/homepage2" element={<HomePage2 />} />
      </Routes>
    </HashRouter>
    </>
  )
}

export default App
