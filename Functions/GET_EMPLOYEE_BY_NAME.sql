CREATE OR REPLACE FUNCTION getEmployeeByName(
    p_Employee_Name VARCHAR(255)
)
RETURNS TABLE (
    Employee_ID INT,
    Employee_Name VARCHAR(255),
    Employee_Phone VARCHAR(15),
    Employee_Email VARCHAR(255)
) AS $$
BEGIN
    RETURN QUERY
    SELECT e.Employee_ID, e.Employee_Name, e.Employee_Phone, e.Employee_Email
    FROM EMPLOYEE e
    WHERE e.Employee_Name = p_Employee_Name;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN;
    WHEN OTHERS THEN
        RAISE;
END;
$$ LANGUAGE plpgsql;


