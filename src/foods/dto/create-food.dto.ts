// src\foods\dto\create-food.dto.ts
import { IsNumber, IsString, IsNotEmpty } from 'class-validator';
export class CreateFoodDto {
  @IsString()
  @IsNotEmpty()
  name!: string;
  @IsString()
  @IsNotEmpty()
  description!: string;
  @IsNumber()
  @IsNotEmpty()
  price!: number;
  @IsString()
  @IsNotEmpty()
  image!: string;
  @IsString()
  @IsNotEmpty()
  category!: string;
}
