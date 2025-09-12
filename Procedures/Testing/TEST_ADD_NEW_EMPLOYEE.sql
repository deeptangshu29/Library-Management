CALL addNewEmployee(
    p_Employee_ID := 21,
    p_Admin_ID := 6,
    p_Employee_Name := 'John Hill',
    p_Employee_Phone := '8672136874',
    p_Employee_Email := 'john.went.up.the.hill@email.com'
);

-- Check if the Employee has been added
SELECT * FROM EMPLOYEE WHERE employee_id = 21;