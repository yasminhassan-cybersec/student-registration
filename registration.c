#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_NAME_LENGTH 100

int main() {
    char studentName[MAX_NAME_LENGTH];
    int units;
    char status[50];
    
    printf("STUDENT REGISTRATION STATUS CHECKER");
    
    // Get student name
    printf("Enter student name: ");
    fgets(studentName, MAX_NAME_LENGTH, stdin);
    // Remove newline character from the end
    studentName[strcspn(studentName, "\n")] = 0;
    
    // Get number of registered units
    printf("Enter number of registered units: ");
    if (scanf("%d", &units) == 1) {
        // Check registration status based on units
        if (units > 7) {
            strcpy(status, "Overload - Approval Required");
        } else {
            strcpy(status, "Registration Accepted");
        }
        
        // Display clear final summary;
        printf("REGISTRATION SUMMARY\n");
        printf("Student Name: %s\n", studentName);
        printf("Registered Units: %d\n", units);
        printf("Status: %s\n", status);
    } else {
        printf("\nError: Please enter a valid number for units!");
    }
    
    return 0;
}