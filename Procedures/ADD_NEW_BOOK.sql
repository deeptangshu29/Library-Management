CREATE OR REPLACE PROCEDURE addNewBook(
    p_Book_ID INT,
    p_Book_Title VARCHAR(255),
    p_Book_Category VARCHAR(100),
    p_Book_Author VARCHAR(255),
    p_Book_Availability BOOLEAN,
    p_Library_ID INT,
    p_Publisher_ID INT,
    p_Employee_ID INT
)
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO BOOK (Book_ID, Book_Title, Book_Category, Book_Author, Book_Availability, Library_ID, Publisher_ID, Employee_ID)
    VALUES (p_Book_ID, p_Book_Title, p_Book_Category, p_Book_Author, p_Book_Availability, p_Library_ID, p_Publisher_ID, p_Employee_ID);
END;
$$;

