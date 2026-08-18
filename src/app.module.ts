import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import { PostModule } from "./post/post.module";
import { AuthMiddleware } from "./middleware/auth.middleware";
import { QdrantModule } from "./qdrant/qdrant.module";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [
    AuthModule,
    PostModule,
    QdrantModule,
    ConfigModule.forRoot({ isGlobal: true }), //for reading .env file by configService
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes("user", "post");
  }
}
