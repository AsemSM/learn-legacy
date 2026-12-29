/* Mock final 2: Clinic Appointments (courses/swe363/BOOKLETS.md; constructs per book section in SCOPE.md).
   One MERN app, like Part 1 of the final: a React list of appointments sorted by day and time, a doctor filter that
   refetches and a day filter that only filters on the page, a login that stores a jwt-simple token (X-Auth) and the
   user as JSON in localStorage, a patient booking form, a staff "Mark done" (PUT) and a patient "Cancel" (DELETE),
   a logging middleware, and Mongoose models with validation.
   Every key in questions.js was checked by running this exact code (_verify/verify.js, results in _verify/KEYS.md). */
BOOKLET = {
 title: 'Mock final 2: Clinic Appointments',
 mock: true,
 intro: 'A small clinic lists its appointments. Patients log in to book or cancel their own; staff log in to mark an appointment as done. Three accounts exist: <b>nurse</b> (password <code>clinic1</code>, role staff), and the patients <b>ali</b> (password <code>ali2025</code>) and <b>mona</b> (password <code>mona77</code>). Nobody is signed in when the page first opens, and the browser\'s localStorage is empty. The server runs <b>Express 5</b> (see <code>server/package.json</code>).',
 booklet: {
  title: 'Clinic Appointments',
  server: 'server/server.js',
  trace: true,
  db: true,
  seed: {
   Appointment: [
    {patient: 'ali', doctor: 'Dr. Huda', day: 2, time: '9:30', fee: 150, status: 'booked'},
    {patient: 'mona', doctor: 'Dr. Omar', day: 1, time: '10:00', fee: 200, status: 'done'},
    {patient: 'mona', doctor: 'Dr. Huda', day: 2, time: '11:00', fee: 150, status: 'booked'},
    {patient: 'sami', doctor: 'Dr. Omar', day: 4, time: '8:45', fee: 200, status: 'cancelled'}],
   User: [
    {username: 'nurse', password: '$2b$10$zA4LhY0o2jvtsXAjCj9f8eIOaQQs1CwaUUF7ibnBa9sEUbdhR1BfS', role: 'staff'},
    {username: 'ali', password: '$2b$10$sqnjQfaa5Xk9yVBAjb2P1OyynoQPiUVDbMkcRjV2ZAsIm4PK0lpQq', role: 'patient'},
    {username: 'mona', password: '$2b$10$gSGcejoP8ruIIaJ/JtBtZekqMGXH9ZUwnwuJVME.BS.Yqc2PT3s5K', role: 'patient'}]},
  files: {
'client/src/main.jsx': `
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);
`,
'client/src/App.jsx': `
import { useEffect, useState } from "react";
import { getAppointments, getMine } from "./api";
import Login from "./Login";
import Filters from "./Filters";
import AppointmentCard from "./AppointmentCard";
import Summary from "./Summary";
import BookingForm from "./BookingForm";

function App() {
   const [appointments, setAppointments] = useState([]);
   const [doctor, setDoctor] = useState("");
   const [day, setDay] = useState("");
   const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
   const [message, setMessage] = useState("");

   useEffect(() => {
      async function load() {
         try {
            const list = await getAppointments(doctor);
            setAppointments(list);
            setMessage("");
         } catch (err) {
            setMessage("Cannot load appointments.");
         }
      }
      load();
   }, [doctor]);

   async function showMine() {
      const response = await getMine();
      if (response.ok) {
         setAppointments(await response.json());
      } else {
         setMessage("Log in first.");
      }
   }

   function addAppointment(appt) {
      setAppointments([...appointments, appt]);
   }

   function replaceAppointment(changed) {
      setAppointments(appointments.map(a => a._id === changed._id ? changed : a));
   }

   function removeAppointment(id) {
      setAppointments(appointments.filter(a => a._id !== id));
   }

   function logout() {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
   }

   const shown = appointments.filter(a => day === "" || a.day === Number(day));

   return (
      <main>
         <h1>Clinic Appointments</h1>
         {user
            ? <p>Hello, {user.username} <button onClick={logout}>Log out</button></p>
            : <Login onLogin={setUser} />}
         <Filters doctor={doctor} onDoctor={setDoctor} day={day} onDay={setDay} />
         {user && <button onClick={showMine}>My appointments</button>}
         {message && <p className="error">{message}</p>}
         <ul>
            {shown.map(appt => (
               <AppointmentCard key={appt._id} appt={appt} user={user}
                  onChanged={replaceAppointment} onCancelled={removeAppointment} />
            ))}
         </ul>
         <Summary appointments={shown} />
         {user && user.role === "patient" && <BookingForm onBooked={addAppointment} />}
      </main>
   );
}

export default App;
`,
'client/src/Filters.jsx': `
function Filters({ doctor, onDoctor, day, onDay }) {
   return (
      <div>
         <select value={doctor} onChange={e => onDoctor(e.target.value)}>
            <option value="">All doctors</option>
            <option>Dr. Huda</option>
            <option>Dr. Omar</option>
         </select>
         <select value={day} onChange={e => onDay(e.target.value)}>
            <option value="">Any day</option>
            <option value="1">Mon</option>
            <option value="2">Tue</option>
            <option value="3">Wed</option>
            <option value="4">Thu</option>
            <option value="5">Fri</option>
         </select>
      </div>
   );
}

export default Filters;
`,
'client/src/AppointmentCard.jsx': `
import { setStatus, cancelAppointment } from "./api";

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function AppointmentCard({ appt, user, onChanged, onCancelled }) {
   async function markDone() {
      const ok = await setStatus(appt._id, "done");
      if (ok) {
         onChanged({ ...appt, status: "done" });
      }
   }

   async function handleCancel() {
      const status = await cancelAppointment(appt._id);
      if (status === 204) {
         onCancelled(appt._id);
      }
   }

   return (
      <li>
         {days[appt.day]} {appt.time}, {appt.doctor}: {appt.patient}
         <span> {appt.fee} SAR</span>
         {appt.status !== "booked" && <i> ({appt.status})</i>}
         {user && user.role === "staff" && appt.status === "booked" &&
            <button onClick={markDone}>Mark done</button>}
         {user && user.username === appt.patient &&
            <button onClick={handleCancel}>Cancel</button>}
      </li>
   );
}

export default AppointmentCard;
`,
'client/src/Summary.jsx': `
function Summary({ appointments }) {
   let booked = 0;
   let fees = 0;
   for (let appt of appointments) {
      if (appt.status === "booked") {
         booked++;
         fees += appt.fee;
      }
   }

   return <p className="summary">{booked} booked, fees {fees} SAR</p>;
}

export default Summary;
`,
'client/src/Login.jsx': `
import { useState } from "react";
import { login } from "./api";

function Login({ onLogin }) {
   const [form, setForm] = useState({ username: "", password: "" });
   const [error, setError] = useState("");

   function handleChange(event) {
      setForm({ ...form, [event.target.name]: event.target.value });
   }

   async function handleSubmit(event) {
      event.preventDefault();
      const response = await login(form);
      const result = await response.json();
      if (response.ok) {
         localStorage.setItem("token", result.token);
         localStorage.setItem("user", JSON.stringify(result.user));
         onLogin(result.user);
      } else {
         setError(result.error);
      }
   }

   return (
      <form onSubmit={handleSubmit}>
         <input name="username" value={form.username} placeholder="Username" onChange={handleChange} />
         <input name="password" type="password" value={form.password} placeholder="Password" onChange={handleChange} />
         <button type="submit">Log in</button>
         {error && <p className="error">{error}</p>}
      </form>
   );
}

export default Login;
`,
'client/src/BookingForm.jsx': `
import { useState } from "react";
import { bookAppointment } from "./api";

function BookingForm({ onBooked }) {
   const [form, setForm] = useState({ doctor: "Dr. Huda", day: "1", time: "" });
   const [error, setError] = useState("");

   function handleChange(event) {
      setForm({ ...form, [event.target.name]: event.target.value });
   }

   async function handleSubmit(event) {
      event.preventDefault();
      const response = await bookAppointment(form);
      const result = await response.json();
      if (response.status === 201) {
         onBooked(result);
         setForm({ ...form, time: "" });
         setError("");
      } else {
         setError(result.error);
      }
   }

   return (
      <form onSubmit={handleSubmit}>
         <select name="doctor" value={form.doctor} onChange={handleChange}>
            <option>Dr. Huda</option>
            <option>Dr. Omar</option>
         </select>
         <select name="day" value={form.day} onChange={handleChange}>
            <option value="1">Mon</option>
            <option value="2">Tue</option>
            <option value="3">Wed</option>
            <option value="4">Thu</option>
            <option value="5">Fri</option>
         </select>
         <input name="time" value={form.time} placeholder="Time, e.g. 9:30" onChange={handleChange} />
         <button type="submit">Book</button>
         {error && <p className="error">{error}</p>}
      </form>
   );
}

export default BookingForm;
`,
'client/src/api.js': `
const base = "/api/appointments";

function authHeaders() {
   return {
      "Content-Type": "application/json",
      "X-Auth": localStorage.getItem("token")
   };
}

export async function getAppointments(doctor) {
   const response = await fetch(\`\${base}?doctor=\${doctor}\`);
   return response.json();
}

export async function getMine() {
   return fetch(\`\${base}/mine\`, { headers: authHeaders() });
}

export async function login(form) {
   return fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
   });
}

export async function bookAppointment(appt) {
   return fetch(base, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(appt)
   });
}

export async function setStatus(id, status) {
   const response = await fetch(\`\${base}/\${id}\`, {
      method: "PUT",
      headers: authHeaders(),
      body: JSON.stringify({ status: status })
   });
   return response.ok;
}

export async function cancelAppointment(id) {
   const response = await fetch(\`\${base}/\${id}\`, {
      method: "DELETE",
      headers: authHeaders()
   });
   return response.status;
}
`,
'server/package.json': `
{
   "name": "clinic-server",
   "main": "server.js",
   "dependencies": {
      "bcryptjs": "^3.0.3",
      "express": "^5.1.0",
      "jwt-simple": "^0.6.1",
      "mongoose": "^9.0.0"
   }
}
`,
'server/server.js': `
const express = require("express");
const mongoose = require("mongoose");
const appointments = require("./routes/appointments");
const auth = require("./routes/auth");

const app = express();
app.use(express.json());
app.use(function (req, res, next) {
   console.log(\`\${req.method} \${req.path}\`);
   next();
});
app.use("/api/appointments", appointments);
app.use("/api/auth", auth);

mongoose.connect("mongodb://127.0.0.1:27017/clinic");
app.listen(5000);
`,
'server/middleware/checkToken.js': `
const jwt = require("jwt-simple");
const secret = "clinic-secret";

// Puts the decoded token in req.user, or answers 401
function checkToken(req, res, next) {
   const token = req.headers["x-auth"];
   if (!token) {
      return res.status(401).json({ error: "Missing token" });
   }
   try {
      req.user = jwt.decode(token, secret);
   } catch (ex) {
      return res.status(401).json({ error: "Invalid token" });
   }
   next();
}

module.exports = checkToken;
`,
'server/routes/auth.js': `
const express = require("express");
const jwt = require("jwt-simple");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const router = express.Router();
const secret = "clinic-secret";

// Logs a user in: sends back a JWT and the user's name and role
router.post("/", async function (req, res) {
   const user = await User.findOne({ username: req.body.username });
   if (!user || !bcrypt.compareSync(req.body.password, user.password)) {
      return res.status(401).json({ error: "Wrong username or password" });
   }
   const token = jwt.encode({ username: user.username, role: user.role }, secret);
   res.json({ token: token, user: { username: user.username, role: user.role } });
});

module.exports = router;
`,
'server/routes/appointments.js': `
const express = require("express");
const Appointment = require("../models/appointment");
const checkToken = require("../middleware/checkToken");
const router = express.Router();

// All appointments, or one doctor's with ?doctor=
router.get("/", async function (req, res) {
   const filter = {};
   if (req.query.doctor) {
      filter.doctor = req.query.doctor;
   }
   const list = await Appointment.find(filter).sort({ day: 1, time: 1 });
   res.json(list);
});

router.get("/mine", checkToken, async function (req, res) {
   const list = await Appointment.find({ patient: req.user.username });
   res.json(list);
});

router.get("/:id", async function (req, res) {
   try {
      const appointment = await Appointment.findById(req.params.id);
      if (appointment) {
         res.json(appointment);
      } else {
         res.sendStatus(404);
      }
   } catch (err) {
      res.status(400).json({ error: err.message });
   }
});

// A patient books a free slot; the patient comes from the token
router.post("/", checkToken, async function (req, res) {
   const taken = await Appointment.findOne({ doctor: req.body.doctor, day: req.body.day,
      time: req.body.time, status: "booked" });
   if (taken) {
      return res.status(400).json({ error: "Slot taken" });
   }
   try {
      const appointment = new Appointment(req.body);
      appointment.patient = req.user.username;
      await appointment.save();
      res.status(201).json(appointment);
   } catch (err) {
      res.status(400).json({ error: err.message });
   }
});

// Staff change the status
router.put("/:id", checkToken, async function (req, res) {
   if (req.user.role !== "staff") {
      return res.status(401).json({ error: "Staff only" });
   }
   try {
      const result = await Appointment.updateOne({ _id: req.params.id }, { status: req.body.status });
      if (result.matchedCount === 0) {
         res.sendStatus(404);
      } else {
         res.json({ changed: result.modifiedCount });
      }
   } catch (err) {
      res.status(400).json({ error: err.message });
   }
});

// A patient cancels one of their own appointments
router.delete("/:id", checkToken, async function (req, res) {
   const result = await Appointment.deleteOne({ _id: req.params.id, patient: req.user.username });
   if (result.deletedCount === 0) {
      res.status(404).json({ error: "Not your appointment" });
   } else {
      res.sendStatus(204);
   }
});

module.exports = router;
`,
'server/models/appointment.js': `
const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
   patient: { type: String, required: true },
   doctor:  { type: String, enum: ["Dr. Huda", "Dr. Omar"], required: true },
   day:     { type: Number, min: 1, max: 5, required: true },
   time:    { type: String, required: true },
   fee:     { type: Number, default: 150 },
   status:  { type: String, enum: ["booked", "done", "cancelled"], default: "booked" }
});

module.exports = mongoose.model("Appointment", appointmentSchema);
`,
'server/models/user.js': `
const mongoose = require("mongoose");

// password holds a bcrypt hash, made once with bcrypt.hashSync(plainPassword, 10)
const userSchema = new mongoose.Schema({
   username: { type: String, required: true },
   password: { type: String, required: true },
   role:     { type: String, enum: ["staff", "patient"], default: "patient" }
});

module.exports = mongoose.model("User", userSchema);
`},
  open: 'client/src/App.jsx',
  variants: [
   {label: 'As written'},
   {label: 'Server stopped', server: false, note: 'Nothing listens on the server port, so every <code>fetch</code> rejects.'}]
 }
};
