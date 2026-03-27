import React, { useEffect, useState, useRef } from 'react';
import { axiosClient } from '../utils/axiosClient';
import { toast } from 'react-hot-toast';
import { useNavigate, Link } from 'react-router-dom';
import LoadingBar from 'react-top-loading-bar';

function Signup() {
  document.title = 'SignUp';
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const ref = useRef(null);

  // prevent login again
  useEffect(() => {
    if (localStorage.getItem("User")) {
      navigate("/");
    }
  }, [navigate]);

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      ref.current.staticStart();
      await axiosClient.post('/auth/signup', {
        username,
        email,
        password
      });
      
      toast.success("Registered Successfully!!");
      ref.current.complete();
      navigate("/login");

    } catch (error) {
      console.log(error.message);
      ref.current.complete(); // Good practice to close the loading bar on error
    }
  }

  return (
    <div className='min-h-screen w-full bg-slate-900 flex flex-col lg:flex-row'>
      <LoadingBar color='orange' ref={ref} />

      {/* Left Branding Section */}
      <div className='flex flex-col justify-center items-center lg:items-start w-full lg:w-1/2 p-10 lg:p-20 min-h-[30vh] lg:min-h-screen text-center lg:text-left'>
        <h1 className='text-white font-thin text-5xl sm:text-6xl lg:text-7xl leading-tight whitespace-pre-wrap'>
          <span className='font-medium text-yellow-500'>Expense</span>
          <br />Tracker App!!
        </h1>
      </div>

      {/* Vertical Divider (Hidden on Mobile) */}
      <div className='hidden lg:block w-px h-3/4 bg-slate-700 my-auto rounded-full'></div>

      {/* Right Form Section */}
      <div className='flex justify-center items-center w-full lg:w-1/2 p-6 sm:p-10 min-h-[70vh] lg:min-h-screen'>
        
        {/* Form Container */}
        <form 
          onSubmit={submitForm} 
          className='flex flex-col gap-6 w-full max-w-md bg-slate-800 p-8 sm:p-10 rounded-3xl shadow-2xl border border-slate-700'
        >
          <h2 className='text-3xl sm:text-4xl text-white font-bold text-center mb-4'>SignUp</h2>
          
          <input 
            type="text"
            placeholder='UserName' 
            onChange={(e) => setUsername(e.target.value)} 
            className='w-full h-12 px-5 bg-slate-900 text-white placeholder-slate-400 rounded-xl outline-none focus:ring-2 focus:ring-yellow-500 transition-all border border-slate-700' 
            required
          />
          
          <input 
            type="email"
            placeholder='Email' 
            onChange={(e) => setEmail(e.target.value)} 
            className='w-full h-12 px-5 bg-slate-900 text-white placeholder-slate-400 rounded-xl outline-none focus:ring-2 focus:ring-yellow-500 transition-all border border-slate-700' 
            required
          />
          
          <input 
            type='password' 
            placeholder='Password' 
            onChange={(e) => setPassword(e.target.value)} 
            className='w-full h-12 px-5 bg-slate-900 text-white placeholder-slate-400 rounded-xl outline-none focus:ring-2 focus:ring-yellow-500 transition-all border border-slate-700' 
            required
          />
          
          <button 
            type='submit' 
            className='w-full h-12 mt-2 flex justify-center items-center text-lg font-bold rounded-xl bg-yellow-600 hover:bg-yellow-500 text-white transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-slate-800'
          >
            Submit
          </button>
          
          <p className='text-slate-300 text-center mt-4'>
            Already Registered?{' '}
            <Link to='/login' className='text-yellow-500 font-semibold hover:text-yellow-400 hover:underline transition-all'>
              Login
            </Link>
          </p>
        </form>

      </div>
    </div>
  )
}

export default Signup;