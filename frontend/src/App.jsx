
import Home from './pages/Home';
import Login from './pages/Login';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Register from './pages/Register';
import { UserData } from './context/User';
import Loading from './components/Loading';
import Admin from './pages/Admin';
import PlayList from './pages/PlayList';
import Album from './pages/Album';

const App = () => {
  const { loading, isauth, user } = UserData()
  // console.log(loading,isauth,user);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <BrowserRouter>
          <Routes>
            <Route path='/' element={isauth ? <Home /> : <Login />} />
            <Route path='/playlist' element={isauth ? <PlayList user={user} /> : <Login />} />
            <Route path='/album/:id' element={isauth ? <Album user={user} /> : <Login />} />
            <Route path='/admin' element={isauth ? <Admin /> : <Login />} />
            <Route path='/login' element={isauth ? <Home /> : <Login />} />
            <Route path='/register' element={isauth ? <Home /> : <Register />} />
          </Routes>
        </BrowserRouter>
      )}
    </>
  )
}

export default App
