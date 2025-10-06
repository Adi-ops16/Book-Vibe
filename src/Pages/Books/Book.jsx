import React from 'react';
import { Link } from 'react-router';

const Book = ({ book }) => {
    const { bookId, bookName, author, image, rating, tags, category } = book
    return (
        <Link to={`bookDetails/${bookId}`}>
            <div className="card px-5 py-5 w-96 bg-base-100 shadow-sm cursor-pointer space-y-3 hover:scale-102 transition duration-500">
                <figure className="px-5 py-5 h-[400px] object-contain bg-[#1313130d]">
                    <img
                        src={image}
                        className="rounded-xl h-full w-auto object-contain" />
                </figure>
                <div className='flex gap-6'>
                    <p className='bg-[#1313130d] px-3 text-[#23BE0A] rounded-2xl'>{category}</p>
                </div>
                <div className=" border-b-2 border-[#1313130d] border-dashed space-y-5 pb-5">
                    <h2 className="card-title play text-2xl font-bold line-clamp-1">{bookName}</h2>
                    <p>By : {author}</p>
                </div>
                <div className="card-actions flex justify-between">
                    <div className='flex gap-3'>
                        {
                            tags.map((tag, index) => <p key={index}>{tag}</p>)
                        }
                    </div>
                    <p>{rating}</p>
                </div>
            </div>
        </Link>
    );
};

export default Book;