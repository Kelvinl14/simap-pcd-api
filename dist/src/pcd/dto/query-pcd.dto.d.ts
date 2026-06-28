import { DisabilityType } from '@prisma/client';
export declare class QueryPcdDto {
    search?: string;
    institutionId?: string;
    disabilityType?: DisabilityType;
    city?: string;
    page?: number;
    limit?: number;
}
