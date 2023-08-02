export const validateEmail = (newEmail) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(newEmail)) {
        return false;
    } else {
        return true;
    }
};

export const validatePassword = (newPassword) => {
    const hasMinimumLength = newPassword.length >= 8;
    const hasNumber = /[0-9]/.test(newPassword);
    const hasUppercase = /[A-Z]/.test(newPassword);

    if (!hasMinimumLength) {
      return false;
    } else if (!hasNumber) {
       return false;
    } else if (!hasUppercase) {
      return false;
    } else {
      return true;
    }
  };