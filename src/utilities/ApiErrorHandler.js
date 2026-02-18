export const handleApiErrors = (errorData, toast) => {
  if (!errorData || !toast) return;

  // Handle simple string errors
  if (typeof errorData === 'string') {
    toast(errorData);
    return;
  }

  // Handle array of errors
  if (Array.isArray(errorData)) {
    errorData.forEach(err => handleApiErrors(err, toast));
    return;
  }

  // Handle object cases (including your specific format)
  if (typeof errorData === 'object') {
    Object.entries(errorData).forEach(([field, messages]) => {
      // Case 1: Field with array of messages (your specific case)
      if (Array.isArray(messages)) {
        messages.forEach(message => {
          // Special formatting for certain field names
          const displayMessage = field === 'non_field_errors' 
            ? message 
            : `${field}: ${message}`;
          toast(displayMessage);
        });
      }
      // Case 2: Field with direct string message
      else if (typeof messages === 'string') {
        const displayMessage = field === 'non_field_errors'
          ? messages
          : `${field}: ${messages}`;
        toast(displayMessage);
      }
      // Case 3: Nested error objects
      else {
        handleApiErrors(messages, toast);
      }
    });
  }
};