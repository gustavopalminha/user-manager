"use client";

import { useState } from "react";
import { User } from "@/components/actions/users.types";
import { EditTable, EditForm } from "@/app/management/_component/users-editor.components";

export default function UsersEditor() {
  const [ tableUser, setTableUser ] = useState<User | null>(null);
  const handleEdit = (user: User) => setTableUser(user);
  const cleanUpAfter = () => setTableUser(null);

  return (
    <div className="container mx-auto py-8">
      <EditTable handleEdit={handleEdit} />
      {
        tableUser && (
          <EditForm editUser={tableUser} onCancel={cleanUpAfter} onSave={cleanUpAfter}/>
        )
      }
    </div>
  );
}