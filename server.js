 const mongoose = require('mongoose');
const app = require('./app');

mongoose.connect('mongodb://localhost:27017/myDB')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log(err));

app.listen(3000, () => {
  console.log('Server running on port 3000');
});