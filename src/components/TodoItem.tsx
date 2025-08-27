import React from 'react'



export default function TodoItem() {
  return (
    <div style={{display:"flex", width:"70%", justifyContent:"space-between"}}>
        <div style={{display:"flex", gap:"10px"}}>
            <input type="checkbox" value="Code"/>
            <label htmlFor="">Code</label>
        </div>
        <div style={{display:"flex", gap:"10px"}}>
            <span style={{cursor:"pointer"}}>✏</span>
            <span style={{cursor:"pointer"}}>&#10006;</span>
        </div>
    </div>
  )
}
