import {
  Body,
  ConflictException,
  Controller,
  InternalServerErrorException,
  Req,
  Post,
  UseGuards,
} from "@nestjs/common";
import { UploadService } from "./qdrantUpload.service";
import { UploadDto } from "./dto/upload.dto";
import { Request } from "express";
import { AuthGuard } from "../auth/guard/auth.guard";
@Controller("qdrant")
export class QdrantController {
  constructor(private readonly uploadService: UploadService) {}
  @Post("upload")
  @UseGuards(AuthGuard)
  async upload(@Body() uploadDto: UploadDto, @Req() req: Request) {
    try {
      const { id } = req.user;
      return this.uploadService.upload(uploadDto, id);
    } catch (error: unknown) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException("Failed to upload data in qdrant");
    }
  }
}
