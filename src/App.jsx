import { useState } from 'react'
import logo from '/logo.png'
import './App.css'
import { Link } from 'react-router-dom'

function App() {

  return (
    <>
      <div class="container mt-3">
        <center>
          <img src={logo} className='logo'/>
        </center>
  <h2>Login Here!</h2>
  <form action="/action_page.php">
    <div class="mb-3 mt-3">
      <label for="email"><span className='text-danger'>*</span> Email:</label>
      <input type="email" class="form-control" id="email" placeholder="Enter email" name="email"/>
    </div>
    <div class="mb-3">
      <label for="pwd"><span className='text-danger'>*</span> Password:</label>
      <input type="password" class="form-control" id="pwd" placeholder="Enter password" name="pswd"/>
    </div>
    <div class="d-grid">
        <button type="submit" class="btn btn-primary">Submit</button>
    </div>
  </form>
  <p className='mt-4'>You don't have any account! Please <Link to='/register'>Register</Link></p>
    </div>
    </>
  )
}

export default App
