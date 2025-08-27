import React, { useState } from 'react'

export default function CountText() {
    const [content, setContent] = useState("");
    
    const handleInput = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setContent(event.target.value)
    }
  return (
    <div>
        <textarea onChange={handleInput} name="" id=""></textarea>
        <p>Số ký tự : {content.length}</p>
    </div>
  )
}
