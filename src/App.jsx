import React, { useContext,  useEffect,  useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)
  const [LoggedInUser, setLoggedInUser] = useState(null)
  const [userData, setuserData] = useContext(AuthContext)


  useEffect( () => {
    const loggedInUser = localStorage.getItem('LoggedInUser')

    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUser(userData.data)
    }
  }, [])

  const handleLogin = (email, password) => {
    if(email == 'admin@gmail.com' && password == '123'){
      setUser('admin')
      localStorage.setItem('LoggedInUser', JSON.stringify({role: 'admin'}))
    }
    else if(userData){
      const employee = userData.find((e) => email == e.email && e.password == password )
      if(employee){
        setUser('employee')
        setLoggedInUser(employee)
        localStorage.setItem('LoggedInUser', JSON.stringify({role: 'employee', data: employee}))
      }
    }
    else{
      alert('invalid credantials')
    }
  }

  
  return (
    <>
    { !user ? <Login handleLogin = {handleLogin} /> : ''}
    { user == 'admin' ? <AdminDashboard changeUser= {setUser} data= {LoggedInUser}/> : ( user == 'employee' ?  <EmployeeDashboard data= {LoggedInUser} changeUser= {setUser}/> : null) }

    </>
  )
}

export default App