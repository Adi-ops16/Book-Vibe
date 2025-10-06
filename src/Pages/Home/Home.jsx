import React from 'react';
import Banner from '../../Component/Banner';
import Books from '../Books/Books';
import { useLoaderData } from 'react-router';


const Home = () => {
    const books = useLoaderData()
    return (
        <div className='max-w-11/12 mx-auto my-10'>
            <Banner></Banner>
            <Books books={books}></Books>
        </div>
    );
};

export default Home;