// import * as Razorpay from "razorpay";
// import {createRequire} from 'module'
// const require = createRequire(import.meta.url)
const Razorpay = require("razorpay")
import {config} from 'dotenv'
config({
    path:'.env'
})

export const key = process.env.RAZORPAY_KEY!
export const screate = process.env.RAZORPAY_SCREATE!
export const enviroment = process.env.RAZORPAY_ENVIROMENT



export const RazorPayInstance = new Razorpay({
    key_id: key,
    key_secret: screate,
  });

