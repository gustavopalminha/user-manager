"use client";

import React, {
  createContext,
  useContext,
  useState,
  useTransition,
  ReactNode,
  useEffect,
  useMemo,
} from "react";
import type { ReqResAPI, User } from "@/components/actions/users.types";
import { get } from "@/components/actions/users.actions"; // your server action

type UsersContextData = {
  users: ReqResAPI["data"];
  page: number;
  total: ReqResAPI["total_pages"];
};

type UsersContextValue = UsersContextData & {
  isLoading: boolean;
  fetchNextPage: () => void;
  fetchPreviousPage: () => void;
  refresh: () => void;
  removeUser: (id: number) => void;
  updateUser: (newUser: User) => void;
};

const defaultData: UsersContextData = {
  users: [],
  page: 1,
  total: 0,
};
const UsersContext = createContext<UsersContextValue | undefined>(undefined);

export function UsersProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<UsersContextData>(defaultData);  
  const [isPending, startTransition] = useTransition();

  // Initial fetch
  useEffect(() => {
    startTransition(async () => {
      const result = await get({ page: data.page, per_page: 5 });
      setData({
        users: result.data,
        page: result.page,
        total: result.total_pages
      });
    });
  }, [data.page]);

  const removeUser = (id: number) => {
    startTransition(async () => {
      setData((prev) => ({
        ...prev,
        users: prev.users.filter((user) => user.id !== id),
      }));
    });
  };

  const updateUser = (newUser: User) => {
    startTransition(async () => {
      setData((prev) => ({
        ...prev,
        users: prev.users.map((user) =>
          user.id === newUser.id ? newUser : user
        ),
      }));
    });    
  };

  const output = useMemo(() => {

   const fetchPage = (newPage: number) => {
      startTransition(async () => {
        const result = await get({ page: newPage, per_page: 5 });
        setData({
          users: result.data,
          page: result.page,
          total: result.total_pages
        });
      });
    };

    const fetchNextPage = () => fetchPage(data.page + 1);

    const fetchPreviousPage = () => fetchPage(Math.max(1, data.page - 1));
  
    const refresh = () => fetchPage(data.page);

    return {
        ...data,
        isLoading: isPending,
        fetchNextPage,
        fetchPreviousPage,
        refresh,
        removeUser,
        updateUser
    }
  },[data, isPending, startTransition])
  
  return (
    <UsersContext.Provider
      value={output}
    >
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers(): UsersContextValue {
  const context = useContext(UsersContext);
  if (!context) {
    throw new Error("useUsers must be used within a UsersProvider");
  }
  return context;
}
