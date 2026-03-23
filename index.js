//! Start by creating the variables for the data recorded
//* Then work on the conversion of the temperature from Celsius to Fahrenheit (or viceversa)


//! Start the calculation of the total temperatures
//* Then apply the conversion to calculate the total in the other unit of measurement
//* Call the variables: tot_temperature_in_fahrenheit and tot_temperature_in_celsius

//! Start the calculation of the average temperatures
//* Call the variables: avg_temperature_in_fahrenheit and avg_temperature_in_celsius

//! Console.log the results for your own inspection if you'd like

//! After creating the four variables mentioned above, uncomment the following lines
//* This way you can export them to the test file, this is essential for the tests to work

module.exports = {
    // tot_temperature_in_fahrenheit,
    // tot_temperature_in_celsius,
    // avg_temperature_in_fahrenheit,
    // avg_temperature_in_celsius
};

function calculateTax (amount) {
    const tax = amount * 0.1; 
     return tax;
}

function convertToUpperCase (text) {
    return text.toUpperCase();
}

function findMaximum (num1, num2) {
    if (num1 > num2) {
        return num1;
    } else {
        return num2;
    }
}

function isPalindrome (word) {
    if (word === word.split('').reverse().join('')) {
        return true;
    } else {
        return false;
    }
}

function calculateDiscountedPrice (originalPrice, discountPercentage) {
    const discountAmount = originalPrice * (discountPercentage / 100);
    return originalPrice - discountAmount;
}

console.log(calculateTax(100));
console.log(convertToUpperCase("hello")); 
console.log(findMaximum(5, 10)); 
console.log(isPalindrome("racecar")); 
console.log(calculateDiscountedPrice(100, 20)); 
