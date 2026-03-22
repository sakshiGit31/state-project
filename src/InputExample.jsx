import { useState } from 'react'

function InputExample() {
    const [name, setName] = useState("")
    
    


    return(
        <div>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        <p>Hello, {name || "Guest"}</p>
        </div>
    )
  
}

export default InputExample

// Events in React are used to handle user interactions and update the UI dynamically.

// 👉
// Event = user action detect karne ka tarika

// 👉
// onChange = input me change detect karne ke liye
/*

                 🔹 Actual process kya hota hai (real flow)

👉 Jab tum input me type karti ho:

User type karta hai
onChange event fire hota hai
React ko pata chalta hai:
👉 "input ki value change hui hai"
e.target.value se value milti hai
setName() call hota hai
name state update hoti hai
Component dubara render hota hai
<p>Hello, {name}</p> update ho jata hai




Input (type) 
   ↓
onChange event
   ↓
setName(value)
   ↓
state update
   ↓
UI update (Hello, name)

*/