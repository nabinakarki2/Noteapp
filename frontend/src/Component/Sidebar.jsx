import { IoBookOutline } from "react-icons/io5";
import { GoFileDirectory } from "react-icons/go";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useState } from "react";


const Sidebar = () => {
    const navigate = useNavigate()
    const [active, setActive] = useState("")
    return (
        <div className="min-h-screen w-54  shadow">
            <div className="w-fit p-6 flex gap-4 flex-col ">
                <h1 className="font-semibold text-xl">Notes App</h1>
                <div className={`flex gap-2 items-center text-sm font-semibold w-44 py-2 rounded cursor-pointer    ${active === 'mynotes' ? 'bg-blue-50 text-blue-600' : 'text-black'} `} onClick={() => {
                    setActive('mynotes'); navigate('/mynotes')
                }}>
                    <IoBookOutline />
                    <h3>My Notes</h3>
                </div>
                <div className={`flex gap-2 items-center text-sm font-semibold w-44 py-2 rounded cursor-pointer    ${active === 'categories' ? 'bg-blue-50 text-blue-600' : 'text-black'} `} onClick={() => {
                    setActive('categories'); navigate('/')
                }}>
                    <GoFileDirectory />
                    <h3>Categories</h3>
                    <MdOutlineKeyboardArrowRight className="ml-12" />

                </div>
            </div>
        </div>
    )
}
export default Sidebar