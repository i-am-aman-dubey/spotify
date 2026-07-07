// import React from 'react'
import { useEffect, useState } from 'react';
import Layout from '../components/Layout'
import { SongsData } from '../context/Song'
import spotify from "../assets/home.png"
import { FaBookmark, FaPlay } from 'react-icons/fa';
import { UserData } from '../context/User';

const PlayList = ({user}) => {
  const {songs,setIsPlaying,setSelectedSong} = SongsData();

  const [myPlaylist, setMyPlaylist] = useState([])

  useEffect(()=>{
    if(songs && user && Array.isArray(user.playlist)) {
      const filterdSongs = songs.filter((e)=>
      user.playlist.includes(e._id.toString())
      );
      setMyPlaylist(filterdSongs)
    }
  },[songs,user])

  const onclikeHandler=(id)=>{
    setSelectedSong(id)
    setIsPlaying(true)
  }

  const {addToPlaylist} = UserData();

 const removePlaylistHandler= (id) =>{
    addToPlaylist(id)
 }

  return (
    <Layout>
        <div className='mt-10 flex gap-8 flex-col md:flex-row md:items-center'>
          {
            myPlaylist && myPlaylist[0] ? (
              <img src={myPlaylist[0].thumbnail.url} className='w-40 h-40 rounded' alt="" />
            ):(
              <img src="https://dummyimage.com/160x160/333/fff&text=Playlist" 
              className='w-40 h-40 rounded' 
              alt="" />
            )
          }
          <div className='flex flex-col'>
            <p>Playlist</p>
            <h1 className='text-3xl font-bold mb-4 md:text-5xl'>{user.name} Playlist</h1>
            <h4>Your favourate songs</h4>
            <p className='my-1'>
              <img src={spotify} className='iinline-block w-6' alt="" />
            </p>
          </div>
        </div>
        <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7]'>
          <p>
            <b className='mr-4'>#</b>
          </p>
          <p>Artist</p>
          <p className='hidden sm:block'>Description</p>
          <p className='text-center'>Actions</p>
        </div>
        <hr />
        {
          myPlaylist && myPlaylist.map((e,i)=>(
            <div className='grid grid-cols-3 sm:grid-cols-4 mt-10 mb-4 pl-2 text-[#a7a7a7] hover:bg-[#ffffff2b] cursor-pointer' key={i}>
               <p className='text-white'>
                <b className='mr-4 text-[#a7a7a7]'>{i+1}</b>
                <img src={e.thumbnail.url} className='inline w-10 mr-5' alt="" />
                {e.title}
               </p>
               <p className='text-[15px]'>{e.singer}</p>
               <p className='text-[15px]  hidden sm:block'>{e.description.slice(0,20)}..</p>
               <p className='flex justify-center items-center gap-5'>
                <p className='text-[15px] text-center' onClick={()=>removePlaylistHandler(e._id)}><FaBookmark/></p>
                <p className='text-[15px] text-center' onClick={()=>onclikeHandler(e._id)}><FaPlay/></p>
               </p>
            </div>
          ))
        }
    </Layout>
  )
}

export default PlayList
