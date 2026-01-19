import API from "./API";
import { SkillGraphDto } from "../components/skill-graph/types/SkillGraphDto";

export async function getAllSkillGraph(): Promise<SkillGraphDto[]> {
  const response = await API.get("/recommendations/all");
  return response.data;
}

export async function getPathToGoal(skillId: number): Promise<SkillGraphDto[]> {
  const response = await API.get("/recommendations/path/togoal", {
    params: { skillId },}); 
    return response.data;
}

export async function getCourseSkillGraph() {
  const response = await API.get("/graph/course-skill");
  return response.data;
}
