import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../Context/AdminContext'

function Doctorslist() {
  const {doctors,aToken,getAllDoctors}=useContext(AdminContext)
  useEffect(() => { 
    getAllDoctors()
  }, [aToken])
  
  return (
    <div className='m-5 max-h-[90vh] overflow-y-scroll'>
      <h1 className='text-lg font-medium mb-10'>All Doctors</h1>
      <div className='w-full flex flex-wrap gap-4 ' >
        {
          doctors.map((item,index)=>(
            <div className=' group border border-indigo-200 rounded-xl max-w-56 overflow-hidden cursor-pointer ' key={index}>
              <img className='bg-indigo-50 group-hover:bg-primary transition-all duration-500 ' src={item.image} />
              <div className='p-4'>
                <p className='text-neutral-800 text-lg font-medium'>{item.name}</p>
                <p  className='text-zinc-600 text-sm font-small'>{item.speciality}</p>
                <div className='mt-2 flex items-center gap-1 text-sm'>
                  <input type="checkbox" checked={item.available} />
                  <p>Available</p>
                </div>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  )
}

export default Doctorslist