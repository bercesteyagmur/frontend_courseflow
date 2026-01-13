// api/shortTestService.js
import API from "./API";

const handleApiError = (err, operation) => {
  console.error(`Error ${operation}:`, err);
  throw err;
};

// TEACHER ENDPOINTS

export async function getAllTests() {
  try {
    const res = await API.get("/tests");
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching all tests");
  }
}

export async function getMyTests() {
  try {
    const res = await API.get("/tests/my-tests");
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching my tests");
  }
}

export async function createTest(testData) {
  try {
    const res = await API.post("/tests", testData);
    return res.data;
  } catch (err) {
    handleApiError(err, "creating test");
  }
}

export async function updateTest(testId, testData) {
  try {
    const res = await API.put(`/tests/${testId}`, testData);
    return res.data;
  } catch (err) {
    handleApiError(err, "updating test");
  }
}

export async function deleteTest(testId) {
  try {
    const res = await API.delete(`/tests/${testId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "deleting test");
  }
}

export async function publishTest(testId) {
  try {
    const res = await API.put(`/tests/publish/${testId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "publishing test");
  }
}

export async function unpublishTest(testId) {
  try {
    const res = await API.put(`/tests/unpublish/${testId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "unpublishing test");
  }
}

export async function getTestQuestionsForTeacher(testId) {
  try {
    const res = await API.get(`/tests/questions/${testId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching test questions");
  }
}

export async function addQuestionsToTest(testId, questionIds) {
  try {
    const res = await API.post(`/tests/questions/${testId}`, questionIds);
    return res.data;
  } catch (err) {
    handleApiError(err, "adding questions to test");
  }
}

export async function removeQuestionFromTest(testId, questionId) {
  try {
    const res = await API.delete(`/tests/${testId}/questions/${questionId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "removing question from test");
  }
}

export async function getTestAttempts(testId) {
  try {
    const res = await API.get(`/tests/attempts/by-test/${testId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching test attempts");
  }
}

export async function getMyQuestions() {
  try {
    const res = await API.get("/questions/my-questions");
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching my questions");
  }
}

export async function createQuestion(questionData) {
  try {
    const res = await API.post("/questions", questionData);
    return res.data;
  } catch (err) {
    handleApiError(err, "creating question");
  }
}

export async function updateQuestion(questionId, questionData) {
  try {
    const res = await API.put(`/questions/${questionId}`, questionData);
    return res.data;
  } catch (err) {
    handleApiError(err, "updating question");
  }
}

export async function deleteQuestion(questionId) {
  try {
    const res = await API.delete(`/questions/${questionId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "deleting question");
  }
}

// STUDENT ENDPOINTS

export async function getAvailableTests() {
  try {
    const res = await API.get("/tests/available");
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching available tests");
  }
}

export async function getTestDetails(testId) {
  try {
    const res = await API.get(`/tests/${testId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching test details");
  }
}

export async function getTestQuestions(testId) {
  try {
    const res = await API.get(`/tests/current-test/questions/${testId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching test questions");
  }
}

export async function startTestAttempt(testId) {
  try {
    const res = await API.post(`/tests/start/${testId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "starting test attempt");
  }
}

export async function submitTestAttempt(testId, attemptId, answers) {
  try {
    const res = await API.put(`/tests/${testId}/submit/${attemptId}`, {
      answers
    });
    return res.data;
  } catch (err) {
    handleApiError(err, "submitting test attempt");
  }
}

export async function getTestAttempt(testId, attemptId) {
  try {
    const res = await API.get(`/tests/${testId}/attempts/${attemptId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching test attempt");
  }
}

export async function getRemainingAttempts(testId) {
  try {
    const res = await API.get(`/tests/attempts/remaining/${testId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "fetching remaining attempts");
  }
}

export async function cancelTestAttempt(testId, attemptId) {
  try {
    const res = await API.delete(`/tests/${testId}/attempts/${attemptId}`);
    return res.data;
  } catch (err) {
    handleApiError(err, "cancelling test attempt");
  }
}
