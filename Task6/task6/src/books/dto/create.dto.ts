import { IsString, IsNotEmpty, IsNumber } from 'class-validator';

export class CreateBookDto {

    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    author: string;

    @IsNumber()
    price: number;
}