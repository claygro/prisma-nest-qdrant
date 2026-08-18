import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from "class-validator";
export class CreateAuthDto {
  @IsNotEmpty()
  @IsString()
  userName!: string;
  @IsNotEmpty()
  @IsEmail()
  email!: string;
  @MinLength(8)
  @MaxLength(15)
  password!: string;
}
