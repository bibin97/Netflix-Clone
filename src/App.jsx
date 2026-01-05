import React from 'react'
import Home from './Pages/Home/Home'
import { Routes, Route } from 'react-router-dom'
import Login from './Pages/Login/Login'
import Player from './Pages/Player/Player'
import MyList from './Pages/MyList/MyList'
import Search from './Pages/Search/Search'
import TitleDetails from './Pages/TitleDetails/TitleDetails'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={< Home />} />
        <Route path='login' element={< Login />} />
        <Route path='player/:id' element={< Player />} />
        <Route path='details/:id' element={< TitleDetails />} />
        <Route path='mylist' element={< MyList />} />
        <Route path='search' element={< Search />} />
      </Routes>

    </div>
  )
}

export default App
