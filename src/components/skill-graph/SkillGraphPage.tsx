import { useEffect, useState } from "react";
import SkillGraph from "./SkillGraph";
import { SkillGraphDto } from "./types/SkillGraphDto";
import { CourseMetaDto } from "./types/CourseMetaDto";

import {
  getAllSkillsFromPostgres, // BASE GRAPH (PostgreSQL)
  getPathToGoal,            // PATH overlay (Neo4j)
  getCourseSkillGraph       // Course relations
} from "../../api/skillGraphApi"
/*
HERE:
- data is fetched from backend
-
*/
export default function SkillGraphPage() {
  const [allSkills, setAllSkills] = useState<SkillGraphDto[]>([]);
  const [pathSkillIds, setPathSkillIds] = useState<number[]>([]);
  // stores the currently selected skill ID.
  const [selectedSkillId, setSelectedSkillId] = useState<number | null>(null);
   /* stores which skill's courses are currently visible.
    null means: no courses are shown
  */
  const [showCoursesForSkillId, setShowCoursesForSkillId] = useState<number | null>(null);

  // maps skillId -> list of courses for that skill
  // e.g. 1: [courseA, courseB]
  const [courseSkillMap, setCourseSkillMap] = useState<{ [key: number]: CourseMetaDto[];}>({});

  useEffect(function () { loadInitialData();}, []);

   // fetches datas from backend and resets the page state.
 async function loadInitialData() {
  // 1️⃣ BASE GRAPH — tüm skill’ler (PostgreSQL)
  const allSkillsFromDb = await getAllSkillsFromPostgres();

  // 2️⃣ Course–Skill relations (değişmedi)
  const skillCourseRelations = await getCourseSkillGraph();

  const coursesGroupedBySkillId: { [key: number]: CourseMetaDto[] } = {};
  for (const relation of skillCourseRelations) {
    if (!coursesGroupedBySkillId[relation.skillId]) {
      coursesGroupedBySkillId[relation.skillId] = [];
    }
    coursesGroupedBySkillId[relation.skillId].push({
      courseId: relation.courseId,
      courseName: relation.courseName,
      courseDescription: relation.courseDescription,
    });
  }

  // 3️⃣ STATE’leri set et
  setAllSkills(allSkillsFromDb);   // 🔥 ARTIK BOŞ KALMAZ
  setCourseSkillMap(coursesGroupedBySkillId);
  setSelectedSkillId(null);
  setPathSkillIds([]);
  setShowCoursesForSkillId(null);
}

  async function handleSkillClick(skillId: number) {
    //first click -> generate path
    if (selectedSkillId == null) {
      const path = await getPathToGoal(skillId);
      setSelectedSkillId(skillId);
      setPathSkillIds(path.map(p => p.skillId));
      setShowCoursesForSkillId(null);
      return;
    }

    /* secod click (path already visible):
    show courses for the clicked skill
    */
    if (showCoursesForSkillId == skillId) {
      setShowCoursesForSkillId(null);
    } else {
      setShowCoursesForSkillId(skillId);
    }
  }

  // it is triggered when user clicks on empty canvas
  function handleClear() {
    loadInitialData();
  }

  return (
   <SkillGraph
    skills={allSkills}
    courseSkillMap={courseSkillMap}
    selectedSkillId={selectedSkillId}
    showCoursesForSkillId={showCoursesForSkillId}
    onSkillClick={handleSkillClick}
    onClear={handleClear}
  />
);

}
