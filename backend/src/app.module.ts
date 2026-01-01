import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UrlsModule } from './urls/urls.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(
      process.env.MONGO_URI || 'mongodb://localhost:27017/url-shortener',
      {
        connectionFactory: (connection) => {
          console.log('Connected to MongoDB');
          return connection;
        },
      },
    ),
    UrlsModule,
  ],
  controllers: [],
  providers: [AppService],
})
export class AppModule {}
