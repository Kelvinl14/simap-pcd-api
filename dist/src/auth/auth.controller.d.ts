import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto): Promise<{
        message: string;
        data: {
            user: {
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
            token: string;
        };
    }>;
    getProfile(userId: string): Promise<{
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
}
