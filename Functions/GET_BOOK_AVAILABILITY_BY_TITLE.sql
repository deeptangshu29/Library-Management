CREATE OR REPLACE FUNCTION getBookAvailabilityByTitle(
    p_Book_Title VARCHAR(255)
)

RETURNS TABLE (
    Book_Availability BOOLEAN
) AS $$
BEGIN
    RETURN QUERY
    SELECT b.Book_Availability
    FROM BOOK b
    WHERE b.Book_Title = p_Book_Title;

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN;
    WHEN OTHERS THEN
        RAISE;

END;
$$ LANGUAGE plpgsql;


