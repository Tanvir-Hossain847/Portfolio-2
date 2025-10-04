import React from 'react';

const SideBar = () => {
    return (
        <div>
            <div class="drawer">
  <input id="my-drawer" type="checkbox" class="drawer-toggle" />
  <div class="drawer-content">
    {/* <!-- Page content here --> */}
    <label for="my-drawer" class="drawer-button">TANVIR</label>
  </div>
  <div class="drawer-side">
    <label for="my-drawer" aria-label="close sidebar" class="drawer-overlay"></label>
    <div className="h-full">
    <ul class="menu bg-gray-800 text-white min-h-full w-100 pt-5">
      {/* <!-- Sidebar content here --> */}
      <li><a className='mx-auto'><img className='w-25 rounded-full' src="https://i.ibb.co.com/fVZ4Vvvv/t-logo-4.jpg" alt="" /></a></li>
      <li><a className='mx-auto primary text-lg'>TANVIR HOSSAIN TUFA</a></li>
      <li className='primary text-center border-b-1 border-[#EF6351] pb-2'>I’m a graphic designer with a passion for creating visually engaging designs that blend creativity and purpose. I focus on turning ideas into impactful visuals — from logos and branding to digital and print materials — to help brands stand out and communicate effectively.</li>
      <li>
        <h3 className='primary font-bold text-white mt-2 text-lg'>STATS</h3>
      </li>
      <li className='primary'>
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
      </li>
    </ul>
    </div>
  </div>
</div>
        </div>
    );
};

export default SideBar;