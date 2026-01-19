import { Handle, Position } from "reactflow";
import "./graph.css";

export default function SkillNode({ data }: any) {
  let className = "skill-node";

  if (data.skill.isLearned) className += " learned";
  if (data.isSelected) className += " selected";
  if (data.isDimmed) className += " dimmed";

  return (
    <div className={className} onClick={data.onClick}>
      {/* Incoming edges */}
      <Handle type="target" position={Position.Left} />

      {/* Outgoing edges */}
      <Handle type="source" position={Position.Right} />
     
      {/* for course */}
      <Handle id="course-handle" type="source" position={Position.Bottom} />

      <div className="skill-title">{data.skill.skillName}</div>
    </div>
  );
}
