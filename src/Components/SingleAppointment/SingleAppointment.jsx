import React from 'react';
import { getStoredAppointment } from '../../Utilities/addToDB';

const SingleAppointment = ({appointment, setAppointments}) => {
    const { compassion_fee, education, name, id } = appointment;

    const cancelAppointment = (id) => {
        console.log("button clicked", id);

        const getLocalStorageData = getStoredAppointment();
        const convertedStorageData = getLocalStorageData.map(id => parseInt(id));
        
        const remainingStorageData = convertedStorageData.filter(docID => docID!==id);
        console.log(remainingStorageData);
        localStorage.setItem("docList", JSON.stringify(remainingStorageData));
        
        // Update the state to remove the cancelled appointment instantly
        setAppointments(prevAppointments => prevAppointments.filter(apt => apt.id !== id));
    };

    console.log(appointment);
    return (
        <div>
            <div className=' p-8 mx-auto border-3 border-white rounded-3xl bg-white my-8'>
                <div className='mx-auto text-center'>
                    <div className='text-black flex justify-between items-center'>
                        <div className='text-left'>
                            <p className='font-bold text-xl mb-3'>{name}</p>
                            <p className='font-medium text-lg text-[#0F0F0F] opacity-60 '>{education}</p>
                        </div>
                        <p className='text-lg font-medium'>Appointment Fee: {compassion_fee} Taka + Vat</p>
                    </div>
                    <hr className='border border-[#0F0F0F]/20 my-4 ' />
                        <div className=' py-3.5 rounded-full w-[95%] mx-auto my-6 text-[#FF0000] border border-[#FF0000]'>
                            <button onClick={() => cancelAppointment(id)} className='text-xl font-bold'>Cancel Appointment</button>
                        </div>
                </div>
            </div>
        </div>
    );
};

export default SingleAppointment;