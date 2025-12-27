import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Pages/Root/Root';
import Home from '../Pages/Home/Home';
import MyBookings from '../Pages/MyBookings/MyBookings';
import DoctorDetails from '../Pages/DoctorDetails/DoctorDetails';


export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
        {
            index: true,
            loader: async ()=> {
              const res = await fetch('docInfo.json');
              return res.json();
            },
            
            path: '/',
            Component: Home
        },
        {
          path: '/doctor-details/:id',
          loader: ()=> fetch('docInfo.json'),
          Component: DoctorDetails
        },
        {
          path: '/my-bookings',
          loader: ()=> fetch('docInfo.json'),
          Component: MyBookings
        }
    ]

  }
])