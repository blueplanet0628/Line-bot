import { ReactNode } from "react";

export interface IPlan {
    [x: string]: ReactNode;
    _id: string;
    name: string;
    features: string[];
    price: number;
    level: string;
}