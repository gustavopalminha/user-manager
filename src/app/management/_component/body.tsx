import { get } from "@/lib/session";
import UsersEditor from "@/app/management/_component/users-editor";
import { UsersProvider } from "@/components/context/UsersContext";

export default async function Body() {
    const session = await get();
    return (
        <div>
            <h1 className="text-2xl">Welcome <b>{session?.username ?? ''}</b>!</h1>
            <UsersProvider>
                <UsersEditor />
            </UsersProvider>
        </div>
    );
}