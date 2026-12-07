require('dotenv').config();

const express = require('express');

const routes = require('./routes');
const errorHandler = require('./middlewares/error');
const { success } = require('./utils/response');

const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check sederhana.
app.get('/', (req, res) =>
  success(
    res,
    { name: 'OpenJob RESTful API V1' },
    200,
    'OpenJob RESTful API V1 berjalan'
  )
);

app.use(routes);

// 404 untuk endpoint yang tidak terdaftar.
app.use((req, res) =>
  res.status(404).json({
    status: 'failed',
    message: 'Resource tidak ditemukan',
  })
);

// Global error handler harus berada paling akhir.
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || 'localhost';

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`OpenJob API berjalan di http://${HOST}:${PORT}`);
  });
}

module.exports = app;
