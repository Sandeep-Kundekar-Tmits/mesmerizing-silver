'use client';

import { v4 as uuidv4 } from 'uuid';

export const initializeDeviceId = () => {
  // Check if we're in the browser
  if (typeof window === 'undefined') return '';
  
  // Check if device ID already exists
  let deviceId = localStorage.getItem('device_id');
  
  // If not, generate and store a new one
  if (!deviceId) {
    deviceId = uuidv4();
    localStorage.setItem('device_id', deviceId);

  }
  
  return deviceId;
};