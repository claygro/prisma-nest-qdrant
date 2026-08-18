import { Injectable, NotFoundException } from "@nestjs/common";
import { CreatePostDto } from "./dto/create-post.dto";
import { UpdatePostDto } from "./dto/update-post.dto";
import {
  ConflictException,
  InternalServerErrorException,
} from "@nestjs/common";
import { prisma } from "../config/db.config";
@Injectable()
export class PostService {
  async createPost(createPostDto: CreatePostDto, user_id: string) {
    try {
      const { title, description } = createPostDto;

      const post = await prisma.post.create({
        data: {
          title,
          description,
          user_id,
        },
      });
      return post;
    } catch (error) {
      if (error instanceof ConflictException) {
        throw error;
      }
      throw new InternalServerErrorException("Failed to create post");
    }
  }

  async findAll() {
    return await prisma.post.findMany({});
  }

  async findOne(id: string) {
    const post = await prisma.post.findFirst({
      where: {
        id: id,
      },
    });
    if (!post) {
      return new NotFoundException("No post found");
    }
    return post;
  }

  async update(id: string, updatePostDto: UpdatePostDto) {
    const { title, description } = updatePostDto;
    const updatedPost = await prisma.post.update({
      where: {
        id: id,
      },
      data: {
        title,
        description,
      },
    });
    if (!updatedPost) {
      return new NotFoundException("No updated post");
    }
    return updatedPost;
  }

  async remove(id: string) {
    const deletedPost = await prisma.post.delete({ where: { id: id } });
    return deletedPost;
  }
}
