import { useMemo } from "react";
import ReactFlow, { Node, Edge } from "reactflow";
import "reactflow/dist/style.css";

import SkillNode from "./SkillNode";
import CourseNode from "./CourseNode";
import LabelNode from "./LabelNode";

import { SkillGraphDto } from "./types/SkillGraphDto";
import { CourseMetaDto } from "./types/CourseMetaDto";

const nodeTypes = {
  skill: SkillNode,
  course: CourseNode,
  label: LabelNode,
};

const SKILL_X_GAP = 320;
const PREREQUISITE_SKILLS_Y_POSITION = 80;
const SELECTED_SKILL_Y_POSITION = 260;
const COURSE_DISTANCE_BELOW_SKILL = 150;
const FOLLOW_UP_SKILLS_Y_POSITION = 650;
const SELECTED_SKILL_X_RIGHT = 150;

type GraphProps = {
  skills: SkillGraphDto[];
  courseSkillMap: { [key: number]: CourseMetaDto[] };
  selectedSkillId: number | null;
  showCoursesForSkillId: number | null;
  pathSkillIds: number[];
  onSkillClick: (skillId: number) => void;
  onClear: () => void;
};

export default function SkillGraph({
  skills,
  courseSkillMap,
  selectedSkillId,
  showCoursesForSkillId,
  pathSkillIds,
  onSkillClick,
  onClear,
}: GraphProps) {
  const graph = useMemo(() => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];

    /* ---------------- FIRST VIEW ---------------- */
    if (selectedSkillId == null) {
      skills.forEach((skill, index) => {
        nodes.push({
          id: `skill-${skill.skillId}`,
          type: "skill",
          position: {
            x: (index % 4) * 340,
            y: Math.floor(index / 4) * 220,
          },
          data: {
            skill,
            isSelected: false,
            isDimmed: false,
            onClick: () => onSkillClick(skill.skillId),
          },
        });
      });

      return { nodes, edges };
    }

    /* ---------------- SELECTED SKILL ---------------- */
    const selectedSkill = skills.find(s => s.skillId === selectedSkillId);
    if (!selectedSkill) return { nodes, edges };

    /* ---------------- PREREQS (PATH) ---------------- */
    const prereqs = skills.filter(
      s => pathSkillIds.includes(s.skillId) && s.skillId !== selectedSkillId
    );

    /* ---------------- POSTREQS ---------------- */
    const postreqs = skills.filter(
      s => !pathSkillIds.includes(s.skillId) && s.skillId !== selectedSkillId
    );

    /* ---------------- LABELS ---------------- */
    nodes.push({
      id: "label-pre",
      type: "label",
      position: { x: 0, y: PREREQUISITE_SKILLS_Y_POSITION - 70 },
      data: { text: "SKILLS YOU MUST LEARN BEFORE:" },
    });

    nodes.push({
      id: "label-post",
      type: "label",
      position: { x: 0, y: FOLLOW_UP_SKILLS_Y_POSITION - 70 },
      data: { text: "SKILLS YOU CAN LEARN AFTER:" },
    });

    /* ---------------- PREREQ NODES ---------------- */
    prereqs.forEach((skill, index) => {
      nodes.push({
        id: `skill-${skill.skillId}`,
        type: "skill",
        position: {
          x: index * SKILL_X_GAP,
          y: PREREQUISITE_SKILLS_Y_POSITION,
        },
        data: {
          skill,
          isSelected: false,
          isDimmed: false,
          onClick: () => onSkillClick(skill.skillId),
        },
      });

      if (index > 0) {
        edges.push({
          id: `edge-pre-${index}`,
          source: `skill-${prereqs[index - 1].skillId}`,
          target: `skill-${skill.skillId}`,
          type: "smoothstep",
          style: { stroke: "#22c55e", strokeWidth: 2 },
        });
      }
    });

    /* ---------------- SELECTED NODE ---------------- */
    const selectedX = prereqs.length * SKILL_X_GAP + SELECTED_SKILL_X_RIGHT;

    nodes.push({
      id: `skill-${selectedSkill.skillId}`,
      type: "skill",
      position: { x: selectedX, y: SELECTED_SKILL_Y_POSITION },
      data: {
        skill: selectedSkill,
        isSelected: true,
        isDimmed: false,
        onClick: () => onSkillClick(selectedSkill.skillId),
      },
    });

    if (prereqs.length > 0) {
      edges.push({
        id: "edge-pre-last",
        source: `skill-${prereqs[prereqs.length - 1].skillId}`,
        target: `skill-${selectedSkill.skillId}`,
        type: "smoothstep",
        style: { stroke: "#22c55e", strokeWidth: 2 },
      });
    }

    /* ---------------- POSTREQ NODES ---------------- */
    postreqs.forEach((skill, index) => {
      nodes.push({
        id: `skill-${skill.skillId}`,
        type: "skill",
        position: {
          x: selectedX + (index + 1) * SKILL_X_GAP,
          y: FOLLOW_UP_SKILLS_Y_POSITION,
        },
        data: {
          skill,
          isSelected: false,
          isDimmed: true,
          onClick: () => {},
        },
      });
    });

    /* ================= COURSE LOGIC (ESKİ HALİYLE GERİ GELDİ) ================= */

    function isSkillUnlocked(skill: SkillGraphDto): boolean {
      if (!skill.preSkillId || skill.preSkillId.length === 0) {
        return true;
      }

      for (let i = 0; i < skill.preSkillId.length; i++) {
        const prereqId = skill.preSkillId[i];
        const prereqSkill = skills.find(s => s.skillId === prereqId);

        if (!prereqSkill || !prereqSkill.isLearned) {
          return false;
        }
      }
      return true;
    }

    const positionMap: Record<number, { x: number; y: number }> = {};

    prereqs.forEach((skill, index) => {
      positionMap[skill.skillId] = {
        x: index * SKILL_X_GAP,
        y: PREREQUISITE_SKILLS_Y_POSITION,
      };
    });

    positionMap[selectedSkill.skillId] = {
      x: selectedX,
      y: SELECTED_SKILL_Y_POSITION,
    };

    prereqs.concat([selectedSkill]).forEach(skill => {
      if (showCoursesForSkillId !== skill.skillId) return;

      const courses = courseSkillMap[skill.skillId] || [];
      const unlocked = isSkillUnlocked(skill);

      courses.forEach((course, i) => {
        const cx = positionMap[skill.skillId].x + (i % 2 === 0 ? -120 : 120);
        const cy =
          positionMap[skill.skillId].y +
          COURSE_DISTANCE_BELOW_SKILL +
          Math.floor(i / 2) * 110;

        nodes.push({
          id: `course-${skill.skillId}-${course.courseId}`,
          type: "course",
          position: { x: cx, y: cy },
          data: {
            course,
            isLocked: !unlocked,
          },
        });

        edges.push({
          id: `edge-course-${skill.skillId}-${course.courseId}`,
          source: `skill-${skill.skillId}`,
          sourceHandle: "course-handle",
          target: `course-${skill.skillId}-${course.courseId}`,
          type: "smoothstep",
          style: unlocked
            ? { stroke: "#6366f1", strokeWidth: 2 }
            : { stroke: "#9ca3af", strokeWidth: 2, strokeDasharray: "6 6" },
        });
      });
    });

    return { nodes, edges };
  }, [
    skills,
    selectedSkillId,
    pathSkillIds,
    courseSkillMap,
    showCoursesForSkillId,
  ]);

  return (
    <div style={{ width: "100%", height: "92vh" }}>
      <ReactFlow
        nodes={graph.nodes}
        edges={graph.edges}
        nodeTypes={nodeTypes}
        onPaneClick={onClear}
        fitView
      />
    </div>
  );
}
