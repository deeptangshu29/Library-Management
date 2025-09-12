UPDATE BOOK
SET Book_Availability = NOT Book_Availability  -- Toggles the availability of the book
WHERE Book_ID = 1;  -- Specifies which Book's Availability is to toggled


-- Check if the log has been updated successfully
SELECT *
FROM BOOK
WHERE Book_ID = 1;
