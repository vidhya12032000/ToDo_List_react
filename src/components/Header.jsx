import React, { useContext } from 'react'
import UserContext from './UserContext'

const Header = () => {
let uname=useContext(UserContext);

  return (
    <header>
<h1>Todo List App {uname.slice(0,1)}</h1>

    </header>
  )
}

export default Header