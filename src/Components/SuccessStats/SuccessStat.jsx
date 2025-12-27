import React from 'react';

const SuccessStat = ({ successStat }) => {

    const { label, value, icon } = successStat;
    return (
        <div className='w-[302px] p-12 rounded-xl bg-white'>
            <div>
                <img src={icon} alt="" />
            </div>
            <div>
                <h2 className='font-extrabold text-[4rem]'>{value}</h2>
                <p className='font-semibold text-2xl'>{label}</p>
            </div>

        </div>
    );
};

export default SuccessStat;