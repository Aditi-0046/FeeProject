import { NavLink } from "react-router-dom";

function Sidebar({ role }) {
  const studentLinks = [
    { label: "Dashboard", path: "/student" },
    { label: "Subjects", path: "/student/subjects" },
    { label: "Study Material", path: "/student/material" },
    { label: "Summary", path: "/student/summary" },
    { label: "Questions", path: "/student/questions" },
    { label: "Quizzes", path: "/student/quiz-list" },
  ];

  const teacherLinks = [
    { label: "Dashboard", path: "/teacher" },
    { label: "Subjects", path: "/teacher/subjects" },
    { label: "Study Material", path: "/teacher/material" },
    { label: "Create Quiz", path: "/teacher/create-quiz" },
    { label: "My Quizzes", path: "/teacher/quizzes" },
  ];

  const links = role === "teacher" ? teacherLinks : studentLinks;

  return (
    <aside className="sidebar" aria-label={`${role} dashboard navigation`}>
      <div className="sidebar-heading">
        <p>STUDYMATE</p>
        <h2>{role === "teacher" ? "Teacher Panel" : "Student Panel"}</h2>
      </div>

      <nav className="sidebar-nav">
        {links.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/student" || path === "/teacher"}
            className={({ isActive }) =>
              isActive ? "sidebar-link sidebar-link-active" : "sidebar-link"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;