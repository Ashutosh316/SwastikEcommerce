import React from 'react';

const Logo = ({ w, h }) => {
    return (
        <div className="flex flex-col items-center justify-center" style={{ width: w, height: h }}>
            <div className='mt-3'>
            <h1 className="text-3xl text-red-400 hover:text-red-800 mb-2">Swastik</h1>
            </div>
           
            <div className='mb-5'>
            <p className="text-sm font-semibold text-gray-700">Shop Here</p>
            </div> 
        </div>
    );
};

export default Logo;
