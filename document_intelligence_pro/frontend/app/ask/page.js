'use client';
import { useState } from 'react';

export default function Ask(){
  const [q,setQ]=useState('');
  const [a,setA]=useState('');

  const ask=async()=>{
    setA('');
    const res=await fetch('https://your-backend-url/api/ask-stream/',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({question:q})
    });

    const reader=res.body.getReader();
    const decoder=new TextDecoder();

    while(true){
      const {done,value}=await reader.read();
      if(done)break;
      setA(prev=>prev+decoder.decode(value));
    }
  }

  return(
    <div style={{padding:20}}>
      <input onChange={e=>setQ(e.target.value)} />
      <button onClick={ask}>Ask</button>
      <p>{a}</p>
    </div>
  )
}
