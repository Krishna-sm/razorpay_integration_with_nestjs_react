import React from 'react'
import ProductJSon from '../apis/product.json'
import ProductCard from '../components/ProductCard'
const HomePage = () => {
  return (
    <>
               <div className="row gap-2 container mx-auto">
              
    {
        ProductJSon.map((cur,i)=>{
            return <ProductCard  data={cur} key={i}/>
        })
    }

               </div>
    </>
  )
}

export default HomePage

