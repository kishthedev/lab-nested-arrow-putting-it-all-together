


module.exports = {
  ...(typeof createLoginTracker !== 'undefined' && { createLoginTracker })
};
// user data 
let userInfo = {
    "username": "user1",
    "password": "password123"
}

// function to validate logins
function createLoginTracker(userInfo) {

  // number of login attempts 
  let attemptCount = 0;

  return (passwordAttempt) => {
    attemptCount++
    // check for login attempts
    if (attemptCount <=3) {
      // check for password validity
      if (passwordAttempt === userInfo.password) {
        attemptCount = 0
        return console.log("Login successful")
      } else {
        return console.log(`Login failed, login attempts : ${attemptCount}`)
      }
    // reject further login when both conditions fail
    }else {
      return console.log("Account locked due to too many failed login attempts")
    }
  }
}

const login = createLoginTracker(userInfo);
login(['password123']) // Login failed, login attempts : 1
login('password12cl') // Login failed, login attempts : 2
login('password12') // Login failed, login attempts : 3
login('password12') // Account locked due to too many failed login attempts
login('password12') // Account locked due to too many failed login attempts