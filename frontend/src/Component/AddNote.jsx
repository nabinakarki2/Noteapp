import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const AddNote = () => {
    const API = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const [note, setNote] = useState({
        title: "",
        category: "",
        description: ""
    })
    const handleSubmit = async () => {
        const res = await axios.post(`${API}/note`)
        setNote({
            title: "",
            category: "",
            description: ""
        })
        navigate(-1)
    }
    const handleChange = async (e) => {
        const { name, value } = e.target;
        setNote({ ...note, [name]: value })
    }
    return (
        <div className='w-full bg-gray-50'>
            <div className='px-6 flex flex-col gap-8 mt-6 justify-around '>
                <header className='flex justify-between items-center'>
                    <h2 className='font-semibold text-xl'>Note Details</h2>
                </header>
                <form onSubmit={handleSubmit}>
                    <div className='mb-4'>
                        <label htmlFor='title' className='text-gray-500 font-semibold'>Title</label>
                        <input type='text' name='title' value={note.title} onChange={handleChange} placeholder='New Note' className='px-2 w-full border shadow-sm mt-2 text-sm  font-semibold focus:outline-none py-1 rounded border-gray-500 ' />
                    </div>
                    <div className='mb-4'>
                        <h3 className='text-gray-500 font-semibold'>Categories</h3>
                        <input type='text' name='category' value={note.category} onChange={handleChange} placeholder='New Category' className='px-2 w-full shadow-sm border mt-2 font-semibold border-gray-400 text-sm py-1 rounded focus:outline-none ' />
                    </div>
                    <div className='flex flex-col gap-2 mt-2'>
                        <label htmlFor='content' className='text-gray-500 font-semibold '>Content</label>
                        <textarea name='description' value={note.description} onChange={handleChange} className='border border-gray-500 rounded w-full h-55 bg-white'></textarea>
                    </div>
                    <button type='submit'
                        className='text-blue-500 cursor-pointer  '>Save</button>
                </form>
            </div>
        </div>
    )
}

export default AddNote