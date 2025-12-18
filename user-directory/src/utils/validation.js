export const validateUser = (data) => {
  const errors = {};

  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) errors.email = "Email is required";
  if (!data.phone.trim()) errors.phone = "Phone is required";

  return errors;
};
