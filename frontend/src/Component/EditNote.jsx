import React, { useState } from 'react'
import axios from 'axios'

const EditNote = ({ fetchData }) => {
    const API = import.meta.env.VITE_API_URL;

    const [edit, setEdit] = useState({
        id: "",
        title: "",
        category: "",
        description: ""
    });

    const handleUpdate = async (e) => {
        e.preventDefault();

        await axios.put(`${API}/note/${id}`, {
            title: edit.title,
            category: edit.category,
            description: edit.description
        });

        fetchData();

        setEdit({
            id: "",
            title: "",
            category: "",
            description: ""
        });
    };

    return (
        <div className='w-full bg-gray-50'>
            <div className='px-6 flex flex-col gap-8 mt-6'>
                <header className='flex justify-between items-center'>
                    <h2 className='font-semibold text-xl'>Edit Note</h2>
                </header>

                <form onSubmit={handleUpdate}>
                    <div className='mb-6'>
                        <label className='text-gray-700 font-semibold '>Title</label>
                        <input
                            value={edit.title}
                            onChange={(e) =>
                                setEdit({ ...edit, title: e.target.value })
                            }
                            type="text" placeholder='New Note'
                            className='px-2 w-full border border-gray-400 shadow mt-2 focus:outline-none'
                        />
                    </div>

                    <div className='mb-6'>
                        <label className='text-gray-700 font-semibold '>Category</label>
                        <input
                            value={edit.category}
                            onChange={(e) =>
                                setEdit({ ...edit, category: e.target.value })
                            }
                            type="text"
                            className='px-2 w-full border border-gray-400 shadow mt-2 focus:outline-none'
                        />
                    </div>

                    <div>
                        <label className='text-gray-700 font-semibold'>Content</label>
                        <textarea
                            value={edit.description}
                            onChange={(e) =>
                                setEdit({ ...edit, description: e.target.value })
                            }
                            className='border border-gray-400 shadow w-full h-40 mt-2 focus:outline-none'
                        />
                    </div>

                    <button
                        type="submit"
                        className='text-blue-500 mt-4'
                    >
                        Save
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditNote;