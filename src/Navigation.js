import React from "react";
import myLogo from "./Image/8.jpg"
function Navigation(){
    return(
        <>
        <nav className="bg-blue-600 text-white px-6 py-6 shadow-lg max-w-7xl mx-auto flex items-center justify-between">

 <img src={myLogo}alt="Logo" className="w-12 h-12 object-cover rounded-full shadow-md" />

            <h1 className="text-1xl font-bold">Hello My World</h1>

            <ul className="hiddeen md:flex gap-8 text-lg">
            <li className="hover:text-gray-300 cursor-pointer">HOME</li>
            <li className="hover:text-gray-300 cursor-pointer"> SERVICE</li>
            <li className="hover:text-gray-300 cursor-pointer"> ABOUT</li>
            <li className="hover:text-gray-300 cursor-pointer">CONTACT</li>
            <li className="hover:text-gray-300 cursor-pointer"> INVITATION</li>
            <li className="hover:text-gray-300 cursor-pointer"> DESTATION</li>
            <li className="hover:text-gray-300 cursor-pointer">LOGIN</li>
            </ul>

        </nav>

        </>
    );
}

export default Navigation;