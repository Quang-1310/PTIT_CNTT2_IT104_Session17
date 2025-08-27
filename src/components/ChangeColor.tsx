import React, { useState } from 'react'

export default function ChangeColor() {
    const [status, setStatus] = useState<boolean>(false)

    const handleClick = () => {
        setStatus(!status);
    }

  return (
    <div>
        <h1 style={status ? {color:"red"} : {color:"black"}}>Tiêu đề văn bản</h1>
        <button onClick={handleClick}>Thay đổi màu</button>
    </div>
  )
}
