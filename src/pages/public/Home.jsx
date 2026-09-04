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
            <h1>
              Organize your studies with{" "}
              <span className="highlight"><br/>     StudyMate</span>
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