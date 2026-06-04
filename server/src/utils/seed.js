require("dotenv").config();
const mongoose = require("mongoose");
const User = require("../models/User");
const Project = require("../models/Project");
const Task = require("../models/Task");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Promise.all([User.deleteMany(), Project.deleteMany(), Task.deleteMany()]);

  const [admin, manager, member] = await User.create([
    { name: "Ada Admin",    email: "admin@flowforge.io",   password: "Admin@123",   role: "admin" },
    { name: "Max Manager",  email: "manager@flowforge.io", password: "Manager@123", role: "manager" },
    { name: "Mia Member",   email: "member@flowforge.io",  password: "Member@123",  role: "member" }
  ]);

  const project = await Project.create({
    title: "FlowForge Launch",
    description: "Ship v1 of the platform",
    owner: manager._id,
    members: [manager._id, member._id, admin._id],
    priority: "high",
    status: "active",
    deadline: new Date(Date.now() + 14*864e5)
  });

  await Task.create([
    { title: "Design Kanban board", projectId: project._id, status: "in_progress", priority: "high", assignedTo: [member._id], createdBy: manager._id },
    { title: "Build auth flow", projectId: project._id, status: "completed", priority: "critical", assignedTo: [manager._id], createdBy: manager._id },
    { title: "Wire up Socket.io", projectId: project._id, status: "review", priority: "medium", assignedTo: [member._id], createdBy: manager._id },
    { title: "Write README", projectId: project._id, status: "todo", priority: "low", assignedTo: [admin._id], createdBy: admin._id }
  ]);

  console.log("✅ Seeded. Login with admin@flowforge.io / Admin@123");
  process.exit(0);
})();
