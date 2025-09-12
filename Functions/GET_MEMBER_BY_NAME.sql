CREATE OR REPLACE FUNCTION getMemberByName(
    p_Member_Name VARCHAR(255)
)
RETURNS TABLE (
    Member_ID INT,
    Member_Phone VARCHAR(15),
    Member_Email VARCHAR(255),
    Member_Address VARCHAR(255)
) AS $$
BEGIN
    RETURN QUERY
    SELECT m.Member_ID, m.Member_Phone, m.Member_Email, m.Member_Address
    FROM MEMBER m
    WHERE m.Member_Name = p_Member_Name;

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN;
    WHEN OTHERS THEN
        RAISE;

END;
$$ LANGUAGE plpgsql;


