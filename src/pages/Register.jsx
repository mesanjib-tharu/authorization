import {   useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { authsRegister } from '../components/Register/signupSlice';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';


const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

 const {loading , error,token,rt} = useSelector((state) => state?.register); // adjust slice name if different

  const initState = {
    username:"",
    email:"",
    password:"",
    password_confirmation:"",
    tc:true
  };

  const [formData, setFormData] = useState(initState);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(authsRegister(formData)); 
    setFormData(initState);
  };

  useEffect(()=>{
    const token = localStorage.getItem('token');
    const rt = localStorage.getItem('rt');
    if(token && rt){
      navigate("/login");
    }
   },[])

 useEffect(()=>{
  if(token && rt){
    // localStorage.setItem('token', JSON.stringify(token));
    // localStorage.setItem('rt', JSON.stringify(rt));
    toast.success("Signup Successfull",{
      position: "bottom-right"
    })
    navigate("/login");
  }
 },[token,rt,navigate])

  return (
    <div className='flex justify-center items-center bg-sky-200 space-y-4 p-5 rounded-md m-10 w-72'>
      <form className='mb-6' onSubmit={handleSubmit}>
        <h2 className='text-xl font-semibold mb-3 text-indigo-500'>Signup</h2>

        <div className='mb-4'>
          <input
            type='text'
            placeholder='Username'
            name='username'
            className='w-full placeholder-gray-400 px-3 py-2 border rounded-md focus:outline-none focus:ring-2'
            required
            value={formData.username}
            onChange={handleChange}
          />
        </div>
        <div className='mb-4'>
          <input
            type='email'
            placeholder='Your Email'
            name='email'
            className='w-full placeholder-gray-400 px-3 py-2 border rounded-md focus:outline-none focus:ring-2'
            required
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className='mb-4'>
          <input
            type='password'
            placeholder='Your password'
            name='password'
            className='w-full placeholder-gray-400 px-3 py-2 border rounded-md focus:outline-none focus:ring-2'
            required
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div className='mb-4'>
          <input
            type='password'
            placeholder='Password Conform'
            name='password_confirmation'
            className='w-full placeholder-gray-400 px-3 py-2 border rounded-md focus:outline-none focus:ring-2'
            required
            value={formData.password_confirmation}
            onChange={handleChange}
          />
        </div>

        <button
          type='submit'
          className='w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700'
        //   disabled={loading}
        >
          {/* {loading ? "Loading..." : "Signup"} */}
          Signup
        </button>

        {/* {error && <p className="text-red-500 mt-2 text-sm">{error}</p>} */}
      </form>
    </div>
  );
};

export default Register;
