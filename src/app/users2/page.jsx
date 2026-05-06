
// const usersPromise = fetch('').then(res=> res.json());

import UsersList from "@/components/Userslist";
import { Suspense } from "react";

const getUser = async()=>{
    const res = await fetch('http://localhost:8000/users');
    return res.json();
}

const Users2Page = async() => {

    const usersPromise = getUser();

    return (
        <div>
            <h2>Users2: With suspense</h2>
            <Suspense fallback={<p>Loading...</p>}>
            <UsersList usersPromise={usersPromise} />
            </Suspense>
        </div>
    );
};

export default Users2Page;