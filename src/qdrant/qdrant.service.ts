import { Injectable, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { QdrantClient } from "@qdrant/js-client-rest";

@Injectable()
export class QdrantService implements OnModuleInit {
  private readonly client: QdrantClient;
  private readonly collectionName = "upload";

  constructor(private readonly configService: ConfigService) {
    this.client = new QdrantClient({
      url: this.configService.getOrThrow<string>("QDRANT_URL"),
      apiKey: this.configService.getOrThrow<string>("QDRANT_API_KEY"),
    });
  }

  async onModuleInit() {
    const collections = await this.client.getCollections();

    const exists = collections.collections.some(
      (collection) => collection.name === this.collectionName,
    );

    if (!exists) {
      await this.client.createCollection(this.collectionName, {
        vectors: {
          size: 384,
          distance: "Cosine",
        },
      });

      console.log("✅ Qdrant collection created");
    } else {
      console.log("✅ Qdrant collection already exists");
    }
    
  }

  getClient(): QdrantClient {
    return this.client;
  }

  getCollectionName(): string {
    return this.collectionName;
  }
  

}
