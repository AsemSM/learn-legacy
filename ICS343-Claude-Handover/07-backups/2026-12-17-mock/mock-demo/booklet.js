/* Mock final "mock-demo": the Job Portal booklet (same files as booklets/job-portal/booklet.js) marked as a mock. */
BOOKLET = {
 mock: true,
 title: 'Job Portal, a short demo',
 intro: 'A job board where a signed-in user applies for a job. The list loads on start; Apply sends a PUT request that only signed-in users may make.',
 booklet: {
  title: 'Job Portal',
  server: 'server/server.js',
  trace: true,
  seed: {Job: [
   {_id: 7, title: 'Junior Web Developer', company: 'Dhahran Tech', applied: false},
   {_id: 8, title: 'React Intern', company: 'Khobar Labs', applied: false}]},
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
    fetch("/api/jobs")
      .then((response) => response.json())
      .then((data) => setJobs(data));
  }, []);

  return (
    <main>
      <h1>Job Portal</h1>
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
        headers: { "X-Auth": token }
      });
      const data = await response.json();
      setApplied(data.applied);
    } catch (err) {
      setError("Could not apply");
    }
  }

  return (
    <div className="card">
      <h2>{job.title}</h2>
      <p>{job.company}</p>
      <button onClick={apply} disabled={applied}>
        {applied ? "Applied" : "Apply"}
      </button>
      {error && <p className="error">{error}</p>}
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

mongoose.connect("mongodb://127.0.0.1:27017/portal").then(() => {
  app.listen(3000, () => console.log("Listening on port 3000"));
});
`,
'server/routes/jobs.js': `
const express = require("express");
const Job = require("../models/Job");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  const jobs = await Job.find();
  res.json(jobs);
});

router.put("/:id", auth, async (req, res) => {
  const id = Number(req.params.id);
  const job = await Job.findByIdAndUpdate(id, { applied: true }, { returnDocument: "after" });
  res.json(job);
});

module.exports = router;
`,
'server/middleware/auth.js': `
function auth(req, res, next) {
  const token = req.get("X-Auth");
  if (token !== "abc123") {
    return res.status(401).json({ error: "Please sign in" });
  }
  next();
}

module.exports = auth;
`,
'server/models/Job.js': `
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  _id: Number,
  title: String,
  company: String,
  applied: { type: Boolean, default: false }
});

module.exports = mongoose.model("Job", jobSchema);
`},
  open: 'client/src/JobCard.jsx',
  variants: [
   {label: 'Signed in'},
   {label: 'Signed out', files: {'client/src/App.jsx': null}, note: 'App.jsx has <code>const token = "";</code>: the user is signed out.'},
   {label: 'Without next()', files: {'server/middleware/auth.js': null}, note: 'auth.js without the <code>next();</code> line.'}]
 }
};
/* the variants change one line each; written here from the base files so the two never drift apart */
(function(b){var f=b.files;
 b.variants[1].files['client/src/App.jsx']=f['client/src/App.jsx'].replace('const token = "abc123"; // saved when the user signed in','const token = ""; // the user is signed out');
 b.variants[2].files['server/middleware/auth.js']=f['server/middleware/auth.js'].replace('  next();\n','');
})(BOOKLET.booklet);
