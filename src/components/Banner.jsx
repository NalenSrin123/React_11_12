import React from 'react'

const Banner = () => {
  return (
    <>
        <div className='bg-[linear-gradient(to_right,rgba(0,0,0,0.7),transparent),url("https://cdn.prod.website-files.com/6881474bdd4d06d07447731e/68814d59cb2d49305bc4e1b0_Frame%202147223646%20(1).avif")] 
        h-[668px] w-full mt-[60px]'>
            <div className='text-2xl absolute bottom-[100px] left-[20px] text-white'>
                <div className='uppercase'>Since 2002</div>
                <div className='uppercase text-5xl font-bold'>
                    Luxury Brand <br /> never fades
                </div>
            </div>
            <div className='text-2xl absolute bottom-[100px] right-[20px] text-white'>
                <div className=' text-[16px]'>Explore our curated collection of premium fashion <br /> collection, crafted to perfection.</div>
                <div className='uppercase text-lg font-bold text-center border-1 border-white bg-white py-3
                 text-black mt-2 hover:bg-transparent hover:text-white hover:border-1 hpver:border-white'>
                    Shop Now
                </div>
            </div>
        </div>
    </>
  )
}

export default Banner 