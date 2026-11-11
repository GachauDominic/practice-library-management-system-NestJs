import {
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  Min,
} from "class-validator";

export class CreateBookDto {
  @IsString()
  title!: string;

  @IsString()
  author!: string;

  @IsOptional()
  @IsString()
  description!: string;

  @IsOptional()
  @IsDateString()
  publishedAt?: string | null;

  @IsString()
  genreId!: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  totalcopies?: number;

  @IsOptional()
  @IsString()
  isbn?: string | null;
}
