CALL addNewAdmin(
	p_Admin_ID := 21,
    p_Library_ID := 10,               
    p_Admin_Name := 'E. F. Codd',     
    p_Admin_Email := 'codd@example.com',  
    p_Admin_Phone := '5465893489' 
);


-- Check if the Admin is added 
SELECT * FROM ADMIN WHERE Admin_Name = 'E. F. Codd';
