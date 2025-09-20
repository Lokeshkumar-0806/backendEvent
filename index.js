const express = require('express')
const app = express()
const port = 3000

const mongoDB=require('./db');

app.use((req,res,next)=>{
  // res.setHeader('Access-Control-Allow-Origin', 'http://localhost:8081');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader(
    'Access-Control-Allow-Headers', 
    "Origin, X-Requested-With, Content-Type, Accept"

  );
  next();
})


mongoDB();
app.use(express.json());
// Ensure preflight requests are handled (important for Vercel/web)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use('/api',require('./Routes/CreateUser'))
app.use('/api',require('./Routes/LoginUser'))
// Also mount at root for serverless environments (e.g., Vercel /api base)
app.use('/', require('./Routes/CreateUser'))
app.use('/', require('./Routes/LoginUser'))


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

module.exports = app;