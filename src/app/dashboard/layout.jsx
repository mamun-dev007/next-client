
import Link from 'next/link';
import React from 'react';

const dashboardLayout = ({children}) => {
    return (
        <div className='grid grid-cols-12 gap-5 min-h-screen'>
        <div className='col-span-3 border-r-2'>
        <h2>navigation</h2>
        <div className='flex flex-col gap-3 my-5 '>
            <Link className='py-1 px-4 bg-gray-600 rounded hover:bg-gray-900' href={'/dashboard/add-story'}>Add Story</Link>
            <Link className='py-1 px-4 bg-gray-600 rounded hover:bg-gray-900' href={'/dashboard/profile'}>My Profile</Link>
            <Link className='py-1 px-4 bg-gray-600 rounded hover:bg-gray-900' href={'/food'}>Food</Link>
            <Link className='py-1 px-4 bg-gray-600 rounded hover:bg-gray-900' href={'/review'}>Review</Link>
            <Link className='py-1 px-4 bg-gray-600 rounded hover:bg-gray-900' href={'/dashboard/setting'}>Setting</Link>
        </div>
            
        </div>



        <div className='col-span-9'>
            {children}
        </div>
        </div>
    );
};

export default dashboardLayout;