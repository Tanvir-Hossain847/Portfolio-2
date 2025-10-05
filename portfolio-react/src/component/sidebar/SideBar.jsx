import { AlignLeftIcon, Facebook, Twitter } from 'lucide-react';
import React from 'react';

const SideBar = () => {
    return (
        <div>
            <div class="drawer">
  <input id="my-drawer" type="checkbox" class="drawer-toggle" />
  <div class="drawer-content">
    {/* <!-- Page content here --> */}
    <label for="my-drawer" class="drawer-button flex gap-3"><AlignLeftIcon></AlignLeftIcon>TANVIR</label>
  </div>
  <div class="drawer-side">
    <label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
    <div className="h-full">
    <ul class="menu bg-gray-800 text-white min-h-full w-110 pt-20">
      {/* <!-- Sidebar content here --> */}
      <li><a className='mx-auto'><img className='w-25 rounded-full' src="https://i.ibb.co.com/fVZ4Vvvv/t-logo-4.jpg" alt="" /></a></li>
      <li><a className='mx-auto primary text-lg text-[#EF6351]'>TANVIR HOSSAIN TUFA</a></li>
      <li className='primary text-center border-b-1 border-[#EF6351] pb-2'>I’m a graphic designer with a passion for creating visually engaging designs that blend creativity and purpose. I focus on turning ideas into impactful visuals — from logos and branding to digital and print materials — to help brands stand out and communicate effectively.</li>
      <li>
        <h3 className='primary font-bold text-white mt-2 text-lg'>STATS</h3>
      </li>
      <li className='primary border-b-1 border-[#EF6351] pb-5'>
        <div className="flex flex-col">
            <p>Efficiency</p>
        <progress class="progress w-80 text-[#EF6351]" value="90" max="100"></progress>
        </div>
        <div className="flex flex-col">
            <p>Project Completion</p>
        <progress class="progress w-80 text-[#EF6351]" value="70" max="100"></progress>
        </div>
        <div className="flex flex-col">
            <p>Client Satisfaction</p>
        <progress class="progress w-80 text-[#EF6351]" value="82" max="100"></progress>
        </div>
        <div className="flex flex-col">
            <p>Project Rejection</p>
        <progress class="progress w-80 text-[#EF6351]" value="20" max="100"></progress>
        </div>
        <div className="flex flex-col">
            <p>Illustrator Skills</p>
        <progress class="progress w-80 text-[#EF6351]" value="90" max="100"></progress>
        </div>
      </li>
      <li className='primary font-bold text-lg pt-5'>ONLINE-HANDLES</li>
      <li className='items-center flex flex-row gap-2 primary'>
          <i class="fa-brands fa-facebook text-2xl text-[#EF6351]"></i>
          <a href="https://www.facebook.com/tanvir.hossain.788840">https://www.facebook.com/tanvir.hossain.788840</a>
      </li>
      <li className='flex flex-row gap-2 items-center primary'>
          <i class="fa-brands fa-instagram text-2xl text-[#EF6351]"></i><a href="">https://www.instagram.com/tanvirhossain4150</a>
      </li>
      <li className='flex flex-row gap-2 items-center primary'>
          <i class="fa-brands fa-linkedin text-2xl text-[#EF6351]"></i><a href="">www.linkedin.com/in/tanvir-hossain-2a1b52188</a>
      </li>
      <li>
        <Twitter></Twitter>
      </li>
    </ul>
    </div>
  </div>
</div>
        </div>
    );
};

export default SideBar;