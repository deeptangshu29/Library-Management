const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = 3000;

// Database connection
const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'postgres',
    password: '1234',
    port: 5432,
});

app.use(express.urlencoded({ extended: true }));

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Handle form submission
app.get('/getEmployeeInfo', async (req, res) => {
    const adminId = req.query.adminId;

    try {
        // Call the getEmployeeByAdmin function
        const { rows } = await pool.query('SELECT * FROM getEmployeeByAdmin($1)', [adminId]);

        if (rows.length === 0) {
            res.send('<h2>No Employee found for the given Admin ID.</h2>');
            return;
        }

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';
        html += '<h2>Employee Info</h2>';
        html += '<table  cellspacing="40">';
        html += '<thead>';
        html += '<tr><th>ID</th><th>Name</th><th>Phone</th><th>Email</th></tr>';
        html += '</thead>';
        html += '<tbody>';

        rows.forEach(row => {
            html += `<tr>
                <td>${row.employee_id}</td>
                <td>${row.employee_name}</td>
                <td>${row.employee_phone}</td>
                <td>${row.employee_email}</td>
            </tr>`;
        });

        html += '</tbody>';
        html += '</table>';
        html += '<div class="btn-container">';
        html += '<button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).send('<h2>Error fetching data from database.</h2>');
    }
});


// Handle form submission for Book Availability
app.get('/getBookAvailability', async (req, res) => {
    const bookTitle = req.query.bookTitle;

    try {
        const { rows } = await pool.query('SELECT * FROM getBookAvailabilityByTitle($1)', [bookTitle]);

        if (rows.length === 0) {
            res.send('<h2>No Book found with the given title.</h2>');
            return;
        }

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';
        html += '<h2>Book Availability</h2>';
        html += '<ul>';
        rows.forEach(row => {
            html += `<li> Availability: ${row.book_availability ? 'Available' : 'Not Available'}</li>`;
        });
        html += '</ul>';
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).send('<h2>Error fetching data from database.</h2>');
    }
});

// Handle form submission for Employee Info by Name
app.get('/getEmployeeByName', async (req, res) => {
    const employeeName = req.query.employeeName;

    try {
        const { rows } = await pool.query('SELECT * FROM getEmployeeByName($1)', [employeeName]);

        if (rows.length === 0) {
            res.send('<h2>No Employee found with the given name.</h2>');
            return;
        }

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';
        html += '<h2>Employee Info</h2>';
        html += '<table  cellspacing="30">';
        html += '<thead>';
        html += '<tr><th>ID</th><th>Name</th><th>Phone</th><th>Email</th></tr>';
        html += '</thead>';
        html += '<tbody>';

        rows.forEach(row => {
            html += `<tr>
            <td>${row.employee_id}</td>
            <td>${row.employee_name}</td>
            <td>${row.employee_phone}</td>
            <td>${row.employee_email}</td>
            </tr>`;
        });

        html += '</tbody>';
        html += '</table>';
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).send('<h2>Error fetching data from database.</h2>');
    }
});

// Handle form submission for Library by Admin
app.get('/getLibraryByAdmin', async (req, res) => {
    const adminId = req.query.adminIdForLibrary; // changed the parameter name to match the form field

    try {
        const { rows } = await pool.query('SELECT * FROM getLibraryByAdmin($1)', [adminId]);

        if (rows.length === 0) {
            res.send('<h2>No Library found for the given Admin ID.</h2>');
            return;
        }

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';
        html += '<h2>Library Info</h2>';
        html += '<table  cellspacing="30">';
        html += '<thead>';
        html += '<tr><th>Name</th><th>Address</th><th>Phone</th></tr>';
        html += '</thead>';
        html += '<tbody>';

        rows.forEach(row => {
            html += `<tr>
            <td>${row.library_name}</td>
            <td>${row.library_address}</td>
            <td>${row.library_phone}</td>
            </tr>`;
        });

        html += '</tbody>';
        html += '</table>';
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).send('<h2>Error fetching data from database.</h2>');
    }
});

// Handle form submission for Library by Name
app.get('/getLibraryByName', async (req, res) => {
    const libraryName = req.query.libraryName;

    try {
        const { rows } = await pool.query('SELECT * FROM getLibraryByName($1)', [libraryName]);

        if (rows.length === 0) {
            res.send('<h2>No Library found for the given Name.</h2>');
            return;
        }

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';

        html += '<h2>Library Info</h2>';
        html += '<table  cellspacing="30">';
        html += '<thead>';
        html += '<tr><th>Name</th><th>Address</th><th>Phone</th></tr>';
        html += '</thead>';
        html += '<tbody>';

        rows.forEach(row => {
            html += `<tr>
            <td>${row.library_name}</td>
            <td>${row.library_address}</td>
            <td>${row.library_phone}</td>
            </tr>`;
        });

        html += '</tbody>';
        html += '</table>';
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).send('<h2>Error fetching data from database.</h2>');
    }
});

// Handle form submission for Member by Name
app.get('/getMemberByName', async (req, res) => {
    const memberName = req.query.memberName;

    try {
        const { rows } = await pool.query('SELECT * FROM getMemberByName($1)', [memberName]);

        if (rows.length === 0) {
            res.send('<h2>No Member found for the given Name.</h2>');
            return;
        }

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';

        html += '<h2>Member Info</h2>';
        html += '<table  cellspacing="30">';
        html += '<thead>';
        html += '<tr><th>ID</th><th>Phone</th><th>Email</th><th>Address</th></tr>';
        html += '</thead>';
        html += '<tbody>';

        rows.forEach(row => {
            html += `<tr>
            <td>${row.member_id}</td>
            <td>${row.member_phone}</td>
            <td>${row.member_email}</td>
            <td>${row.member_address}</td>
            </tr>`;
        });

        html += '</tbody>';
        html += '</table>';
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing query', error);
        res.status(500).send('<h2>Error fetching data from database.</h2>');
    }
});

// PROCEDURES

app.post('/addNewAdmin', async (req, res) => {
    const { adminId, libraryId, adminName, adminEmail, adminPhone } = req.body;

    try {
        await pool.query('CALL addNewAdmin($1, $2, $3, $4, $5)', [adminId, libraryId, adminName, adminEmail, adminPhone]);

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';

        html += '<h2>New Admin Added Successfully</h2>';
        html += `<p>Admin ID: ${adminId}</p>`;
        html += `<p>Library ID: ${libraryId}</p>`;
        html += `<p>Admin Name: ${adminName}</p>`;
        html += `<p>Admin Email: ${adminEmail}</p>`;
        html += `<p>Admin Phone: ${adminPhone}</p>`;
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing procedure', error);
        res.status(500).send('<h2>Error adding new admin.</h2>');
    }
});


app.post('/addNewBook', async (req, res) => {
    const { bookId, bookTitle, bookCategory, bookAuthor, bookAvailability, libraryId, publisherId, employeeId } = req.body;

    try {
        await pool.query('CALL addNewBook($1, $2, $3, $4, $5, $6, $7, $8)', [bookId, bookTitle, bookCategory, bookAuthor, bookAvailability, libraryId, publisherId, employeeId]);

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';

        html += '<h2>New Book Added Successfully</h2>';
        html += `<p>Book ID: ${bookId}</p>`;
        html += `<p>Book Title: ${bookTitle}</p>`;
        html += `<p>Book Category: ${bookCategory}</p>`;
        html += `<p>Book Author: ${bookAuthor}</p>`;
        html += `<p>Book Availability: ${bookAvailability}</p>`;
        html += `<p>Library ID: ${libraryId}</p>`;
        html += `<p>Publisher ID: ${publisherId}</p>`;
        html += `<p>Employee ID: ${employeeId}</p>`;
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing procedure', error);
        res.status(500).send('<h2>Error adding new book.</h2>');
    }
});


app.post('/addNewEmployee', async (req, res) => {
    const { employeeId, adminId, employeeName, employeePhone, employeeEmail } = req.body;

    try {
        await pool.query('CALL addNewEmployee($1, $2, $3, $4, $5)', [employeeId, adminId, employeeName, employeePhone, employeeEmail]);

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';

        html += '<h2>New Employee Added Successfully</h2>';
        html += `<p>Employee ID: ${employeeId}</p>`;
        html += `<p>Admin ID: ${adminId}</p>`;
        html += `<p>Employee Name: ${employeeName}</p>`;
        html += `<p>Employee Phone: ${employeePhone}</p>`;
        html += `<p>Employee Email: ${employeeEmail}</p>`;
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing procedure', error);
        res.status(500).send('<h2>Error adding new employee.</h2>');
    }
});


app.post('/addNewMember', async (req, res) => {
    const { memberId, memberName, memberPhone, memberEmail, memberAddress } = req.body;

    try {
        await pool.query('CALL addNewMember($1, $2, $3, $4, $5)', [memberId, memberName, memberPhone, memberEmail, memberAddress]);

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';

        html += '<h2>New Member Added Successfully</h2>';
        html += `<p>Member ID: ${memberId}</p>`;
        html += `<p>Member Name: ${memberName}</p>`;
        html += `<p>Member Phone: ${memberPhone}</p>`;
        html += `<p>Member Email: ${memberEmail}</p>`;
        html += `<p>Member Address: ${memberAddress}</p>`;
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error executing procedure', error);
        res.status(500).send('<h2>Error adding new member.</h2>');
    }
});

// Handle form submission for Update Book Availability
app.post('/updateBookAvailability', async (req, res) => {
    const { bookId, bookAvailability } = req.body;

    try {
        await pool.query('CALL updateBookAvailability($1, $2)', [bookId, bookAvailability]);

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';

        html += '<h2>Book Availability Updated Successfully</h2>';
        html += `<p>Book ID: ${bookId}</p>`;
        html += `<p>New Availability: ${bookAvailability === 'true' ? 'Available' : 'Not Available'}</p>`;
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error updating book availability', error);
        res.status(500).send('<h2>Error updating book availability.</h2>');
    }
});

// Handle form submission for toggling book availability
app.post('/toggleBookAvailability', async (req, res) => {
    const { bookId } = req.body;

    try {
        // Toggle book availability in the database
        await pool.query(
            'UPDATE BOOK SET Book_Availability = NOT Book_Availability WHERE Book_ID = $1',
            [bookId]
        );

        // Fetch updated book details
        const { rows } = await pool.query('SELECT * FROM BOOK WHERE Book_ID = $1', [bookId]);
        const updatedBook = rows[0];

        let html = '<head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>Results - Library Management System</title><style>@import url(\'https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap\');* {margin: 0 auto;padding: 0;box-sizing: border-box;} body {background-color: #f4f4f4;font-family: \"Poppins\", sans-serif;font-style: normal;}.container {max-width: 800px;margin: 20px auto;padding: 20px;background-color: #fff;border-radius: 8px;box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);}.btn-container {display: flex;justify-content: center;gap: 10px;margin-bottom: 20px;}.btn-container button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;}.btn-container button:hover {background-color: #0056b3;}h1,h2 {margin-bottom: 10px;color: #333;}h2{font-size: 20px;font-weight: bolder;}button {padding: 10px 20px;background-color: #007bff;color: #fff;border: none;border-radius: 4px;cursor: pointer;align-items: center;}button:hover {background-color: #0056b3;}</style></head>';
        html += '<body>'
        html += '<div class="container">';

        html += '<h2>Book Availability Toggled Successfully</h2>';
        html += `<p>Book ID: ${bookId}</p>`;
        html += `<p>Availability: ${updatedBook.book_availability ? 'Available' : 'Not Available'}</p>`;
        html += '<br><button onclick="window.location.href=\'/\'">Back</button>';
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error toggling book availability:', error);
        res.status(500).send('<h2>Error toggling book availability.</h2>');
    }
});


// Handle form submission for viewing tables
app.post('/viewTable', async (req, res) => {
    const { tableName } = req.body;

    try {
        // Fetch data from the specified view
        const { rows } = await pool.query(`SELECT * FROM ${tableName}`);

        // Generate HTML for displaying the table
        let html = `
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Results - Library Management System</title>
            <style>
                body {
                    background-color: #f4f4f4;
                    font-family: "Poppins", sans-serif;
                }

                .container {
                    max-width: 100%;
                    margin: 0 auto;
                    padding: 10px;
                    background-color: #fff;
                    border-radius: 8px;
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    border: 1px solid #ccc;
                    padding: 8px;
                    text-align: left;
                }

                th {
                    background-color: #f2f2f2;
                }

                tr:nth-child(even) {
                    background-color: #f9f9f9;
                }

                button {
                    display: block;
                    margin: 20px auto;
                    padding: 10px 20px;
                    background-color: #007bff;
                    color: #fff;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                }

                button:hover {
                    background-color: #0056b3;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h2>${tableName}</h2>
                <table>
                    <thead>
                        <tr>
        `;

        // Table headers
        for (const key in rows[0]) {
            html += `<th>${key}</th>`;
        }

        html += `
                        </tr>
                    </thead>
                    <tbody>
        `;

        // Table rows
        rows.forEach(row => {
            html += '<tr>';
            for (const key in row) {
                html += `<td>${row[key]}</td>`;
            }
            html += '</tr>';
        });

        html += `
                    </tbody>
                </table>
                <button onclick="window.location.href='/'">Back</button>
            </div>
        </body>
        `;
        html += '</div>';
        html += '</div>';
        html += '</body>';

        res.send(html);

    } catch (error) {
        console.error('Error fetching table:', error);
        res.status(500).send('<h2>Error fetching table.</h2>');
    }
});






app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
