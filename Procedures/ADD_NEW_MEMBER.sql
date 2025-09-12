CREATE OR REPLACE PROCEDURE addNewMember(
    p_Member_ID INT,
    p_Member_Name VARCHAR(255),
    p_Member_Phone VARCHAR(15),
    p_Member_Email VARCHAR(255),
    p_Member_Address VARCHAR(255)
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO MEMBER (Member_ID, Member_Name, Member_Phone, Member_Email, Member_Address)
    VALUES (p_Member_ID, p_Member_Name, p_Member_Phone, p_Member_Email, p_Member_Address);
END;
$$;


