import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Pages/Root/Root';
import Error from '../Pages/ErrorPage/Error';
import Home from '../Pages/Home/Home';
import Spinner from '../Component/Spinner';
import ListedBooks from '../Pages/LIstedBooks/ListedBooks';
import ReadPages from '../Pages/ReadPages/ReadPages';
import BookDetails from '../Pages/BookDetails/BookDetails';

const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                Component: Home,
                loader: () => fetch('/Data.json').then(res => res.json()),
                hydrateFallbackElement: <Spinner />
            },
            {
                path: 'listed-books',
                Component: ListedBooks,
                loader: () => fetch('/Data.json').then(res => res.json()),
                hydrateFallbackElement: <Spinner />
            },
            {
                path: 'pages-to-read',
                Component: ReadPages
            },
            {
                path: 'bookDetails/:id',
                Component: BookDetails,
                loader: () => fetch('/Data.json').then(res => res.json()),
                hydrateFallbackElement: <Spinner />
            }
        ],
        errorElement: <Error></Error>
    }
])

export default router