-- Book and Library Joined View

CREATE OR REPLACE VIEW Book_Library_View AS
SELECT b.Book_ID, b.Book_Title, b.Book_Category, b.Book_Author, b.Book_Availability,
       l.Library_ID AS Library_ID, l.Library_Name, l.Library_Address, l.Library_Phone
FROM BOOK b
JOIN LIBRARY l ON b.Library_ID = l.Library_ID;


    