import React, { use } from 'react';
import SuccessStat from './SuccessStat';

const successPromise = fetch("successRate.json").then(res => res.json());
const SuccessStats = () => {
    const successRates = use(successPromise);

    return (
        <div className='max-w-[60%] mx-auto mb-20 text-black'>
            <div className='mb-8 text-center'>
                <h3 className='font-extrabold text-[2.5rem] mb-4'>We Provide Best Medical Services</h3>
                <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
            </div>
            <div className=' mx-auto grid grid-cols-4 gap-3'>
                 {
                    successRates.map(successStat => <SuccessStat successStat={successStat}></SuccessStat>)
                 }
            </div>
        </div>
    );
};

export default SuccessStats;