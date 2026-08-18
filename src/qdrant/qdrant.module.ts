import { Module } from "@nestjs/common";
import { QdrantService } from "./qdrant.service";
import { QdrantController } from "./qdrant.controller";
import { UploadService } from "./qdrantUpload.service";
@Module({
  providers: [UploadService, QdrantService],
  controllers: [QdrantController],
})
export class QdrantModule {}
