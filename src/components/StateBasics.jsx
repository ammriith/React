import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const StateBasis = () => {
  var [a,seta]=useState("amrith")
  var [b,setb]=useState()

  const changeName=(e)=>{
    console.log(e.target.value)
    seta(e.target.value)
  }
  const clickName=(e)=>{
    setb(a)
  }
  return (
    <div>
      <h1>Welcome {b}</h1>
      <TextField variant='outlined' onChange={changeName}/>
      <br /><br />
      <Button variant='contained' onClick={clickName}>click</Button>
    </div>
  )
}


export default StateBasis