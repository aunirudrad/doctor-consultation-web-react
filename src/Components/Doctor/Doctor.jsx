import React from 'react';
import { FaRegRegistered } from "react-icons/fa6";
import { NavLink } from 'react-router';

const Doctor = ({ singleDoc }) => {
    const { availability, registration_number, experience, speciality, education, name, image, id } = singleDoc;

    
    return (
        <div className='mx-auto w-[25.6rem] h-full'>
            <div className="card bg-white shadow-sm text-left p-8 pb-0">
                <figure className='bg-gray-50 w-full h-[250px] mx-auto rounded-2xl'>
                    <img
                    className='h-full'
                        src={image}
                        alt={name} />
                </figure>
                <div className="card-body px-0">
                    {/* <div className="badge badge-secondary">NEW</div> */}
                    <div className="card-actions">
                        <div className="bg-green-100 border-green-500 text-green-700 badge badge-outline p-4 rounded-full text-sm font-medium">{availability.status}</div>
                        <div className="bg-blue-100 border-blue-400 text-blue-700 badge badge-outline p-4 rounded-full text-sm font-medium">{experience}</div>
                    </div>
                    <h2 className="card-title text-2xl font-extrabold">
                        {name}
                    </h2>
                    <p className='text-left text-lg font-medium my-2'>{education}</p>
                    <hr className='border-dashed' />
                    <div className='flex items-center gap-2 text-lg font-medium my-2'>
                        <FaRegRegistered size='18' />
                        {registration_number}
                    </div>
                    <div className='w-full text-center border border-blue-400 rounded-full hover:bg-blue-600 hover:text-white'>
                        <NavLink to={`/doctor-details/${id}`}><button className='py-4 text-xl font-bold'>View Details</button></NavLink>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Doctor;