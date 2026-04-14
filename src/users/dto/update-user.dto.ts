// ─────────────────────────────────────────────────────────────────────────────
// ACTIVITY 3-B  ·  Create UpdateUserDto
// ─────────────────────────────────────────────────────────────────────────────
// Same as CreateUserDto but every field is optional (PATCH semantics).
// ─────────────────────────────────────────────────────────────────────────────


import { IsEmail, IsInt, IsNumber, IsOptional, 
    Max, MaxLength, Min, MinLength } from "class-validator";
import { RoleUser } from "../users.service";

export class UpdateUserDto {
    @IsOptional()
    @MinLength(2)
    @MaxLength(50)
    name?: string;

    @IsOptional()
    @IsEmail()
    email?: string;

    @IsOptional()
    @IsNumber()
    @IsInt()
    @Min(1)
    @Max(120)
    age?: number;

    @IsOptional()
    role?: RoleUser;
    }