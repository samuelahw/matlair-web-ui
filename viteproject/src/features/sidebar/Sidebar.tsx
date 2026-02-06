import React from "react";
import { CgArrowLongLeftL } from "react-icons/cg";
import { CgArrowLongRightL } from "react-icons/cg";
import { BsBackpack2 } from "react-icons/bs";
import { IoBodyOutline } from "react-icons/io5";
import { BsMap } from "react-icons/bs";

interface SidebarProps {
    handleItemClick: (index: number) => void
}

const Sidebar = ({handleItemClick}: SidebarProps)  => {
    const [isOpen, setIsOpen] = React.useState(true)

    

    return (
        <div>
            <div className={`h-screen md:w-60 bg-gray-900 transition-width duration-300 text-white ${isOpen ? "w-50" : "w-16"}`}>
                <div className='flex justify-between items-center p-4'>
                    
                    <h2 className={`text-2xl text-blue-500 md:block ${isOpen ? 'block' : 'hidden'}`}>MATLAIR</h2>
                    <button className='block md:hidden' onClick={() => setIsOpen(!isOpen)} >
                        {isOpen ? <CgArrowLongLeftL size={24}/> : <CgArrowLongRightL size={24}/>}
                    </button>
                </div>
            
            <nav className='mt-4'>
                <ul>
                    <li onClick={() => handleItemClick(1)} className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
                        <BsMap size={20}/>
                        <span  className={`ml-4 md:block ${isOpen ? 'block' : 'hidden'}`}>
                            Map
                        </span>
                    </li>
                    <li onClick={() => handleItemClick(2)} className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
                        <BsBackpack2 size={20}/>
                        <span className={`ml-4 md:block ${isOpen ? 'block' : 'hidden'}`}>
                            Inventory
                        </span>
                    </li>
                    <li onClick={() => handleItemClick(3)} className="flex items-center p-4 hover:bg-gray-700 cursor-pointer">
                        <IoBodyOutline size={20}/>
                        <span className={`ml-4 md:block ${isOpen ? 'block' : 'hidden'}`}>
                            Characters
                        </span>
                    </li>
                </ul>
            </nav>
            </div>
        </div>
    )
};

export default Sidebar;