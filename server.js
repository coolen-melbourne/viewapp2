const express = require('express')  ;
const app = express();
const port = 3200;


app.get('/', (req, res) => {
  res.send('Hello homepage!');
}  );


app.get('/grafik', (req, res) => {
  res.send('Hello Grafik!');
}  );


app.get('/user', (req, res) => {
  res.send('Hello User!');
}  );


app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});     
