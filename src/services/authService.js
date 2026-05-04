const USERS_KEY = "flowers_shop_users";
const CURRENT_USER_KEY = "flowers_shop_current_user";

const loadUsers = () => {
  const raw = localStorage.getItem(USERS_KEY);
  return raw ? JSON.parse(raw) : [];
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const saveCurrentUser = (user) => {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
};

export const getCurrentUser = () => {
  const raw = localStorage.getItem(CURRENT_USER_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const registerUser = ({ name, email, address, country, password }) => {
  const users = loadUsers();
  if (!name || !email || !address || !country || !password) {
    throw new Error("All fields are required.");
  }
  if (users.some((user) => user.email === email)) {
    throw new Error("An account with this email already exists.");
  }
  if (users.some((user) => user.name === name)) {
    throw new Error("An account with this name already exists.");
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    address,
    country,
    password,
  };

  users.push(newUser);
  saveUsers(users);
  saveCurrentUser(newUser);
  return newUser;
};

export const authenticateUser = (name, password) => {
  const users = loadUsers();
  const user = users.find((item) => item.name === name && item.password === password);
  if (!user) {
    throw new Error("Invalid name or password.");
  }
  saveCurrentUser(user);
  return user;
};
