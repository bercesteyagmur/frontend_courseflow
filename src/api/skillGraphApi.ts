import API from "./API";
import { SkillGraphDto } from "../components/skill-graph/types/SkillGraphDto";

/** BASE GRAPH — PostgreSQL */
export async function getAllSkillsFromPostgres(): Promise<SkillGraphDto[]> {
  const response = await API.get("/skills/list");
  return response.data;
}

/** PATH OVERLAY — Neo4j */
export async function getPathToGoal(skillId: number): Promise<SkillGraphDto[]> {
  const response = await API.get("/recommendations/path/togoal", {
    params: { skillId },
  });
  return response.data;
}

export async function getCourseSkillGraph() {
  const response = await API.get("/graph/course-skill");
  return response.data;
}
