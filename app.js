const express = require("express");
const connectDB = require("./config/db");

const carRouter = require("./routes/carRouter");
const blogRouter = require("./routes/blogRouter");
const userRouter = require("./routes/userRouter");

const { requestLogger, unknownEndpoint, errorHandler } = require("./middleware/customMiddleware");

const app = express();

// connect to MongoDB
connectDB();

// middleware
app.use(express.json());
app.use(requestLogger);

// routes
app.use("/api/cars", carRouter);
app.use("/api/blogs", blogRouter);
app.use("/api/users", userRouter);

// error handling
app.use(unknownEndpoint);
app.use(errorHandler);

// start server
const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
