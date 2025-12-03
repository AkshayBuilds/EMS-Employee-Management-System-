import React,{useState}  from 'react'

const Login = (props) => {
    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')

    const SubmitHandler = (e) => {
        e.preventDefault()
        props.handleLogin(email,password)
        setemail('')
        setpassword('')
    }

  return (
    <div className='flex h-screen w-full justify-center items-center'>
        <div className='flex justify-center w-[20%] border-2 border-emerald-600 rounded-2xl px-10 py-40 items-center'>
            <form onSubmit={(e) => {
                SubmitHandler(e)
            }} className='flex w-full flex-col justify-center items-center gap-5'>
                <input
                className='w-full outline-none placeholder:text-grey-400 px-6 py-3 border-2 border-emerald-600 rounded-full text-white ' 
                type="email" 
                placeholder='Enter Your Email'
                required
                value={email}
                onChange={(e) => {
                    setemail(e.target.value)
                }}
                />
                <input
                className='w-full outline-none placeholder:text-grey-400 px-6 py-3 border-2 border-emerald-600 rounded-full text-white ' 
                type="Password" 
                placeholder='Enter Password' 
                required
                value={password}
                onChange={(e) => {
                    setpassword(e.target.value)
                }}
                />
                <button className='w-full px-4 py-2 bg-emerald-600 rounded-full text-white cursor-pointer active:scale-95'>Log In</button>
            </form>
        </div>
    </div>
  )
}

export default Login