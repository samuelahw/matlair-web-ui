import React from "react";
import Sidebar from "../sidebar/Sidebar"
import Map from "../map/Map"
import Inventory from "../inventory/Inventory";

function MainPage () {

    const [selectedItem, setSelectedItem] = React.useState(0);

    function handleItemClick(index: number) {
        setSelectedItem(index)
        console.log(index)
        return selectedItem;
    }

    return (
        <>
            <div className="flex h-screen w-screen bg-gray-500">
                <div>
                </div>
                <div className="">
                    <Sidebar handleItemClick={handleItemClick}></Sidebar>
                </div>
                <div className="flex flex-col m-4 w-full">
                    
                    <h2 className="w-fit pl-2 pr-2 pb-1 bg-gray-300 text-2xl text-blue-500">Main Page</h2>
                    
                    <div className="mt-4 pl-2 flex-auto bg-gray-400">
                        {selectedItem === 1 && <Map></Map>}
                        {selectedItem === 2 && <Inventory></Inventory>}
                    </div>
                    
                </div>
            </div>
            
        </>
    )
}

export default MainPage