import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Buttns = () => {
    var [b,setb]=useState()
    
    
     
    
     const clicka=()=>{
      setb("React")
  }
   const clickb=()=>{
      setb("Angular")
  }
  const clickc=()=>{
      setb("Nest")
  }
  return (
    <div>
        <br />
        <h1>Welcome {b}</h1>
        <Button variant='contained' onClick={clicka}>React</Button><br /><br />
        <Button variant='contained' onClick={clickb}>Angular</Button><br /><br />
        <Button variant='contained' onClick={clickc}>Nest</Button>
    </div>
  )
}

export default Buttns