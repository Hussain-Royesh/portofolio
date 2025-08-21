import React from 'react'
import user from '../../assets/img/user.png'
const Home = () => {
  return (
    <div>
     <div
  style={{
    display: 'flex',
    flexDirection: 'column', // stack img and text vertically
    justifyContent: 'center', // center vertically
    alignItems: 'center',     // center horizontally
    height: '100vh',          // full viewport height
    backgroundColor: '#0a192f', // optional, just for visibility
  }}
>
  <img
    src={user}
    alt="User"
    style={{
      borderRadius: '50%',
      width: '150px',      // optional, adjust size
      height: '150px',
      marginBottom: '20px' // spacing between image and text
    }}
  />
  <span style={{ color: 'white', fontSize: '20px' }}>
    Hello! I am Hussain
  </span>
  <h3 style={{fontSize:'50px', color:'white'}}>A frontend Developer</h3>
  <h3 style={{fontSize:'50px', color:'white', listStyle:'inherit'}}>Specilisth in React</h3>
</div>
<div >
<section>
  <h1>About Section</h1>
</section>
  
</div>
    </div>
  )
}

export default Home
