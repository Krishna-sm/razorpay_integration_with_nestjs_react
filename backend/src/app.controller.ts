import { Controller, Get, Post,Body, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post("/create-payment")
 async createPayment(@Body() data:any){
   const res_obj = await this.appService.createPayment(data)
   return res_obj;
  }

  @Post("/payment-success")
  async paymentSuccessController(@Body() data:any,@Res() res:Response){
    // return data
    const res_obj = await this.appService.successPayment(data)
    // return res_obj
    res.redirect(res_obj.url)
  }
}

// for module nest g module auth
// for controller nest g controller auth
// for service nest g service auth