import{ Link, useNavigate } from 'react-router-dom';
import logo from '/logo.png';
import axios from 'axios';
import { useState } from 'react';

function RegisterPage () {
    const [name, setName] = useState('');
    const [isErrorName, setIsErrorName] = useState(false);
    const [email, setEmail] = useState('');
    const [isErrorEmail, setIsErrorEmail] = useState(false);
    const [password, setPassword] = useState('');
    const [isErrorPassword, setIsErrorPassword] = useState(false);
    const [isErrorEmailDup, setIsErrorEmailDup] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [age, setAge] = useState('');
    let navigate = useNavigate();

    const handleRegister = () => {
      if(name && email && password) {
        setIsLoading(true);
        const datas = { 
        "email": email,
        "password": password,
        "name": name, 
        };
        axios.post('https://api-todolist.e-khmer.com/api/register', datas).then((res) => {
              if(res?.data?.success){
                  navigate('/');
              } else {
                setIsErrorEmailDup(true);
              }
              setIsLoading(false);
          }).catch((err) => {
              console.log("Error", err);
              setIsLoading(false);
          });
      }
    }
    const handleName = (e) => {
        setName(e.target.value);
        if(e.target.value) {
            setIsErrorName(false);
        } else {
            setIsErrorName(true);
        }
    }
    const handleEmail = (e) => {
        setEmail(e.target.value);
        if(e.target.value) {
            setIsErrorEmail(false);
        } else {
            setIsErrorEmail(true);
        }
    }
    const handlePassword = (e) => {
        setPassword(e.target.value);
        if(e.target.value) {
            setIsErrorPassword(false);
        } else {
            setIsErrorPassword(true);
        }
    }
    const handleAge = (e) => {
        setAge(e.target.value);
        if(e.target.value) {
            setIsErrorAge(false);
        } else {
            setIsErrorAge(true);
        }
    }
    return (
         <>
              <div class="container mt-3">
                <center>
                  <img src={logo} className='logo'/>
                </center>
          <h2>Carat login</h2>
          
      <form action="#">
      <div class="mb-3 mt-3">
          <label for="name"><span className='text-danger'>*</span>Name:</label>
          <input onChange={(e) => handleName(e)} 
            type="text" 
            class="form-control" 
            id="name" 
            placeholder="Ex: Jonh" 
            name="name"/>
          {isErrorName && 
          <p className='text-danger small'>
            The name is required!
          </p>
          }
        </div>
        <div class="mb-3 mt-3">
          <label for="email"><span className='text-danger'>*</span>Email:</label>
          <input onChange = {(e) => handleEmail(e)} 
            value={email}
            type="email" 
            class="form-control" 
            id="email" 
            placeholder="Ex: jonh@gmail.com" 
            name="email"/>
          {isErrorEmail && 
          <p className='text-danger small'>
            The email is required!
          </p>
          }
          {isErrorEmailDup &&
          <p className='text-danger small'>
            The email is already been taken.
          </p>
          }
        </div>
        <div class="mb-3">-
          <label for="pwd"><span className='text-danger'>*</span>Password:</label>
          <input onChange={(e) => handlePassword(e)} 
          value={password}
          type="password" 
          class="form-control" 
          id="pwd"
          placeholder="Password"
          name="pswd"/>
          {isErrorPassword && 
          <p className='text-danger small'>
            The password is required!
          </p>
          }
        </div>
        <div class="mb-3 mt-3">
          <label for="age">Age:</label>
          <input  onChange={(e) => handleAge(e)} 
          value={age}
          type="text" 
          class="form-control" 
          id="age" 
          placeholder="Ex: 123" 
          name="age"/>
        </div>
        <div className="d-grid">
        <button 
          diasabled={isLoading}
          type="button"     
          class="btn btn-primary btn-block"
          onClick={() => handleRegister()}
       >
        {isLoading && <i class="fa-solid fa-spinner fa-spin"></i>}
          Register
        </button>
      </div>
    </form>
      <p className='mt-4'> If you have an acccount! please <Link to ='/'>Login</Link></p>
      </div>
         </>
  )
}

export default RegisterPage;