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
import JobDetails from "./pages/JobDetails";
import SavedJobs from "./pages/SavedJobs";
import Notifications from "./pages/Notifications";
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

  const [saved, setSaved] = useState(() => readStorage("jobify-saved", []));
  const [notifications, setNotifications] = useState(() => readStorage("jobify-notifications", []));

  useEffect(() => localStorage.setItem("jobify-notifications", JSON.stringify(notifications)), [notifications]);

  const unread = notifications.filter((n) => n.to === profile.name && !n.read).length;

  function notify(to, message, link = "/dashboard") {
    setNotifications((current) => [
      { id: crypto.randomUUID(), to, message, link, read: false, createdAt: new Date().toISOString() },
      ...current,
    ]);
  }

  function markAllRead() {
    setNotifications((current) =>
      current.map((n) => (n.to === profile.name ? { ...n, read: true } : n))
    );
  }

  useEffect(() => localStorage.setItem("jobify-saved", JSON.stringify(saved)), [saved]);
  useEffect(() => localStorage.setItem("jobify-jobs", JSON.stringify(jobs)), [jobs]);
  useEffect(() => localStorage.setItem("jobify-requests", JSON.stringify(requests)), [requests]);
  useEffect(() => localStorage.setItem("jobify-profile", JSON.stringify(profile)), [profile]);

  function addJob(newJob) {
    setJobs((current) => [newJob, ...current]);
  }

  function toggleSave(jobId) {
    setSaved((current) =>
      current.includes(jobId) ? current.filter((id) => id !== jobId) : [jobId, ...current]
    );
  }

  function withdrawRequest(requestId) {
    updateRequest(requestId, "withdrawn");
  }

  function requestToAccept(jobId, message = "") {
    const alreadyRequested = requests.some(
      (request) =>
        request.jobId === jobId &&
        request.seekerName === profile.name &&
        request.status !== "withdrawn"
    );

    if (alreadyRequested) return { ok: false, message: "You've already requested this opportunity." };

    const appliedJob = jobs.find((job) => job.id === jobId);
    if (appliedJob) {
      notify(appliedJob.posterName, `${profile.name || "Guest"} wants to take "${appliedJob.title}".`);
    }

    setRequests((current) => [
      {
        id: crypto.randomUUID(),
        jobId,
        seekerName: profile.name || "Guest",
        seekerPhone: profile.phone || "",
        message: message.trim(),
        status: "pending",
        createdAt: new Date().toISOString(),
      },
      ...current,
    ]);

    return { ok: true, message: "Request sent. The poster must approve it before you see their number." };
  }

  function updateRequest(requestId, status) {
    const request = requests.find((item) => item.id === requestId);
    const job = request && jobs.find((item) => item.id === request.jobId);
    if (request && job) {
      if (status === "approved" || status === "declined") {
        notify(request.seekerName, `Your request for "${job.title}" was ${status}.`);
      }
      if (status === "withdrawn") {
        notify(job.posterName, `${request.seekerName} withdrew their request for "${job.title}".`);
      }
    }

    setRequests((current) =>
      current.map((request) =>
        request.id === requestId ? { ...request, status } : request
      )
    );
  }

  return (
    <div className="app-shell">
      <Navbar unread={unread} />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<Home jobs={jobs} onAccept={requestToAccept} requests={requests} profile={profile} saved={saved} onToggleSave={toggleSave} />} />
          <Route path="/jobs" element={<FindJobs jobs={jobs} onAccept={requestToAccept} requests={requests} profile={profile} saved={saved} onToggleSave={toggleSave} />} />
          <Route path="/jobs/:id" element={<JobDetails jobs={jobs} requests={requests} profile={profile} saved={saved} onToggleSave={toggleSave} onApply={requestToAccept} />} />
          <Route path="/notifications" element={<Notifications notifications={notifications.filter((n) => n.to === profile.name)} onMarkAllRead={markAllRead} />} />
          <Route path="/saved" element={<SavedJobs jobs={jobs} onAccept={requestToAccept} requests={requests} profile={profile} saved={saved} onToggleSave={toggleSave} />} />
          <Route path="/services" element={<FindServices jobs={jobs} onAccept={requestToAccept} requests={requests} profile={profile} saved={saved} onToggleSave={toggleSave} />} />
          <Route path="/post" element={<PostOpportunity onAddJob={addJob} profile={profile} />} />
          <Route path="/dashboard" element={<Dashboard jobs={jobs} requests={requests} onUpdateRequest={updateRequest} onWithdraw={withdrawRequest} profile={profile} saved={saved} />} />
          <Route path="/profile" element={<Profile profile={profile} setProfile={setProfile} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}