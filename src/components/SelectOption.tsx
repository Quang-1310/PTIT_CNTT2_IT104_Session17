import React, { useState } from 'react'

export default function SelectOption() {
    const [option, setOption] = useState("");

    const handleOption = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setOption(event.target.value)
    }

  return (
    <div>
        <p>Thành phố: {option}</p>
        <select onChange={handleOption} name="" id="" value={option}>
            <option value="" disabled>Chọn thành phố</option>
            <option value="Hà Nội">Hà Nội</option>
            <option value="Hà Nam">Hà Nam</option>
            <option value="Ninh Bình">Ninh Bình</option>
            <option value="Thanh Hoá">Thanh Hoá</option>
            <option value="Nghệ An">Nghệ An</option>
        </select>
    </div>
  )
}
