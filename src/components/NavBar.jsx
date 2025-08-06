import React from 'react'
import { Link } from 'react-router-dom';
import { useState } from "react"
import logo from "../assets/logo.jpg"

function NavBar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className='drop-shadow-md z-50 relative'>
            <header className="flex justify-between 
        py-2 px-8 items-center md:px-15 lg:px-30 bg-white drop-shadow-md ">
                <a href="#">
                    <img src={logo} alt="logo"
                        className="w-12 md:w-16 hover:scale-105 transition-all" />
                </a>
                <ul className="hidden md:flex items-center
          gap-12 font-semibold">
                    <li className="p-3 
            hover:scale-105 hover:bg-amber-300 hover:text-white transition-all rounded-md cursor-pointer"><Link to='/'>Home Page</Link></li>
                    <li className="p-3 
            hover:scale-105 hover:bg-amber-300 hover:text-white transition-all rounded-md cursor-pointer"><Link to='/volunteer'>Volunteer Form</Link></li>
                    <li className="p-3 
            hover:scale-105 hover:bg-amber-300 hover:text-white transition-all rounded-md cursor-pointer"><Link to='/about'>About Us</Link></li>
                </ul>
                <div className="block md:hidden">
                    <i className="bx bx-menu text-3xl hover:scale-115 transition-all"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}></i>
                </div>
                <div className={`absolute md:hidden top-15 right-1 md:right-15 w-auto z-30 p-2 bg-white
          flex flex-col gap-6 font-semibold text-lg transform transition-transform  rounded-b-2xl
          ${isMenuOpen ? "opacity-100" : "opacity-0"}`}
                    style={{ transition: "opacity 0.3s ease" }}>
                    <Link to='/'><li onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-3 text-center list-none hover:scale-105 hover:bg-amber-300 hover:text-white transition-all rounded-md cursor-pointer">Home Page</li></Link>
                    <Link to='/volunteer'><li onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-3 text-center list-none hover:scale-105 hover:bg-amber-300 hover:text-white transition-all rounded-md cursor-pointer">Volunteer Form</li></Link>
                    <Link to='/about'><li onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-3 text-center list-none hover:scale-105 hover:bg-amber-300 hover:text-white transition-all rounded-md cursor-pointer">About Us</li></Link>
                </div>
            </header>
        </div>
    )
}

export default NavBar