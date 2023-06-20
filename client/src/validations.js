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
      setValidationError("La contraseña debe tener al menos 8 caracteres.");
    } else if (!hasNumber) {
      setValidationError("La contraseña debe contener al menos un número.");
    } else if (!hasUppercase) {
      setValidationError("La contraseña debe contener al menos una letra mayúscula.");
    } else {
      setValidationError("");
    }
  };