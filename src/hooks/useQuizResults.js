import { useEffect, useState } from "react";
import { getStorageData, setStorageData } from "../utils/localStorage";

function useQuizResults() {
  const [quizResults, setQuizResults] = useState(() => {
    return getStorageData("quizResults", []);
  });

  useEffect(() => {
    setStorageData("quizResults", quizResults);
  }, [quizResults]);

  const addQuizResult = (resultData) => {
    const newResult = {
      id: Date.now().toString(),
      ...resultData,
      attemptedAt: new Date().toISOString(),
    };

    setQuizResults([...quizResults, newResult]);
  };

  return {
    quizResults,
    addQuizResult,
  };
}

export default useQuizResults;