CREATE OR REPLACE FUNCTION getLibraryByName(
    p_Library_Name VARCHAR(255)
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
    WHERE l.Library_Name = p_Library_Name;

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN;
    WHEN OTHERS THEN
        RAISE;

END;
$$ LANGUAGE plpgsql;


