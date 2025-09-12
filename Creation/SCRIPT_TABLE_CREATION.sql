-- Tables without Foreign Keys | Does Not Have Dependencies

-- Library Table: Stores the Library's Details
CREATE TABLE LIBRARY (
    Library_ID INT PRIMARY KEY,
    Library_Name VARCHAR(255) NOT NULL,
    Library_Address VARCHAR(255),
    Library_Phone VARCHAR(15)
);


-- Publisher Table: Stores the Publisher's Details of the Library's Books
CREATE TABLE PUBLISHER (
    Publisher_ID INT PRIMARY KEY,
    Publisher_Name VARCHAR(255) NOT NULL,
    Publisher_Phone VARCHAR(15)
);

-- Member Table: Stores the Library's Members Details
CREATE TABLE MEMBER (
    Member_ID INT PRIMARY KEY,
    Member_Name VARCHAR(255) NOT NULL,
    Member_Phone VARCHAR(15),
    Member_Email VARCHAR(255),
    Member_Address VARCHAR(255)
);







-- Tables with Foreign Keys | Has Dependencies


-- Admin Table: Stores Details of the Library Admins
CREATE TABLE ADMIN (
    Admin_ID INT PRIMARY KEY,
    Library_ID INT,
    Admin_Name VARCHAR(255) NOT NULL,
    Admin_Email VARCHAR(255),
    Admin_Phone VARCHAR(15),
    FOREIGN KEY (Library_ID) REFERENCES LIBRARY(Library_ID)
);


-- Employee Table: Stores Details of the Library Employees
CREATE TABLE EMPLOYEE (
    Employee_ID INT PRIMARY KEY,
    Admin_ID INT,
    Employee_Name VARCHAR(255) NOT NULL,
    Employee_Phone VARCHAR(15),
    Employee_Email VARCHAR(255),
    FOREIGN KEY (Admin_ID) REFERENCES ADMIN(Admin_ID)
);

-- Book Table: Stores Details Library's Books 
CREATE TABLE BOOK (
    Book_ID INT PRIMARY KEY,
    Book_Title VARCHAR(255) NOT NULL,
    Book_Category VARCHAR(100),
    Book_Author VARCHAR(255),
    Book_Availability BOOLEAN,
    Book_Log VARCHAR(1000),
    Library_ID INT,
    Publisher_ID INT,
    Employee_ID INT,
    FOREIGN KEY (Library_ID) REFERENCES LIBRARY(Library_ID),
    FOREIGN KEY (Publisher_ID) REFERENCES PUBLISHER(Publisher_ID),
    FOREIGN KEY (Employee_ID) REFERENCES EMPLOYEE (Employee_ID)
);

-- Feedback Table: Stores and Manages the feedbacks received from users
CREATE TABLE FEEDBACK (
    Feedback_ID INT PRIMARY KEY,
    Sender INT,
    Receiver INT,
    Message TEXT,
    FOREIGN KEY (Sender) REFERENCES EMPLOYEE(Employee_ID),
    FOREIGN KEY (Receiver) REFERENCES MEMBER(Member_ID)
);

-- EMPLOYEE_MEMBER_RELATIONSHIP table: This table is created to normalise the FDs
CREATE TABLE EMPLOYEE_MEMBER_RELATIONSHIP (
    Employee_ID INT,
    Member_ID INT,
    FOREIGN KEY (Employee_ID) REFERENCES EMPLOYEE(Employee_ID),
    FOREIGN KEY (Member_ID) REFERENCES MEMBER(Member_ID),
    PRIMARY KEY (Employee_ID, Member_ID)
);