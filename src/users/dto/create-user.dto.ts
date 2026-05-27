import { IsEmail, IsNumber, IsString, Min } from 'class-validator';

export class CreateUserDto {
  @IsString()
  name!: string;
  @IsEmail()
  email!: string;
  @IsNumber()
  @Min(18)
  age!: number;
}
