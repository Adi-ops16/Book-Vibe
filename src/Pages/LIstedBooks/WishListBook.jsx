import { CircleUserRound, FileText, MapPin } from 'lucide-react';
import React from 'react';

const WishListBook = ({ wishListBook }) => {
    const { author, bookName, tags, publisher, category, totalPages, yearOfPublishing, rating, image } = wishListBook
    return (
        <div className="card card-side p-5 bg-base-100 shadow-sm my-6 flex flex-col md:flex-row gap-5 work">
            <figure className='p-10 bg-[#1313130d]'>
                <img className='w-30 h-auto'
                    src={image}
                    alt="Movie" />
            </figure>
            <div className="w-full space-y-5">
                <div className='space-y-3'>
                    <h1 className='play text-2xl font-bold'>{bookName}</h1>
                    <p className='text-[#131313cc]'>By: {author}</p>
                </div>
                <div className='flex flex-col md:flex-row gap-5 md:gap-10'>
                    <span className='font-bold'>Tag:</span>
                    <div className='flex gap-5'>
                        {tags.map((tag, index) => <p className='w-fit bg-[#1313130d] px-3 text-[#23BE0A] rounded-2xl' key={index}>{tag}</p>)}
                    </div>
                    <span className='flex items-center ml-3'> <MapPin></MapPin> Year Of Publishing: {yearOfPublishing} </span>
                </div>
                <div className='flex flex-col md:flex-row gap-5 text-[#13131399] border-b border-[#13131327] pb-4'>
                    <p className='flex gap-3'> <CircleUserRound /> Publisher: {publisher}</p>
                    <p className='flex items-center'><FileText /> Page: {totalPages}</p>
                </div>
                <div className='flex gap-5'>
                    <button className='bg-[#328eff26] px-3 text-[#328EFF] rounded-4xl py-2 '>Category: {category}</button>
                    <button className='bg-[#ffac3326] text-[#FFAC33] rounded-4xl py-2 px-2'>Rating: {rating}</button>
                    <button className='bg-[#23BE0A] px-3 text-white rounded-4xl py-2'>View Details</button>
                </div>
            </div>
        </div>
    );
};

export default WishListBook;