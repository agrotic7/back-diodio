import { IsBoolean, IsOptional } from 'class-validator';

export class UpdateContactDto {
  @IsBoolean()
  @IsOptional()
  read?: boolean;

  @IsBoolean()
  @IsOptional()
  replied?: boolean;
}







