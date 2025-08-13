import { useState } from 'react'

import AdminDashboard from './Components/AdminDashboard/AdminDasboard'
import AiAsstance from './Components/AiAssistance/AiAssistance'
import CommandbyUser from './Components/CommandbyUser/CommandbyUser'
import Explore from './Components/ExploreOpportunities/ExploreOpportunities'
import Opportunities from './Components/OpportunitiesDetails/OpportunitiesDetails'
import UserProfile from './Components/USerProfile/UserProfie'
import UserDashboard from './Components/UserDashboard/UserDashboard'
import Signin from './Components/SigninPage/SigninPage'
import Signup from './Components/SignupPage/SignupPage'
import { Routes,Route } from 'react-router-dom'

function App() {
  
  return (
    <>
    <Routes>
    <Route path='/' element={<AdminDashboard/>}  />
    <Route path='/aiasstance' element={<AiAsstance/>} />
    <Route path='/commandbyuser' element={<CommandbyUser/>} />
    <Route path='/explore' element={<Explore />} /> 
    <Route path='/opportunities' element={<Opportunities/>}/>
    <Route path='/userprofile' element={<UserProfile/>}/>
    <Route path='/userdashboard' element={<UserDashboard/>} />
    <Route path='/signin' element={<Signin/>}/>
    <Route path='/signup' element={<Signup/>}/>

    </Routes>
    </>
  )
}

export default App
