// src\categories\dto\create-category.dto.ts
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  nombres!: string;
  @IsString()
  @IsNotEmpty()
  description!: string;
}
