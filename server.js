const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.get('/', (req,res)=>res.send('AI office server ok'));
app.post('/chat', async (req,res)=>{
  const {ai, message} = req.body;
  if(ai==='제미나이'){
    try{
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key='+process.env.GEMINI_API_KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({contents:[{parts:[{text:message}]}]})});
      const d = await r.json();
      const reply = d.candidates?.[0]?.content?.parts?.[0]?.text || JSON.stringify(d);
      return res.json({ai, reply});
    }catch(e){ return res.json({ai, reply:'제미나이 오류: '+e.message}); }
  }
  res.json({ai, reply: ai + ' 연결 준비 중: ' + message});
});
const port = process.env.PORT || 3000;
app.listen(port, ()=>console.log('listening '+port));
