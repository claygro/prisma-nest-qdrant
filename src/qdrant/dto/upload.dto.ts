import { IsString, IsNotEmpty } from "class-validator";

export class UploadDto {
  @IsNotEmpty()
  @IsString()
  title!: string;
  @IsNotEmpty()
  @IsString()
  description!: string;
}
