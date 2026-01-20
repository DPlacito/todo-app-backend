import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ← CORS FIX
  app.enableCors({
    origin: 'http://localhost:4200',  // Local Angular
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',  // ← AGREGAR ESTO
    credentials: true
  });


  await app.listen(3000);
}
bootstrap();
