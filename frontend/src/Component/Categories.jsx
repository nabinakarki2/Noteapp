import React from 'react'
import { CiSearch } from "react-icons/ci";

const Categories = () => {
    return (
        <div className=' w-full bg-gray-50 '>
            <div className='flex flex-col  px-12 mt-6 h-full gap-6 '>
                <div className='flex justify-between'>
                    <div className='flex flex-col '>
                        <h1 className='font-semibold text-xl'>Categories</h1>
                        <p className='text-gray-500 text-sm'>Manage your note categories</p>
                    </div>
                    <div className='h-fit w-36 text-center text-white p-2 rounded text-sm bg-blue-700 font-semibold'>
                        <button>+ New Category</button>
                    </div>
                </div>
                <div className='flex items-center border border-gray-200 bg-white py-1 rounded'>
                    <CiSearch size={18} className='ml-2' />
                    <input type="text" name="" placeholder='
  Search Categories' className='focus:outline-none' />
                </div>

                <table>
                    <thead className='shadow'>
                        <tr className=' text-gray-800 '>
                            <th className=' text-sm font-normal py-1'>CATEGORY NAME</th>
                            <th className=' text-sm font-normal py-1'>CREATED AT</th>
                            <th className=' text-sm font-normal py-1'>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>

                    </tbody>
                </table>
                <hr />
            </div>


        </div>

    )
}

export default Categories