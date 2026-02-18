export function getUpdatedData(initialData, updatedData) {
    const updatedFields = {};
    
    // Check if both inputs are objects
    if (typeof initialData !== 'object' || typeof updatedData !== 'object' || initialData === null || updatedData === null) {
        return updatedData; // Return the updated data if inputs aren't objects
    }
    
    // Check all keys in updated data
    for (const key in updatedData) {
        // Skip if the key doesn't exist in initial data and value is undefined
        if (!initialData.hasOwnProperty(key) && updatedData[key] === undefined) {
            continue;
        }
        
        // If the key doesn't exist in initial data or the value is different
        if (!initialData.hasOwnProperty(key) || !isEqual(initialData[key], updatedData[key])) {
            updatedFields[key] = updatedData[key];
        }
    }
    
    return Object.keys(updatedFields).length > 0 ? updatedFields : null;
}

// Helper function to deeply compare values
function isEqual(value1, value2) {
    // Primitive comparison
    if (value1 === value2) return true;
    
    // Handle Date objects
    if (value1 instanceof Date && value2 instanceof Date) {
        return value1.getTime() === value2.getTime();
    }
    
    // Handle arrays
    if (Array.isArray(value1) && Array.isArray(value2)) {
        if (value1.length !== value2.length) return false;
        for (let i = 0; i < value1.length; i++) {
            if (!isEqual(value1[i], value2[i])) return false;
        }
        return true;
    }
    
    // Handle objects
    if (typeof value1 === 'object' && value1 !== null && 
        typeof value2 === 'object' && value2 !== null) {
        const keys1 = Object.keys(value1);
        const keys2 = Object.keys(value2);
        
        if (keys1.length !== keys2.length) return false;
        
        for (const key of keys1) {
            if (!keys2.includes(key) || !isEqual(value1[key], value2[key])) {
                return false;
            }
        }
        return true;
    }
    
    // All other cases
    return false;
}