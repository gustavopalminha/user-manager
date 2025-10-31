"use client";

import { Session } from "@/lib/session.type";
import React, { createContext, useContext, ReactNode } from "react";

type SessionContextValue = Session | undefined;

const SessionContext = createContext<SessionContextValue>(undefined);

type SessionProviderProps = {
  children: ReactNode;
  currentSession: SessionContextValue;
}

export const SessionProvider = ({ children, currentSession }: SessionProviderProps) => {
  return (
    <SessionContext.Provider value={currentSession}>
      {children}
    </SessionContext.Provider>
  );
}

export const useSession = (): SessionContextValue => {
  return useContext(SessionContext);
};