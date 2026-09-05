import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/routes/ProtectedRoute";
import StudentLayout from "./layouts/StudentLayout";
import TeacherLayout from "./layouts/TeacherLayout";

import Home from "./pages/public/Home";
import Login from "./pages/public/Login";
import Signup from "./pages/public/Signup";

import StudentDashboard from "./pages/student/StudentDashboard";
import StudentSubjects from "./pages/student/Subjects";
import SubjectDetails from "./pages/student/SubjectDetails";
import StudyMaterial from "./pages/student/StudyMaterial";
import Summary from "./pages/student/Summary";
import Questions from "./pages/student/Questions";
import QuizList from "./pages/student/QuizList";
import QuizAttempt from "./pages/student/QuizAttempt";
import QuizResult from "./pages/student/QuizResult";

import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherSubjects from "./pages/teacher/Subjects";
import TeacherMaterial from "./pages/teacher/Material";
import CreateQuiz from "./pages/teacher/CreateQuiz";
import MyQuizzes from "./pages/teacher/MyQuizzes";
import QuizPreview from "./pages/teacher/QuizPreview";

import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Student protected routes */}
      <Route element={<ProtectedRoute allowedRole="student" />}>
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="subjects" element={<StudentSubjects />} />
          <Route path="subjects/:subjectId" element={<SubjectDetails />} />
          <Route path="material" element={<StudyMaterial />} />
          <Route path="summary" element={<Summary />} />
          <Route path="questions" element={<Questions />} />
          <Route path="quiz-list" element={<QuizList />} />
          <Route path="quiz/:quizId" element={<QuizAttempt />} />
          <Route path="result/:quizId" element={<QuizResult />} />
        </Route>
      </Route>

      {/* Teacher protected routes */}
      <Route element={<ProtectedRoute allowedRole="teacher" />}>
        <Route path="/teacher" element={<TeacherLayout />}>
          <Route index element={<TeacherDashboard />} />
          <Route path="subjects" element={<TeacherSubjects />} />
          <Route path="material" element={<TeacherMaterial />} />
          <Route path="create-quiz" element={<CreateQuiz />} />
          <Route path="quizzes" element={<MyQuizzes />} />
          <Route path="quizzes/:quizId" element={<QuizPreview />} />
        </Route>
      </Route>

      {/* Common protected page */}
      <Route element={<ProtectedRoute />}>
        <Route path="/profile" element={<Profile />} />
      </Route>

      {/* 404 page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;