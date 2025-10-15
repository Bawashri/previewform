import React , {useState}from 'react'
import './App.css'

function App() {
  const [formData , setFormData] = useState({
    name: "",
    email: "",
    bio: "",
  })

  const handleChange = (e) => {
    const {name,value} = e.target;
    setFormData ((prev) => ({ ...prev, [name] : value}));
  }
  return (
    <div className='container'>
        <h1 className='title'>Live Preview Form</h1>
      <div className='content'>
       <div className='form-card'>
        <h2>Enter Your Details</h2>
        <form className='form'>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value = {formData.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name='email'
          placeholder='Enter your email id'
          value={formData.email}
          onChange={handleChange}
        />
        <textarea
          name='bio'
          placeholder='Write a short bio...'
          value={formData.bio}
          onChange={handleChange}
        />
        </form>
        <button type='summit'>summit</button>
       </div>

        <div className='preview-card'>
          <h2>Preview</h2>
          <div className='preview-content'>
            <div className='avatar'>
              {formData.name ? formData.name.charAt(0).toUpperCase() : "?"}
            </div>
            <h3>{formData.name || "Your Name"}</h3>
            <p className='email'>{formData.email || "Your.email@example.com"}</p>
            <p className='bio'>{formData.bio || "Your short bio will appear...."}</p>
            
          </div>
        </div>
      </div>
        
    </div>
  )
}

export default App
