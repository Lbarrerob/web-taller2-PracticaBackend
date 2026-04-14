declare const RoleUser: readonly ["student", "teacher", "admin"];
type RoleUser = (typeof RoleUser)[number];
export declare class CreateUserDto {
    name: string;
    email: string;
    age: number;
    role?: RoleUser;
}
export {};
