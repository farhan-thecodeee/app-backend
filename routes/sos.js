const express = require('express');
const app = express();
const port = 3000;


app.use(express.json());


app.post('/sos', (req, res) => {
  console.log('--- SOS Alert Received ---');
  console.log('Timestamp:', new Date().toISOString());

  const { touristId, sosStatus } = req.body;

  // Log the received data
  console.log('Tourist ID:', touristId);
  console.log('SOS Status:', sosStatus);
  
  if (sosStatus === 1) {
    console.log(`Alert: Tourist ID ${touristId} is requesting help!`);
  }

  console.log('--------------------------');
  
  // Send a response back to the ESP32
  res.status(200).json({ status: 'success', message: 'SOS alert received' });
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
  console.log('Awaiting SOS requests...');
});
