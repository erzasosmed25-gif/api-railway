const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Endpoint utama (GET)
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: 'API Node.js berhasil berjalan di Railway!'
  });
});

// Contoh endpoint data (GET)
app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, nama: 'Budi' },
    { id: 2, nama: 'Siti' }
  ]);
});

// Wajib menggunakan process.env.PORT untuk Railway
const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server berjalan di port ${PORT}`);
});
