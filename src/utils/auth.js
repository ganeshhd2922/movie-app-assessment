// Save user to localStorage
export const registerUser = (user) => {
  localStorage.setItem("user", JSON.stringify(user));
};

// Check login credentials
export const loginUser = (email, password) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return false;

  return user.email === email && user.password === password;
};

// Check session
export const isLoggedIn = () => {
  return localStorage.getItem("loggedIn") === "true";
};

// Logout user
export const logoutUser = () => {
  localStorage.removeItem("loggedIn");
};
