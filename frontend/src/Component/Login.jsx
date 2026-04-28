import React from 'react'
import bg from '../assets/Image/bgimage.png'
import { useNavigate } from 'react-router-dom'
const Login = () => {
  const navigate = useNavigate();
  return (
    <div className='flex justify-center items-center min-h-screen relative'>
      <div
        className="absolute inset-0 blur-sm bg-center bg-cover " style={{
          backgroundImage: `url(${bg}) `
        }}
      >
      </div>

      <div className=' relative flex flex-col  gap-2 rounded h-fit  w-96  p-4   bg-white font-semibold  '>
        <header className='text-center mt-5 '>
          <h1 className='text-2xl font-bold'>Note App</h1>
          <h3 className='text-sm font-normal text-gray-500'>Create a new account</h3>
        </header>

        <form className='flex flex-col gap-6 ' >
          <div>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" placeholder='e.g.john.doe@example.com' className='w-full rounded border border-gray-300 p-1 ' />
          </div>
          <div className='flex flex-col'>
            <label htmlFor="password">Password</label>
            <input type="text" name="password" placeholder='********' className='w-full border border-gray-300 p-1 rounded' />
          </div>
          <button type='submit' className='bg-blue-600 w-full text-white py-1 rounded'>Sign In</button>
          <span className='text-sm text-gray-500 text-center'>Don't have an account? <span onClick={() => {
            navigate('/signup')
          }} className='text-blue-500 hover:underline cursor-pointer'>Sign up</span></span>

        </form>


      </div>
    </div>
  )
}

export default Login