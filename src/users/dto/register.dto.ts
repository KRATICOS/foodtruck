// src\users\dto\register.dto.ts
import { IsNotEmpty, IsString } from 'class-validator';

// src\users\dto\register.dto.ts
export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  name!: string;
  @IsString()
  @IsNotEmpty()
  email!: string;
  @IsString()
  @IsNotEmpty()
  password!: string;
}
