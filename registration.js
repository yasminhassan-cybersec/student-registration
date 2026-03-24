const readline = require('readline');

// Create interface for input/output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Function to display header
function displayHeader() {

    console.log("STUDENT REGISTRATION STATUS CHECKER");
}

// Function to display summary
function displaySummary(name, units, status) {
    console.log("REGISTRATION SUMMARY");
    console.log(`Student Name: ${name}`);
    console.log(`Registered Units: ${units}`);
    console.log(`Status: ${status}`);
}

// Main program
displayHeader();

// Get student name
rl.question('Enter student name: ', (studentName) => {
    // Get number of registered units
    rl.question('Enter number of registered units: ', (unitsInput) => {
        const units = parseInt(unitsInput);
        
        // Check if input is valid
        if (isNaN(units)) {
            console.log("\nError: Please enter a valid number for units!");
        } else {
            // Check registration status
            let status;
            if (units > 7) {
                status = "Overload - Approval Required";
            } else {
                status = "Registration Accepted";
            }
            
            // Display summary
            displaySummary(studentName, units, status);
        }
        
        // Close the readline interface
        rl.close();
    });
});