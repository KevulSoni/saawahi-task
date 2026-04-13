const User = require("../models/user.models");

async function createUser(req, res) {
  const {id, name, email} = req.body
console.log(name, email);
  await User.create({
    id,
    name,
    email
  })
  res.status(201).json({
    message: "user created successfully"
  })
}

async function fetchUser(req, res) {
    const data = await User.find()
    res.status(200).json({
      message:"use data fetched successfully",
      data: data
    })
}

module.exports = { createUser, fetchUser };
