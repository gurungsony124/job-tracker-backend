const authService = require('../services/authService');

const signup = async (req, res, next) => {
  try {
    const { fullname, email, password } = req.body;

    if (!fullname || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const user = await authService.signup({ fullname, email, password });
    res.status(201).json(user);
  } catch (err) {
    next(err); // pass to error handler
  }
};
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    const result = await authService.login({ email, password });
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

module.exports = { signup,login };
