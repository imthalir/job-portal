const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');
const path = require('path');
const app = express();
const PORT = 3000;


app.use(cors());
app.use(bodyParser.json());
app.use('/images', express.static(path.join(__dirname, 'images'))); // Serve static images

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'your_mysql_password',
  database: 'naukri_sample'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to MySQL');
});

app.get('/jobs', (req, res) => {
  const query = 'SELECT id, title, company, location, image_path FROM jobs';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching jobs:', err);
      return res.status(500).json({ error: 'Database error' });
    }

    const jobs = results.map(job => ({
      ...job,
      image_url: `${req.protocol}://${req.get('host')}/images/${job.image_path}`
    }));

    res.json(jobs);
  });
});

app.post('/upload-image', (req, res) => {
  res.status(501).json({ message: 'Image upload not implemented yet' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});