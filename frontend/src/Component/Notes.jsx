import { AiOutlineFileAdd } from "react-icons/ai";
import { MdKeyboardArrowDown, MdOutlineDeleteOutline } from "react-icons/md";
import { IoArrowDown } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { FiEdit2 } from "react-icons/fi";

const Notes = () => {
    const API = import.meta.env.VITE_API_URL;
    const navigate = useNavigate();
    const [notes, setNotes] = useState([]);
    const fetchData = async () => {
        try {
            const res = await axios.get(`${API}/note`);
            setNotes(res.data);
        } catch (err) {
            console.log(err);
        }
    };
    const handleDelete = async (id) => {
        const res = await axios.delete(`${API}/note/${id}`)
        fetchData()
    }
    useEffect(() => {
        fetchData()
    }, [])
    return (
        <div className="w-full min-h-screen bg-gray-50 flex flex-col px-6 py-8">

            <div className="flex justify-between items-center max-w-5xl w-full mx-auto mb-8">
                <div>
                    <h2 className="font-bold text-2xl text-gray-800">My Notes</h2>
                    <p className="text-gray-500 text-sm mt-1">Manage your notes</p>
                </div>

                <button onClick={() => {
                    navigate('/dashboard/addnote')
                }} className="bg-blue-700 hover:bg-blue-800 transition text-white flex items-center gap-2 px-4 py-1 rounded shadow-sm">
                    <AiOutlineFileAdd className="text-lg " />
                    New Note
                </button>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-between max-w-5xl w-full mx-auto gap-4 bg-white p-4 rounded-lg shadow-sm">

                <div className="flex flex-col w-full md:w-1/2">
                    <h2 className="text-sm font-semibold text-gray-700 mb-1">Categories</h2>

                    <div className="flex items-center border border-gray-200 rounded-md px-2 bg-gray-50 focus:otline-none">
                        <input
                            type="text"
                            placeholder="Select categories or create new..."
                            className="w-full bg-transparent text-sm px-2 py-1 focus:outline-none "
                        />
                        <MdKeyboardArrowDown className="text-gray-500 border-l-gray-500 border-l " />
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <span className="text-sm text-black font-semibold">Sort by:</span>

                    <div className="flex justify-between gap-4 border-gray-300 font-semibold items-center border  rounded-md px-3 py-2 text-sm">
                        <select className="  bg-white focus:outline-none font-semibold text-black ">
                            <option value="date">Date</option>
                            <option value="newest">Newest</option>
                            <option value="oldest">Oldest</option>
                        </select>

                        <div className="flex items-center gap-3 border-l border-l-gray-300 ">
                            <IoArrowDown className="ml-3" />
                            <option value="newest">Newest</option>

                        </div>

                    </div>

                </div>

            </div>

            {notes.length === 0 ? (
                <div className="bg-white flex flex-col sm:w-fit  items-center border-b  justify-center gap-4 py-6 lg:w-5xl mx-auto mt-6 rounded-t-md h-1/2">

                    <AiOutlineFileAdd size={26} color="gray" />
                    <h1 className="font-semibold">No notes found</h1>
                    <p className="text-gray-600 text-sm">Get started by creating your first note</p>
                    <button
                        onClick={() => {
                            navigate('/dashboard/addnote')
                        }} className="bg-blue-700 transition text-white flex items-center gap-2 px-4 py-1 rounded  shadow-sm">
                        <AiOutlineFileAdd className="text-lg" />
                        Create Note
                    </button>
                </div>
            ) :
                <div className=" mt-6 px-4 ">
                    {notes.map((val, i) => {
                        return (
                            <div className="flex flex-col bg-white w-full  py-6 gap-4 rounded px-4">

                                <div className="flex  items-center justify-between">
                                    <span className="font-semibold">{val.title}</span>
                                    <div className="flex items-center gap-3">
                                        <FiEdit2 size={12} color='blue' onClick={() => {
                                            navigate('/dashboard/editnote')
                                        }} className="cursor-pointer" />
                                        <MdOutlineDeleteOutline size={16} color='red' onClick={() => {
                                            handleDelete(val.id)
                                        }} />
                                    </div>
                                </div>
                                <span className="text-gray-500 text-sm font-sans">{val.category}</span>
                                <span className="text-gray-500 font-sans text-sm">{val.description}</span>

                                <hr className="text-gray-300" />
                            </div>
                        )
                    })}


                </div>
            }

        </div>
    );
};

export default Notes;