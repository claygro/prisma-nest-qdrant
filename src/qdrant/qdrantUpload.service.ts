import { Injectable, Logger } from "@nestjs/common";
import { UploadDto } from "./dto/upload.dto";
import { QdrantService } from "./qdrant.service";
import { v4 as uuidv4 } from "uuid";

@Injectable()
export class UploadService {
  private readonly logger = new Logger(UploadService.name);
  constructor(private readonly qdrantService: QdrantService) {}

  async upload(uploadDto: UploadDto, id: string) {
    const { title, description } = uploadDto;
    const client = this.qdrantService.getClient();
    const collectionName = this.qdrantService.getCollectionName();
    try {
      const data = await client.upsert(collectionName, {
        points: [
          {
            id: uuidv4(),
            vector: {
              text: `${title} ${description}`,
              model: "sentence-transformers/all-MiniLM-L6-v2",
            },
            payload: {
              user_id: id,
              title,
              description,
            },
          },
        ],
      });
      return { message: "Data uploaded successfully", data: data };
    } catch (error) {
      this.logger.error(
        `Failed to upload data to Qdrant: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );

      if (error && typeof error === "object") {
        this.logger.error(JSON.stringify(error));
      }

      throw error;
    }
  }
}
