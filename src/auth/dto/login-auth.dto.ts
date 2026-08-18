import { IsEmail, IsNotEmpty, MaxLength, MinLength } from "class-validator";
export class LoginAuthDto {
  @IsNotEmpty()
  @IsEmail()
  email!: string;
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(15)
  password!: string;
}
