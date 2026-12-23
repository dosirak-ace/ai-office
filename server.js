const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req,res)=>res.send('AI office server ok'));
app.post('/chat', async (req,res)=>{
  const {ai, message} = req.body;
  res.json({ai, reply: ai + ' 연결 준비 중: ' + message});
});
const port = process.env.PORT || 3000;
app.listen(port, ()=>console.log('listening '+port));
