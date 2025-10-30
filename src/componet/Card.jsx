import React from 'react'

export default function Card({ products }) {
  return (
    <>
      {products.map((item) => (
        <div className="card" key={item.name}>
          <img src={item.image} alt={item.name} />
          <h3>{item.name}</h3>
          <p>{item.brand}</p>
          <p className="category">{item.category}</p>
          <p className="price">{item.price}</p>
          <button>Buy Now</button>
        </div>
      ))}
    </>
  )
}
