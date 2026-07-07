// import React from 'react'

import Navbar from "./Navbar"
import Player from "./Player"
import Sidebar from "./Sidebar"

const Layout = ({children}) => {
  return (
    <div className="h-screen"> 
      <div className="h-[90%] flex">
        <Sidebar/>
        <div className="w-[100%] m-2 px-6 py-4 rounded bg-[#121212] text-white overflow-auto lg:w-[75%] lg:ml-0">
            <Navbar/>
            {children}
        </div>
      </div>
      <Player/>
    </div>
  )
}

export default Layout
