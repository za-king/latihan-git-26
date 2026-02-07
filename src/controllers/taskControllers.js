import { error } from "console";
import { prisma } from "../config/db.js";

const addTask = async (req, res) => {
  const { title, isComplete, status } = req.body;

  const newTask = await prisma.task.create({
    data: {
      userId: req.user.id,
      title,
      status: status || "TODO",
    },
  });

  res.status(201).json({
    status: "succes",
    task: newTask,
  });
};

const updateTask = async (req, res) => {
  const { status } = req.body;

  const taskToUpdate = await prisma.task.findUnique({
    where: {
      id: req.params.id,
    },
  });

  if (!taskToUpdate) {
    return res.status(404).json({
      error: "task not found",
    });
  }

  if (taskToUpdate.userId !== req.user.id) {
    return res.status(403).json({
      error: "Not Allowed to update this task",
    });
  }

  if (taskToUpdate.status === status) {
    return res.status(400).json({
      error: "task to update same like before",
    });
  }

  const toUpdate = {};
  if (status !== undefined) toUpdate.status = status;

  const result = await prisma.task.update({
    where: { id: req.params.id },
    data: toUpdate,
  });

  res.status(200).json({
    message: "task updated",
    data: {
      task: result,
    },
  });
};

const deleteTask = async (req, res) => {
  const task = await prisma.task.findUnique({
    where: { id: req.params.id },
  });

  if (!task) {
    return res.status(404).json({
      error: "task you want update not found",
    });
  }
  if (task.userId !== req.user.id) {
    return res.status(403).json({
      error: "you not authorize to edit this task ",
    });
  }

  await prisma.task.delete({
    where: {
      id: req.params.id,
    },
  });

  res.status(200).json({
    message: "task succesfully deteled",
  });
};

const getUserTask = async (req, res) => {
  const userTask = await prisma.task.findMany({
    where: { userId: req.user.id },
  });

  console.log(userTask);

  if (!userTask) {
    return res.status(404).json({
      error: "user not found",
    });
  }

  res.status(200).json({
    status: "success",
    data: userTask,
  });
};

export { addTask, updateTask, deleteTask, getUserTask };
