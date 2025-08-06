import React, { useState } from 'react'

const App = () => {

  const [input, setinput] = useState("")
  return (
    <div>
      
        <input type="text"
        
        value={input}
        onChange={(a)=>{
          setinput(a.target.value)
        }}
        />


    </div>
  )
}

export default App