import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(formData)
    alert("Form submitted!")
  }

  return (
    <>
      <h1>My React App</h1>

      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name" 
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input 
          type="email" 
          name="email" 
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input 
          type="password" 
          name="password" 
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default App