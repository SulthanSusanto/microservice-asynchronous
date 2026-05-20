const express = require('express');
const sequelize = require('./config/db');
const db = require('./models');
// import file route disini
const userRoutes = require('./routes/user.route');

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.send('API aktif!'));

// tambahkan routing kamu dibawah sini
app.use('/api/users', userRoutes);
/////

const eventRoutes = require('./routes/event.route');
app.use('/api/events', eventRoutes);
/////

// Koneksi ke database
sequelize
  .authenticate()
  .then(() => {
    console.log('✅ Terkoneksi ke MySQL');
    return db.sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('✅ Sinkronisasi selesai');
  })
  .catch((err) => {
    console.error('❌ Gagal konek:', err);
  });

// Jalankan server
app.listen(4001, () => {
  console.log('🚀 Server USER jalan di http://localhost:4001');
});
