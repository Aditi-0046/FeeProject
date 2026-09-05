import { useEffect, useState } from "react";
import { getStorageData, setStorageData } from "../utils/localStorage";

function useMaterials() {
  const [materials, setMaterials] = useState(() => {
    return getStorageData("materials", []);
  });

  const [summaries, setSummaries] = useState(() => {
    return getStorageData("summaries", []);
  });

  const [savedQuestions, setSavedQuestions] = useState(() => {
    return getStorageData("savedQuestions", []);
  });

  useEffect(() => {
    setStorageData("materials", materials);
  }, [materials]);

  useEffect(() => {
    setStorageData("summaries", summaries);
  }, [summaries]);

  useEffect(() => {
    setStorageData("savedQuestions", savedQuestions);
  }, [savedQuestions]);

  const addMaterial = (materialData) => {
    const newMaterial = {
      id: Date.now().toString(),
      ...materialData,
      createdAt: new Date().toISOString(),
    };

    setMaterials([...materials, newMaterial]);
  };

  const saveSummary = (summaryData) => {
    const newSummary = {
      id: Date.now().toString(),
      ...summaryData,
      createdAt: new Date().toISOString(),
    };

    setSummaries([...summaries, newSummary]);
  };

  const saveQuestions = (questionsData) => {
    const newQuestionSet = {
      id: Date.now().toString(),
      ...questionsData,
      createdAt: new Date().toISOString(),
    };

    setSavedQuestions([...savedQuestions, newQuestionSet]);
  };

  return {
    materials,
    summaries,
    savedQuestions,
    addMaterial,
    saveSummary,
    saveQuestions,
  };
}

export default useMaterials;