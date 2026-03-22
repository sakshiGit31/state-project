import { useState } from 'react'

function FAQ() {
  const [open, setOpen] = useState(false)

  return (
    <div>
      <h3 onClick={() => setOpen(!open)}>
        What is React?
      </h3>

      {open && <p>React is a JavaScript library for building UI.</p>}
    </div>
  )
}

export default FAQ