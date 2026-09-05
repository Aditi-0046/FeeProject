import { useEffect, useState } from "react";
import { getStorageData, setStorageData } from "../utils/localStorage";

function useTeacherMaterials() {
  const [teacherMaterials, setTeacherMaterials] = useState(() => {
    return getStorageData("teacherMaterials", []);
  });

  useEffect(() => {
    setStorageData("teacherMaterials", teacherMaterials);
  }, [teacherMaterials]);

  const addTeacherMaterial = (materialData) => {
    const newMaterial = {
      id: Date.now().toString(),
      ...materialData,
      createdAt: new Date().toISOString(),
    };

    setTeacherMaterials([...teacherMaterials, newMaterial]);
  };

  return {
    teacherMaterials,
    addTeacherMaterial,
  };
}

export default useTeacherMaterials;