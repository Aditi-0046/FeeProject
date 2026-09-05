import { useEffect, useState } from "react";
import { getStorageData, setStorageData } from "../utils/localStorage";

function useQuizzes() {
  const [quizzes, setQuizzes] = useState(() => {
    return getStorageData("quizzes", []);
  });

  useEffect(() => {
    setStorageData("quizzes", quizzes);
  }, [quizzes]);

  const addQuiz = (quizData) => {
    const newQuiz = {
      id: Date.now().toString(),
      ...quizData,
      createdAt: new Date().toISOString(),
    };

    setQuizzes([...quizzes, newQuiz]);
  };

  return {
    quizzes,
    addQuiz,
  };
}

export default useQuizzes;