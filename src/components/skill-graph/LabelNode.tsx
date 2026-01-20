import { Handle, Position } from "reactflow";

/*
  LabelNode is a simple, non-interactive node.
  It is used only to show text titles in the graph
  like "Prerequisites" or "You can learn after".
*/
export default function LabelNode({ data }: any) {
  return (
    <div className="graph-label">
      {data.text}
    </div>
  );
}
