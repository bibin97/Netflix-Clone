import React from 'react'
import Home from './Pages/Home/Home'
import { Routes, Route } from 'react-router-dom'
import Login from './Pages/Login/Login'
import Player from './Pages/Player/Player'
import MyList from './Pages/MyList/MyList'
import Search from './Pages/Search/Search'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={< Home />} />
        <Route path='login' element={< Login />} />
        <Route path='player/:id' element={< Player />} />
        <Route path='mylist' element={< MyList />} />
        <Route path='search' element={< Search />} />
      </Routes>

    </div>
  )
}

export default App
