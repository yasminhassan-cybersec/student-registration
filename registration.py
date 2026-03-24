def main():

    print("STUDENT REGISTRATION STATUS CHECKER")
    
    # Get student name
    student_name = input("Enter student name: ")
    
    # Get number of registered units
    # Using try-except to handle invalid input
    try:
        units = int(input("Enter number of registered units: "))
        
        # Check registration status based on units
        if units > 7:
            status = "Overload - Approval Required"
        else:
            status = "Registration Accepted"
        
        print("REGISTRATION SUMMARY")
        print(f"Student Name: {student_name}")
        print(f"Registered Units: {units}")
        print(f"Status: {status}")
        
    except ValueError:
        print("Error: Please enter a valid number for units!")

# Run the program
if __name__ == "__main__":
    main()