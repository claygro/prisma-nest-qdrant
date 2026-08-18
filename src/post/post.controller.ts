import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
} from "@nestjs/common";
import { PostService } from "./post.service";
import { CreatePostDto } from "./dto/create-post.dto";
import { UpdatePostDto } from "./dto/update-post.dto";
import { Request } from "express";
import { JwtService } from "@nestjs/jwt";
import { AuthGuard } from "../auth/guard/auth.guard";
@Controller("post")
export class PostController {
  constructor(
    private readonly postService: PostService,
    private readonly jwtService: JwtService,
  ) {}
  @Post("create")
  @UseGuards(AuthGuard)
  async createPost(@Body() createPostDto: CreatePostDto, @Req() req: Request) {
    const token = req.cookies["token"];

    const payload = this.jwtService.verify(token);

    return await this.postService.createPost(createPostDto, payload.id);
  }

  @Get("getPost")
  async findAll() {
    return await this.postService.findAll();
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.postService.findOne(id);
  }
  @Patch(":id")
  @UseGuards(AuthGuard)
  update(@Param("id") id: string, @Body() updatePostDto: UpdatePostDto) {
    return this.postService.update(id, updatePostDto);
  }
  @Delete(":id")
  @UseGuards(AuthGuard)
  remove(@Param("id") id: string) {
    return this.postService.remove(id);
  }
}
