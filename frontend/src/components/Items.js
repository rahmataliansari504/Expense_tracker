import React from 'react'
import { AiFillDelete } from 'react-icons/ai'
import { deleteExpense } from '../utils/renders';

function Items(props) {
  const exp = props.data;
 
  // Logic completely untouched
  function getDate(){
    let dater = new Date(Date.parse(exp.date));
    let txt = dater.toString();
    let date = txt.substring(8,10) + " " + txt.substring(4,7);
    return date;
  }

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full p-4 sm:p-5 mb-3 bg-gray-900 border border-gray-800 rounded-2xl font-mont gap-4 sm:gap-0 transition-all hover:bg-gray-800 shadow-sm hover:shadow-md">
      
      {/* Left/Top Section: Category & Amount */}
      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <span className="w-fit px-3 py-1 text-xs font-semibold tracking-widest text-indigo-300 uppercase bg-indigo-900/30 border border-indigo-500/30 rounded-full">
          {exp.category}
        </span>
        <p className="text-2xl font-bold text-white tracking-wide">
          ₹ {exp.amount}
        </p>
      </div>

      {/* Right/Bottom Section: Date & Delete Button */}
      <div className="flex flex-row items-center justify-between w-full sm:w-auto sm:gap-6">
        <p className="px-3 py-1 text-sm font-bold text-gray-900 bg-white rounded-full shadow-sm">
          {getDate()}
        </p>
  
        <a 
          onClick={()=>{
            let datar = {
              expenseId : exp._id,
              userId : exp.usersid
            };
            deleteExpense(datar);
          }}  
          href="#_" 
          className="flex items-center justify-center p-2.5 text-red-400 transition-all duration-300 bg-red-500/10 border border-red-500/20 rounded-xl hover:bg-red-500 hover:text-white group"
        >
          <AiFillDelete className="w-5 h-5 transition-transform group-hover:scale-110" />
        </a>
      </div>

    </div>
  )
}

export default Items;