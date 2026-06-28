import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    create(createUserDto: CreateUserDto): Promise<{
        message: string;
        data: {
            institution: {
                number: string | null;
                id: string;
                name: string;
                cnpj: string;
                phone: string | null;
                email: string | null;
                zipCode: string | null;
                street: string | null;
                neighborhood: string | null;
                city: string;
                state: string;
                responsible: string | null;
                active: boolean;
                createdAt: Date;
                updatedAt: Date;
            } | null;
            id: string;
            name: string;
            email: string;
            active: boolean;
            createdAt: Date;
            updatedAt: Date;
            institutionId: string | null;
            role: import("@prisma/client").$Enums.Role;
        };
    }>;
    findAll(): Promise<{
        message: string;
        data: {
            institution: {
                number: string | null;
                id: string;
                name: string;
                cnpj: string;
                phone: string | null;
                email: string | null;
                zipCode: string | null;
                street: string | null;
                neighborhood: string | null;
                city: string;
                state: string;
                responsible: string | null;
                active: boolean;
                createdAt: Date;
                updatedAt: Date;
            } | null;
            id: string;
            name: string;
            email: string;
            active: boolean;
            createdAt: Date;
            updatedAt: Date;
            institutionId: string | null;
            role: import("@prisma/client").$Enums.Role;
        }[];
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: {
            institution: {
                number: string | null;
                id: string;
                name: string;
                cnpj: string;
                phone: string | null;
                email: string | null;
                zipCode: string | null;
                street: string | null;
                neighborhood: string | null;
                city: string;
                state: string;
                responsible: string | null;
                active: boolean;
                createdAt: Date;
                updatedAt: Date;
            } | null;
            id: string;
            name: string;
            email: string;
            active: boolean;
            createdAt: Date;
            updatedAt: Date;
            institutionId: string | null;
            role: import("@prisma/client").$Enums.Role;
        };
    }>;
    update(id: string, updateUserDto: UpdateUserDto): Promise<{
        message: string;
        data: {
            institution: {
                number: string | null;
                id: string;
                name: string;
                cnpj: string;
                phone: string | null;
                email: string | null;
                zipCode: string | null;
                street: string | null;
                neighborhood: string | null;
                city: string;
                state: string;
                responsible: string | null;
                active: boolean;
                createdAt: Date;
                updatedAt: Date;
            } | null;
            id: string;
            name: string;
            email: string;
            active: boolean;
            createdAt: Date;
            updatedAt: Date;
            institutionId: string | null;
            role: import("@prisma/client").$Enums.Role;
        };
    }>;
    remove(id: string): Promise<{
        message: string;
        data: null;
    }>;
}
