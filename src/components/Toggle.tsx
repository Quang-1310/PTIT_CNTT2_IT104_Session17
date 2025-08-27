import React, { useState } from 'react'

export default function Toggle() {
    const [status, setStatus] = useState(false);

    const handleClick = () => {
        setStatus(!status);
    }
  return (
    <div>
        <button onClick={handleClick}>{status ? "Ẩn" : "Hiện"}</button>
        {status && <p>Tiêu đề văn bản</p>}
        
    </div>
  )
}
