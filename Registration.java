import java.util.Scanner;

// Student Registration Status Checker - Java Version
public class Registration {
    public static void main(String[] args) {
        // Create scanner object for input
        Scanner scanner = new Scanner(System.in);
        
        System.out.println("STUDENT REGISTRATION STATUS CHECKER");

        // Get student name
        System.out.print("Enter student name: ");
        String studentName = scanner.nextLine();
        
        // Get number of registered units
        try {
            System.out.print("Enter number of registered units: ");
            int units = scanner.nextInt();
            
            // Check registration status based on units
            String status;
            if (units > 7) {
                status = "Overload - Approval Required";
            } else {
                status = "Registration Accepted";
            }
            
            // Display clear final summary
            System.out.println("REGISTRATION SUMMARY");
            System.out.println("Student Name: " + studentName);
            System.out.println("Registered Units: " + units);
            System.out.println("Status: " + status);
            
        } catch (Exception e) {
            System.out.println("Error: Please enter a valid number for units!");
        }
        
        // Close scanner
        scanner.close();
    }
}