import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')


    const submitHandler = (e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail("")
        setPassword("")
    }


  return (
    <div className='flex h-screen w-screen items-center justify-center bg-gradient-to-br from-indigo-900 via-black to-gray-900'>
        <div className='bg-white/10 backdrop-blur-lg border border-blue-500 rounded-2xl p-10 shadow-lg'>
        <h1 className="text-3xl font-bold text-center mb-4">WorkSphere</h1>
        <p className="text-gray-400 text-center mb-6">Welcome Back 👋</p>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
            className='flex flex-col items-center justify-center'
            >
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
                required 
                className='outline-none bg-transparent border-2 border-blue-400 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400' type="email" placeholder='Enter your email' 
                />
                <input
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                }}
                required 
                className='outline-none bg-transparent border-2 border-blue-400 focus:ring-2 focus:ring-blue-500 font-medium text-lg py-2 px-6 rounded-full mt-3 placeholder:text-gray-400' type="password" placeholder='Enter password' />
                <button className='mt-7 text-white border-none outline-none bg-blue-600 hover:bg-blue-700 transition duration-300 shadow-md hover:shadow-blue-500/50 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full placeholder:text-white'>Log in</button>
                <p className="text-gray-400 text-center mb-6">
                    Manage your team efficiently 🚀
                </p>
                <p className="text-xs text-gray-500 text-center mt-4">
                    © 2026 Riddhima Singh
                </p>
            </form>
        </div>
    </div>
  )
}

export default Login