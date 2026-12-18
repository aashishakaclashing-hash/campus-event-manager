import { useEffect, useMemo, useState } from "react";
import {
  collection,
  onSnapshot,
  query,
  orderBy
} from "firebase/firestore";

import { db } from "../services/firebase";
import { markStudentCheckedIn } from "../services/studentService";

function OrganizerDashboard() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const studentsQuery = query(
      collection(db, "students"),
      orderBy("registeredAt", "desc")
    );

    const unsubscribe = onSnapshot(
      studentsQuery,
      (snapshot) => {
        const studentList = snapshot.docs.map((studentDoc) => ({
          id: studentDoc.id,
          ...studentDoc.data()
        }));

        setStudents(studentList);
        setLoading(false);
      },
      (err) => {
        console.error("Dashboard Error:", err);
        setError("Unable to load attendee records. Check Firestore permissions.");
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const checkedInCount = students.filter(
    (student) => student.status === "Checked In"
  ).length;

  const pendingCount = students.filter(
    (student) => student.status === "Registered"
  ).length;

  const attendancePercentage = students.length
    ? Math.round((checkedInCount / students.length) * 100)
    : 0;

  const filteredStudents = useMemo(() => {
    const term = search.trim().toLowerCase();

    return students.filter((student) => {
      const matchesSearch =
        !term ||
        student.name?.toLowerCase().includes(term) ||
        student.rollNumber?.toLowerCase().includes(term) ||
        student.email?.toLowerCase().includes(term);

      const matchesFilter =
        filter === "All" ||
        (filter === "Checked In" && student.status === "Checked In") ||
        (filter === "Pending" && student.status === "Registered");

      return matchesSearch && matchesFilter;
    });
  }, [students, search, filter]);

  const handleCheckIn = async (studentId) => {
    try {
      setUpdatingId(studentId);
      setError("");

      await markStudentCheckedIn(studentId);
    } catch (err) {
      console.error("Check-In Error:", err);
      setError("Unable to check in this student. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="organizer-loading">
        <div className="organizer-loader"></div>
        <p>Loading attendee records...</p>
      </div>
    );
  }

  if (error && students.length === 0) {
    return (
      <div className="organizer-error">
        <h3>Dashboard unavailable</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="organizer-dashboard">

      {/* DASHBOARD HEADER */}

      <div className="dashboard-header">

        <div>
          <span className="dashboard-eyebrow">
            EVENT MANAGEMENT / CONTROL CENTER
          </span>

          <h2>
            Organizer <span>Dashboard.</span>
          </h2>

          <p>
            Monitor registrations and manage attendee entry.
          </p>
        </div>

        <div className="dashboard-live">
          <span className="live-indicator"></span>
          LIVE DATABASE
        </div>

      </div>


      {/* STATISTICS */}

      <div className="dashboard-stats">

        <article className="stat-card stat-total">
          <div className="stat-card-top">
            <span>TOTAL REGISTRATIONS</span>
            <span className="stat-icon">01</span>
          </div>

          <h3>{students.length}</h3>

          <p>Students registered for the event</p>
        </article>


        <article className="stat-card stat-checked">
          <div className="stat-card-top">
            <span>CHECKED IN</span>
            <span className="stat-icon">02</span>
          </div>

          <h3>{checkedInCount}</h3>

          <p>Attendees who have entered</p>
        </article>


        <article className="stat-card stat-pending">
          <div className="stat-card-top">
            <span>PENDING ENTRY</span>
            <span className="stat-icon">03</span>
          </div>

          <h3>{pendingCount}</h3>

          <p>Registered attendees yet to arrive</p>
        </article>

      </div>


      {/* ATTENDANCE OVERVIEW */}

      <section className="attendance-overview">

        <div className="attendance-heading">
          <div>
            <span className="dashboard-eyebrow">
              ATTENDANCE OVERVIEW
            </span>

            <h3>Entry progress</h3>
          </div>

          <strong>{attendancePercentage}%</strong>
        </div>

        <div className="attendance-track">
          <div
            className="attendance-fill"
            style={{ width: `${attendancePercentage}%` }}
          ></div>
        </div>

        <div className="attendance-footer">
          <span>{checkedInCount} checked in</span>
          <span>{pendingCount} remaining</span>
        </div>

      </section>


      {/* ATTENDEE MANAGEMENT */}

      <section className="attendee-management">

        <div className="attendee-heading">

          <div>
            <span className="dashboard-eyebrow">
              REGISTRATION DATABASE
            </span>

            <h3>Attendee Management</h3>

            <p>
              Search participants and manage their entry status.
            </p>
          </div>

          <div className="attendee-count">
            {filteredStudents.length} RECORDS
          </div>

        </div>


        {/* SEARCH + FILTER */}

        <div className="attendee-controls">

          <div className="attendee-search">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search name, roll number or email..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            {search && (
              <button
                className="clear-search"
                onClick={() => setSearch("")}
              >
                ×
              </button>
            )}
          </div>


          <div className="attendee-filters">

            {["All", "Pending", "Checked In"].map((item) => (
              <button
                key={item}
                className={`filter-button ${
                  filter === item ? "active" : ""
                }`}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}

          </div>

        </div>


        {error && (
          <div className="dashboard-inline-error">
            {error}
          </div>
        )}


        {/* TABLE */}

        {filteredStudents.length === 0 ? (

          <div className="attendee-empty">

            <div className="empty-icon">⌕</div>

            <h4>
              {students.length === 0
                ? "No registrations yet"
                : "No matching attendees"}
            </h4>

            <p>
              {students.length === 0
                ? "Registered students will appear here."
                : "Try another name, roll number or filter."}
            </p>

            {search && (
              <button
                className="empty-reset"
                onClick={() => {
                  setSearch("");
                  setFilter("All");
                }}
              >
                Clear search
              </button>
            )}

          </div>

        ) : (

          <div className="attendee-table-wrapper">

            <table className="attendee-table">

              <thead>
                <tr>
                  <th>PARTICIPANT</th>
                  <th>ROLL NUMBER</th>
                  <th>BRANCH</th>
                  <th>STATUS</th>
                  <th className="action-heading">ACTION</th>
                </tr>
              </thead>


              <tbody>

                {filteredStudents.map((student, index) => {

                  const isCheckedIn = student.status === "Checked In";

                  return (
                    <tr key={student.id}>

                      <td>
                        <div className="participant-cell">

                          <div className="participant-avatar">
                            {student.name?.charAt(0)?.toUpperCase() || "S"}
                          </div>

                          <div className="participant-info">
                            <strong>{student.name || "Unnamed Student"}</strong>
                            <span>{student.email || "No email available"}</span>
                          </div>

                        </div>
                      </td>


                      <td>
                        <span className="roll-number">
                          {student.rollNumber || "—"}
                        </span>
                      </td>


                      <td>
                        <span className="branch-label">
                          {student.branch || "—"}
                        </span>
                      </td>


                      <td>
                        <span
                          className={`status-badge ${
                            isCheckedIn ? "status-complete" : "status-pending"
                          }`}
                        >
                          <span className="status-dot"></span>
                          {student.status || "Unknown"}
                        </span>
                      </td>


                      <td className="action-cell">

                        {isCheckedIn ? (

                          <span className="checked-action">
                            ✓ Checked In
                          </span>

                        ) : (

                          <button
                            className="checkin-button"
                            onClick={() => handleCheckIn(student.id)}
                            disabled={updatingId === student.id}
                          >
                            {updatingId === student.id
                              ? "Processing..."
                              : "Mark Checked In →"}
                          </button>

                        )}

                      </td>

                    </tr>
                  );

                })}

              </tbody>

            </table>

          </div>

        )}

      </section>


      {/* DASHBOARD FOOTER */}

      <div className="dashboard-footer">
        <span>MSIT × GDGC</span>
        <span>ATTENDANCE MANAGEMENT SYSTEM</span>
      </div>

    </div>
  );
}

export default OrganizerDashboard;