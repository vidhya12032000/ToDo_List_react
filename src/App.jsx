import { useState } from 'react'
import Header from './components/Header'
import Content from './components/Content'
import Footer from './components/Footer'
import UserContext from './components/UserContext'



function App() {


  let username="vidhya";
  
  return (
   <UserContext.Provider value={username} >


      <div className="app">

      <Header/>
      <Content/>
      <Footer/>
    </div>
   </UserContext.Provider>
  )
}

export default App
