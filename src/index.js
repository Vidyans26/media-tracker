const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const healthRoutes = require('./routes/healthRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();
const port = Number(process.env.PORT) || 3000;

// Parse JSON requests and allow browser clients to call the API.
app.use(cors());
app.use(express.json());

// API routes.
app.use('/api', healthRoutes);

// Error handling middleware should be registered after routes.
app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
