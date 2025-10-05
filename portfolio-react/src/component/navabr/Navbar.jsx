import React from 'react';
import SideBar from '../sidebar/SideBar';
import { Link } from 'react-router';

const Navbar = () => {
    return (
        <div className="pt-5">
       <div class="navbar bg-gray-800 text-[#EF6351] shadow-sm mx-auto px-10 w-3/4 rounded-md">
  <div class="navbar-start">
    <div class="dropdown">
    </div>
    <a class="text-2xl secondery"><SideBar></SideBar></a>
  </div>
  <div class="navbar-center hidden lg:flex">
    <ul class="menu menu-horizontal px-1 primary text-[#EF6351] text-lg gap-3">
      <Link to={'/'}><li className='hover:text-white hover:border-x-1 hover:border-white'><a>Home</a></li></Link>
      <Link to={'/projects'}><li className='hover:text-white hover:border-x-1 hover:border-white'><a>Projects</a></li></Link>
      <li className='hover:text-white hover:border-x-1 hover:border-white'><a>Contact Me</a></li>
    </ul>
  </div>
  <div class="navbar-end">
    <a class=" bg-[#EF6351] text-white rounded-md px-4 py-1.5 hover:px-15 hover:border-1 hover:border-[#EF6351] hover:bg-gray-800 duration-700 transition-all primary font-bold text-lg">Book-Now</a>
  </div>
</div>
</div>
    );
};

export default Navbar;