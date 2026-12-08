import  { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from "./Login/Login.jsx"
import Home from "./Home/Home.jsx"
import Layout from './Layout/Layout.jsx'
import Homework from './Homework/Homework.jsx'
import Members from './Members/Members.jsx'
import Profile from './Profile/Profile.jsx'
import NewHomework from './NewHomework/NewHomework.jsx'
import NewUser from "./NewUser/NewUser.jsx";

const App = () => {
  return (
  <BrowserRouter>
    <Routes>
      {/*login sin navbar */}
      <Route path="/" element={<Login/>} />

      {/*rutas con navbar */}
      <Route element={<Layout/>}>
        <Route path="/Home" element={<Home/>} />
        <Route path='/Homework' element={<Homework/>}/>
        <Route path='/Members' element={<Members/>}/>
        <Route path='/Profile' element={<Profile/>}/>
        <Route path='/NewHomework' element={ <NewHomework/>}/>
        <Route path='/NewUser' element={ <NewUser/> }/>
      </Route>
    </Routes>
  </BrowserRouter>
  )
}

export default App