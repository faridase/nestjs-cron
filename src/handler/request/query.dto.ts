/* eslint-disable prettier/prettier */
import { IsNotEmpty, IsNumber, IsNumberString, IsOptional, IsString } from "@nestjs/class-validator";

export class QueryDto {
  @IsNotEmpty()
  @IsNumberString()
  public page: number;

  @IsOptional()
  @IsNumberString()
  public limit: number;

  @IsOptional()
  @IsString()
  public keyword: string;

  @IsOptional()
  @IsString()
  public sort: string;

}