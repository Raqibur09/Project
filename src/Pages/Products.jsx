import React from 'react'
import Container from '../components/Container'
import { Link } from 'react-router-dom'


const Products = () => {
  return (
    <>
    <div className="py-8">
      <Container>
        <div className="">
          <h1 className=' font-bold text-[30px]'>Products</h1>
          <p><Link to="/">Home</Link> / <Link to="/product">Products</Link></p>
        </div>
      </Container>
    </div>
    </>
  )
}

export default Products
