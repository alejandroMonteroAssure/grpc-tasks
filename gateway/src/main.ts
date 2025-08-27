import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { GrpcToHttpExceptionFilter } from './tasks/infrastructure/grpc-to-http.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalFilters(new GrpcToHttpExceptionFilter());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
