import { useState } from "react"


const Header = ({data, changeUser}) => {

  console.log(data)

  const LogOutUser = () => {
    localStorage.setItem('LoggedInUser', '')
    changeUser('')
  }

  return (
    <div className='flex justify-between items-end'>
        <h1 className='font-medium text-2xl '>Hello<br /> <span className='font-semibold text-3xl'>
         {
         data ? data.firstName : 'Admin'
        }

         👋</span></h1>
        <button
        onClick={LogOutUser}
        className='bg-red-700 rounded-sm text-lg font-medium px-5 py-2 cursor-pointer active:scale-97'
        >Log Out</button>
    </div>
  )
}

export default Header