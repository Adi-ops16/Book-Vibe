import React from 'react';
import book from '../assets/books.jpg'
const Banner = () => {
    return (
        <div className='flex flex-col-reverse md:flex-row justify-around items-center py-10 md:py-20 px-10 bg-[#1313130d] rounded-2xl'>
            <div className='space-y-10 mt-10'>
                <p className='play text-4xl md:text-7xl font-bold'>Books to freshen up your bookshelf</p>
                <button className='btn bg-[#23BE0A] text-white'>View The List</button>
            </div>
            <img src={book} className='rounded-xl' alt="" />
        </div>
    );
};

export default Banner;