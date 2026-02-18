import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaCalendarAlt } from 'react-icons/fa';

// Component to wrap the input and icon for better layout
const DateInputWrapper = ({ children }) => (
  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
    {children}
  </div>
);

// The main reusable component
const DateRangePicker = ({ onDateRangeChange, startdate = null, enddate = null }) => {
  const [startDate, setStartDate] = useState(startdate);
  const [endDate, setEndDate] = useState(enddate);

  // Function to handle changes and pass data to the parent
  const handleDateChange = (date, type) => {
    let newStartDate = startDate;
    let newEndDate = endDate;

    if (type === 'start') {
      newStartDate = date;
      setStartDate(date);
    } else {
      newEndDate = date;
      setEndDate(date);
    }

    // Call the parent's function to pass the updated dates
    if (onDateRangeChange) {
      onDateRangeChange({ startDate: newStartDate, endDate: newEndDate });
    }
  };

  return (
    <div style={{ display: 'flex', gap: '10px', padding: '8px' }}>

      {/* Start Date Picker */}
      <div>
        <label style={{ display: 'block', marginBottom: '1px', fontWeight: 'bold' }}>From</label>
        <DateInputWrapper>
          <DatePicker
            selected={startDate}
            onChange={date => handleDateChange(date, 'start')}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            placeholderText="Select Start Date"
            customInput={<input style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />}
          />
          <FaCalendarAlt style={{ position: 'absolute', right: '8px', color: '#888' }} />
        </DateInputWrapper>
      </div>

      {/* End Date Picker */}
      <div>
        <label style={{ display: 'block', marginBottom: '1px', fontWeight: 'bold' }}>To</label>
        <DateInputWrapper>
          <DatePicker
            selected={endDate}
            onChange={date => handleDateChange(date, 'end')}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate}
            placeholderText="Select End Date"
            customInput={<input style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />}
          />
          <FaCalendarAlt style={{ position: 'absolute', right: '8px', color: '#888' }} />
        </DateInputWrapper>
      </div>

    </div>
  );
};

export default DateRangePicker;