import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import "dotenv/config";
import { ValidationPipe } from "@nestjs/common";
import cookieParser = require("cookie-parser");
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(cookieParser());
  // to validate class-validator(dto)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
  console.log(`Server is connected at ${process.env.PORT}`);
}
bootstrap();
