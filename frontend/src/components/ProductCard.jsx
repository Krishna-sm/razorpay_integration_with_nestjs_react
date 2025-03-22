import axios from 'axios'
import React from 'react'
import { toast } from 'react-toastify'

const ProductCard = ({data}) => {


    const BuyProduct =async()=>{
        try {
           


            const passing_obj ={
                amount:Math.floor(data.price*83), 
                currency:'INR',
                customer:{
                    name: 'John Doe',
                    email: 'johndoe@example.com',
                    contact: '+911234567890'
                },
                product: {
                    name: data.title,
                    quantity: 1,
                    price: Math.floor(data.price*83) // price in paise
                }
            }
            const response = await axios.post("http://localhost:3000/create-payment",passing_obj)
            const res = await response.data
            // console.log(res)

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY, // Replace with your Razorpay key_id
                amount: passing_obj.amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
                currency: 'INR',
                name: 'CodeWithKrishna',
                description: 'product Description',
                order_id: res.id, // This is the order_id created in the backend
                callback_url: 'http://localhost:3000/payment-success', // Your success URL
                prefill: {
                    name: 'Harish',
                    email: 'harish@example.com',
                    contact: '+911234567890'
                },
                theme: {
                  color: '#ea284f'
                },
              };
        
              const rzp = new Razorpay(options);
              rzp.open();
        } catch (error) {
            toast.error(error.message)
        }
    }

  return (
    <>
         <div className="col-sm-3 card my-4 py-4 px-3">
            <div className="card-body">
            <img src={data.image}className='img w-100' alt="" />
                <h5>{data.title}</h5>
                <h6>&#8377; {Math.floor(data.price*83)}</h6>
            </div>
            <div className="card-footer">
                <button onClick={BuyProduct}  style={{width:'100%'}} className="btn btn-primary">Buy</button>
            </div>
               </div> 
    </>
  )
}

export default ProductCard