/* ICS 321 Chapter 7: tutor data */
var WIDGET_NOTE={
"ch7_lossy": "Doctor (DoctorID, FloorNumber, PhoneNumber) with D1 and D2 on floor 2, split over FloorNumber; the join gives 4 rows, 2 false.",
"ch7_start": "Booking; a button renames passenger 222 in one of three rows, so the table shows two names for one number.",
"ch7_repeat": "Booking with the repeated pairs (222, Elvira Yin) and (First, 1), three times each.",
"ch7_depends": "Tests arrows: PassengerNumber to PassengerName holds, FareClass to BoardingZoneNumber holds, BoardingZoneNumber to FareClass fails because zone 3 has Economy and Business.",
"ch7_prove": "PassengerName to PassengerNumber holds in five rows and is broken by a second Mary Hutcher, number 910.",
"ch7_two": "The pair (PassengerNumber, FlightCode) decides FareClass; neither column alone does.",
"ch7_cause": "PassengerNumber repeats, so the name is copied; the pair is unique, so the fare class is written once.",
"ch7_qdep": "Table Show: ShowID (key), FilmTitle, HallNumber, DirectorName.",
"ch7_candidate": "Course, six rows; choose columns and see whether they are unique and minimal.",
"ch7_findkeys": "Employee; follow the arrows from chosen columns. Three candidate keys: EmployeeID, (LicenseNumber, State), (LicenseNumber, PostalCode).",
"ch7_nonkey": "Candidate keys marked over Course (DepartmentChair is non-key) and Employee (Name is non-key).",
"ch7_qkeys": "Table Meeting: MeetingID, RoomCode, StartTime, ManagerID.",
"ch7_first": "Passenger with key PassengerNumber.",
"ch7_second": "Booking loses PassengerName to a new table Passenger; second normal form.",
"ch7_third": "Booking loses BoardingZoneNumber to a new table Fare; third normal form.",
"ch7_formal": "Course judged arrow by arrow; the primary key can be switched. Third fails either way; second fails only with (DepartmentCode, CourseName).",
"ch7_qform": "Table Order: OrderNumber (key), CustomerID, CityName, DeliveryZone.",
"ch7_bcnf": "EmployeeProjectTask splits into EmployeeTask and TaskProject (key TaskName).",
"ch7_employee": "Employee: PostalCode to State passes third and fails Boyce-Codd; without State it passes both.",
"ch7_ladder": "Table A, B, C, D with key (A, B): B to D fails second, C to D fails third, D to B fails Boyce-Codd.",
"ch7_qbcnf": "Table Tutoring: StudentID, Language, TutorID.",
"ch7_normalize": "Registration loses CourseName and Credit to Course.",
"ch7_causes": "Repair splits into Repair, Car and Mechanic.",
"ch7_lab": "StudentCourse splits into Course, Professor, ProfessorCourse and StudentCourse with key (StudentID, Term, ProfessorID).",
"ch7_denorm": "Booking, Passenger and Fare merge into the wide Booking table and back.",
"ch7_qsplit": "Table Loan: LoanID, BookCode, LoanDate, MemberID, MemberPhone."
};
var OPDOC={};
var SCOPE="Chapter 7: redundancy, functional dependence, candidate keys, non-key columns, first to third and Boyce-Codd normal form, normalization, denormalization";
