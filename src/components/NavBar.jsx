import { AppBar, Button, SvgIcon, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <AppBar>
            <Toolbar>
                <h1>MyAPP</h1> &nbsp; &nbsp;
                <Link to="/login">
                <Button variant='contained'>Login</Button></Link>
                &nbsp; &nbsp;
                <Link to="/signup">
                <Button variant='contained'>Signup</Button></Link>
                &nbsp; &nbsp;
                <Link to="/GetTable">
                <Button variant='contained'>Get Table</Button></Link>
                &nbsp; &nbsp;
                <Link to="/StateBasics">
                <Button variant='contained'>State</Button></Link>
                 &nbsp; &nbsp;
                <Link to="/Counter">
                <Button variant='contained'>Count</Button></Link>
                 &nbsp; &nbsp;
                <Link to="/Buttns">
                <Button variant='contained'>Buttons</Button></Link>
                &nbsp; &nbsp;
                <Link to="/Product">
                <Button variant='contained'>Product</Button></Link>
            </Toolbar>
        </AppBar>
    </div>
  )
}

export default NavBar