import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { AuthProvider } from './Context/AuthContext'
import Layout from './Layout/Layout'
import Login from './Component/Login'
import Signup from './Component/Signup'
import ProtectedRoute from './Route/ProtectedRoute'
import Categories from './Component/Categories'
import Notes from './Component/Notes'
import AddNote from './Component/AddNote'
import EditNote from './Component/EditNote'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* 
          <Route path="/" element={<Login/>} />
          <Route path="/signup" element={<Signup />} /> */}
          <Route path='/' element={<Login />} />
          <Route path='/signup' element={<Signup />} />



          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route path="/dashboard/categories" element={<Categories />} />
            <Route path="/dashboard/mynotes" element={<Notes />} />
            <Route path="/dashboard/addnote" element={<AddNote />} />
            <Route path="/dashboard/editnote" element={<EditNote />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App