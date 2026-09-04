import { Link } from "react-router-dom";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

function Home() {
  return (
    <div className="home-page">
      <Navbar />

      <main className="home-main">
        <section className="hero">
          <div className="container hero-content">
            <div className="hero-logo" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>

            <h1>
              Organize your studies with{" "}
              <span className="highlight">StudyMate</span>
            </h1>

            <p className="hero-sub">
              A simple study-management website for students and teachers.
              Add subjects, track topics, store notes, and generate summaries
              and quizzes—all in your browser.
            </p>

            <div className="hero-actions">
              <Link to="/signup" className="btn btn-primary">
                Get started
              </Link>

              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
            </div>
          </div>
        </section>

        <section className="features">
          <div className="container">
            <h2 className="section-title text-center">What can you do?</h2>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                </div>

                <h3>For Students</h3>

                <ul>
                  <li>Add subjects and topics</li>
                  <li>Store study notes</li>
                  <li>Generate summaries and questions</li>
                  <li>Track progress per subject</li>
                  <li>Attempt MCQ quizzes</li>
                </ul>
              </div>

              <div className="feature-card">
                <div className="feature-icon" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <polyline points="14 2 14 8 20 8" />
                    <path d="M12 18v-6" />
                    <path d="M9 15l3 3 3-3" />
                  </svg>
                </div>

                <h3>For Teachers</h3>

                <ul>
                  <li>Create subjects and material</li>
                  <li>Generate questions from notes</li>
                  <li>Create MCQ quizzes</li>
                  <li>Preview and manage quizzes</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;