// types.ts

// Define the MeteogramData type
export interface MeteogramData {
    time: string;
    temperature: number;
    // Add other properties as needed
}

// Define the MeteogramProps type
export interface MeteogramProps {
    data: MeteogramData[];
    // Add other properties as needed
}