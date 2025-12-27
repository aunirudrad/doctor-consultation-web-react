import React from 'react';
import { CiWarning } from 'react-icons/ci';
import { FaRegRegistered } from 'react-icons/fa6';
import { Navigate, NavLink, useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../Utilities/addToDB';


const DoctorDetails = () => {

    const { id } = useParams();
    const docID = parseInt(id);
    // console.log(id);
    const data = useLoaderData();
    // console.log(data);
    const singleData = data.find(singleDoc => singleDoc.id === docID);
    // console.log(singleData);

    const { compassion_fee, employer, availability, registration_number, speciality, education, name, image } = singleData;

    const availableDays = availability.days;
    console.log(availableDays);


    const handleAppointmentButton = (id) => {

        addToStoredDB(id);
        window.location.href = "/my-bookings";
    }




    return (
        <div className='max-w-[70%] mx-auto'>
            <div className=' py-6 px-2 md:py-16 md:px-40 mx-auto border-3 border-white rounded-3xl bg-white mb-8'>
                <div className='max-w-[90%] mx-auto text-center'>
                    <h1 className='text-black text-5xl font-extrabold'>Doctor's Profile Details</h1>
                    <br />
                    <p className='text-black '>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br />routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
                    <br />
                </div>
            </div>
            <div className='p-8 bg-white rounded-xl text-black'>
                <div className='p-9 flex gap-12'>
                    <div className='rounded-xl max-h-[383px] w-[335px] overflow-hidden'>
                        <img src={image} alt="" />
                    </div>
                    <div className='w-[70%]'>
                        <div>
                            <h2 className='font-extrabold text-[2rem]'>{name}</h2>
                            <div className='my-3'>
                                <p className='font-medium text-lg text-[#0F0F0F] opacity-60'>{education}</p>
                                <p className='font-medium text-lg text-[#0F0F0F] opacity-60'>{speciality}</p>
                            </div>
                            <div>
                                <p className='font-medium text-xl text-[#0F0F0F] opacity-60 leading-10'>Working at</p>
                                <p className='font-bold text-xl leading-10'>{employer}</p>
                            </div>
                        </div>
                        <hr className='border border-dashed border-[#0F0F0F]/20 my-4 ' />
                        <div className='flex items-center font-medium gap-4 text-lg my-2 text-[#0F0F0F] opacity-70'>
                            <FaRegRegistered size='18' />
                            Reg No: {registration_number}
                        </div>
                        <hr className='border border-dashed border-[#0F0F0F]/20 my-4' />
                        <div>
                            <div className='flex items-center gap-5'>
                                <p className='font-bold'>Availability: </p>
                                {
                                    availableDays.map(day => <p className='bg-[#FFA000]/20 border border-[#FFA000]/10 bg-opacity-20 rounded-full font-medium text-sm text-[#FFA000] px-3.5 py-2'>{day}</p>)
                                }
                            </div>
                        </div>
                        <div className='mt-4'>
                            <p><span className='font-extrabold'>Consultation Fee:</span> <span className='font-extrabold text-[#176AE5]'>Taka: {compassion_fee}</span> <span className='font-medium text-[#141414]/50'>(incl. Vat)</span> <span className='font-medium text-[#176AE5]'>Per consultation</span></p>
                        </div>

                    </div>

                </div>

            </div>
            <div className=' p-8 mx-auto border-3 border-white rounded-3xl bg-white my-8'>
                <div className='mx-auto text-center'>
                    <h1 className='text-black text-2xl font-extrabold'>Book an Appointment</h1>
                    <hr className='border border-dashed border-[#0F0F0F]/20 my-4 ' />
                    <div className='text-black flex justify-between items-center'>
                        <p className='font-bold text-lg'>Availability</p>
                        <p className='py-2 px-3.5 border rounded-full border-[#09982F]/20 bg-[#09982F]/10 text-[#09982F] text-sm font-medium'>Doctor Available Today</p>
                    </div>
                    <hr className='border border-[#0F0F0F]/20 my-4 ' />
                    <p className='w-[75%] flex items-center gap-2 text-left py-2 px-6 border bg-[#FFA000]/10 rounded-full text-[#FFA000] '><CiWarning></CiWarning> <span>Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</span></p>
                    <br />
                    <div className='bg-blue-500 py-3.5 rounded-full w-[95%] mx-auto my-6'>
                        <button onClick={() => handleAppointmentButton(id)} className='text-xl font-bold'>Book Appointment Now</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorDetails;