export class CourseMetaDto {
  courseId: number;
  courseName: string;
  courseDescription: string;

  constructor(
    courseId: number,
    courseName: string,
    courseDescription: string
  ) {
    this.courseId = courseId;
    this.courseName = courseName;
    this.courseDescription = courseDescription;
  }
}
