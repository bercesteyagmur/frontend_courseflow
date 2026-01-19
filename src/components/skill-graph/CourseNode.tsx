import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function CourseNode({ data }: any) {
  const navigate = useNavigate();
  const { course, isLocked } = data;

  function handleClick(e: React.MouseEvent) {
    /* click handle rule:
    click on canvas 
    - if the SkillNodes are shown (onClick = go to select skill)
     -- if the CourseNodes are shown (onClick = go to skills)
    */
    e.stopPropagation();

    // if course is locked, navigation is blocked
    if (isLocked) {
      return;
    }
    navigate("/student/courses/" + course.courseId);
  }

  //for css
  let courseClassName = "course-node";

  if (isLocked) {
    courseClassName = "course-node locked";
  }

  return (
    <div className={courseClassName} onClick={handleClick}>
      {course.courseName}
    </div>
  );
}
