import { useMemo } from "react";
import ReactFlow, { Node, Edge } from "reactflow";
import "reactflow/dist/style.css";

import SkillNode from "./SkillNode";
import CourseNode from "./CourseNode";
import LabelNode from "./LabelNode";

import { SkillGraphDto } from "./types/SkillGraphDto";
import { CourseMetaDto } from "./types/CourseMetaDto";

/*
  - skill  -> SkillNode component
  - course -> CourseNode component
*/
const nodeTypes = {
  skill: SkillNode,
  course: CourseNode,
  label: LabelNode,
};

/* for positioning nodes
  these values control spacing and vertical levels.
*/
const SKILL_X_GAP = 320;
const PREREQUISITE_SKILLS_Y_POSITION = 80;
const SELECTED_SKILL_Y_POSITION = 260;
const COURSE_DISTANCE_BELOW_SKILL = 150;
const FOLLOW_UP_SKILLS_Y_POSITION = 650;
const SELECTED_SKILL_X_RIGHT = 150;

/*
  Props come from SkillGraphPage
  IMPORTANT!!!!
  SkillGraph itself does NOT fetch data.
  It only RECEIVES data and DRAWS the graph.
*/
type graphProps = {
  skills: SkillGraphDto[];
  courseSkillMap: { [key: number]: CourseMetaDto[] };
  selectedSkillId: number | null;
  showCoursesForSkillId: number | null;
  onSkillClick: (skillId: number) => void;
  onClear: () => void;
};

export default function SkillGraph(graphProps: graphProps) {
  const {
    skills,
    courseSkillMap,
    selectedSkillId,
    showCoursesForSkillId,
    onSkillClick,
    onClear,
  } = graphProps;

  /*
    useMemo remembers the result of a calculatio so it doesn’t run again unless something important changes
    it recalculates the graph ONLY when
    - skills
    - selectedSkillId
    - showCoursesForSkillId
    - courseSkillMap
    change!!!
  */
  //  broweser will later read this data and draw the graph
  const graph = useMemo(() => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];

    /* IMPORTANT!!!!
  This code does NOT create HTML DOM elements directly
  It only CREATES DATA (nodes + edges)
  */

    // --- FIRST VIEW (no skill selected) ---

    // If selectedSkillId is null, we show all skills

    if (selectedSkillId == null) {
      skills.forEach(function (skillItem, index) {
        nodes.push({
          id: "skill-" + skillItem.skillId,
          // type: "skill" means: render this node with the SkillNode component.
          type: "skill",
          //position decides where the node is placed on the canvas.
          // we create a 4-column grid:
          position: {
            x: (index % 4) * 340,
            y: Math.floor(index / 4) * 220,
          },
          data: {
            skill: skillItem,
            isSelected: false,
            isDimmed: false,
            onClick: function () {
              onSkillClick(skillItem.skillId);
            },
          },
        });
      });
      // no edges in this view
      // so we return nodes + empty edges.
      return { nodes: nodes, edges: edges };
    }

    // --- PATH VIEW (one skill is selected) ---

    // it finds: the selected skill object by using the selectedSkillId.
    let selectedSkill: SkillGraphDto | undefined = undefined;
    for (let i = 0; i < skills.length; i++) {
      if (skills[i].skillId == selectedSkillId) {
        selectedSkill = skills[i];
      }
    }
    if (!selectedSkill) {
      return { nodes: nodes, edges: edges };
    }

    // ---   PREREQUISITE SKILLS  ---
    // Prerequisites are skills that must be learned BEFORE the selected skill
    const prereqs = skills.filter((s) => {
  return (
    Array.isArray(selectedSkill!.preSkillId) &&
    selectedSkill!.preSkillId.includes(s.skillId)
  );
});

    prereqs.sort(function (a, b) {
      return a.skillName.localeCompare(b.skillName);
    });

    // ---  POST-REQUIREMENT SKILLS ---
    const postreqs = skills.filter((s) => {
  return (
    Array.isArray(s.preSkillId) &&
    s.preSkillId.includes(selectedSkill!.skillId)
  );
});


    /* LABELS */

    // label for prerequisite skills row
    nodes.push({
      id: "label-pre",
      type: "label",
      position: {
        x: 0, // start of prereq row
        y: PREREQUISITE_SKILLS_Y_POSITION - 70,
      },
      data: { text: "SKILLS YOU MUST LEARN BEFORE:" },
    });

    nodes.push({
      id: "label-post",
      type: "label",
      position: {
        x: 0,// start of post skills row
        y: FOLLOW_UP_SKILLS_Y_POSITION - 70,
      },
      data: { text: "SKILLS YOU CAN LEARN AFTER:" },
    });

    //  PREREQ SKILL NODES
    prereqs.forEach(function (skill, index) {
      nodes.push({
        id: "skill-" + skill.skillId,
        type: "skill",
        position: {
          x: index * SKILL_X_GAP,
          y: PREREQUISITE_SKILLS_Y_POSITION,
        },
        data: {
          skill: skill,
          isSelected: false,
          isDimmed: false,
          onClick: function () {
            onSkillClick(skill.skillId);
          },
        },
      });

      /*
        Connect prerequisite skills with edges.
        edges.push also only CREATES DATA!!!
      */
      if (index > 0) {
        edges.push({
          id: "edge-pre-" + prereqs[index - 1].skillId + "-" + skill.skillId,
          source: "skill-" + prereqs[index - 1].skillId,
          target: "skill-" + skill.skillId,
          type: "smoothstep",
          style: { stroke: "#22c55e", strokeWidth: 2 },
        });
      }
    });

    /* SELECTED SKILL NODE */
    const selectedX = prereqs.length * SKILL_X_GAP + SELECTED_SKILL_X_RIGHT;

    nodes.push({
      id: "skill-" + selectedSkill.skillId,
      type: "skill",
      position: { x: selectedX, y: SELECTED_SKILL_Y_POSITION },
      data: {
        skill: selectedSkill,
        isSelected: true,
        isDimmed: false,
        onClick: function () {
          onSkillClick(selectedSkill!.skillId);
        },
      },
    });

    if (prereqs.length > 0) {
      edges.push({
        id: "edge-pre-last",
        source: "skill-" + prereqs[prereqs.length - 1].skillId,
        target: "skill-" + selectedSkill.skillId,
        type: "smoothstep",
        style: { stroke: "#22c55e", strokeWidth: 2 },
      });
    }

    /* POSTREQ SKILLS */
    postreqs.forEach(function (skill, index) {
      nodes.push({
        id: "skill-" + skill.skillId,
        type: "skill",
        position: {
          x: selectedX + (index + 1) * SKILL_X_GAP,
          y: FOLLOW_UP_SKILLS_Y_POSITION,
        },
        data: {
          skill: skill,
          isSelected: false,
          isDimmed: true,
          onClick: function () {},
        },
      });

      edges.push({
        id: "edge-post-" + selectedSkill!.skillId + "-" + skill.skillId,
        source:
          index == 0
            ? "skill-" + selectedSkill!.skillId
            : "skill-" + postreqs[index - 1].skillId,
        target: "skill-" + skill.skillId,
        type: "smoothstep",
        animated: true,
        style: { stroke: "#f97316", strokeWidth: 2 },
      });
    });

    // COURSE LOGIC
    /*
      orderedChain represents the learning order:
      prerequisites first, then the selected skill.
    */
    function isSkillUnlocked(skill: SkillGraphDto): boolean {
      // skill has no prerequisites
      if (!skill.preSkillId || skill.preSkillId.length === 0) {
        return true;
      }

      // all prerequisite skills must be learned
      for (let i = 0; i < skill.preSkillId.length; i++) {
        const prereqId = skill.preSkillId[i];

        const prereqSkill = skills.find(function (s) {
          return s.skillId === prereqId;
        });

        if (!prereqSkill || !prereqSkill.isLearned) {
          return false;
        }
      }

      return true;
    }

    // POSITION MAP
    const positionMap: Record<number, { x: number; y: number }> = {};

    prereqs.forEach(function (skill, index) {
      positionMap[skill.skillId] = {
        x: index * SKILL_X_GAP,
        y: PREREQUISITE_SKILLS_Y_POSITION,
      };
    });

    positionMap[selectedSkill.skillId] = {
      x: selectedX,
      y: SELECTED_SKILL_Y_POSITION,
    };

    // COURSE NODES
    prereqs.concat([selectedSkill]).forEach(function (skill) {
      if (showCoursesForSkillId != skill.skillId) {
        return;
      }

      const courses = courseSkillMap[skill.skillId] || [];

      let isUnlocked = isSkillUnlocked(skill);

      courses.forEach(function (course, i) {
        const cx = positionMap[skill.skillId].x + (i % 2 == 0 ? -120 : 120);

        const cy =
          positionMap[skill.skillId].y +
          COURSE_DISTANCE_BELOW_SKILL +
          Math.floor(i / 2) * 110;

        let courseLocked = true;
        if (isUnlocked) {
          courseLocked = false;
        }

        nodes.push({
          id: "course-" + skill.skillId + "-" + course.courseId,
          type: "course",
          position: { x: cx, y: cy },
          data: {
            course: course,
            isLocked: courseLocked,
          },
        });

        let edgeStyle;
        if (isUnlocked) {
          edgeStyle = { stroke: "#6366f1", strokeWidth: 2 };
        } else {
          edgeStyle = {
            stroke: "#9ca3af",
            strokeWidth: 2,
            strokeDasharray: "6 6",
          };
        }

        edges.push({
          id: "edge-course-" + skill.skillId + "-" + course.courseId,
          source: "skill-" + skill.skillId,
           sourceHandle: "course-handle",
          target: "course-" + skill.skillId + "-" + course.courseId,
          type: "smoothstep",
          style: edgeStyle,
        });
      });
    });

    return { nodes, edges };
  }, [skills, selectedSkillId, showCoursesForSkillId, courseSkillMap]);

  /* React Flow reads the nodes and edges data
    and renders everything on the screen.
  */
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
