// Function to handle the donation logic
function processDonation() {
    // Ask the user for an amount
    let amount = prompt("How much would you like to donate?", "10.00");

    // Check if the user cancelled or entered nothing
    if (amount === null) {
        return; 
    }

    // Convert string to a number
    let donationValue = parseFloat(amount);

    // Validation: Check if it's a valid number and greater than 0
    if (!isNaN(donationValue) && donationValue > 0) {
        alert("Thank you, John! You received a donation of $" + donationValue.toFixed(2));
        console.log("Donation successful: $" + donationValue.toFixed(2));
    } else {
        alert("Please enter a valid dollar amount.");
    }
}