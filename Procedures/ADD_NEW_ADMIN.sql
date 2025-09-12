CREATE OR REPLACE PROCEDURE addNewAdmin(
    p_Admin_ID INT,
    p_Library_ID INT,
    p_Admin_Name VARCHAR(255),
    p_Admin_Email VARCHAR(255),
    p_Admin_Phone VARCHAR(15)
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO ADMIN (Admin_ID, Library_ID, Admin_Name, Admin_Email, Admin_Phone)
    VALUES (p_Admin_ID, p_Library_ID, p_Admin_Name, p_Admin_Email, p_Admin_Phone);
END;
$$;

