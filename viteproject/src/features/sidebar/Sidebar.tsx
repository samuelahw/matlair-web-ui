import React from "react";
import { CgArrowLongLeftL } from "react-icons/cg";
import { CgArrowLongRightL } from "react-icons/cg";
import { BsBackpack2 } from "react-icons/bs";
import { TbSwords } from "react-icons/tb";
import { IoBodyOutline } from "react-icons/io5";

const Sidebar = () => {
    const [isOpen, setIsOpen] = React.useState(true)
    return (
        <div className='flex'>
            <div className={`fixed top-0 left-0 h-full md:w-50 bg-gray-900 transition-width duration-300 text-white ${isOpen ? "w-50" : "w-16"}`}>
                <div className='flex justify-between items-center p-4'>
                    
                    <h2 className={`text-2xl text-blue-500 md:block ${isOpen ? 'block' : 'hidden'}`}>MATLAIR</h2>
                    <button className='block md:hidden' onClick={() => setIsOpen(!isOpen)} >
                        {isOpen ? <CgArrowLongLeftL size={24}/> : <CgArrowLongRightL size={24}/>}
                    </button>
                </div>
            
            <nav className='mt-4'>
                <ul>
                    <li className="flex items-center p-4 hover:bg-gray-600 cursor-pointer">
                        <TbSwords size={20}/>
                        <span className={`ml-4 md:block ${isOpen ? 'block' : 'hidden'}`}>
                            Battles
                        </span>
                    </li>
                    <li className="flex items-center p-4 hover:bg-gray-600 cursor-pointer">
                        <BsBackpack2 size={20}/>
                        <span className={`ml-4 md:block ${isOpen ? 'block' : 'hidden'}`}>
                            Inventory
                        </span>
                    </li>
                    <li className="flex items-center p-4 hover:bg-gray-600 cursor-pointer">
                        <IoBodyOutline size={20}/>
                        <span className={`ml-4 md:block ${isOpen ? 'block' : 'hidden'}`}>
                            Characters
                        </span>
                    </li>
                </ul>
            </nav>
            </div>
            <div className={`md:ml-50 p-8 min-h-screen flex-1 ${isOpen ? "ml-50" : "ml-16"}`}>
                <h2>content</h2>
            </div>
        </div>
    )
};

export default Sidebar;