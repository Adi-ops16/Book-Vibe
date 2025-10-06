import React from 'react';
import Book from './Book';

const Books = ({ books }) => {
    return (
        <div className='work max-w-11/12 mx-auto my-20 space-y-10'>
            <h1 className='play text-center text-4xl font-bold'>Books</h1>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-5 place-items-center'>
                {
                    books.map(book => <Book key={book.bookId} book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default Books;