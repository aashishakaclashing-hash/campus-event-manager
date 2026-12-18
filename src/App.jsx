import "./App.css";
import { useEffect, useState } from "react";
import { signOut } from "firebase/auth";

import { auth } from "./services/firebase";
import { useAuth } from "./AuthContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import GoogleLogin from "./components/GoogleLogin";
import StudentRegistration from "./components/StudentRegistration";
import OrganizerDashboard from "./components/organizerDashboard";

import campusPhoto from "./assets/campus event.jpeg";

import {
  getStudentRegistration,
  subscribeToStudentRegistration
} from "./services/studentService";

import { checkOrganizer } from "./services/organizerService";


function App() {
  const { user, loading } = useAuth();

  // THEME
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("campus-event-theme") || "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("campus-event-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => prev === "light" ? "dark" : "light");
  };


  // USER ACCESS
  const [student, setStudent] = useState(null);
  const [isOrganizer, setIsOrganizer] = useState(false);
  const [checkingAccess, setCheckingAccess] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);


  // AUTHENTICATION AND ACCESS CHECK
  useEffect(() => {
    let cancelled = false;
    let unsubscribe = null;

    async function checkAccess() {
      if (loading) return;

      if (!user) {
        setStudent(null);
        setIsOrganizer(false);
        setCheckingAccess(false);
        setError("");
        return;
      }

      setCheckingAccess(true);
      setError("");

      try {
        const organizer = await checkOrganizer(user.uid);

        if (cancelled) return;

        setIsOrganizer(organizer);

        if (organizer) {
          setStudent(null);
        } else {
          const registration = await getStudentRegistration(user.uid);

          if (cancelled) return;

          setStudent(registration);

          if (registration) {
            unsubscribe = subscribeToStudentRegistration(
              user.uid,
              (updatedStudent) => {
                if (!cancelled) {
                  setStudent(updatedStudent);
                }
              },
              (err) => {
                console.error(err);

                if (!cancelled) {
                  setError("Unable to sync your event pass.");
                }
              }
            );
          }
        }

      } catch (err) {
        console.error("Access Error:", err);

        if (!cancelled) {
          setError("Unable to verify account access.");
        }

      } finally {
        if (!cancelled) {
          setCheckingAccess(false);
        }
      }
    }

    checkAccess();

    return () => {
      cancelled = true;

      if (unsubscribe) {
        unsubscribe();
      }
    };

  }, [user, loading, refresh]);


  // LOGOUT
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.error(err);
      setError("Unable to logout.");
    }
  };


  // LOADING
  if (loading) {
    return (
      <div className="app-container">
        <p>Loading...</p>
      </div>
    );
  }


  return (
    <div className="app-container" data-theme={theme}>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
      />


      {/* PUBLIC WEBSITE */}

      {!user || !isOrganizer ? (

        <>

          <Hero />


          <main>

            {/* ABOUT */}

            <section className="intro-section" id="about">

              <div className="section-container intro-grid">

                <div>

                  <span className="section-label">
                    01 / ABOUT
                  </span>

                  <h2 className="section-heading">
                    A campus event.
                    <br />
                    <span>One shared space.</span>
                  </h2>

                </div>


                <div className="intro-copy">

                  <p>
                    Meghnad Saha Institute of Technology and
                    Google Developer Group on Campus come
                    together for this campus event.
                  </p>

                  <p>
                    Find event information, explore the
                    experience and complete your registration
                    from one place.
                  </p>


                  {/* CAMPUS IMAGE */}

                  <div className="campus-image">

                    <img
                      src={campusPhoto}
                      alt="Meghnad Saha Institute of Technology Campus"
                    />

                    <span>
                      MEGHNAD SAHA INSTITUTE OF TECHNOLOGY
                    </span>

                  </div>

                </div>

              </div>

            </section>


            {/* OVERVIEW */}

            <section className="highlights-section" id="highlights">

              <div className="section-container">

                <div className="section-heading-row">

                  <div>

                    <span className="section-label">
                      02 / OVERVIEW
                    </span>

                    <h2 className="section-heading">
                      The event, <span>at a glance.</span>
                    </h2>

                  </div>


                  <p className="section-aside">
                    Information and updates related to the
                    campus event will be shared here.
                  </p>

                </div>


                <div className="overview-grid">

                  <article className="overview-card overview-card-dark">

                    <span className="overview-number">
                      01
                    </span>

                    <div>

                      <span className="overview-kicker">
                        HOST INSTITUTION
                      </span>

                      <h3>MSIT</h3>

                      <p>
                        Meghnad Saha Institute of Technology
                      </p>

                    </div>

                  </article>


                  <article className="overview-card overview-card-red">

                    <span className="overview-number">
                      02
                    </span>

                    <div>

                      <span className="overview-kicker">
                        ORGANISER
                      </span>

                      <h3>GDGC</h3>

                      <p>
                        Google Developer Group on Campus
                      </p>

                    </div>

                  </article>


                  <article className="overview-card overview-card-light">

                    <span className="overview-number">
                      03
                    </span>

                    <div>

                      <span className="overview-kicker">
                        PARTICIPATION
                      </span>

                      <h3>Register now.</h3>

                      <p>
                        Secure your spot and get your digital
                        event pass.
                      </p>

                    </div>

                  </article>

                </div>

              </div>

            </section>


            {/* EVENT DETAILS */}

            <section className="details-section" id="details">

              <div className="section-container details-grid">

                <div>

                  <span className="section-label">
                    03 / EVENT DETAILS
                  </span>

                  <h2 className="section-heading">
                    Know before
                    <br />
                    <span>you arrive.</span>
                  </h2>

                </div>


                <div className="details-panel">

                  <div className="detail-row">
                    <span>Institution</span>
                    <strong>MSIT</strong>
                  </div>

                  <div className="detail-row">
                    <span>Organiser</span>
                    <strong>GDGC</strong>
                  </div>

                  <div className="detail-row">
                    <span>Date & time</span>
                    <strong>To be announced</strong>
                  </div>

                  <div className="detail-row">
                    <span>Venue</span>
                    <strong>To be announced</strong>
                  </div>

                </div>

              </div>

            </section>


            {/* REGISTRATION */}

            <section className="registration-section" id="register">

              <div className="section-container registration-grid">


                <div className="registration-copy">

                  <span className="section-label">
                    04 / REGISTRATION
                  </span>

                  <h2 className="section-heading">
                    Your place
                    <br />
                    <span>starts here.</span>
                  </h2>

                  <p>
                    Sign in with your Google account to register
                    and access your digital event pass.
                  </p>

                </div>


                <div className="registration-box">

                  {checkingAccess ? (

                    <p>Checking account access...</p>

                  ) : error ? (

                    <div className="auth-message">

                      <p>{error}</p>

                      <button
                        className="secondary-button"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>

                    </div>

                  ) : !user ? (

                    <>

                      <span className="registration-step">
                        GET STARTED
                      </span>

                      <h3>Sign in to continue.</h3>

                      <p>
                        Use your Google account to proceed.
                      </p>

                      <GoogleLogin />

                    </>

                  ) : student ? (

                    /* DIGITAL EVENT PASS */

                    <div className="event-pass">


                      <div className="ticket-top">

                        <div className="ticket-brand">

                          <span className="ticket-brand-msit">
                            MSIT
                          </span>

                          <span className="ticket-brand-cross">
                            ×
                          </span>

                          <span className="ticket-brand-google">
                            <i>G</i>
                            <b>D</b>
                            <em>G</em>
                            <strong>C</strong>
                          </span>

                        </div>


                        <span className="ticket-top-label">
                          OFFICIAL PARTICIPANT PASS
                        </span>

                      </div>



                      <div className="ticket-main">

                        <p className="ticket-eyebrow">
                          YOUR REGISTRATION IS CONFIRMED
                        </p>

                        <h3>
                          Digital Event
                          <br />
                          <span>Pass.</span>
                        </h3>

                        <p className="ticket-event-name">
                          CAMPUS EVENT
                          <span>·</span>
                          MSIT
                        </p>


                        <div className="ticket-attendee">

                          <span className="ticket-field-label">
                            PARTICIPANT
                          </span>

                          <strong>
                            {student.name}
                          </strong>

                          <span className="ticket-email">
                            {student.email}
                          </span>

                        </div>


                        <div className="ticket-meta">

                          <div>

                            <span className="ticket-field-label">
                              ROLL NUMBER
                            </span>

                            <strong>
                              {student.rollNumber}
                            </strong>

                          </div>


                          <div>

                            <span className="ticket-field-label">
                              BRANCH
                            </span>

                            <strong>
                              {student.branch}
                            </strong>

                          </div>

                        </div>

                      </div>



                      <div className="ticket-stub">

                        <span className="ticket-field-label">
                          MSIT × GDGC
                        </span>


                        <div className="ticket-seal">
                          <span>MSIT</span>
                        </div>


                        <span className="ticket-field-label">
                          ENTRY STATUS
                        </span>


                        <strong
                          className={`ticket-status ${
                            student.status?.toLowerCase() === "checked in"
                              ? "checked-in"
                              : "registered"
                          }`}
                        >
                          {student.status || "Registered"}
                        </strong>


                        <div className="ticket-stub-code">

                          <span className="ticket-field-label">
                            PASS HOLDER
                          </span>

                          <strong>
                            {student.rollNumber}
                          </strong>

                        </div>


                        <span className="ticket-stub-footer">
                          PRESENT THIS PASS AT ENTRY
                        </span>

                      </div>



                      <div className="ticket-bottom">

                        <span>
                          GOOGLE DEVELOPER GROUP ON CAMPUS
                        </span>

                        <span>
                          MEGHNAD SAHA INSTITUTE OF TECHNOLOGY
                        </span>

                      </div>



                      <button
                        className="secondary-button"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>

                    </div>

                  ) : (

                    <>

                      <StudentRegistration
                        onRegistered={() => {
                          setRefresh((prev) => prev + 1);
                        }}
                      />


                      <button
                        className="secondary-button"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>

                    </>

                  )}

                </div>

              </div>

            </section>

          </main>



          {/* FOOTER */}

          <footer className="site-footer">

            <div className="section-container footer-inner">

              <div>

                <strong>MSIT × GDGC</strong>

                <p>
                  Google Developer Group on Campus
                </p>

              </div>

              <span>
                Campus Event · MSIT
              </span>

            </div>

          </footer>

        </>

      ) : (

        /* ORGANIZER DASHBOARD */

        <main className="organizer-page">

          <section className="section-container organizer-container">

            {checkingAccess ? (

              <p>Checking account access...</p>

            ) : error ? (

              <div className="auth-message">
                <p>{error}</p>
              </div>

            ) : (

              <>

                <span className="section-label">
                  ORGANIZER ACCESS
                </span>

                <h1 className="section-heading">
                  Welcome, <span>{user.displayName}.</span>
                </h1>

                <OrganizerDashboard />


                <button
                  className="secondary-button"
                  onClick={handleLogout}
                >
                  Logout
                </button>

              </>

            )}

          </section>

        </main>

      )}

    </div>
  );
}

export default App;