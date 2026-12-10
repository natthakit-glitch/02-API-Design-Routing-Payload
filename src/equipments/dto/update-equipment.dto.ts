import {
  IsIn,
  IsInt,
  IsString,
  Length,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';
import {
  EQUIPMENT_STATUSES,
  EQUIPMENT_TYPES,
} from '../equipments.data.js';
import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

export class UpdateEquipmentDto {
  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @Length(1, 120)
  name?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsIn(EQUIPMENT_TYPES)
  type?: EquipmentType;

  @ValidateIf((_object, value) => value !== undefined)
  @IsIn(EQUIPMENT_STATUSES)
  status?: EquipmentStatus;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(0)
  @Max(5000)
  pricePerDay?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(2550)
  @Max(2569)
  year?: number;
}