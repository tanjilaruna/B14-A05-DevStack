import React from 'react';
import logo from "../assets/logo-text.png"
const Navbar = () => {
    return (

<nav className="sticky top-0 z-50 w-full bg-white border-b border-[#CDEDE6]">
  <div className="max-w-7xl mx-auto px-4">
    
        <div className="navbar bg-base-100 container mx-auto">
    <div className="navbar-start">
    <div className="dropdown">
      <div className="flex-none">
    <button className="btn btn-square btn-ghost">
      <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block h-5 w-5 stroke-current"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path> </svg>
    </button>
  </div> 
      
    </div>
    <img src={logo}></img>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    <li className="text-pink-500"><a >Home</a></li>
      <li><a>Technology</a></li>
         <li><a>Project</a></li>
          <li><a>About</a></li>
           <li><a>Contact</a></li>
    </ul>
  </div>
  <div className="navbar-end ">
    <button className="btn btn-ghost gap-2">Sign in</button>
    <button className="btn btn-secondary gap-2 ">Sing up</button>
  </div>

</div>
 </div>
</nav>

    );
};

export default Navbar;