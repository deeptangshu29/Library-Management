CALL addnewmember(
    p_Member_ID := 21,
    p_Member_Name := 'Emily Green',
    p_Member_Phone := '1478938783',
    p_Member_Email := 'green.emily@email.com',
    p_Member_Address := '540, Techtown Road'
);

-- Check if the Member has been added
Select * From Member Where Member_Name = 'Emily Green'