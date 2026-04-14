import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export type RoleUser = 'student' | 'teacher' | 'admin';
export interface User {
    id: number;
    name: string;
    email: string;
    age: number;
    role: RoleUser;
}
export declare class UsersService {
    private users;
    private nextId;
    findAll(): User[];
    findOne(id: number): User;
    create(dto: CreateUserDto): User;
    update(id: number, dto: UpdateUserDto): User;
    remove(id: number): User;
}
