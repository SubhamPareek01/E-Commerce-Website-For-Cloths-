import React from 'react'
import './NewLetter.css'

function NewsLetter() {
  return (
    <div className='news-letter'>
      <h1>GET EXCLUSIVE OFFERS ON YOUR EMAIL</h1>
      <p>Subscribe to our news letter and stay updated</p>
      <div>
        <input type="email" placeholder='Email' />
        <button>Subscribe</button>
      </div>
    </div>
  )
}

export default NewsLetter
