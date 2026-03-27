import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Items from '../components/Items';
import { Chartss } from '../components/Chartss';
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import LoadingBar from 'react-top-loading-bar';
import { createExpense, getUserExpenses } from '../utils/renders';
import NavBar from '../components/NavBar';

function Home() {
  const navigate = useNavigate();
  const [selectDate, setSelectedDate] = useState("");
  const [amount, setAmount] = useState(0);
  const [category, setCategory] = useState("");
  const [userdata, ] = useState(JSON.parse(localStorage.getItem('User')));
  const [userexp, setUserexp] = useState([]);
  const ref = useRef(null);

  document.title = 'Home';

  // logout
  useEffect(() => {
    // if delete from application in console
    // eslint-disable-next-line 
    if (!localStorage.getItem('User')) {
      navigate('/login');
    }
    // eslint-disable-next-line 
    setUserexp(Promise.resolve(getUserExpenses(userdata._id)).then((data) => setUserexp(data)));

  }, [userdata._id, navigate]);

  const getTotal = () => {
    let sum = 0;
    for (const item in userexp) {
      sum += userexp[item].amount;
    }
    return sum;
  }

  return (
    <div className='min-h-screen font-mont w-full bg-zinc-900 flex flex-col'>
      <LoadingBar color='orange' ref={ref} />
      <NavBar data={userexp} />
      
      {/* Main Responsive Grid/Flex Container */}
      <div className='flex flex-col lg:flex-row w-full max-w-screen-2xl mx-auto p-4 sm:p-6 lg:p-8 gap-8 lg:gap-10 flex-1'>
        
        {/* Left Section: Chart */}
        <div className='w-full lg:w-1/2 flex flex-col min-h-[400px] lg:min-h-full bg-gray-900/50 rounded-3xl p-2 sm:p-6 shadow-xl border border-gray-800'>
           <div className='h-full w-full'>
              <Chartss exdata={userexp} />
           </div>
        </div>

        {/* Right Section: Form & Expense List */}
        <div className='w-full lg:w-1/2 flex flex-col gap-8'>
          
          {/* Create Transaction Form */}
          <div className='bg-gray-800 w-full rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-xl border border-gray-700'>
            <div className='font-bold text-2xl sm:text-3xl text-white font-mont text-center lg:text-left'>
              Create Transaction
            </div>
            
            {/* Input Row 1 */}
            <div className='flex flex-col sm:flex-row gap-4 w-full'>
              <input 
                type='number' 
                onChange={(e) => setAmount(e.target.value)} 
                placeholder='Amount' 
                className='w-full sm:w-1/2 p-3.5 bg-gray-900 text-white placeholder-gray-400 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all border border-gray-700' 
              />
              <select 
                id="countries" 
                onChange={(e) => { setCategory(e.target.value); console.log(category); }} 
                defaultValue="" 
                className="w-full sm:w-1/2 p-3.5 bg-gray-900 text-gray-300 border border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all cursor-pointer"
              >
                <option value="" disabled>--Select Category--</option>
                <option value="Grocery">Grocery</option>
                <option value="Vehicle">Vehicle</option>
                <option value="Shopping">Shopping</option>
                <option value="Travel">Travel</option>
                <option value="Food">Food</option>
                <option value="Fun">Fun</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Input Row 2 */}
            <div className='flex flex-col sm:flex-row gap-4 w-full items-center'>
              <div className='w-full sm:w-2/3'>
                {/* Note: Added wrapperClassName to ensure datepicker spans full width */}
                <DatePicker
                  selected={selectDate}
                  onChange={(date) => {
                    console.log(date);
                    setSelectedDate(date);
                  }}
                  className="w-full p-3.5 bg-gray-900 text-white placeholder-gray-400 border border-gray-700 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholderText="Select Date"
                  showYearDropdown
                  wrapperClassName="w-full block" 
                />
              </div>
              
              <button 
                onClick={() => {
                  const expInfo = {
                    usersid: userdata._id,
                    category,
                    date: selectDate,
                    amount
                  };
                  ref.current.staticStart();
                  createExpense(expInfo);
                  ref.current.complete();
                }} 
                className="relative w-full sm:w-1/3 flex items-center justify-center p-3.5 font-bold text-xl text-white bg-indigo-600 rounded-xl overflow-hidden group hover:bg-indigo-500 transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-800"
              >
                <span className="absolute right-0 w-8 h-10 -mt-12 transition-all duration-1000 transform translate-x-12 bg-white opacity-10 rotate-12 group-hover:-translate-x-40 ease"></span>
                <span className="relative">+ Add</span>
              </button>
            </div>
          </div>

          {/* Expense List Container */}
          <div className='w-full p-6 sm:p-8 bg-gray-800/40 border border-gray-700 rounded-3xl flex flex-col gap-6 shadow-xl flex-1 max-h-[600px]'>
            <div className='text-2xl sm:text-3xl text-white font-bold font-mont text-center lg:text-left flex flex-wrap gap-2 items-center justify-center lg:justify-start'>
              Total Expense: <span className="text-indigo-400">₹ {getTotal()}</span>
            </div>
            
            {/* Grid List for Items */}
            <div className='grid grid-cols-1 xl:grid-cols-2 gap-4 overflow-y-auto pr-1 sm:pr-2'>
              {Object.keys(userexp).map((items) => (
                <Items key={userexp[items]._id} data={userexp[items]} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Home;