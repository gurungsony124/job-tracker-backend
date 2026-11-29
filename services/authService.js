const bcrypt = require('bcrypt');
const userModel = require('../models/userModel');
const jwt = require('jsonwebtoken');

const signup = async ({ fullname, email, password }) => {
  const existing = await userModel.findByEmail(email);
  if (existing) {
    const error = new Error('Email already registered');
    error.status = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  return userModel.createUser(fullname, email, passwordHash);
};

const login = async({email, password}) => {
  const user = await userModel.findByEmail(email);
  if(!user){
    const error = new Error('Invalid email or password');
    error.status = 401;
    throw error;
  }

  const passwordMatches = await bcrypt.compare(password, user.password_hash);
  if(!passwordMatches){
    const error = new Error("Invalid email or password");
    error.status = 401;
    throw error;
  }
  const token = jwt.sign({
    id:user.id, email:user.email
  },
    process.env.JWT_SECRET,
    {expiresIn:process.env.JWT_EXPIRES_IN || '1d'}
  );
  return{
    token,
    user:{id:user.id, full_name:user.full_name, email:user.email},
  };
}
module.exports = { signup,login };
