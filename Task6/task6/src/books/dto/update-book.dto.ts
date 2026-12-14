import { PartialType } from '@nestjs/mapped-types';
import { CreateBookDto } from "./create.dto.js";

export class UpdateBookDto extends PartialType(CreateBookDto) {}