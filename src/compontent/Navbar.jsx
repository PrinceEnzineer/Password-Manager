import React from 'react'

export const Navbar = () => {
  return (
    <nav className='flex bg-black px-4 py-2 justify-between'>
          <div className="logo text-2xl font-bold">
          <span className='text-white'>&lt;</span>
          <span className='text-purple-600'>Pass</span>
          <span className='text-white'>OP/&gt;</span>
         </div>
        
         <button className='flex justify-center items-center gap-2 ring-white ring-2 bg-purple-600 rounded-full text-white text-lg px-2 hover:font-bold cursor-pointer'>
          {<img width="30" height="30" src="https://img.icons8.com/3d-fluency/94/github-logo.png" alt="github-logo"/>}GitHub</button>
        
    </nav>
  ) 
}
