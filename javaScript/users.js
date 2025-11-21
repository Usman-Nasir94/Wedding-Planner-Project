// for current users
export function getCurrentUser() {
    const user = localStorage.getItem("currentUser");
    
    return user ? JSON.parse(user) : null;

}

export function setCurrentUser(userObj) {
    localStorage.setItem("currentUser", JSON.stringify(userObj));
    return true;
}

export function removeCurrentUser() {
    localStorage.removeItem("currentUser");
    return true;
}

export function isLoggedIn() {
    return localStorage.getItem("currentUser") !== null;
}

// to save and get users

export function getUsers() {
  try {
    return JSON.parse(localStorage.getItem("users") || "[]");
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}
