CREATE OR REPLACE PROCEDURE addNewEmployee(
    p_Employee_ID INT,
    p_Admin_ID INT,
    p_Employee_Name VARCHAR(255),
    p_Employee_Phone VARCHAR(15),
    p_Employee_Email VARCHAR(255)
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO EMPLOYEE (Employee_ID, Admin_ID, Employee_Name, Employee_Phone, Employee_Email)
    VALUES (p_Employee_ID, p_Admin_ID, p_Employee_Name, p_Employee_Phone, p_Employee_Email);
END;
$$;


