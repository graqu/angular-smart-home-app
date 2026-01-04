export interface Device {
    id: number;
    roomId: number;
    name: string;
    icon: string;
    status: boolean;
    charUuid?: string;
}