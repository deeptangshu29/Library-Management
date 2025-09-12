-- Inserting data into LIBRARY table with Library_ID
INSERT INTO LIBRARY (Library_ID, Library_Name, Library_Address, Library_Phone)
VALUES 
(1, 'Central Library', '123 Main St, City', '123-456-7890'),
(2, 'Westside Library', '456 Elm St, City', '456-789-0123'),
(3, 'East End Library', '789 Pine St, City', '789-012-3456'),
(4, 'Northside Library', '101 Oak St, City', '101-112-1314'),
(5, 'Southside Library', '202 Walnut St, City', '202-213-2425'),
(6, 'Downtown Library', '303 Maple St, City', '303-324-3536'),
(7, 'Uptown Library', '404 Cedar St, City', '404-435-4647'),
(8, 'Hilltop Library', '505 Spruce St, City', '505-546-5758'),
(9, 'Riverside Library', '606 Birch St, City', '606-657-6869'),
(10, 'Valley Library', '707 Oakwood St, City', '707-718-7279'),
(11, 'Beachside Library', '808 Palm St, City', '808-819-8280'),
(12, 'Harbor Library', '909 Sea St, City', '909-920-9391'),
(13, 'Mountain View Library', '1010 Ridge St, City', '1010-102-1032'),
(14, 'Lakefront Library', '1111 Water St, City', '1111-112-1133'),
(15, 'Forest Library', '1212 Elmwood St, City', '1212-122-1234'),
(16, 'Meadow Library', '1313 Grass St, City', '1313-132-1335'),
(17, 'Parkside Library', '1414 Flower St, City', '1414-142-1436'),
(18, 'Skyscraper Library', '1515 High St, City', '1515-152-1537'),
(19, 'Seaside Library', '1616 Sand St, City', '1616-162-1638'),
(20, 'Town Center Library', '1717 Market St, City', '1717-172-1739');

-- Inserting data into PUBLISHER table with Publisher_ID
INSERT INTO PUBLISHER (Publisher_ID, Publisher_Name, Publisher_Phone)
VALUES 
(1, 'Penguin Books', '111-222-3333'),
(2, 'HarperCollins', '444-555-6666'),
(3, 'Random House', '777-888-9999'),
(4, 'Oxford University Press', '111-222-4444'),
(5, 'Cambridge University Press', '555-666-7777'),
(6, 'Macmillan Publishers', '888-999-0000'),
(7, 'Scholastic Corporation', '111-222-5555'),
(8, 'Hachette Livre', '222-333-4444'),
(9, 'Pearson Education', '333-444-5555'),
(10, 'Bloomsbury Publishing', '444-555-6666'),
(11, 'Simon & Schuster', '555-666-7777'),
(12, 'Wiley', '666-777-8888'),
(13, 'Elsevier', '777-888-9999'),
(14, 'Puffin Books', '888-999-0000'),
(15, 'Houghton Mifflin Harcourt', '111-222-3333'),
(16, 'Peachpit Press', '222-333-4444'),
(17, 'Bantam Books', '333-444-5555'),
(18, 'Doubleday', '444-555-6666'),
(19, 'G.P. Putnam''s Sons', '555-666-7777'),
(20, 'Knopf Doubleday Publishing Group', '666-777-8888');

-- Inserting data into MEMBER table with Member_ID
INSERT INTO MEMBER (Member_ID, Member_Name, Member_Phone, Member_Email, Member_Address)
VALUES 
(1, 'John Doe', '111-111-1111', 'john.doe@email.com', '789 Maple St, City'),
(2, 'Jane Smith', '222-222-2222', 'jane.smith@email.com', '101 Oak St, City'),
(3, 'Robert Johnson', '333-333-3333', 'robert.johnson@email.com', '202 Pine St, City'),
(4, 'Mary Williams', '444-444-4444', 'mary.williams@email.com', '303 Elm St, City'),
(5, 'James Brown', '555-555-5555', 'james.brown@email.com', '404 Cedar St, City'),
(6, 'Patricia Davis', '666-666-6666', 'patricia.davis@email.com', '505 Spruce St, City'),
(7, 'Michael Wilson', '777-777-7777', 'michael.wilson@email.com', '606 Birch St, City'),
(8, 'Elizabeth Jones', '888-888-8888', 'elizabeth.jones@email.com', '707 Oakwood St, City'),
(9, 'William Miller', '999-999-9999', 'william.miller@email.com', '808 Palm St, City'),
(10, 'Barbara Davis', '101-101-1010', 'barbara.davis@email.com', '909 Sea St, City'),
(11, 'David Garcia', '202-202-2020', 'david.garcia@email.com', '1010 Ridge St, City'),
(12, 'Linda Smith', '303-303-3030', 'linda.smith@email.com', '1111 Water St, City'),
(13, 'Richard Brown', '404-404-4040', 'richard.brown@email.com', '1212 Elmwood St, City'),
(14, 'Jennifer Wilson', '505-505-5050', 'jennifer.wilson@email.com', '1313 Grass St, City'),
(15, 'Thomas Jones', '606-606-6060', 'thomas.jones@email.com', '1414 Flower St, City'),
(16, 'Patricia Johnson', '707-707-7070', 'patricia.johnson@email.com', '1515 High St, City'),
(17, 'Charles Taylor', '808-808-8080', 'charles.taylor@email.com', '1616 Sand St, City'),
(18, 'Nancy Davis', '909-909-9090', 'nancy.davis@email.com', '1717 Market St, City'),
(19, 'Karen Miller', '1010-1010-1010', 'karen.miller@email.com', '1818 Vine St, City'),
(20, 'Paul Garcia', '1111-1111-1111', 'paul.garcia@email.com', '1919 Pine St, City');

-- Inserting data into ADMIN table with Admin_ID and Library_ID
INSERT INTO ADMIN (Admin_ID, Library_ID, Admin_Name, Admin_Email, Admin_Phone)
VALUES 
(1, 1, 'Emily Anderson', 'emilyanderson@email.com', '333-333-3333'),
(2, 2, 'Daniel Clark', 'danielclark@email.com', '444-444-4444'),
(3, 3, 'Sarah Walker', 'sarahwalker@email.com', '555-555-5555'),
(4, 4, 'Joseph White', 'josephwhite@email.com', '666-666-6666'),
(5, 5, 'Amanda Hall', 'amandahall@email.com', '777-777-7777'),
(6, 6, 'Matthew Green', 'matthewgreen@email.com', '888-888-8888'),
(7, 7, 'Olivia Hill', 'oliviahill@email.com', '999-999-9999'),
(8, 8, 'Ethan Brown', 'ethanbrown@email.com', '101-101-1010'),
(9, 9, 'Sophia King', 'sophiaking@email.com', '202-202-2020'),
(10, 10, 'Henry Baker', 'henrybaker@email.com', '303-303-3030'),
(11, 11, 'Grace Evans', 'graceevans@email.com', '404-404-4040'),
(12, 12, 'Samuel Lewis', 'samuellewis@email.com', '505-505-5050'),
(13, 13, 'Emma Carter', 'emmacarter@email.com', '606-606-6060'),
(14, 14, 'John Harris', 'johnharris@email.com', '707-707-7070'),
(15, 15, 'Sophia Hughes', 'sophiahughes@email.com', '808-808-8080'),
(16, 16, 'Lucas Scott', 'lucasscott@email.com', '909-909-9090'),
(17, 17, 'Anna Allen', 'annaallen@email.com', '1010-1010-1010'),
(18, 18, 'Benjamin Wright', 'benjaminwright@email.com', '1111-1111-1111'),
(19, 19, 'Grace Davis', 'gracedavis@email.com', '1212-1212-1212'),
(20, 20, 'Daniel Perez', 'danielperez@email.com', '1313-1313-1313');


-- Inserting data into EMPLOYEE table with Employee_ID and Admin_ID
INSERT INTO EMPLOYEE (Employee_ID, Admin_ID, Employee_Name, Employee_Phone, Employee_Email)
VALUES 
(1, 1, 'Alex Johnson', '555-555-5555', 'alex.johnson@email.com'),
(2, 2, 'Sarah Williams', '666-666-6666', 'sarah.williams@email.com'),
(3, 3, 'Michael Brown', '777-777-7777', 'michael.brown@email.com'),
(4, 4, 'Jessica Smith', '888-888-8888', 'jessica.smith@email.com'),
(5, 5, 'William Davis', '999-999-9999', 'william.davis@email.com'),
(6, 6, 'Emily Wilson', '1010-1010-1010', 'emily.wilson@email.com'),
(7, 7, 'Daniel Garcia', '2020-2020-2020', 'daniel.garcia@email.com'),
(8, 8, 'Laura Taylor', '3030-3030-3030', 'laura.taylor@email.com'),
(9, 9, 'Andrew Johnson', '4040-4040-4040', 'andrew.johnson@email.com'),
(10, 10, 'Jessica Garcia', '5050-5050-5050', 'jessica.garcia@email.com'),
(11, 11, 'Christopher Brown', '6060-6060-6060', 'christopher.brown@email.com'),
(12, 12, 'Amanda Smith', '7070-7070-7070', 'amanda.smith@email.com'),
(13, 13, 'Jason Wilson', '8080-8080-8080', 'jason.wilson@email.com'),
(14, 14, 'Sarah Johnson', '9090-9090-9090', 'sarah.johnson@email.com'),
(15, 15, 'Eric Davis', '1011-1011-1011', 'eric.davis@email.com'),
(16, 16, 'Lauren Garcia', '1111-1111-1111', 'lauren.garcia@email.com'),
(17, 17, 'Ryan Smith', '1212-1212-1212', 'ryan.smith@email.com'),
(18, 18, 'Anna Johnson', '1313-1313-1313', 'anna.johnson@email.com'),
(19, 19, 'Kevin Brown', '1414-1414-1414', 'kevin.brown@email.com'),
(20, 20, 'Rachel Garcia', '1515-1515-1515', 'rachel.garcia@email.com');

-- Inserting data into BOOK table with Book_ID, Library_ID, and Publisher_ID
INSERT INTO BOOK (Book_ID, Book_Title, Book_Category, Book_Author, Book_Availability, Library_ID, Publisher_ID)
VALUES 
(1, 'The Great Gatsby', 'Classic', 'F. Scott Fitzgerald', TRUE, 1, 1),
(2, 'To Kill a Mockingbird', 'Fiction', 'Harper Lee', TRUE, 2, 2),
(3, '1984', 'Dystopian', 'George Orwell', TRUE, 3, 3),
(4, 'Pride and Prejudice', 'Romance', 'Jane Austen', TRUE, 4, 4),
(5, 'The Catcher in the Rye', 'Coming-of-age', 'J.D. Salinger', TRUE, 5, 5),
(6, 'The Hobbit', 'Fantasy', 'J.R.R. Tolkien', TRUE, 6, 6),
(7, 'The Da Vinci Code', 'Thriller', 'Dan Brown', TRUE, 7, 7),
(8, 'The Hunger Games', 'Young Adult', 'Suzanne Collins', TRUE, 8, 8),
(9, 'The Alchemist', 'Philosophical fiction', 'Paulo Coelho', TRUE, 9, 9),
(10, 'The Girl with the Dragon Tattoo', 'Mystery', 'Stieg Larsson', TRUE, 10, 10),
(11, 'Moby-Dick', 'Adventure', 'Herman Melville', TRUE, 11, 11),
(12, 'Brave New World', 'Science Fiction', 'Aldous Huxley', TRUE, 12, 12),
(13, 'The Road', 'Post-apocalyptic', 'Cormac McCarthy', TRUE, 13, 13),
(14, 'Gone with the Wind', 'Historical fiction', 'Margaret Mitchell', TRUE, 14, 14),
(15, 'The Kite Runner', 'Drama', 'Khaled Hosseini', TRUE, 15, 15),
(16, 'A Tale of Two Cities', 'Historical fiction', 'Charles Dickens', TRUE, 16, 16),
(17, 'The Shining', 'Horror', 'Stephen King', TRUE, 17, 17),
(18, 'Wuthering Heights', 'Gothic fiction', 'Emily Brontë', TRUE, 18, 18),
(19, 'The Picture of Dorian Gray', 'Gothic', 'Oscar Wilde', TRUE, 19, 19),
(20, 'The Secret Garden', 'Children''s literature', 'Frances Hodgson Burnett', TRUE, 20, 20);

-- Inserting data into FEEDBACK table with Feedback_ID, Sender, and Receiver
INSERT INTO FEEDBACK (Feedback_ID, Sender, Receiver, Message)
VALUES 
(1, 1, 1, 'Great service!'),
(2, 2, 2, 'Love the book selection.'),
(3, 3, 3, 'Staff is very helpful.'),
(4, 4, 4, 'Clean and well-organized.'),
(5, 5, 5, 'Love the quiet study areas.'),
(6, 6, 6, 'Excellent children''s section.'),
(7, 7, 7, 'Good variety of magazines.'),
(8, 8, 8, 'Easy to find what I need.'),
(9, 9, 9, 'Online catalog is very useful.'),
(10, 10, 10, 'Friendly and knowledgeable staff.'),
(11, 11, 11, 'Love the events and workshops.'),
(12, 12, 12, 'Convenient location.'),
(13, 13, 13, 'Good place to study.'),
(14, 14, 14, 'Nice outdoor reading area.'),
(15, 15, 15, 'Great place for kids.'),
(16, 16, 16, 'Love the coffee shop.'),
(17, 17, 17, 'Good selection of e-books.'),
(18, 18, 18, 'Clean and modern facilities.'),
(19, 19, 19, 'Easy checkout process.'),
(20, 20, 20, 'Love the community programs.');

-- Inserting data into EMPLOYEE_MEMBER_RELATIONSHIP table with Employee_ID and Member_ID
INSERT INTO EMPLOYEE_MEMBER_RELATIONSHIP (Employee_ID, Member_ID)
VALUES 
(1, 1),
(2, 2),
(3, 3),
(4, 4),
(5, 5),
(6, 6),
(7, 7),
(8, 8),
(9, 9),
(10, 10),
(11, 11),
(12, 12),
(13, 13),
(14, 14),
(15, 15),
(16, 16),
(17, 17),
(18, 18),
(19, 19),
(20, 20);
