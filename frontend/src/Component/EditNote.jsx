import React from 'react'

const EditNote = () => {

    return (
        <div className='w-full bg-gray-50'>
            <div className='px-6 flex flex-col gap-8 mt-6 justify-around '>
                <header className='flex justify-between items-center'>
                    <h2 className='font-semibold text-xl'>Edit Note</h2>
                    <span className='text-gray-400 text-sm cursor-pointer  '>Cancel</span>
                </header>
                <div>
                    <label htmlFor='title' className='text-gray-500 font-semibold'>Title</label>
                    <input type='text' placeholder='New Note' className='px-2 w-full border shadow-sm mt-2 focus:outline-none py-1 rounded border-gray-500 ' />
                </div>
                <div>
                    <h3 className='text-gray-500 font-semibold'>Categories</h3>
                </div>

            </div>
        </div>
    )
}

export default EditNote