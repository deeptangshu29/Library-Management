CREATE OR REPLACE PROCEDURE updateBookAvailability(
    p_Book_ID INT,
    p_Book_Availability BOOLEAN
)
LANGUAGE plpgsql
AS $$
BEGIN
    UPDATE BOOK
    SET Book_Availability = p_Book_Availability
    WHERE Book_ID = p_Book_ID;
END;
$$;

