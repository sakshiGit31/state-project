import { useState } from 'react'

function ToggleText() {
    const [isVisible, SetIsVisible] = useState(false)

    return(
        <div>
        <button onClick={() => SetIsVisible(!isVisible)}>
            {isVisible ? "Hide" : "Show"} Text
        </button>

        {isVisible && <p>This is secret message</p>}
        </div>
    )
  
}

export default ToggleText

/*
🔹 Step 1: Initial state
const [isVisible, SetIsVisible] = useState(false)

👉 Starting me:

isVisible = false
🔹 Step 2: Button me kya ho raha hai?
<button onClick={() => SetIsVisible(!isVisible)}>

👉 Jab button click hota hai:

!isVisible → value ulta ho jata hai
false → true
true → false

👉 Matlab:
har click pe toggle ho raha hai

🔹 Step 3: Button text ka logic
{isVisible ? "Hide" : "Show"} Text

👉 Agar:

isVisible = false → "Show Text"
isVisible = true → "Hide Text"

✔️ Ye part tumne bilkul sahi samjha ✅

🔹 Step 4: Paragraph wali condition
{isVisible && <p>This is secret message</p>}

👉 Ye bahut important hai 👇

👉 Matlab:

Agar isVisible = true → paragraph show hoga
Agar isVisible = false → kuch bhi render nahi hoga
🔹 Tumne jo bola usko correct karte hain 👇

"agar isVisible false hai toh show text button dikhega"

✔️ Sahi

"aur agar isVisible true hua toh para show hoga"

✔️ Ye bhi sahi

🔥 Final understanding (perfect line)

👉
isVisible decide karta hai ki:

button pe kya text dikhega
paragraph dikhe ya nahi
🔹 Full flow samajh lo (click pe kya hota hai)
👉 Initially:
isVisible = false
Button: Show Text
Paragraph: ❌ nahi dikhega
👉 Click kiya:
isVisible = true
Button: Hide Text
Paragraph: ✅ dikhega
👉 Dobara click:
isVisible = false
Button: Show Text
Paragraph: ❌ gayab
🔹 Ek line me concept

👉
State change → UI change

*/ 