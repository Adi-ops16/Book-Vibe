import React from 'react';
import { RingLoader } from 'react-spinners';

const Spinner = () => {
    return (
        <div className='flex justify-center items-center h-screen'>
            <RingLoader></RingLoader>
        </div>
    );
};

export default Spinner;