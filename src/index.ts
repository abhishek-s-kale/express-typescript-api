import express, { Application } from 'express';
import bodyParser from 'body-parser';
import itemRoutes from './routes/itemRoutes';

const app: Application = express();
const PORT = 3000;

// app.get("/", (req, res) => {
//   res.send("Hello World!");
//   console.log("Response sent");
// });


// Middleware
app.use(bodyParser.json());

// Routes
app.use('/api/items', itemRoutes);


// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
