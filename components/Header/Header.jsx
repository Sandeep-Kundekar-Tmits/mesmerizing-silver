"use client"; // Add this line

import React, { useEffect, useMemo } from 'react';
import SubHeader from './SubHeader';
import NavbarComponent from './NavbarComponent';
import { useDispatch } from 'react-redux';
import { GetAllCartApiCall } from '../../store/actions/CartActions/GetCartDetailsActions';
import { initializeDeviceId } from '@/utilities/DeviceId';
import { usePathname } from 'next/navigation';

const Header = () => {
  const routePath = usePathname();
  const dispatch = useDispatch();
  const deviceId = useMemo(() => initializeDeviceId(), []);
  const pathname = usePathname(); // Get current path
  useEffect(() => {
    dispatch(GetAllCartApiCall({ device_id: deviceId }));
  }, [dispatch, deviceId, routePath]);
  return (
    <div className='position-sticky top-0 end-0 start-0 bg-white border-bottom  z-3'>
      {
        pathname === "/" && <SubHeader />
      }
      <NavbarComponent />
    </div>
  );
};

export default Header;
