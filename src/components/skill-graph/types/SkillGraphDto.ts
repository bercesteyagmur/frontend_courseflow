import { CourseMetaDto } from "./CourseMetaDto";

export type SkillGraphDto = {
  skillId: number;
  skillName: string;
  skillDescription: string | null;

  courses: CourseMetaDto[];

  learned?: boolean;
  isLearned: boolean;

  preSkillId: number[];
  postSkillId: number[];

  parentSkillId: number | null;
  childrenSkillIds: number[];
};
