import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import {UserStore} from './store/crud.store'

@Module({
  
  controllers: [AppController],
  providers:[UserStore]
 
})
export class AppModule {}
