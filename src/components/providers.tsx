"use client";
import { StoreProvider } from "@/contexts/store-context";
export function Providers({ children }: { children: React.ReactNode }) { return <StoreProvider>{children}</StoreProvider>; }
