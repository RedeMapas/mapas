export interface Registration {
    id: number;
    number: string;
    agent?: { id: number; name: string };
    category?: string;
    status: number;
    result?: number;
    resultString?: string;
    createTimestamp?: string;
    consolidatedResult?: string;
}

export interface Evaluation {
    id: number;
    registration?: { id: number; number: string };
    valuer?: { id: number; name: string };
    result?: number;
    resultString?: string;
    evaluationData?: Record<string, number>;
    status: number;
}

export interface CommitteeMember {
    id: number;
    name: string;
    user: number;
    evaluationsCount?: number;
}

export interface DashboardData {
    opportunity: {
        id: number;
        name: string;
        shortDescription?: string;
        longDescription?: string;
        registrationFrom?: string | { date: string } | null;
        registrationTo?: string | { date: string } | null;
        status: number;
        type?: { id: number; name: string } | null;
        ownerEntity?: { id: number; name: string } | null;
    };
    registrations: Registration[];
    registrationsTotal: number;
    evaluations: Evaluation[];
    committee: CommitteeMember[];
}
