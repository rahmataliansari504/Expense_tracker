import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { BsSendFill } from 'react-icons/bs'
import { sendEmail } from '../utils/renders';
import LoadingBar from 'react-top-loading-bar';

function NavBar(props) {
  const [isPressed, setIsPressed] = useState(false);
  // eslint-disable-next-line
  const [userEmail, setUserEmail] = useState('');
  const ref = useRef(null);

  // eslint-disable-next-line
  const userData = props.data;

  const navigate = useNavigate();
  
  const logoutHandle = async () => {
    try {
      ref.current.staticStart();
      localStorage.removeItem('User');
      toast.success("Logout Successfully!!");
      ref.current.complete();
      navigate('/login');
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <div className="w-full relative z-50">
      <LoadingBar color='orange' ref={ref} />

      {/* Main Nav Container */}
      <div className="flex flex-col sm:flex-row items-center justify-between w-full p-4 sm:px-8 bg-neutral-950 gap-5 sm:gap-0 shadow-lg">
        
        {/* Logo Section */}
        <div className="font-bold font-Handjet tracking-wider text-5xl sm:text-6xl text-center sm:text-left">
          <p className="text-white"><span className="text-yellow-500">Expense</span> Tracker</p>
        </div>

        {/* Right Side Actions */}
        <div className="flex flex-row items-center justify-center gap-4 sm:gap-8 w-full sm:w-auto">
          
          {/* Email Button & Dropdown Wrapper */}
          <div className="relative flex items-center justify-center">
            
            {/* Glowing Send Email Button */}
            <div className="relative inline-flex group cursor-pointer" onClick={() => setIsPressed(!isPressed)}>
              <div className="absolute transition-all duration-700 opacity-70 -inset-px bg-gradient-to-r from-[#44BCFF] via-[#FF44EC] to-[#FF675E] rounded-xl blur-lg group-hover:opacity-100 group-hover:-inset-1 group-hover:duration-200 animate-tilt"></div>
              <button className="relative inline-flex items-center justify-center px-5 sm:px-8 py-2 sm:py-3.5 text-sm tracking-wider font-bold text-white transition-all duration-200 bg-neutral-950 font-pj rounded-xl focus:outline-none whitespace-nowrap">
                Send Email
              </button>
            </div>

            {/* Email Dropdown Popover */}
            <div 
              className={`absolute top-full mt-4 right-0 sm:left-1/2 sm:-translate-x-1/2 w-72 sm:w-80 p-4 bg-blue-500 rounded-2xl shadow-xl transition-all duration-300 origin-top z-50 ${
                isPressed ? 'scale-100 opacity-100 visible' : 'scale-95 opacity-0 invisible'
              }`}
            >
              {/* Custom Close (x) Button */}
              <button 
                onClick={() => setIsPressed(false)} 
                className="absolute -top-3 -left-3 flex items-center justify-center w-7 h-7 text-white bg-black border-2 border-white rounded-full hover:bg-gray-800 transition-colors"
              >
                <span className="mb-1 text-sm font-bold">x</span>
              </button>

              <div className="flex flex-row gap-2 justify-between items-center mb-2">
                <input 
                  placeholder="Your Email" 
                  onChange={(e) => setUserEmail(e.target.value)} 
                  type="email" 
                  className="w-full p-2.5 pl-4 text-sm text-gray-900 outline-none rounded-xl" 
                />
                <button 
                  onClick={() => sendEmail(userEmail, userData)}  
                  className="flex items-center justify-center p-3 text-xl text-white transition-colors bg-neutral-800 rounded-xl hover:bg-black"
                >
                  <BsSendFill />
                </button>
              </div>
              <p className="text-xs text-center text-blue-50">
                **Get your expenses in <b>one month</b>, on your email
              </p>
            </div>
          </div>

          {/* Logout Button */}
          <button 
            onClick={logoutHandle} 
            className="relative inline-flex items-center justify-center px-6 py-2.5 sm:py-3 overflow-hidden font-medium text-purple-500 transition duration-300 ease-out border-2 border-purple-500 rounded-full shadow-md group whitespace-nowrap"
          >
            <span className="absolute inset-0 flex items-center justify-center w-full h-full text-white duration-300 -translate-x-full bg-purple-500 group-hover:translate-x-0 ease">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </span>
            <span className="absolute flex items-center justify-center w-full h-full text-purple-500 transition-all duration-300 transform group-hover:translate-x-full ease">LogOut</span>
            <span className="relative invisible">LogOut</span>
          </button>
          
        </div>
      </div>
    </div>
  )
}

export default NavBar;