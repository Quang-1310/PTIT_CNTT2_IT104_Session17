import React, { useState } from 'react'

export default function Form() {

    const [content, setContent] = useState("");

    const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        setContent(event.target.value)
    }

  return (
    <div>
        <input onChange={handleInput} type="text" placeholder='Nhập nội dung'/>
        <p>{content}</p>
    </div>
  )
}
