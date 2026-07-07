// import React from 'react'

import AlbumItem from "../components/AlbumItem"
import Layout from "../components/Layout"
import { SongsData } from "../context/Song"
import SongItem from "./SongItem"

const Home = () => {
  const {songs,album} = SongsData() ;
  return (
    <Layout>
      <div className="mt-4">
        <h1 className="my-5 font-black text-2xl">Featured Charts</h1>
        <div className="flex overflow-auto">
          {
            album.map((e,i)=>(
              <AlbumItem key={i} image={e.thumbnail?.url}name={e.title}desc={e.description}id={e._id}/>
            ))
          }
        </div>
      </div>
      <div className="mb-4">
        <h1 className="my-5 font-bold text-2xl">Today's biggest hits</h1>
        <div className="flex overflow-auto">
          {
            songs.map((e,i)=>(
              <SongItem key={i} image={e.thumbnail ? e.thumbnail.url : "https://via.placeholder.com/150"}name={e.title}desc={e.description}id={e._id}/>
            ))
          }
        </div>
      </div>
    </Layout>
  )
}

export default Home
