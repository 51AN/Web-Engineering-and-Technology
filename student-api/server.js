require("dotenv").config();
const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const connectDB = require("./config/db");
const Student = require("./models/Student");
 
// CRUD IMPORTS (added in Steps 6-9)
const create = require("./crud/create");
const read = require("./crud/read");
const update = require("./crud/update");
const remove = require("./crud/delete"); // "delete" is a reserved word, so we call it "remove"

 
const app = express();

app.use(cors({ origin: process.env.CLIENT_ORIGIN })); // allow requests from the frontend
app.use(express.json());
 
connectDB(); // connect to MongoDB Atlas when the server starts
 
// Helper: runs a function, then sends its result (or its error) back as JSON
function demo(handler) {
  return async (req, res) => {
    try {
      const result = await handler(req);
      res.status(200).json({ ok: true, result: result });
    } catch (err) {
      res.status(500).json({ ok: false, error: err.message });
    }
  };
}
 
// Home page: proves the server is running
app.get("/", (req, res) => {
  res.json({ message: "Student CRUD demo is running" });
});
 
// Utility: empties the students collection (demo database only!)
app.get("/demo/reset", demo(async () => {
  const result = await Student.deleteMany({});
  return { deletedCount: result.deletedCount };
}));
 
// CREATE ROUTES (Step 6)
app.get("/demo/create/save", demo(() => create.createWithSave()));
app.get("/demo/create/shorthand", demo(() => create.createWithCreate()));
app.get("/demo/create/many", demo(() => create.createMany()));
app.get("/demo/create/invalid", demo(() => create.createInvalid()));

 
// READ ROUTES (Step 7)
app.get("/demo/read/all", demo(() => read.readAll()));
app.get("/demo/read/passed", demo(() => read.readPassed()));
app.get("/demo/read/top", demo(() => read.readTopStudents()));
app.get("/demo/read/by-id/:id", demo((req) => read.readById(req.params.id)));
app.get("/demo/read/by-email/:email", demo((req) => read.readByEmail(req.params.email)));

 
// UPDATE ROUTES (Step 8)
app.get("/demo/update/without-new/:id", demo((req) => update.updateWithoutNew(req.params.id)));
app.get("/demo/update/with-new/:id", demo((req) => update.updateWithNew(req.params.id)));
app.get("/demo/update/by-email/:email", demo((req) => update.updateByEmail(req.params.email)));
app.get("/demo/update/many", demo(() => update.updateManyHighScorers()));
 
// DELETE ROUTES (Step 9)
app.get("/demo/delete/by-id/:id", demo((req) => remove.deleteById(req.params.id)));
app.get("/demo/delete/by-email/:email", demo((req) => remove.deleteByEmail(req.params.email)));
app.get("/demo/delete/inactive", demo(() => remove.deleteInactive()));


// Actual backend API routes for students (Step 10)
app.use("/api/students", studentRoutes);
 
// 404 handler: must come AFTER all the routes above
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

// Global error handler: catches errors passed along with next(err)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
