import React from 'react'
import TodoItem from './TodoItem'
import TodoComplete from './TodoComplete'

export default function TodoList() {
  return (
    <div style={{width:"50%", margin:"0 auto", textAlign:"center"}}>
        <h1>Danh sách công việc</h1>
        <div style={{width:"70%", display:"flex", justifyContent:"center", margin:"0 auto"}}>
            <input style={{width:"100%", marginRight:"10px", }} type="text" placeholder='Nhập tên công việc'/>
            <button style={{border:"none", backgroundColor:"#5083f7", borderRadius:"3px", padding:"3px 5px", color:"white"}}>Thêm</button>
        </div>
        <p style={{color:"red"}}>Tên công việc không được để trống</p>

        <div style={{marginTop:"20px", display:"flex", flexDirection:"column", alignItems:"center"}}>
            <TodoItem/>
            <TodoItem/>
            <TodoItem/>
        </div>

        <div style={{margin:"0 auto"}}>
            <TodoComplete/>
        </div>
    </div>
  )
}
