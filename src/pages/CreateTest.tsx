import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getMyQuestions, addQuestionsToTest } from "../api/shortTestService";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import { QuestionDto } from "../types/testsTypes";

export default function CreateTest() {
  const axiosPrivate = useAxiosPrivate();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [timeLimitMinutes, setTimeLimitMinutes] = useState("15");
  const [passingScore, setPassingScore] = useState("100");
  const [maxAttempts, setMaxAttempts] = useState("3");
  const [isAvailable, setIsAvailable] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [questions, setQuestions] = useState<QuestionDto[]>([]);
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<number[]>([]);
  const [loadingQuestions, setLoadingQuestions] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoadingQuestions(true);
      try {
        const data = await getMyQuestions();
        setQuestions(data);
      } catch (err) {
        console.error("Failed to fetch questions:", err);
      } finally {
        setLoadingQuestions(false);
      }
    };
    fetchQuestions();
  }, []);

  const toggleQuestion = (questionId: number) => {
    setSelectedQuestionIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    if (passingScore === "" || isNaN(Number(passingScore))) {
      setError("Passing score is required.");
      return;
    }
    if (selectedQuestionIds.length === 0) {
      setError("Please select at least one question.");
      return;
    }

    const payload = {
      title: title.trim(),
      description: description.trim() || null,
      timeLimitMinutes: timeLimitMinutes ? Number(timeLimitMinutes) : null,
      passingScore: Number(passingScore),
      maxAttempts: maxAttempts ? Number(maxAttempts) : null,
      isAvailable,
    };

    setLoading(true);
    try {
      const response = await axiosPrivate.post("/tests", payload);
      const testId = response.data.id;

      await addQuestionsToTest(testId, selectedQuestionIds);
      navigate("/dashboard/teacher");
    } catch (err: unknown) {
      console.error("Failed to create test:", err);
      setError("Could not create test. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="create-lesson-page">
      <div className="container create-lesson-container">
        <h1 className="create-lesson-title">Create Test</h1>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label create-lesson-label">Title</label>
            <input
              type="text"
              className="form-control create-lesson-input"
              placeholder="Enter test title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label create-lesson-label">
              Description
            </label>
            <input
              type="text"
              className="form-control create-lesson-input"
              placeholder="Short description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label create-lesson-label">
              Time limit (minutes)
            </label>
            <input
              type="number"
              min="1"
              max="180"
              className="form-control create-lesson-input"
              value={timeLimitMinutes}
              onChange={(e) => setTimeLimitMinutes(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label create-lesson-label">
              Passing score (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              className="form-control create-lesson-input"
              value={passingScore}
              onChange={(e) => setPassingScore(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label create-lesson-label">
              Max attempts
            </label>
            <input
              type="number"
              min="1"
              className="form-control create-lesson-input"
              value={maxAttempts}
              onChange={(e) => setMaxAttempts(e.target.value)}
            />
          </div>

          <div className="mb-4 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="testIsAvailable"
              checked={isAvailable}
              onChange={(e) => setIsAvailable(e.target.checked)}
            />
            <label
              className="form-check-label create-lesson-label"
              htmlFor="testIsAvailable"
            >
              Available to students
            </label>
          </div>

          <div className="mb-4">
            <label className="form-label create-lesson-label">
              Select Questions ({selectedQuestionIds.length} selected)
            </label>
            {loadingQuestions ? (
              <p>Loading questions...</p>
            ) : questions.length === 0 ? (
              <div className="alert alert-info">
                <p className="mb-2">No questions available.</p>
                <a
                  href="/teacher/questions/new"
                  className="btn btn-sm btn-primary"
                >
                  Create a question first
                </a>
              </div>
            ) : (
              <div
                style={{
                  maxHeight: "300px",
                  overflowY: "auto",
                  border: "1px solid #dee2e6",
                  borderRadius: "0.375rem",
                  padding: "0.75rem",
                }}
              >
                {questions.map((question) => (
                  <div key={question.questionId} className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id={`question-${question.questionId}`}
                      checked={selectedQuestionIds.includes(
                        question.questionId
                      )}
                      onChange={() => toggleQuestion(question.questionId)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`question-${question.questionId}`}
                    >
                      <strong>{question.questionName}</strong>
                      <span className="text-muted ms-2">
                        ({question.questionType} - {question.difficulty})
                      </span>
                    </label>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="text-center mb-5">
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create test"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
