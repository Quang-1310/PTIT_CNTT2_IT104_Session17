import React, { useState } from 'react'

export default function Exercise01() {
    const [name] = useState("Hoàng Minh Quang");
  return (
    <div>Họ và tên: {name}</div>
  )
}
