
// import React, { useContext, useEffect, useState } from 'react'
// import { assets } from '../assets/assets'
// import { AppContext } from '../context/AppContext'
// import { motion } from "motion/react"
// import axios from 'axios'
// import {toast} from 'react-toastify'

// const Login = () => {
//   const [state, setState] = useState('Login')
//   const { setShowLogin, backendUrl, setToken,setUser } = useContext(AppContext)

//   const[name, setName] = useState('')
//   const[email, setEmail] = useState('')
//   const[password,setPassword] = useState('')

//   const onSubmitHandler = async (e) => {
//     e.preventDefault();

//     try{
//       if(state === 'Login'){
//          const {data} = await axios.post( backendUrl + 'api/user/login', {email,password} )
//         if(data.success){
//           setToken(data.token)
//           setUser(data.user)
//           localStorage.getItem('token',data.token)
//           setShowLogin(false)
//         }else{
//           toast.error(data.message)
//         }

//       }else{
//          const {data} = await axios.post( backendUrl + 'api/user/register', {name,email,password} )
//         if(data.success){
//           setToken(data.token)
//           setUser(data.user)
//           localStorage.getItem('token',data.token)
//           setShowLogin(false)
//         }else{
//           toast.error(data.message)
//         }
//       }
//     } catch(error){
//        toast.error(error.message)
//     }
//   }


//   useEffect(() => {
//     document.body.style.overflow = 'hidden'
//     return () => {
//       document.body.style.overflow = 'unset'
//     }
//   }, [])

//   return (
//     <div className='fixed top-0 left-0 right-0 bottom-0 z-50 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
//       <motion.form
//       onSubmit={onSubmitHandler}
//        initial={{opacity:0.2, y:50 }}
//     transition={{duration:0.3}}
//     whileInView={{opacity: 1, y:0}}
//     viewport={{once: true}}
//       className='relative bg-white p-10 rounded-xl w-96'>
        
//         {/* Title */}
//         <h1 className='text-center text-2xl text-neutral-700 font-medium'>
//           {state}
//         </h1>
//         <p className='text-sm text-center mt-1'>
//           {state === 'Login'
//             ? 'Welcome back! Please sign in to continue'
//             : 'Create your account to get started'}
//         </p>

//         {/* Email (always required) */}
//         <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
//           <img src={assets.email_icon} alt='' />
//           <input
//           onChange={e => setEmail(e.currentTarget.value)} value={email}
//             type='email'
//             className='outline-none text-sm flex-1'
//             placeholder='Email id'
//             required
//           />
//         </div>

//         {/* Password (always required) */}
//         <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
//           <img src={assets.lock_icon} alt='' />
//           <input
//             onChange={e => setPassword(e.currentTarget.value)} value={password}
//             type='password'
//             className='outline-none text-sm flex-1'
//             placeholder='Password'
//             required
//           />
//         </div>

//         {/* Forget password (only in login) */}
//         {state === 'Login' && (
//           <p className='text-sm text-blue-600 my-4 cursor-pointer'>
//             Forget password?
//           </p>
//         )}

//         {/* Submit button */}
//         <button
//           type='submit'
//           className='bg-blue-600 w-full text-white py-2 rounded-full mt-2'
//         >
//           {state === 'Login' ? 'Login' : 'Create Account'}
//         </button>

//         {/* Toggle login/signup */}
//         {state === 'Login' ? (
//           <p className='mt-5 text-center'>
//             Don&apos;t have an account?{' '}
//             <span
//               className='text-blue-600 cursor-pointer'
//               onClick={() => setState('Sign Up')}
//             >
//               Sign up
//             </span>
//           </p>
//         ) : (
//           <p className='mt-5 text-center'>
//             Already have an account?{' '}
//             <span
//               className='text-blue-600 cursor-pointer'
//               onClick={() => setState('Login')}
//             >
//               Login
//             </span>
//           </p>
//         )}

//         {/* Close button */}
//         <img
//           onClick={() => setShowLogin(false)}
//           src={assets.cross_icon}
//           alt=''
//           className='absolute top-5 right-5 cursor-pointer'
//         />
//       </motion.form>
//     </div>
//   )
// }

// export default Login


//updated
import React, { useContext, useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import { motion } from "motion/react"
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {
  const [state, setState] = useState('Login')
  const { setShowLogin, backendUrl, setToken, setUser } = useContext(AppContext)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      if (state === 'Login') {
        const { data } = await axios.post(backendUrl + 'api/user/login', { email, password })
        if (data.success) {
          setToken(data.token)
          setUser(data.user)
          localStorage.setItem('token', data.token)
          setShowLogin(false)
        } else {
          toast.error(data.message)
        }

      } else {
        const { data } = await axios.post(backendUrl + 'api/user/register', { name, email, password })
        if (data.success) {
          setToken(data.token)
          setUser(data.user)
          localStorage.setItem('token', data.token)
          setShowLogin(false)
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div className='fixed top-0 left-0 right-0 bottom-0 z-50 backdrop-blur-sm bg-black/30 flex justify-center items-center'>
      <motion.form
        onSubmit={onSubmitHandler}
        initial={{ opacity: 0.2, y: 50 }}
        transition={{ duration: 0.3 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className='relative bg-white p-10 rounded-xl w-96'
      >
        {/* Title */}
        <h1 className='text-center text-2xl text-neutral-700 font-medium'>
          {state}
        </h1>
        <p className='text-sm text-center mt-1'>
          {state === 'Login'
            ? 'Welcome back! Please sign in to continue'
            : 'Create your account to get started'}
        </p>

        {/* Name (only in Sign Up) */}
        {state === 'Sign Up' && (
          <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
            <img src={assets.profile_icon} alt='' width={25} />
            <input
              onChange={e => setName(e.currentTarget.value)}
              value={name}
              type='text'
              className='outline-none text-sm flex-1'
              placeholder='Full Name'
              required
            />
          </div>
        )}

        {/* Email (always required) */}
        <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
          <img src={assets.email_icon} alt='' />
          <input
            onChange={e => setEmail(e.currentTarget.value)} value={email}
            type='email'
            className='outline-none text-sm flex-1'
            placeholder='Email id'
            required
          />
        </div>

        {/* Password (always required) */}
        <div className='border px-6 py-2 flex items-center gap-2 rounded-full mt-5'>
          <img src={assets.lock_icon} alt='' />
          <input
            onChange={e => setPassword(e.currentTarget.value)} value={password}
            type='password'
            className='outline-none text-sm flex-1'
            placeholder='Password'
            required
          />
        </div>

        {/* Forget password (only in login) */}
        {state === 'Login' && (
          <p className='text-sm text-blue-600 my-4 cursor-pointer'>
            Forget password?
          </p>
        )}

        {/* Submit button */}
        <button
          type='submit'
          className='bg-blue-600 w-full text-white py-2 rounded-full mt-2'
        >
          {state === 'Login' ? 'Login' : 'Create Account'}
        </button>

        {/* Toggle login/signup */}
        {state === 'Login' ? (
          <p className='mt-5 text-center'>
            Don&apos;t have an account?{' '}
            <span
              className='text-blue-600 cursor-pointer'
              onClick={() => setState('Sign Up')}
            >
              Sign up
            </span>
          </p>
        ) : (
          <p className='mt-5 text-center'>
            Already have an account?{' '}
            <span
              className='text-blue-600 cursor-pointer'
              onClick={() => setState('Login')}
            >
              Login
            </span>
          </p>
        )}

        {/* Close button */}
        <img
          onClick={() => setShowLogin(false)}
          src={assets.cross_icon}
          alt=''
          className='absolute top-5 right-5 cursor-pointer'
        />
      </motion.form>
    </div>
  )
}

export default Login
