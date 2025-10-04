import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { MessageModule } from './message/message.module';
import { ChatModule } from './chat/chat.module';
import { CallModule } from './call/call.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    UserModule,
    AuthModule,
    MessageModule,
    ChatModule,
    CallModule,
    MongooseModule.forRoot('mongodb://localhost:27017/messagerWeb'),
  ],
})
export class AppModule {}
