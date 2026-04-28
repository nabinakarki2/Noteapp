import './App.css'
import AddNote from './Component/AddNote'
import Categories from './Component/Categories'
import EditNote from './Component/EditNote'
import Login from './Component/Login'
import Navbar from './Component/Navbar'
import Notes from './Component/Notes'
import Sidebar from './Component/Sidebar'
import Signup from './Component/Signup'
import { BrowserRouter, Route, Routes } from 'react-router-dom'



function App() {

  return (
    <>


      <BrowserRouter>
        <Navbar />
        <div className='flex'>
          <Sidebar />
          <Routes>
            {/* <Route path='/' element={<Login />} />
          <Route path='/signup' element={<Signup />} /> */}
            <Route path='/' element={<Categories />} />
            <Route path='/mynotes' element={<Notes />} />
            <Route path='/addnote' element={<AddNote />} />
            <Route path='/editnote' element={<EditNote />} />

          </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App