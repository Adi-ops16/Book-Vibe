import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToReadList, addToWishlist } from '../../Utilities/AddToDB';

const BookDetails = () => {
    const books = useLoaderData()
    const { id } = useParams()
    const bookId = parseInt(id)

    const detailsBook = books.find(book => book.bookId === bookId)
    const { bookName, author, publisher, review, rating, image, totalPages, yearOfPublishing, tags, category } = detailsBook

    const handleMarkAsRead = (id) => {
        addToReadList(id)
    }
    const handleWishList = (id) => {
        addToWishlist(id)
    }

    return (
        <div className='flex flex-col md:flex-row justify-between max-w-11/12 mx-auto my-20 gap-10'>
            <figure className='bg-[#1313130d] md:w-1/2 rounded-2xl flex justify-center items-center py-10'>
                <img className='rounded-2xl max-h-120 object-contain' src={image} alt="" />
            </figure>
            <div className='md:w-1/2 space-y-5'>
                <div className="space-y-3">
                    <h1 className='play text-5xl font-bold'>{bookName}</h1>
                    <p>By : {author}</p>
                </div>
                <div className="border-y border-[#13131356] py-2">{category}</div>
                <div className="">
                    <span className='font-bold'>Review:</span> <span className='text-[#131313b3]'>{review}</span>
                    <div className='flex gap-5 border-b border-[#13131356] pb-5'>
                        <span className='font-bold'>Tag:</span>
                        <div className='flex gap-5'>
                            {
                                tags.map((tag, index) => <p key={index} className='bg-[#1313130d] px-3 text-[#23BE0A] rounded-2xl'>{tag}</p>)
                            }
                        </div>
                    </div>
                </div>
                <div className=" space-y-5">
                    <div className='flex justify-between gap-10'>
                        <span className='text-[#131313b3]'>Number Of pages:</span>
                        <p className='font-bold'>{totalPages}</p>
                    </div>
                    <div className='flex justify-between gap-10'>
                        <span className='text-[#131313b3]'>Publisher: </span>
                        <p className='font-bold'>{publisher}</p>
                    </div>
                    <div className='flex justify-between gap-10'>
                        <span className='text-[#131313b3]'>Year of Publishing:</span>
                        <p className='font-bold'>{yearOfPublishing}</p>
                    </div>
                    <div className='flex justify-between gap-10'>
                        <span className='text-[#131313b3]'>Rating:</span>
                        <p className='font-bold'>{rating}</p>
                    </div>
                </div>
                <div className="flex gap-5">
                    <button onClick={() => handleMarkAsRead(id)} className='btn bg-white'>Read</button>
                    <button onClick={() => handleWishList(id)} className='btn bg-[#50B1C9] text-white '>Wishlist</button>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;