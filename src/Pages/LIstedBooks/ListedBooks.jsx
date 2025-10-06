import React, { useEffect, useRef, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredBook, getWishListBook } from '../../Utilities/AddToDB';
import ReadBook from './ReadBook';
import { ArrowDown, ChevronDown } from 'lucide-react';
import WishListBook from './WishListBook';

const ListedBooks = () => {

    
    const [readList, setReadList] = useState([])
    const [wishList, setWishList] = useState([])
    const [sort, setSort] = useState("")
    const dropdownRef = useRef(null)

    const books = useLoaderData()
    useEffect(() => {
        const storedReadBooks = getStoredBook()
        const convertedReadBooks = storedReadBooks.map(readBooksId => parseInt(readBooksId))
        const myReadList = books.filter(readBooks => convertedReadBooks.includes(readBooks.bookId))
        setReadList(myReadList);
    }, [books])

    useEffect(() => {
        const storedWishListBooks = getWishListBook()
        const convertedWishListBooks = storedWishListBooks.map(wishListBooks => parseInt(wishListBooks))
        const wishListBooks = books.filter(wishListBook => convertedWishListBooks.includes(wishListBook.bookId))
        setWishList(wishListBooks)
    }, [books])

    const handleSort = (type) => {
        setSort(type)
        if (sort === "Number Of Pages") {
            const sortedByPagesRead = [...readList].sort((a, b) => a.totalPages - b.totalPages)
            setReadList(sortedByPagesRead)
            const sortedByPagesWish = [...wishList].sort((a, b) => a.totalPages - b.totalPages)
            setWishList(sortedByPagesWish)
        } else if (sort === "rating") {
            const sortedByRatingsRead = [...readList].sort((a, b) => a.rating - b.rating)
            setReadList(sortedByRatingsRead)
            const sortedByRatingsWish = [...wishList].sort((a, b) => a.rating - b.rating)
            setWishList(sortedByRatingsWish)
        } else {
            const sortedByYearRead = [...readList].sort((a, b) => a.yearOfPublishing - b.yearOfPublishing)
            setReadList(sortedByYearRead)
            const sortedByYearWish = [...wishList].sort((a, b) => a.yearOfPublishing - b.yearOfPublishing)
            setWishList(sortedByYearWish)
        }
        dropdownRef.current.hidePopover()
    }

    return (
        <div className='max-w-11/12 mx-auto'>
            <div className='flex justify-center items-center bg-[#1313130d] py-8 rounded-lg my-6'>
                <h1 className='text-3xl font-bold'>Books</h1>
            </div>
            <div className='flex justify-center items-center'>
                <button className="btn bg-[#23BE0A] text-white" popoverTarget="popover-1" style={{ anchorName: "--anchor-1" }}>
                    Sort By: {sort ? sort : ""}
                </button>
            </div>
            <ul ref={dropdownRef} className="menu dropdown bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
                popover="auto" id="popover-1" style={{ positionAnchor: "--anchor-1" }}>
                <li><a onClick={() => handleSort("rating")}>Rating</a></li>
                <li><a onClick={() => handleSort("Number Of Pages")}>Number Of Pages</a></li>
                <li><a onClick={() => handleSort("Publisher Year")}>Publisher Year</a></li>
            </ul>
            {/* tab */}
            <div className="tabs tabs-lift">
                {/* read-list */}
                <input type="radio" name="my_tabs_3" className="tab" aria-label="Read-List" />
                <div className="tab-content bg-base-100 border-base-300 p-6 my-6">
                    {
                        readList.map((readBooks, index) => <ReadBook key={index} readBooks={readBooks}></ReadBook>)
                    }
                </div>
                {/* wish-list */}
                <input type="radio" name="my_tabs_3" className="tab" aria-label="Wish-List" defaultChecked />
                <div className="tab-content bg-base-100 border-base-300 p-6">
                    {
                        wishList.map((wishListBook, index) => <WishListBook key={index} wishListBook={wishListBook}></WishListBook>)
                    }
                </div>
            </div>
        </div>
    );
};

export default ListedBooks;