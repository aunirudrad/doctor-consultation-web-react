import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { getStoredAppointment } from '../../Utilities/addToDB';
import SingleAppointment from '../../Components/SingleAppointment/SingleAppointment';


const MyBookings = () => {

    
    const data = useLoaderData();
    console.log(data);
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        if (!Array.isArray(data)) return;
        
        const storedAppointmentData = getStoredAppointment();
        const convertedDataID = storedAppointmentData.map(id => parseInt(id));
        // console.log(convertedDataID);
        const myAppointmentList = data.filter(appointment => convertedDataID.includes(appointment.id));
        setAppointments(myAppointmentList);
    }, [data])



    return (
        <div className='max-w-[80%] mx-auto'>
            <div>
                {/* here will be the graph. Will do it later */}
            </div>
            <div className='mt-24 '>
                <div className='text-center text-black mb-8'>
                    <h1 className='font-extrabold text-[2.5rem] mb-4'>My Today Appointments</h1>
                    <p>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
                </div>
                <div >
                    {
                        appointments.map(appointment => <SingleAppointment key={appointment.id} appointment={appointment} setAppointments={setAppointments}></SingleAppointment>)
                    }
                </div>

            </div>
        </div>
    );
};

export default MyBookings;