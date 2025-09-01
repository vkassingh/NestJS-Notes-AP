import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { NotesModule } from './notes/notes.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://44vikasrajput44:PY1LNcFIY4zHFH7T@api-cluster.t2vys.mongodb.net/?retryWrites=true&w=majority&appName=API-cluster'),
    NotesModule, // Replace with your MongoDB connection string
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

