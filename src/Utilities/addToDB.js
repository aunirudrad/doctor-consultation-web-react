import { Navigate } from "react-router";

const getStoredAppointment = () => {
    const storedAppointmentSTR = localStorage.getItem("docList");

    if (storedAppointmentSTR) {
        const storedAppointmentData = JSON.parse(storedAppointmentSTR);
        return storedAppointmentData;
    }
    else{
        return [];
    }
}

const addToStoredDB = (id) => {
    const storedAppointmentData = getStoredAppointment();

    if (storedAppointmentData.includes(id)) {
        alert("already ase");
    }
    else {
        storedAppointmentData.push(id);
        const data = JSON.stringify(storedAppointmentData);
        localStorage.setItem("docList", data);

    }
}

export {addToStoredDB, getStoredAppointment};