import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {

  const[messages,setMessages] = useState(['hi there',"kais hai"]);
  const textInput = useRef<HTMLInputElement>(null);
  const wsRef = useRef<WebSocket>(null);


  useEffect(()=>{

    const ws = new WebSocket('http://localhost:8080');

    

    ws.onmessage = (event)=>{
      setMessages(m=>[...m,event.data]);
    }

    wsRef.current = ws;

    ws.onopen = ()=>{
      ws.send(JSON.stringify({
        type:"join",
        payload:{
          roomId:"red"
        }
      }))
    }
    // ye clean up hai. to avoid running useEffect more than one time. We can also disbale STRICTMODE from MAIN.JSX
    /* return ()=>{
      ws.close()
    } */

  },[])

  return (
    <div className='bg-black h-screen flex flex-col justify-between '>

      <div className='h-[80vh] bg-slate-600'>

      <br /> <br />
        {messages.map(m=> <div className='m-8'>
          <span className='bg-white text-black rounded p-4'>{m} </span> 
        </div>)}
      </div>

      <div className='flex flex-row gap-2 justify-between bg-white'>
        <input type="text" ref={textInput} className='px-6 py-8 h-4' placeholder='write text..' />
        
        <button 
          className='px-2 py-4 bg-blue-600 rounded hover:cursor-pointer'
          onClick={()=>{

            const value = textInput.current?.value;
            console.log(value);

            if(textInput.current) textInput.current.value ="";
            wsRef.current?.send(JSON.stringify({
              type:"chat",
              payload:{
                message:value
              }
            }))

            
          }}
        >
          Send Message
        </button>
      </div>
      

    </div>
      
  )
}

export default App
