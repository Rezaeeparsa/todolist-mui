
"use client";

import { useState } from "react";

import {
  Box,
  Typography,
  Stack,
  TextField,
  Button,
  Card,
  CardContent,
  IconButton,
  Chip,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ReplayIcon from "@mui/icons-material/Replay";

const columns = [
  { id: "new", title: "New", color: "#64748b" },
  { id: "todo", title: "To Do", color: "#2563eb" },
  { id: "done", title: "Done", color: "#16a34a" },
];

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [taskColor, setTaskColor] = useState("#ffffff");

  function addTask() {
    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      color: taskColor,
      status: "new",
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);

    setTitle("");
    setDescription("");
    setTaskColor("#ffffff");
  }

  function moveTask(id, newStatus) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, status: newStatus }
          : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f1f5f9",
        padding: { xs: 2, md: 5 },
      }}
    >
      <Box maxWidth="1400px" margin="auto">
        <Typography
          variant="h3"
          fontWeight="bold"
          textAlign="center"
          color="#1e293b"
          mb={4}
        >
          My To-Do Board
        </Typography>

        <Card
          sx={{
            maxWidth: 650,
            margin: "0 auto 40px",
            borderRadius: 3,
            boxShadow: 3,
          }}
        >
          <CardContent>
            <Stack spacing={2}>
              <Typography variant="h5" fontWeight="bold">
                Create a Task
              </Typography>

              <TextField
                label="Task title"
                placeholder="Enter a task..."
                fullWidth
                value={title}
                onChange={(event) => setTitle(event.target.value)}
              />

              <TextField
                label="Description"
                placeholder="Describe your task..."
                fullWidth
                multiline
                rows={2}
                value={description}
                onChange={(event) =>
                  setDescription(event.target.value)
                }
              />

              <Stack direction="row" alignItems="center" spacing={2}>
                <Typography>Card color:</Typography>
                <input
                  type="color"
                  value={taskColor}
                  onChange={(event) =>
                    setTaskColor(event.target.value)
                  }
                  style={{ width: 50, height: 40, cursor: "pointer" }}
                />
              </Stack>

              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={addTask}
                fullWidth
              >
                Add Task
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
            alignItems: "start",
          }}
        >
          {columns.map((column) => {
            const columnTasks = tasks.filter(
              (task) => task.status === column.id
            );

            return (
              <Box
                key={column.id}
                sx={{
                  backgroundColor: "#e2e8f0",
                  borderRadius: 3,
                  padding: 2,
                  minHeight: 400,
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  mb={2}
                >
                  <Typography variant="h5" fontWeight="bold">
                    {column.title}
                  </Typography>

                  <Chip
                    label={columnTasks.length}
                    sx={{
                      backgroundColor: column.color,
                      color: "white",
                      fontWeight: "bold",
                    }}
                  />
                </Stack>

                <Stack spacing={2}>
                  {columnTasks.map((task) => (
                    <Card
                      key={task.id}
                      sx={{
                        backgroundColor: task.color,
                        borderRadius: 2,
                        boxShadow: 2,
                      }}
                    >
                      <CardContent>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="flex-start"
                        >
                          <Typography
                            variant="h6"
                            fontWeight="bold"
                            sx={{ overflowWrap: "anywhere" }}
                          >
                            {task.title}
                          </Typography>

                          <IconButton
                            color="error"
                            onClick={() => deleteTask(task.id)}
                            size="small"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Stack>

                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 1, mb: 2, overflowWrap: "anywhere" }}
                        >
                          {task.description}
                        </Typography>

                        {task.status === "new" && (
                          <Button
                            size="small"
                            variant="contained"
                            endIcon={<ArrowForwardIcon />}
                            onClick={() => moveTask(task.id, "todo")}
                          >
                            Move to To Do
                          </Button>
                        )}

                        {task.status === "todo" && (
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            endIcon={<ArrowForwardIcon />}
                            onClick={() => moveTask(task.id, "done")}
                          >
                            Mark as Done
                          </Button>
                        )}

                        {task.status === "done" && (
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<ReplayIcon />}
                            onClick={() => moveTask(task.id, "todo")}
                          >
                            Reopen
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  ))}

                  {columnTasks.length === 0 && (
                    <Typography
                      color="text.secondary"
                      textAlign="center"
                      py={4}
                    >
                      No tasks yet
                    </Typography>
                  )}
                </Stack>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
