import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from './Product.model';
import { Model } from 'mongoose';
import { RazorPayInstance, screate } from './Razorpay';
import {createHmac} from 'crypto'

@Injectable()
export class AppService {

  constructor(@InjectModel(Product.name) private readonly ProductModel:Model<Product>){}
  getHello(): string {
    return 'Hello World!';
  }

 async createPayment(data:any){

  const order =  await RazorPayInstance.orders.create({
    amount: data.amount*100,
    currency: data.currency, 
    notes: {
      "merchant_order_id": JSON.stringify(data.product)
    }
  })
  console.log({ 
    order_id:order.id, 
  })
  await this.ProductModel.create({
    title:data.product.name,
    price:data.amount,
    razorpay_order_id:'',
    razorpay_payment_id:'',
    razorpay_signature:'',
    order_id:order.id,
    qty:1
  })


    return order
  }

  async successPayment(data:any){
console.log(data.razorpay_order_id)
    const generate_data = createHmac('sha256',screate)
    .update(data.razorpay_order_id+"|"+data.razorpay_payment_id)
    .digest("hex")
      if(generate_data==data.razorpay_signature){
        await this.ProductModel.findOneAndUpdate({
          order_id:data.razorpay_order_id
          
        },{
          razorpay_order_id:data.razorpay_order_id,
          razorpay_signature:data.razorpay_signature,
          razorpay_payment_id:data.razorpay_payment_id,
          isComplete:true
        })
        return {
          msg:"Payment Success", 
          url:'http://localhost:5173/success?order_id='+data.razorpay_order_id
        }
      }

      await this.ProductModel.findOneAndUpdate({
        order_id:data.razorpay_order_id,
      },{
        razorpay_order_id:data.razorpay_order_id,
        razorpay_signature:data.razorpay_signature,
        razorpay_payment_id:data.razorpay_payment_id,
        isComplete:false
      })

    return {
      msg:"Payment Failed", 
      url:'http://localhost:5173/failed?order_id='+data.razorpay_order_id

    }
  }
}



/**
 * {
"razorpay_payment_id": "pay_Q9lzjR07VSXkvt",
"razorpay_order_id": "order_Q9lywn8vsVcnN3",
"razorpay_signature": "632f0688e94340ecfce5e5d31f358618c8156b3ecb818f551257260410da1e94"
}
6900f86f80779c21736517d7ceb53ed2ed39c520709ede0b3a7cacad5d8fe9c2
 */