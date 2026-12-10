import {
  IsIn,
  IsInt,
  IsString,
  Length,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';
import { MENU_CATEGORIES } from '../menus.data.js';
import type { MenuCategory } from '../menus.data.js';

export class UpdateMenuDto {
  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @Length(1, 120)
  name?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @Length(1, 60)
  shop?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsIn(MENU_CATEGORIES)
  category?: MenuCategory;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(10)
  @Max(500)
  price?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(0)
  @Max(5)
  spicyLevel?: number;
}