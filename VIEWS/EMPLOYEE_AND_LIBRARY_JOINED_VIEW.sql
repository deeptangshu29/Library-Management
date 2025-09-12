-- Employee and Library Joined View

CREATE OR REPLACE VIEW Employee_Admin_View AS
SELECT e.Employee_ID, e.Employee_Name, e.Employee_Phone, e.Employee_Email,
       a.Admin_ID AS Admin_ID, a.Admin_Name, a.Admin_Email, a.Admin_Phone
FROM EMPLOYEE e
JOIN ADMIN a ON e.Admin_ID = a.Admin_ID;

