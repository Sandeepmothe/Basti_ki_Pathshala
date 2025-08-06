import React from 'react'
import { Link } from 'react-router-dom';
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { CiFacebook } from "react-icons/ci";

function Footer() {
    return (
        <div>
            <div className='bg-stone-800 h-20 md:h-30 text-white text-center flex flex-col justify-around'>
                <ul className='font-semibold flex gap-4 justify-center py-2 md:text-2xl'>
                    <Link to='/'><li className='hover:scale-103 cursor-pointer px-1'>Home Page</li></Link>
                    <Link to='/volunteer'><li className='hover:scale-103 cursor-pointer px-1'>Volunteer Form</li></Link>
                    <Link to='/about'><li className='hover:scale-103 cursor-pointer px-1'>About Us</li></Link>
                </ul>
                <div className='flex justify-center gap-5 list-none mb-2'>
                    <h3 className=' md:text-xl'>Follow Us</h3>
                    <ul className='flex gap-2 mt-1'>
                        <a className='md:text-2xl hover:scale-105' href='https://whatsapp.com/channel/0029Vb5zJ3MId7nIbSRGSz3J ' target='_blank'><FaWhatsapp /></a>
                        <a className='md:text-2xl hover:scale-105' href='https://www.instagram.com/bastikipathshala.ngo' target='_blank'><FaInstagram /></a>
                        <a className='md:text-2xl hover:scale-105' href='https://www.facebook.com/people/Basti-Ki-pathshala/61578128151722/' target='_blank'><CiFacebook /></a>
                    </ul>

                </div>
            </div>
            <div className='bg-gray-600 p-2 text-center text-gray-300 text-xs'>
                <span>&copy; 2025 - Basti Ki Pathashala Foundation</span>
            </div>
        </div>

    )
}

export default Footer