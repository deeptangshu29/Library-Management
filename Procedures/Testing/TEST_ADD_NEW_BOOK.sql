CALL addNewBook(
    p_Book_ID := 21,
    p_Book_Title := 'PostgreSQL 11 Administration Cookbook',
    p_Book_Category := 'Database Administration',
    p_Book_Author := 'Simon Riggs & Gianni Ciolli',
    p_Book_Availability := TRUE,
    p_Library_ID := 12,
    p_Publisher_ID := NULL,
    p_Employee_ID :=  12
);

-- Check if the Book has been added 
SELECT * FROM BOOK WHERE book_id = 21;