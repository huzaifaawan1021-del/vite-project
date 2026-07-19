import { auth } from '../Firebase';
import {  signInWithEmailAndPassword } from "firebase/auth";
import  { useState } from 'react';
import { Link } from 'react-router-dom';
import { message } from 'antd';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

   signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    const user = userCredential.user;
    console.log('Logged in user:', user);
    message.success('Logged in successfully!');

  })
  .catch((error) => {
    const errorCode = error.code;
    console.log('Error code:', errorCode);
    const errorMessage = error.message;
    message.error(`Error: ${errorMessage}`);
  });

  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-black p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-zinc-900 border border-zinc-800 p-8 rounded-xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center text-white mb-8 tracking-wide">Log In</h2>
        
        {/* Email Field */}
        <div className="mb-5">
          <label className="block text-zinc-400 font-medium mb-2">Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            placeholder="name@example.com"
            className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition"
          />
        </div>

        {/* Password Field */}
        <div className="mb-8">
          <label className="block text-zinc-400 font-medium mb-2">Password</label>
          <div className="relative flex items-center">
            <input 
              type={showPassword ? "text" : "password"} 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-lg text-white placeholder-zinc-600 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition"
            />
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)} 
              className="absolute right-4 text-zinc-500 hover:text-white transition focus:outline-none text-xl select-none"
            >
              {showPassword ? '👁️' : '🙈'}
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="w-full bg-white hover:bg-zinc-200 text-black font-semibold py-3 rounded-lg transition active:scale-[0.99]"
        >
          Sign In
        </button>
        
        {/* Navigation Link instead of <a> */}
        <p className="text-center text-zinc-500 mt-6 text-sm">
          Don't have an account?{' '}
          <Link to="/" className="text-white font-medium hover:underline underline-offset-4 ml-1">
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;