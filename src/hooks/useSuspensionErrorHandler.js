export const isSuspensionError = (error) => {
  if (!error?.response) return false;

  const status = error.response.status;
  const message = error.response.data?.message || error.response.data || "";

  return (
    status === 403 &&
    (message.includes("suspended") ||
      message.includes("unavailable for access"))
  );
};

export const getSuspensionDetails = (error) => {
  return {
    isSuspended: isSuspensionError(error),
    message: error?.response?.data?.message || "Course is currently suspended",
    courseName: error?.response?.data?.courseName || "This course",
  };
};

export const useSuspensionErrorHandler = () => {
  const handleError = (error, onSuspended) => {
    if (isSuspensionError(error)) {
      const details = getSuspensionDetails(error);
      if (onSuspended) {
        onSuspended(details);
      }
      return true;
    }
    return false;
  };

  return { handleError, isSuspensionError };
};

export default {
  isSuspensionError,
  getSuspensionDetails,
  useSuspensionErrorHandler,
};
