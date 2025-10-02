import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'

const Product = () => {
  const {products} =useContext(ProductContext);
  
  return (
    <div className='w-full mt-[15px] bg-white px-[100px] py-[50px]'>
      <p>NEW COLLECTION</p>
      <h1 className='text-5xl mt-4 font-bold font-sans uppercase'>New Arrivals</h1>
      <div className='w-full grid grid-cols-3 gap-[50px] mt-5'>
        {products.map((val,index)=>{
          return (
            <div key={index} className='w-full  h-[500px] hover:text-red-500 cursor-pointer'>
          <div className='w-full h-[80%] bg-gray-200 flex items-center justify-center'>
              <img className='w-[250px] h-[80%]' src={val.image} alt="" />
          </div>
          <div className='w-full h-[20%]  py-[10px]'>
            <h1 className='text-xl font-bold two-line'>{val.title}</h1>
            <h1 className='text-red-500'>$ {val.price} USD</h1>
          </div>
        </div>  
          );
        })}     
      </div>
    </div>
  )
}

export default Product