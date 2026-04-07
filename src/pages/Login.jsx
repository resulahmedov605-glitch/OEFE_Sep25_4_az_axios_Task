import { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuthStore } from '../stores/authStore'
import { useNavigate } from 'react-router'

const Login = () => {
    const navigate = useNavigate()
    const { setAccessToken, setRefreshToken } = useAuthStore()
    const [formData, setFormData] = useState({ email: '', password: '' })

    const handleUserInput = (e) => {
        setFormData(prevState => ({
            ...prevState,
            [e.target.name]: e.target.value
        }))
    }

    const login = async () => {
        try {
            const res = await axios.post("https://dummyjson.com/auth/login", {
                username: 'emilys',
                password: 'emilyspass',
                expiresInMins: 1,
            })

            if (res.status === 200) {
                const data = res.data
                console.log(data)
                setAccessToken(data.accessToken)
                setRefreshToken(data.refreshToken)
                navigate('/')
            }
        } catch (error) {
            console.error(error)
        }
    }

    return (
        <div className='w-full h-screen flex justify-center items-center'>
            <div className='border border-zinc-300 rounded-sm flex flex-col w-[300px] p-5 gap-3'>
                <h1 className="text-2xl font-semibold text-center">Login</h1>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="email">Email</label>
                    <input onChange={handleUserInput} placeholder='Enter your email' className='border border-zinc-300 rounded-sm px-2 py-1' type="email" name="email" id="email" />
                </div>

                <div className='flex flex-col gap-1'>
                    <label htmlFor="password">Password</label>
                    <input onChange={handleUserInput} placeholder='Enter your password' className='border border-zinc-300 rounded-sm px-2 py-1' type="password" name="password" id="password" />
                </div>

                <button onClick={login} className='bg-green-800 text-white py-2 rounded-sm'>Sign in</button>

                <button className='text-center hover:cursor-pointer hover:text-blue-900 text-sm text-zinc-400 font-light'>Don't have an account?</button>

                <button className='text-center hover:cursor-pointer hover:text-blue-900 text-sm text-zinc-400 font-light'>Forgot password?</button>

            </div>


        </div>
    )
}

export default Login