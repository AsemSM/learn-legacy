/* Booklet set "course-reg": Course Registration (courses/swe363/BOOKLETS.md, constructs per book section in SCOPE.md).
   A React course list that refetches with useEffect when its filters change (loading and error messages as in the
   book's weather example), a controlled student ID input, an Express route with query string filters
   (?dept=SWE&open=true) and a POST that registers a student unless the section is full, plus one helper written in
   the error-first callback style. Every key in questions.js was checked by running this exact code
   (_verify/verify.js, results in _verify/KEYS.md). */
BOOKLET = {
 title: 'Course Registration',
 intro: 'Students pick a department, see the sections that still have seats, type their student ID and register. A full section cannot take more students.',
 booklet: {
  title: 'Course Registration',
  server: 'server/app.js',
  trace: true,
  db: true,
  seed: {Course: [
   {code: 'ICS343', title: 'Computer Networks', dept: 'ICS', capacity: 35, enrolled: 12, students: []},
   {code: 'SWE206', title: 'Intro to Software Engineering', dept: 'SWE', capacity: 25, enrolled: 10, students: []},
   {code: 'SWE316', title: 'Software Design', dept: 'SWE', capacity: 30, enrolled: 30, students: []},
   {code: 'SWE363', title: 'Web Engineering', dept: 'SWE', capacity: 40, enrolled: 39, students: []}]},
  files: {
'client/src/main.jsx': `
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);
`,
'client/src/App.jsx': `
import { useState } from "react";
import CourseList from "./CourseList";

function App() {
   const [studentId, setStudentId] = useState("");

   return (
      <main>
         <h1>Course Registration</h1>
         <label>
            Student ID{" "}
            <input type="number" value={studentId}
               onChange={e => setStudentId(e.target.value)} />
         </label>
         <CourseList studentId={studentId} />
      </main>
   );
}

export default App;
`,
'client/src/CourseList.jsx': `
import { useEffect, useState } from "react";
import CourseRow from "./CourseRow";

function CourseList({ studentId }) {
   const [dept, setDept] = useState("SWE");
   const [openOnly, setOpenOnly] = useState(true);
   const [courses, setCourses] = useState([]);
   const [isLoading, setIsLoading] = useState(false);
   const [errorMessage, setErrorMessage] = useState("");

   useEffect(() => {
      async function fetchCourses() {
         setIsLoading(true);
         setErrorMessage("");
         const url = \`/api/courses?dept=\${dept}&open=\${openOnly}\`;
         const response = await fetch(url);
         if (response.ok) {
            const result = await response.json();
            setCourses(result);
         }
         else {
            setErrorMessage("Could not load courses");
         }
         setIsLoading(false);
      }
      fetchCourses();
   }, [dept, openOnly]);

   return (
      <section>
         <select value={dept} onChange={e => setDept(e.target.value)}>
            <option value="">All departments</option>
            <option value="SWE">SWE</option>
            <option value="ICS">ICS</option>
         </select>
         <label>
            <input type="checkbox" checked={openOnly}
               onChange={e => setOpenOnly(e.target.checked)} />
            Open sections only
         </label>
         {errorMessage.length > 0 && <p className="error">{errorMessage}</p>}
         {isLoading ? (
            <p>Loading...</p>
         ) : (
            <table>
               <tbody>
                  {courses.map(course => (
                     <CourseRow key={course.code} course={course} studentId={studentId} />
                  ))}
               </tbody>
            </table>
         )}
      </section>
   );
}

export default CourseList;
`,
'client/src/CourseRow.jsx': `
import { useState } from "react";

function CourseRow({ course, studentId }) {
   const [seatsLeft, setSeatsLeft] = useState(course.capacity - course.enrolled);
   const [message, setMessage] = useState("");

   async function handleRegister() {
      const response = await fetch(\`/api/courses/\${course.code}/students\`, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ studentId: studentId })
      });
      const result = await response.json();
      if (response.ok) {
         setSeatsLeft(result.seatsLeft);
         setMessage("Registered");
      }
      else {
         setMessage(result.error);
      }
   }

   return (
      <tr>
         <td>{course.code}</td>
         <td>{course.title}</td>
         <td>{seatsLeft} seats left</td>
         <td>
            <button onClick={handleRegister} disabled={seatsLeft === 0}>Register</button>
            {" "}{message}
         </td>
      </tr>
   );
}

export default CourseRow;
`,
'server/app.js': `
const express = require("express");
const mongoose = require("mongoose");
const courses = require("./routes/courses");

const app = express();
app.use(express.json());
app.use("/api/courses", courses);

mongoose.connect("mongodb://127.0.0.1:27017/registration");
app.listen(8000);
`,
'server/routes/courses.js': `
const router = require("express").Router();
const Course = require("../models/course");
const checkSeats = require("../checkSeats");

router.get("/", async function (req, res) {
   let query = {};
   if (req.query.dept) {
      query = { dept: req.query.dept };
   }
   try {
      let courses = await Course.find(query).sort({ code: "asc" });
      if (req.query.open) {
         courses = courses.filter(course => course.enrolled < course.capacity);
      }
      res.json(courses);
   } catch (err) {
      res.status(400).send(err);
   }
});

router.post("/:code/students", async function (req, res) {
   if (!req.body.studentId) {
      return res.status(400).json({ error: "Enter your student ID" });
   }
   const course = await Course.findOne({ code: req.params.code });
   if (course === null) {
      return res.sendStatus(404);
   }
   console.log("checking", course.code);
   checkSeats(course, async function (err, seatsLeft) {
      if (err) {
         return res.status(400).json({ error: err });
      }
      course.enrolled = course.enrolled + 1;
      course.students.push(req.body.studentId);
      await course.save();
      console.log("saved", course.code);
      res.status(201).json({ seatsLeft: seatsLeft - 1 });
   });
   console.log("after checkSeats");
});

module.exports = router;
`,
'server/checkSeats.js': `
// Older helper, written in the error-first callback style
function checkSeats(course, callback) {
   const seatsLeft = course.capacity - course.enrolled;
   if (seatsLeft <= 0) {
      callback("Section is full");
   }
   else {
      callback(null, seatsLeft);
   }
}

module.exports = checkSeats;
`,
'server/models/course.js': `
const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
   code:     { type: String, required: true },
   title:    String,
   dept:     { type: String, enum: ["SWE", "ICS", "COE"] },
   capacity: { type: Number, min: 1 },
   enrolled: { type: Number, default: 0 },
   students: [String]
});

module.exports = mongoose.model("Course", courseSchema);
`},
  open: 'server/routes/courses.js',
  variants: [
   {label: 'As written'},
   {label: 'Effect with []', files: {'client/src/CourseList.jsx': null}, note: 'CourseList.jsx with <code>}, []);</code> instead of <code>}, [dept, openOnly]);</code>.'},
   {label: 'Server stopped', server: false, note: 'Nothing listens on the server port, so <code>fetch</code> rejects.'}]
 }
};
/* the variant changes one line; written here from the base file so the two never drift apart */
(function(b){var f=b.files;
 b.variants[1].files['client/src/CourseList.jsx']=f['client/src/CourseList.jsx'].replace('   }, [dept, openOnly]);','   }, []);');
})(BOOKLET.booklet);
