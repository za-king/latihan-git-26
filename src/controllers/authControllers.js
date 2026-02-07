import bcrypt from "bcryptjs";
import { prisma } from "../config/db.js";
import { generateToken } from "../utils/generateToken.js";

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const checkUser = await prisma.user.findUnique({ where: { email: email } });

    if (checkUser) {
      return res.status(400).json({
        error: "cant register , user already exist",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashPassword,
      },
    });

    res.status(201).json({
      status: "success",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  const existUser = await prisma.user.findUnique({ where: { email: email } });

  if (!existUser) {
    return res.status(404).json({ error: "invalid email or password" });
  }

  const encoded = await bcrypt.compare(password, existUser.password);

  if (!encoded) {
    return res.status(404).json({ error: "invalid email or password" });
  }

  const token = generateToken(existUser.id, res);

  res.status(200).json({
    message: "login succesfully",
    data: {
      id: existUser.id,
      name: existUser.name,
      email: existUser.email,
    },
    token,
  });
};

const getAllUser = async (req, res) => {
  const allUser = await prisma.user.findMany();
  return res.status(200).json({
    status: "success",
    data: allUser,
  });
};

const getMe = async (req, res) => {};

export { login, register, getAllUser, getMe };
