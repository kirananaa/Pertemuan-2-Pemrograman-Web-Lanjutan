require('dotenv').config();
const express = require('express');
const cors = require('cors');

const serviceHpRoutes = require("./routes/serviceHpRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', serviceHpRoutes);

app.get('/', (req, res) => {
  res.send('Server berjalan!');
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));
