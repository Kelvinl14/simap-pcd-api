import { PrismaService } from '../database/prisma.service';
import { CreateInstitutionDto } from './dto/create-institution.dto';
import { UpdateInstitutionDto } from './dto/update-institution.dto';
export declare class InstitutionsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createInstitutionDto: CreateInstitutionDto): Promise<{
        message: string;
        data: {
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
        };
    }>;
    findAll(): Promise<{
        message: string;
        data: ({
            _count: {
                users: number;
                pcds: number;
            };
        } & {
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
        })[];
    }>;
    findOne(id: string): Promise<{
        message: string;
        data: {
            _count: {
                users: number;
                pcds: number;
            };
        } & {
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
        };
    }>;
    update(id: string, updateInstitutionDto: UpdateInstitutionDto): Promise<{
        message: string;
        data: {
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
        };
    }>;
    remove(id: string): Promise<{
        message: string;
        data: null;
    }>;
}
