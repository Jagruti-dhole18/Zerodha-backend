const { UserModel } = require('../model/UserModel');
const { auditLog } = require('../utils/auth');

async function getProfile(req, res) {
  try {
    const user = await UserModel.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    await auditLog(req.user.id, 'READ', 'Profile', req.user.id, {});
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching profile' });
  }
}

async function updateProfile(req, res) {
  try {
    const { username, email } = req.body;
    const user = await UserModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (username && username !== user.username) {
      const existing = await UserModel.findOne({ username });
      if (existing) {
        return res.status(400).json({ message: 'Username already taken' });
      }
      user.username = username;
    }

    if (email && email !== user.email) {
      const existing = await UserModel.findOne({ email });
      if (existing) {
        return res.status(400).json({ message: 'Email already in use' });
      }
      user.email = email;
    }

    await user.save();
    await auditLog(req.user.id, 'UPDATE', 'Profile', req.user.id, { username, email });
    res.json({ message: 'Profile updated', user: { id: user._id, username: user.username, email: user.email } });
  } catch (err) {
    res.status(500).json({ message: 'Error updating profile' });
  }
}

module.exports = {
  getProfile,
  updateProfile,
};
