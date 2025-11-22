// index.js
import express from 'express';
import gossipsroutes from 'gossipsroutes.js';

const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send("👋 Welcome to the Pakistani Influencer Gossip Server!");
});

app.use('/', gossipsroutes);

app.listen(port, () => {
  console.log(`🔥 Gossip server running at http://localhost:${port}`);
});

