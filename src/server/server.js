const path = require('node:path');
const express = require('express');
const candidateRoutes = require('../routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, '..', '..', 'public')));
app.use('/api/candidates', candidateRoutes);

app.use((err, req, res, next) => {
  const status = err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ success: false, message: status === 500 ? 'Server error' : 'Invalid request' });
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));