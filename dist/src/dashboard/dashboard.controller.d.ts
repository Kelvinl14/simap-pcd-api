import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private dashboardService;
    constructor(dashboardService: DashboardService);
    getSummary(): Promise<{
        message: string;
        data: {
            totalPcds: number;
            totalInstitutions: number;
            totalUsers: number;
            newThisMonth: number;
        };
    }>;
    getByDisability(): Promise<{
        message: string;
        data: {
            type: import("@prisma/client").$Enums.DisabilityType;
            count: number;
        }[];
    }>;
    getByCity(): Promise<{
        message: string;
        data: {
            city: string;
            count: number;
        }[];
    }>;
    getByInstitution(): Promise<{
        message: string;
        data: {
            id: string;
            name: string;
            count: number;
        }[];
    }>;
    getRecent(): Promise<{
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
    }>;
}
