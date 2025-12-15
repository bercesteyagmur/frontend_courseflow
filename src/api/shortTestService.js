// api/shortTestService.js
import API from "./API";

// TEACHER ENDPOINTS

export async function getAllTests() {
  try {
    const res = await API.get("/tests");
    return res.data;
  } catch (err) {
    console.error("Error fetching all tests:", err);
    throw err;
  }
}

export async function getMyTests() {
  try {
    const res = await API.get("/tests/my-tests");
    return res.data;
  } catch (err) {
    console.error("Error fetching my tests:", err);
    throw err;
  }
}

export async function createTest(testData) {
  try {
    const res = await API.post("/tests", testData);
    return res.data;
  } catch (err) {
    console.error("Error creating test:", err);
    throw err;
  }
}

export async function updateTest(testId, testData) {
  try {
    const res = await API.put(`/tests/${testId}`, testData);
    return res.data;
  } catch (err) {
    console.error("Error updating test:", err);
    throw err;
  }
}

export async function deleteTest(testId) {
  try {
    const res = await API.delete(`/tests/${testId}`);
    return res.data;
  } catch (err) {
    console.error("Error deleting test:", err);
    throw err;
  }
}

export async function publishTest(testId) {
  try {
    const res = await API.put(`/tests/publish/${testId}`);
    return res.data;
  } catch (err) {
    console.error("Error publishing test:", err);
    throw err;
  }
}

export async function unpublishTest(testId) {
  try {
    const res = await API.put(`/tests/unpublish/${testId}`);
    return res.data;
  } catch (err) {
    console.error("Error unpublishing test:", err);
    throw err;
  }
}

export async function getTestQuestionsForTeacher(testId) {
  try {
    const res = await API.get(`/tests/questions/${testId}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching test questions:", err);
    throw err;
  }
}

export async function addQuestionsToTest(testId, questionIds) {
  try {
    const res = await API.post(`/tests/questions/${testId}`, questionIds);
    return res.data;
  } catch (err) {
    console.error("Error adding questions to test:", err);
    throw err;
  }
}

export async function removeQuestionFromTest(testId, questionId) {
  try {
    const res = await API.delete(`/tests/${testId}/questions/${questionId}`);
    return res.data;
  } catch (err) {
    console.error("Error removing question from test:", err);
    throw err;
  }
}

export async function getTestAttempts(testId) {
  try {
    const res = await API.get(`/tests/attempts/by-test/${testId}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching test attempts:", err);
    throw err;
  }
}

export async function getMyQuestions() {
  try {
    const res = await API.get("/questions/my-questions");
    return res.data;
  } catch (err) {
    console.error("Error fetching my questions:", err);
    throw err;
  }
}

export async function createQuestion(questionData) {
  try {
    const res = await API.post("/questions", questionData);
    return res.data;
  } catch (err) {
    console.error("Error creating question:", err);
    throw err;
  }
}

export async function updateQuestion(questionId, questionData) {
  try {
    const res = await API.put(`/questions/${questionId}`, questionData);
    return res.data;
  } catch (err) {
    console.error("Error updating question:", err);
    throw err;
  }
}

export async function deleteQuestion(questionId) {
  try {
    const res = await API.delete(`/questions/${questionId}`);
    return res.data;
  } catch (err) {
    console.error("Error deleting question:", err);
    throw err;
  }
}

// STUDENT ENDPOINTS

export async function getAvailableTests() {
  try {
    const res = await API.get("/tests/available");
    return res.data;
  } catch (err) {
    console.error("Error fetching available tests:", err);
    throw err;
  }
}

export async function getTestDetails(testId) {
  try {
    const res = await API.get(`/tests/${testId}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching test details:", err);
    throw err;
  }
}

export async function getTestQuestions(testId) {
  try {
    const res = await API.get(`/tests/current-test/questions/${testId}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching test questions:", err);
    throw err;
  }
}

export async function startTestAttempt(testId) {
  try {
    const res = await API.post(`/tests/start/${testId}`);
    return res.data;
  } catch (err) {
    console.error("Error starting test attempt:", err);
    throw err;
  }
}

export async function submitTestAttempt(testId, attemptId, answers) {
  try {
    const res = await API.put(`/tests/${testId}/submit/${attemptId}`, {
      answers: answers
    });
    return res.data;
  } catch (err) {
    console.error("Error submitting test attempt:", err);
    throw err;
  }
}

export async function getTestAttempt(testId, attemptId) {
  try {
    const res = await API.get(`/tests/${testId}/attempts/${attemptId}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching test attempt:", err);
    throw err;
  }
}

export async function getRemainingAttempts(testId) {
  try {
    const res = await API.get(`/tests/attempts/remaining/${testId}`);
    return res.data;
  } catch (err) {
    console.error("Error fetching remaining attempts:", err);
    throw err;
  }
}

export async function cancelTestAttempt(testId, attemptId) {
  try {
    const res = await API.delete(`/tests/${testId}/attempts/${attemptId}`);
    return res.data;
  } catch (err) {
    console.error("Error cancelling test attempt:", err);
    throw err;
  }
}
