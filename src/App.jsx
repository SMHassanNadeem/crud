// import { useEffect, useState } from 'react'
import { Routes, Route , Link} from 'react-router-dom'
import Page1 from './page1'
import './App.css'
// import Page2 from './page2'
export default function App() {
  return (
    <>
      {/* <Link to={"/fetch"}>Fetch</Link> */}
      {/* <Link to={"/fetch/"}>Home</Link> */}
    
    <Page1/>
      {/* <Routes>                                               
        <Route path="/fetch/:id" element={<Page1/>}/>
        <Route path="/fetch" element={<Page2/>}/>
      </Routes> */}
    </>
  )
}