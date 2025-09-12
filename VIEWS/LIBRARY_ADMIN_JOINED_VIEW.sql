-- LIBRARY + ADMIN JOINED VIEW

CREATE OR REPLACE VIEW Library_Admin_View AS
SELECT l.*, a.Admin_Name, a.Admin_Email, a.Admin_Phone
FROM LIBRARY l
JOIN ADMIN a ON l.Library_ID = a.Library_ID;

