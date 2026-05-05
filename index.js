const express = require('express');
const app = express();
const cors = require('cors');
const port = process.env.PORT || 8000;

app.use(cors());
app.use(express.json()); // Add this line to parse JSON request bodies

app.get('/', (req, res) => {
  res.send('Hello World!');
});

const users = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
    { id: 2, name: 'Jane Doe', email: 'jane.doe@example.com' },
    { id: 3, name: 'Alice Smith', email: 'alice.smith@example.com' },
];

app.get('/users', (req, res) => {
  res.send(users);
});

app.post('/users', (req, res) => {
  console.log('data in post request', req.body);
  const newuser = req.body;
  newuser.id = users.length + 1;
  users.push(newuser);

  res.send({ success: true, data: newuser, message: 'User created successfully' });
});

app.get('/product', (req, res) => {
  res.send('Product route data');
});
app.get('/order', (req, res) => {
  res.send('Order route data');
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});