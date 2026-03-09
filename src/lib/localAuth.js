// Local authentication using localStorage
// This stores user data locally in the browser without a backend

const USERS_KEY = 'milestone_users';
const CURRENT_USER_KEY = 'auth_user';
const TOKEN_KEY = 'auth_token';

// Get all registered users from localStorage
function getUsers() {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
}

// Save users to localStorage
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Generate a simple token (for demo purposes)
function generateToken() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

// Sign up a new user
export function signupUser({ name, email, password }) {
  const users = getUsers();
  
  // Check if user already exists
  const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existingUser) {
    throw new Error('An account with this email already exists.');
  }

  // Validate inputs
  if (!name || !email || !password) {
    throw new Error('All fields are required.');
  }

  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters long.');
  }

  // Create new user
  const newUser = {
    id: Date.now().toString(),
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password: password, // In production, this should be hashed!
    createdAt: new Date().toISOString(),
  };

  // Save user
  users.push(newUser);
  saveUsers(users);

  // Generate token and save session
  const token = generateToken();
  const userInfo = { id: newUser.id, name: newUser.name, email: newUser.email };
  
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userInfo));

  return { token, user: userInfo };
}

// Login user
export function loginUser({ email, password }) {
  const users = getUsers();
  
  // Find user
  const user = users.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );

  if (!user) {
    throw new Error('Invalid email or password.');
  }

  // Generate token and save session
  const token = generateToken();
  const userInfo = { id: user.id, name: user.name, email: user.email };
  
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userInfo));

  return { token, user: userInfo };
}

// Logout user
export function logoutUser() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(CURRENT_USER_KEY);
}

// Get current user
export function getCurrentUser() {
  const userStr = localStorage.getItem(CURRENT_USER_KEY);
  return userStr ? JSON.parse(userStr) : null;
}

// Check if user is authenticated
export function isAuthenticated() {
  return !!localStorage.getItem(TOKEN_KEY);
}
