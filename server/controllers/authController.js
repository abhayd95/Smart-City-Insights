// This file is deprecated - use userController.js instead
// Keeping for backward compatibility
const {
  registerUser,
  loginUser,
  getUserProfile,
} = require('./userController')

module.exports = {
  register: registerUser,
  login: loginUser,
  getMe: getUserProfile,
}

