import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import EmptyState from "../../components/common/EmptyState";
import useQuizzes from "../../hooks/useQuizzes";
import useQuizResults from "../../hooks/useQuizResults";

function QuizAttempt() {
  const { quizId } = useParams();
  const navigate = useNavigate();

  const { quizzes } = useQuizzes();
  const { addQuizResult } = useQuizResults();

  const quiz = quizzes.find((item) => item.id === quizId);

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!quiz) {
    return (
      <section className="student-page">
        <EmptyState message="Quiz not found. It may have been removed or the link is incorrect." />

        <Link to="/student/quiz-list" className="btn btn-primary">
          Back to Quizzes
        </Link>
      </section>
    );
  }

  const handleOptionSelect = (questionId, option) => {
    if (submitted) {
      return;
    }

    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: option,
    });
  };

  const handleSubmit = () => {
    if (Object.keys(selectedAnswers).length !== quiz.questions.length) {
      alert("Please answer all questions before submitting.");
      return;
    }

    let correctCount = 0;

    quiz.questions.forEach((question) => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correctCount += 1;
      }
    });

    const percentage = Math.round((correctCount / quiz.questions.length) * 100);

    const resultData = {
      quizId: quiz.id,
      quizTitle: quiz.title,
      subjectName: quiz.subjectName,
      topicName: quiz.topicName,
      totalQuestions: quiz.questions.length,
      correctAnswers: correctCount,
      percentage,
      selectedAnswers,
      questions: quiz.questions,
    };

    addQuizResult(resultData);
    setSubmitted(true);

    setTimeout(() => {
      navigate(`/student/result/${resultData.quizId}`);
    }, 500);
  };

  const isAllAnswered =
    Object.keys(selectedAnswers).length === quiz.questions.length;

  return (
    <section className="student-page">
      <Link to="/student/quiz-list" className="text-link">
        ← Back to Quizzes
      </Link>

      <div className="page-heading quiz-attempt-heading">
        <div>
          <p className="page-eyebrow">QUIZ ATTEMPT</p>
          <h2>{quiz.title}</h2>
          <p>
            {quiz.subjectName} · {quiz.topicName} · {quiz.difficulty}
          </p>
        </div>

        <strong className="quiz-question-count">
          {quiz.questions.length} Questions
        </strong>
      </div>

      <section className="quiz-attempt-list">
        {quiz.questions.map((question, index) => {
          const selectedOption = selectedAnswers[question.id];

          return (
            <article className="attempt-question-card" key={question.id}>
              <h3>
                {index + 1}. {question.question}
              </h3>

              <div className="attempt-options">
                {question.options.map((option, optionIndex) => {
                  const optionLetter = String.fromCharCode(65 + optionIndex);

                  const isSelected = selectedOption === option;

                  return (
                    <label
                      key={`${question.id}-${optionIndex}`}
                      className={`attempt-option ${
                        isSelected ? "attempt-option-selected" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option}
                        checked={isSelected}
                        onChange={() =>
                          handleOptionSelect(question.id, option)
                        }
                        disabled={submitted}
                        className="sr-only"
                      />

                      <span className="option-letter">{optionLetter}.</span>
                      <span className="option-text">{option}</span>
                    </label>
                  );
                })}
              </div>
            </article>
          );
        })}
      </section>

      {!submitted && (
        <div className="quiz-submit-row">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleSubmit}
            disabled={!isAllAnswered}
          >
            Submit Quiz
          </button>

          {!isAllAnswered && (
            <p className="small-muted-text">
              Answer all questions before submitting.
            </p>
          )}
        </div>
      )}
    </section>
  );
}

export default QuizAttempt;