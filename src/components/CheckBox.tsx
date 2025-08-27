import React, { useState } from 'react'

export default function CheckBox() {
    const [checkBox, setCheckBox] = useState<string[]>([])

    const handleCheckBox = (event:React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if(event.target.checked){
            setCheckBox([...checkBox, value])
        }
        else{
            setCheckBox(checkBox.filter((item) => item !== value));
        }
    }
  return (
    <div>
        <p>Sở thích: {JSON.stringify(checkBox)}</p>
        <input onChange={handleCheckBox} type="checkbox" value="Đi chơi"/>
        <label htmlFor="">Đi chơi</label><br />
        <input onChange={handleCheckBox} type="checkbox" value="Code"/>
        <label htmlFor="">Code</label><br />
        <input onChange={handleCheckBox} type="checkbox" value="Bơi lội"/>
        <label htmlFor="">Bơi lội</label><br />
        <input onChange={handleCheckBox} type="checkbox" value="Tập gym"/>
        <label htmlFor="">Tập gym</label>
        
    </div>
  )
}
