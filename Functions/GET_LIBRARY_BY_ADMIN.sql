CREATE OR REPLACE FUNCTION getLibraryByAdmin(
    p_Admin_ID INT
)
RETURNS TABLE (
    Library_Name VARCHAR(255),
    Library_Address VARCHAR(255),
    Library_Phone VARCHAR(15)
) AS $$

BEGIN
    RETURN QUERY
    SELECT l.Library_Name, l.Library_Address, l.Library_Phone
    FROM LIBRARY l
    JOIN ADMIN a ON l.Library_ID = a.Library_ID
    WHERE a.Admin_ID = p_Admin_ID;

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN;
    WHEN OTHERS THEN
        RAISE;
END;

$$ LANGUAGE plpgsql;

