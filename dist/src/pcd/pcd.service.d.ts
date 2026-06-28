import { PrismaService } from '../database/prisma.service';
import { CreatePcdDto } from './dto/create-pcd.dto';
import { UpdatePcdDto } from './dto/update-pcd.dto';
import { QueryPcdDto } from './dto/query-pcd.dto';
export declare class PcdService {
    private prisma;
    constructor(prisma: PrismaService);
    create(createPcdDto: CreatePcdDto): Promise<{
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
            disabilities: {
                id: string;
                type: import("@prisma/client").$Enums.DisabilityType;
                degree: import("@prisma/client").$Enums.DisabilityDegree | null;
                cid: string | null;
                description: string | null;
                pcdId: string;
            }[];
        } & {
            number: string | null;
            id: string;
            name: string;
            phone: string | null;
            email: string | null;
            zipCode: string | null;
            street: string | null;
            neighborhood: string | null;
            city: string;
            state: string;
            createdAt: Date;
            updatedAt: Date;
            cns: string | null;
            cpf: string;
            birthDate: Date | null;
            sex: import("@prisma/client").$Enums.Sex | null;
            institutionId: string | null;
            observations: string | null;
        };
    }>;
    findAll(query: QueryPcdDto): Promise<{
        message: string;
        data: ({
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
            disabilities: {
                id: string;
                type: import("@prisma/client").$Enums.DisabilityType;
                degree: import("@prisma/client").$Enums.DisabilityDegree | null;
                cid: string | null;
                description: string | null;
                pcdId: string;
            }[];
        } & {
            number: string | null;
            id: string;
            name: string;
            phone: string | null;
            email: string | null;
            zipCode: string | null;
            street: string | null;
            neighborhood: string | null;
            city: string;
            state: string;
            createdAt: Date;
            updatedAt: Date;
            cns: string | null;
            cpf: string;
            birthDate: Date | null;
            sex: import("@prisma/client").$Enums.Sex | null;
            institutionId: string | null;
            observations: string | null;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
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
            disabilities: {
                id: string;
                type: import("@prisma/client").$Enums.DisabilityType;
                degree: import("@prisma/client").$Enums.DisabilityDegree | null;
                cid: string | null;
                description: string | null;
                pcdId: string;
            }[];
        } & {
            number: string | null;
            id: string;
            name: string;
            phone: string | null;
            email: string | null;
            zipCode: string | null;
            street: string | null;
            neighborhood: string | null;
            city: string;
            state: string;
            createdAt: Date;
            updatedAt: Date;
            cns: string | null;
            cpf: string;
            birthDate: Date | null;
            sex: import("@prisma/client").$Enums.Sex | null;
            institutionId: string | null;
            observations: string | null;
        };
    }>;
    update(id: string, updatePcdDto: UpdatePcdDto): Promise<{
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
            disabilities: {
                id: string;
                type: import("@prisma/client").$Enums.DisabilityType;
                degree: import("@prisma/client").$Enums.DisabilityDegree | null;
                cid: string | null;
                description: string | null;
                pcdId: string;
            }[];
        } & {
            number: string | null;
            id: string;
            name: string;
            phone: string | null;
            email: string | null;
            zipCode: string | null;
            street: string | null;
            neighborhood: string | null;
            city: string;
            state: string;
            createdAt: Date;
            updatedAt: Date;
            cns: string | null;
            cpf: string;
            birthDate: Date | null;
            sex: import("@prisma/client").$Enums.Sex | null;
            institutionId: string | null;
            observations: string | null;
        };
    }>;
    remove(id: string): Promise<{
        message: string;
        data: null;
    }>;
}
