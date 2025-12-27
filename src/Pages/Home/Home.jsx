import React from 'react';
import Banner from '../../Components/Banner/Banner';
import { useLoaderData } from 'react-router';
import Doctors from '../../Components/Doctors/Doctors';
import SuccessStats from '../../Components/SuccessStats/SuccessStats';

const Home = () => {
    const docData = useLoaderData();
    // console.log(docData);
    return (
        <div>
            <Banner></Banner>
            <Doctors docData={docData}></Doctors>
            <SuccessStats></SuccessStats>
        </div>
    );
};

export default Home;