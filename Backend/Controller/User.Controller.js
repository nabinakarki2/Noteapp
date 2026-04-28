const UserModel = require("../Model/User.Model");
exports.getUser = async (req, res) => {
  const user = await UserModel.findAll();
  res.json(user);
};
exports.getUserById = async (req, res) => {
  try {
    const id = req.params.id;

    const user = await UserModel.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
exports.createUser = async (req, res) => {
  const { firstname, lastname, email, address, password } = req.body;
  const user = await UserModel.create(
    firstname,
    lastname,
    email,
    address,
    password,
  );
  res.json(user);
};
exports.deleteUser = async (req, res) => {
  const id = req.params.id;
  const user = await UserModel.delete(id);
  res.json(user);
};
