import React from 'react'
import MailboxDetails from './pages/MailboxDetails/MailboxDetails'
import MailboxForm from './pages/MailboxForm/MailboxForm'
import MailboxList from './pages/MailboxList/MailboxList'
import NavBar from './components/NavBar/NavBar'
import { Route, Routes } from 'react-router'

function App() {
  return (
    <div>
        <NavBar/>
        <Routes>
          <Route path='/'
                 element={<main><h1>Post Office</h1></main>}/>
          <Route path='/mailboxes' element={<MailboxList/>}/>
          <Route path='/new-mailbox' element={<MailboxForm/>}/>
          <Route path='/mailboxes/:mailboxId' element={<MailboxDetails/>}/>
        </Routes>
    </div>
  )
}

export default App
