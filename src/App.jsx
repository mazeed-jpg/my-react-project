import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import FindJobs from "./pages/FindJobs";
import FindServices from "./pages/FindServices";
import PostOpportunity from "./pages/PostOpportunity";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import { initialJobs } from "./data/initialJobs";

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [jobs, setJobs] = useState(() => readStorage("jobify-jobs", initialJobs));
  const [requests, setRequests] = useState(() => readStorage("jobify-requests", []));
  const [profile, setProfile] = useState(() =>
    readStorage("jobify-profile", { name: "Alex", phone: "" })
  );

  useEffect(() => localStorage.setItem("jobify-jobs", JSON.stringify(jobs)), [jobs]);
  useEffect(() => localStorage.setItem("jobify-requests", JSON.stringify(requests)), [requests]);
  useEffect(() => localStorage.setItem("jobify-profile", JSON.stringify(profile)), [profile]);

  function addJob(newJob) {
    setJobs((current) => [newJob, ...current]);
  }

  function requestToAccept(jobId) {
    const alreadyRequested = requests.some(
      (request) => request.jobId === jobId && request.seekerName === profile.name
    );

    if (alreadyRequested) return { ok: false, message: "You've already requested this opportunity." };

    setRequests((current) => [
      {
        id: crypto.randomUUID(),
        jobId,
        seekerName: profile.name || "Guest",
        seekerPhone: profile.phone || "",
        status: "pending",
        createdAt: new Date().toISOString(),
      },
      ...current,
    ]);

    return { ok: true, message: "Request sent. The poster must approve it before you see their number." };
  }

  function updateRequest(requestId, status) {
    setRequests((current) =>
      current.map((request) =>
        request.id === requestId ? { ...request, status } : request
      )
    );
  }

  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home jobs={jobs} onAccept={requestToAccept} requests={requests} profile={profile} />} />
          <Route path="/jobs" element={<FindJobs jobs={jobs} onAccept={requestToAccept} requests={requests} profile={profile} />} />
          <Route path="/services" element={<FindServices jobs={jobs} onAccept={requestToAccept} requests={requests} profile={profile} />} />
          <Route path="/post" element={<PostOpportunity onAddJob={addJob} profile={profile} />} />
          <Route path="/dashboard" element={<Dashboard jobs={jobs} requests={requests} onUpdateRequest={updateRequest} profile={profile} />} />
          <Route path="/profile" element={<Profile profile={profile} setProfile={setProfile} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}