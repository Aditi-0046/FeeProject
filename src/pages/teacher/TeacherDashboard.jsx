
import { useMemo } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../../components/common/EmptyState";
import useQuizzes from "../../hooks/useQuizzes";
import useTeacherMaterials from "../../hooks/useTeacherMaterials";
import useTeacherSubjects from "../../hooks/useTeacherSubjects";

function TeacherDashboard() {
  const { teacherSubjects } = useTeacherSubjects();
  const { teacherMaterials } = useTeacherMaterials();
  const { quizzes } = useQuizzes();

  const stats = useMemo(() => {
    const totalTopics = teacherSubjects.reduce((total, subject) => {
      return total + subject.topics.length;
    }, 0);

    return {
      subjects: teacherSubjects.length,
      topics: totalTopics,
      materials: teacherMaterials.length,
      quizzes: quizzes.length,
    };
  }, [teacherSubjects, teacherMaterials, quizzes]);

  return (
    <section className="teacher-page">
      <div className="page-heading">
        <div>
          <p className="page-eyebrow">TEACHER DASHBOARD</p>
          <h2>Teaching Overview</h2>
          <p>Manage subjects, add material, and prepare practice quizzes.</p>
        </div>

        <Link to="/teacher/create-quiz" className="btn btn-primary">
          Create Quiz
        </Link>
      </div>

      <div className="stats-grid teacher-stats-grid">
        <article className="stat-card">
          <p>Subjects</p>
          <h3>{stats.subjects}</h3>
        </article>

        <article className="stat-card">
          <p>Topics</p>
          <h3>{stats.topics}</h3>
        </article>

        <article className="stat-card">
          <p>Study Material</p>
          <h3>{stats.materials}</h3>
        </article>

        <article className="stat-card">
          <p>Created Quizzes</p>
          <h3>{stats.quizzes}</h3>
        </article>
      </div>

      <section className="teacher-action-section">
        <h3>Quick actions</h3>

        <div className="teacher-actions-grid">
          <Link to="/teacher/subjects" className="teacher-action-link">
            <span>1</span>
            Add subjects and topics
          </Link>

          <Link to="/teacher/material" className="teacher-action-link">
            <span>2</span>
            Add study material
          </Link>

          <Link to="/teacher/create-quiz" className="teacher-action-link">
            <span>3</span>
            Generate an MCQ quiz
          </Link>
        </div>
      </section>

      <section className="subject-list-section">
        <div className="section-heading-row">
          <h3>Recent Quizzes</h3>

          {quizzes.length > 0 && (
            <Link to="/teacher/quizzes" className="text-link">
              View all quizzes
            </Link>
          )}
        </div>

        {quizzes.length === 0 ? (
          <EmptyState message="No quizzes created yet. Add material and create your first quiz." />
        ) : (
          <div className="quiz-list">
            {quizzes.slice(0, 3).map((quiz) => (
              <article className="quiz-item" key={quiz.id}>
                <div>
                  <h4>{quiz.title}</h4>
                  <p>
                    {quiz.subjectName} · {quiz.topicName}
                  </p>
                </div>

                <Link
                  to={`/teacher/quizzes/${quiz.id}`}
                  className="text-link"
                >
                  Preview
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </section>
  );
}

export default TeacherDashboard;