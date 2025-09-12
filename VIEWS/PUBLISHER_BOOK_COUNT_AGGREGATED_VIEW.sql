-- Publisher & Book Count Aggregated View


CREATE OR REPLACE VIEW Publisher_Book_Count_View AS
SELECT p.Publisher_Name, COUNT(b.Book_ID) AS Book_Count
FROM PUBLISHER p
LEFT JOIN BOOK b ON p.Publisher_ID = b.Publisher_ID
GROUP BY p.Publisher_Name;


