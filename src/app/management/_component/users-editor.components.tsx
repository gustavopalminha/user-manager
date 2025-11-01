import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pencil, Eraser } from "lucide-react";
import { useUsers } from "@/components/context/UsersContext";
import { User } from "@/components/actions/users.types";

type UsersEditorProps = {
  handleEdit: (user: User) => void;
};

export const EditTable = ({
  handleEdit
}:UsersEditorProps) => {
  const { users, page, total, fetchNextPage, fetchPreviousPage, isLoading, removeUser } = useUsers();
  const handlePrev = () => fetchPreviousPage();
  const handleNext = () => fetchNextPage();
  const handleDelete = (id: number) => removeUser(id);

  return (
    <>
     <div className="border rounded-md overflow-hidden">
        <Table id="users">
          <TableHeader>
            <TableRow>
              <TableHead>First Name</TableHead>
              <TableHead>Last Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.first_name}</TableCell>
                <TableCell>{user.last_name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell className="text-right">
                  <Button data-test="edit" variant="ghost" size="icon" onClick={() => handleEdit(user)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button data-test="delete" variant="ghost" size="icon" onClick={() => handleDelete(user.id)}>
                    <Eraser className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination controls */}
      <div className="flex justify-between items-center mt-4">
        <Button variant="outline" onClick={handlePrev} disabled={page === 1 || isLoading}>
          Previous
        </Button>

        <p className="text-sm text-muted-foreground">
          Page {page} of {total}
        </p>

        <Button variant="outline" onClick={handleNext} disabled={page === total || isLoading}>
          Next
        </Button>
      </div>
    </>
  )
}

type EditFormProps = {
  editUser: User;
  onCancel: (user: User) => void;
  onSave: (user: User) => void;
};

export const EditForm = ({
  editUser,
  onCancel,
  onSave
}:EditFormProps) => {
  const [ formUser, setFormUser ] = useState<User>(editUser);
  const {updateUser} = useUsers();
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(formUser);
    onSave(formUser);
  }
  return (
    <div className="mt-8 p-4 border rounded-md">
      <h2 className="text-lg font-medium mb-4">Edit User</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">First Name</label>
          <input
            name="username"
            type="text"
            value={formUser.first_name}
            onChange={(e) => setFormUser({ ...formUser, first_name: e.target.value })}
            className="w-full border px-3 py-2 rounded-md"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Last Name</label>
          <input
            name="password"
            type="text"
            value={formUser.last_name}
            onChange={(e) => setFormUser({ ...formUser, last_name: e.target.value })}
            className="w-full border px-3 py-2 rounded-md"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            name="email"
            type="email"
            value={formUser.email}
            onChange={(e) => setFormUser({ ...formUser, email: e.target.value })}
            className="w-full border px-3 py-2 rounded-md"
          />
        </div>
        <div className="flex justify-end space-x-2">
          <Button variant="outline" onClick={() => onCancel(formUser)}>
            Cancel
          </Button>
          <Button type="submit">
            Save
          </Button>
        </div>
      </form>
    </div>  
  );
}