This Node.js API provides endpoints for managing faculties, schedules, and students. The API supports CRUD operations for faculties, schedules, and students.

Installation
git clone https://github.com/your-repo/faculty-management-api.git
cd faculty-management-api
npm install
npm start (starts server)

API Endpoints
Add Faculty
URL: /addFacultate
Method: POST
Middleware: verificaToken
Description: Adds a new faculty.
Request Body: {
"name": "Faculty Name",
"description": "Description of the faculty"
}

Add Schedule
URL: /addOrar
Method: POST
Description: Adds a new schedule.
Request Body: {
"subject": "Subject Name",
"time": "Time of the class"
}

Add Student
URL: /addStudent
Method: POST
Description: Adds a new student.
Request Body: {
"name": "Student Name",
"email": "student@example.com"
}

Get All Students
URL: /Student
Method: GET
Description: Retrieves all students.

Get All Faculties
URL: /Facultate
Method: GET
Description: Retrieves all faculties.

Get All Schedules
URL: /Orar
Method: GET
Description: Retrieves all schedules.

Delete Faculty By ID
URL: /Facultate/:id
Method: DELETE
Description: Deletes a faculty by ID.
URL Params: id - The ID of the faculty to delete.

Delete Schedule By ID
URL: /Orar/:id
Method: DELETE
Description: Deletes a schedule by ID.
URL Params: id - The ID of the schedule to delete.

Delete Student By ID
URL: /Studenti/:id
Method: DELETE
Description: Deletes a student by ID.
URL Params: id - The ID of the student to delete.

Update Faculty By ID
URL: /Facultate/:id
Method: PUT
Description: Updates a faculty by ID.
URL Params:
id - The ID of the faculty to update.
Request Body: {
"name": "Updated Faculty Name",
"description": "Updated description of the faculty"
}

Update Schedule By Hour
URL: /Orar/:ora
Method: PUT
Description: Updates a schedule by hour.
URL Params: hour - The hour of the schedule to update.
Request Body: {
"room": "Updated room of the class"
}

Update Student By ID
URL: /Student/:id
Method: PUT
Description: Updates a student by ID.
URL Params: id - The ID of the student to update.
Request Body: {
"name": "Updated Student Name",
"email": "updated@example.com"
}
