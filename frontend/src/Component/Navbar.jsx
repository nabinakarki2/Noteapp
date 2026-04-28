import React from 'react'

const Navbar = () => {
    return (
        <div className='w-full'>
            <nav className='flex items-center w-full  px-20 justify-around gap-6 h-10 py-6 shadow bg-white'>
                <div className='flex w-fit   items-center font-semibold '>
                    <h2><span className='w-fit bg-blue-500 rounded mr-1 text-white h-8 p-1'>My</span>Notes</h2>
                </div>
                <div>
                    <input type="text" name="" placeholder='Search notes' className=' w-96 text-sm rounded p-1 border-gray-200 border' />
                </div>
                <button className='text-sm'>Logout</button>
            </nav>
        </div>
    )
}

export default Navbar