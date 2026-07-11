import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { createContext } from "react";
import toast,{Toaster} from "react-hot-toast";

const UserContext = createContext();
axios.defaults.withCredentials = true;

export const UserProvider = ({children })=>{
    const [user, setUser] = useState([])
    const [isauth, setIsAuth] = useState(false)
    const [btnLoading, setBtnLoading] = useState(false)
    const [loading, setLoading] = useState(true)

    async function registerUser(name,email,password,navigate,fetchSongs, fetchAlbum) {
        setBtnLoading(true)
        try{
            const {data} = await axios.post("/api/user/register",{name,email,password})
            toast.success(data.message)
            setUser(data.user)
            setIsAuth(true)
            setBtnLoading(false)
            navigate("/")
            fetchAlbum()
            fetchSongs()
        }catch(error){
            toast.error(error.response.data.message)
            setBtnLoading(false)
        }
    }

     async function loginUser(email,password,navigate,fetchSongs, fetchAlbum) {
        setBtnLoading(true)
        try{
            const {data} = await axios.post("/api/user/login",{email,password})
            toast.success(data.message)
            setUser(data.user)
            setIsAuth(true)
            setBtnLoading(false)
            navigate("/")
            fetchSongs()
            fetchAlbum()
        }catch(error){
            toast.error(error.response.data.message)
            setBtnLoading(false)
        }
    }

    async function logoutUser(){
        try {
            const {data} = await axios.get("/api/user/logout")

            window.location.reload();
        } catch (error) {
            toast.error(error.response.data.message)
        }
    }

    async function addToPlaylist(id){
        try {
            const {data} = await axios.post("/api/user/song/"+id)
            toast.success(data.message)
            fetchUser();
        } catch (error) {
            toast.error(error.response.data.message)
        }
    }

    async function fetchUser() {
        try {
            const {data} = await axios.get("/api/user/me")
            setUser(data.user)
            setIsAuth(true)
            setLoading(false)
        } catch (error) {
            console.log(error);
             setIsAuth(false)
            setLoading(false)
            
        }
    }
    useEffect(()=>{
        fetchUser()
    },[])

    return <UserContext.Provider value={{registerUser,isauth,btnLoading,user,loading,loginUser,logoutUser,addToPlaylist}}>{children}<Toaster/></UserContext.Provider>
}

export const UserData = () => useContext(UserContext)