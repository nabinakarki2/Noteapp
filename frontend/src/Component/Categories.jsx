import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { CiSearch } from "react-icons/ci";
import { FiEdit2 } from "react-icons/fi";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { useNavigate } from 'react-router-dom';

const Categories = () => {
    const navigate = useNavigate()
    const API = import.meta.env.VITE_API_URL;
    const [note, setNote] = useState([]);
    const fetchData = async () => {
        const res = await axios.get(`${API}/note`);
        setNote(res.data)
    }
    const handleDelete = async (id) => {
        const res = await axios.delete(`${API}/note/${id}`)
        window.location.reload()
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div className='w-full bg-gray-50'>

            <div className='flex flex-col px-4 sm:px-6 md:px-12 mt-6 h-full gap-6'>

                <div className='flex flex-col sm:flex-row justify-between gap-4 sm:items-center'>
                    <div>
                        <h2 className="font-bold text-xl sm:text-2xl text-gray-800"> Categories</h2>
                        <p className="text-gray-500 text-xs sm:text-sm mt-1">Manage your note categories</p>
                    </div>

                    <div className='h-fit w-full sm:w-36 text-center text-white p-2 rounded text-sm bg-blue-700 font-semibold'>
                        <button className='w-full'>+ New Category</button>
                    </div>
                </div>


                <div className='flex items-center border border-gray-200 bg-white py-1 px-2 rounded w-full sm:w-1/2'>
                    <CiSearch size={18} />
                    <input
                        type="text"
                        placeholder='Search Categories'
                        className='focus:outline-none w-full ml-2 text-sm'
                    />
                </div>


                <div>
                    <table className='text-center min-w-full'>
                        <thead className='shadow'>
                            <tr className='text-gray-800'>
                                <th className='text-xs sm:text-sm font-normal py-1'>CATEGORY NAME</th>
                                <th className='text-xs sm:text-sm font-normal py-1'>CREATED AT</th>
                                <th className='text-xs sm:text-sm font-normal py-1'>ACTIONS</th>
                            </tr>
                        </thead>

                        <tbody>
                            {note.map((val, i) => {
                                return (
                                    <tr key={i} className='border-b border-b-gray-300 text-gray-500 font-semibold'>
                                        <td className='py-2 text-sm'>{val.category}</td>
                                        <td className='text-sm '>{val.created_at.slice(0, 10)}</td>
                                        <td className='py-2'>
                                            <div className='flex gap-3 justify-center items-center'>
                                                <FiEdit2 size={18} color='blue' />
                                                <MdOutlineDeleteOutline size={22} color='red' onClick={() => {
                                                    handleDelete(val.id)
                                                }} />
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                <hr />
            </div>
        </div>
    )
}

export default Categories