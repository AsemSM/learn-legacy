/* Booklet set "job-portal": the demo set that proves the format (courses/swe363/BOOKLETS.md, constructs per book section in SCOPE.md).
   A small Job Portal: a React JobCard with an Apply / Applied button, an Express router at /api/jobs with an X-Auth
   middleware on PUT, and a Mongoose Job model. Every key in questions.js was checked by running this exact code on
   Node 24, Express 5, Mongoose (mongodb-memory-server) and React 18 in Chromium (_verify/verify.js, results in _verify/KEYS.md). */
BOOKLET = {
 title: 'Job Portal',
 intro: 'A job board where a signed-in user applies for jobs. The list loads on start; Apply sends a PUT request that only signed-in users may make.',
 booklet: {
  title: 'Job Portal',
  server: 'server/server.js',
  trace: true,
  db: true,
  seed: {Job: [
   {title: 'Junior Web Developer', company: 'Dhahran Tech', applied: false},
   {title: 'Node.js Trainee', company: 'Jubail Soft', applied: true},
   {title: 'React Intern', company: 'Khobar Labs', applied: false}]},
  files: {
'client/src/main.jsx': `
import { createRoot } from "react-dom/client";
import App from "./App";

createRoot(document.getElementById("root")).render(<App />);
`,
'client/src/App.jsx': `
import { useEffect, useState } from "react";
import JobCard from "./JobCard";

const token = "abc123"; // saved when the user signed in

export default function App() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    async function loadJobs() {
      const response = await fetch("/api/jobs");
      const data = await response.json();
      setJobs(data);
    }
    loadJobs();
  }, []);

  return (
    <main>
      <h1>Job Portal</h1>
      <p>{jobs.length} jobs listed</p>
      {jobs.map((job) => (
        <JobCard key={job._id} job={job} token={token} />
      ))}
    </main>
  );
}
`,
'client/src/JobCard.jsx': `
import { useState } from "react";

export default function JobCard({ job, token }) {
  const [applied, setApplied] = useState(job.applied);
  const [error, setError] = useState("");

  async function apply() {
    try {
      const response = await fetch(\`/api/jobs/\${job._id}\`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-Auth": token },
        body: JSON.stringify({ applied: true })
      });
      const data = await response.json();
      setApplied(data.applied);
    } catch (ex) {
      setError("Could not apply");
    }
  }

  return (
    <div className="card">
      <h2>{job.title}</h2>
      <p>{job.company}</p>
      <button onClick={apply}>{applied ? "Applied" : "Apply"}</button>
      {error.length > 0 && <p className="error">{error}</p>}
    </div>
  );
}
`,
'server/server.js': `
const express = require("express");
const mongoose = require("mongoose");
const jobs = require("./routes/jobs");

const app = express();
app.use(express.json());
app.use("/api/jobs", jobs);

mongoose.connect("mongodb://127.0.0.1:27017/portal");
app.listen(3000, function() {
  console.log("Listening on port 3000");
});
`,
'server/routes/jobs.js': `
const express = require("express");
const Job = require("../models/job");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", async function(req, res) {
  const jobs = await Job.find().sort({ title: "asc" });
  res.json(jobs);
});

router.put("/:id", auth, async function(req, res) {
  try {
    const result = await Job.updateOne({ _id: req.params.id }, req.body);
    console.log("Docs updated: " + result.modifiedCount);
    const job = await Job.findById(req.params.id);
    res.json(job);
  }
  catch (ex) {
    res.status(400).send(ex.message);
  }
});

module.exports = router;
`,
'server/middleware/auth.js': `
function auth(req, res, next) {
  const token = req.headers["x-auth"];
  if (token !== "abc123") {
    return res.status(401).json({ error: "Please sign in" });
  }
  next();
}

module.exports = auth;
`,
'server/models/job.js': `
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: String,
  applied: { type: Boolean, default: false }
});

module.exports = mongoose.model("Job", jobSchema);
`},
  open: 'client/src/JobCard.jsx',
  variants: [
   {label: 'Signed in'},
   {label: 'Signed out', files: {'client/src/App.jsx': null}, note: 'App.jsx has <code>const token = "";</code>: the user is signed out.'},
   {label: 'Without next()', files: {'server/middleware/auth.js': null}, note: 'auth.js without the <code>next();</code> line.'},
   {label: 'Server stopped', server: false, note: 'Nothing listens on the server port, so every <code>fetch</code> rejects.'}]
 }
};
/* the variants change one line each; written here from the base files so the two never drift apart */
(function(b){var f=b.files;
 b.variants[1].files['client/src/App.jsx']=f['client/src/App.jsx'].replace('const token = "abc123"; // saved when the user signed in','const token = ""; // the user is signed out');
 b.variants[2].files['server/middleware/auth.js']=f['server/middleware/auth.js'].replace('  next();\n','');
})(BOOKLET.booklet);
