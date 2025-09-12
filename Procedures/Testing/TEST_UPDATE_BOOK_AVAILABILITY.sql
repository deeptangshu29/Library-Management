CALL updateBookAvailability(
    21,
    FALSE
);

-- Check if the Book Availabilty has been updated
Select * From BOOK Where Book_ID = 21