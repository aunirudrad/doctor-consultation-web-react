import React, { Suspense, useState } from 'react';
import Doctor from '../Doctor/Doctor';

const Doctors = ({docData}) => {

    const [count, setCount] = useState(6)

    const displayDocData = docData.slice(0, count);

    const handleViewALl = () => {
        setCount(docData.length);

    }
    console.log(displayDocData);
    return (
        <div className='max-w-[60%] mx-auto text-center text-black mb-20'>
            <div className='mb-8'>
                <h3 className='font-extrabold text-[2.5rem] mb-4'>Our Best Doctors</h3>
                <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br />routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            </div>
            <Suspense>
                <div className='grid grid-cols-3 gap-y-3 md:gap-6'>
                    {
                        displayDocData.map(singleDoc => <Doctor key={singleDoc.id} singleDoc={singleDoc}></Doctor>)
                    }
                </div>
            </Suspense>
            <div>
                <button onClick={()=> handleViewALl()} className='bg-blue-500 rounded-full text-white text-xl font-bold py-4 px-7 mt-12'>View All Doctors</button>
            </div>
        </div>
    );
};

export default Doctors;