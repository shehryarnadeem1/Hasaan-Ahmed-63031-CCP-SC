import java.util.ArrayList;
import java.util.Scanner;

/**
 * Student Management System
 * A simple console-based application to manage student records
 */
public class StudentManagementSystem {
    
    // ArrayList to store all students
    private static ArrayList<Student> students = new ArrayList<>();
    private static Scanner scanner = new Scanner(System.in);
    
    /**
     * Main method - entry point of the program
     */
    public static void main(String[] args) {
        System.out.println("=== Welcome to Student Management System ===");
        System.out.println();
        
        // Display menu until user chooses to exit
        boolean running = true;
        while (running) {
            showMenu();
            int choice = getUserChoice();
            
            switch (choice) {
                case 1:
                    addStudent();
                    break;
                case 2:
                    viewAllStudents();
                    break;
                case 3:
                    searchStudentById();
                    break;
                case 4:
                    deleteStudentById();
                    break;
                case 5:
                    System.out.println("Thank you for using Student Management System. Goodbye!");
                    running = false;
                    break;
                default:
                    System.out.println("Invalid choice! Please enter a number between 1 and 5.");
            }
            System.out.println(); // Add blank line for better readability
        }
        
        scanner.close();
    }
    
    /**
     * Display the main menu
     */
    private static void showMenu() {
        System.out.println("--- Main Menu ---");
        System.out.println("1. Add Student");
        System.out.println("2. View All Students");
        System.out.println("3. Search Student by ID");
        System.out.println("4. Delete Student by ID");
        System.out.println("5. Exit");
        System.out.print("Enter your choice: ");
    }
    
    /**
     * Get user's menu choice
     * @return the choice number entered by user
     */
    private static int getUserChoice() {
        try {
            int choice = scanner.nextInt();
            scanner.nextLine(); // Consume the newline character
            return choice;
        } catch (Exception e) {
            scanner.nextLine(); // Clear invalid input
            return -1; // Return invalid choice
        }
    }
    
    /**
     * Add a new student to the system
     * Feature implemented by Hasaan Ahmed
     */
    private static void addStudent() {
        System.out.println("\n--- Add New Student ---");
        
        System.out.print("Enter Student ID: ");
        int id = scanner.nextInt();
        scanner.nextLine(); // Consume newline
        
        // Check if ID already exists
        if (findStudentById(id) != null) {
            System.out.println("Error: Student with ID " + id + " already exists!");
            return;
        }
        
        System.out.print("Enter Student Name: ");
        String name = scanner.nextLine();
        
        System.out.print("Enter Student Age: ");
        int age = scanner.nextInt();
        scanner.nextLine(); // Consume newline
        
        System.out.print("Enter Student Course: ");
        String course = scanner.nextLine();
        
        // Create and add student
        Student student = new Student(id, name, age, course);
        students.add(student);
        
        System.out.println("Student added successfully!");
    }
    
    /**
     * View all students in the system
     * Feature implemented by Hasaan Ahmed
     */
    private static void viewAllStudents() {
        System.out.println("\n--- All Students ---");
        
        if (students.isEmpty()) {
            System.out.println("No students found. The list is empty.");
            return;
        }
        
        // Display header
        System.out.println(String.format("%-10s %-20s %-10s %-20s", 
            "ID", "Name", "Age", "Course"));
        System.out.println("------------------------------------------------------------");
        
        // Display each student
        for (Student student : students) {
            System.out.println(String.format("%-10d %-20s %-10d %-20s",
                student.getId(), student.getName(), student.getAge(), student.getCourse()));
        }
        
        System.out.println("\nTotal students: " + students.size());
    }
    
    /**
     * Search for a student by ID
     */
    private static void searchStudentById() {
        System.out.println("\n--- Search Student by ID ---");
        
        System.out.print("Enter Student ID to search: ");
        int id = scanner.nextInt();
        scanner.nextLine(); // Consume newline
        
        Student student = findStudentById(id);
        
        if (student != null) {
            System.out.println("\nStudent Found:");
            System.out.println("ID: " + student.getId());
            System.out.println("Name: " + student.getName());
            System.out.println("Age: " + student.getAge());
            System.out.println("Course: " + student.getCourse());
        } else {
            System.out.println("Student with ID " + id + " not found!");
        }
    }
    
    /**
     * Delete a student by ID
     * Feature implemented by Hasaan Ahmed
     */
    private static void deleteStudentById() {
        System.out.println("\n--- Delete Student by ID ---");
        
        System.out.print("Enter Student ID to delete: ");
        int id = scanner.nextInt();
        scanner.nextLine(); // Consume newline
        
        Student student = findStudentById(id);
        
        if (student != null) {
            students.remove(student);
            System.out.println("Student with ID " + id + " deleted successfully!");
        } else {
            System.out.println("Student with ID " + id + " not found!");
        }
    }
    
    /**
     * Helper method to find a student by ID
     * @param id the student ID to search for
     * @return the Student object if found, null otherwise
     */
    private static Student findStudentById(int id) {
        for (Student student : students) {
            if (student.getId() == id) {
                return student;
            }
        }
        return null;
    }
}

/**
 * Student class to represent a student entity
 */
class Student {
    // Private fields (encapsulation)
    private int id;
    private String name;
    private int age;
    private String course;
    
    /**
     * Constructor to create a new Student object
     * @param id student ID
     * @param name student name
     * @param age student age
     * @param course student course
     */
    public Student(int id, String name, int age, String course) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.course = course;
    }
    
    // Getter methods (accessors)
    
    /**
     * Get student ID
     * @return student ID
     */
    public int getId() {
        return id;
    }
    
    /**
     * Get student name
     * @return student name
     */
    public String getName() {
        return name;
    }
    
    /**
     * Get student age
     * @return student age
     */
    public int getAge() {
        return age;
    }
    
    /**
     * Get student course
     * @return student course
     */
    public String getCourse() {
        return course;
    }
    
    // Setter methods (mutators) - optional, not used in this simple system
    
    /**
     * Set student name
     * @param name new name
     */
    public void setName(String name) {
        this.name = name;
    }
    
    /**
     * Set student age
     * @param age new age
     */
    public void setAge(int age) {
        this.age = age;
    }
    
    /**
     * Set student course
     * @param course new course
     */
    public void setCourse(String course) {
        this.course = course;
    }
}
