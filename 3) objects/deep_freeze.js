function deepFreeze(obj) {
    // First, freeze the top-level object
    Object.freeze(obj);

    // Then, recursively freeze all nested objects
    for (const key in obj) {
        if (
            obj.hasOwnProperty(key) && // Only process own properties
            typeof obj[key] === "object" && // Check if property is an object
            obj[key] !== null && // Exclude null values
            !Object.isFrozen(obj[key]) // Avoid re-freezing frozen objects
        ) {
            deepFreeze(obj[key]);
        }
    }
    return obj;
}

const obj = {
    name: "Samyak",
    details: {
        age: 15,
        country: "Nepal"
    }
};

deepFreeze(obj);

// Attempt to modify the nested object
obj.details.age = 16; // This will now fail
console.log(obj.details.age); // 15


const obj = {
    name: "Samyak",
    details: {
        age: 15,
        country: "Nepal"
    }
};  



