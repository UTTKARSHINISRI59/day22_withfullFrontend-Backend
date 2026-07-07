import React, { useState } from 'react'
import api from "../api/api"
import { useNavigate } from 'react-router-dom';

function Login() {
  const [form,setForm]=useState({email:"",password:""});

  const navigate= useNavigate();

  const handleChange =(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  };

  const handleLogin =async(e)=>{
     e.preventDefault();
    try{
      
      const res=await api.post("/auth/login",form);
      localStorage.setItem("token",res.data.token);
      alert(res.data.message);
      navigate("/Dashboard");
    }catch(err){
      alert(err.response?.data?.message||"login failed");
      console.log("login error",err);
    };


  };
  return (<>
    <div className='min-h--scree flex justify-center bg-gray-200  '>
      <form className='bg-white p-6 rounded-xl shaow-96' onSubmit={handleLogin}>
        <h1 className='text-2xl font-bold mb-4'>
          login</h1>
          <input type="email" 
          name="email" 
          placeholder='enter your email'
          className='w-full border p-2 mb-3 rounded'
          onChange={handleChange} />
          <input type="password"
          name='password'
          placeholder='enter your password '
          className='w-full border p-2 mb-3 rounded'
          onChange={handleChange}  />
          <button className='w-full bg-black text-white py-2 rounded'>login</button>
          </form>
          
          </div>
    
    
    
    </>
  )
}

export default Login