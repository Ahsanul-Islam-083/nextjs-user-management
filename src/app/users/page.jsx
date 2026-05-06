import React from 'react';

const UsersPage = async () => {

    const res = await fetch('http://localhost:8000/users');
    const users = await res.json();

    console.log(users);


    return (
        <div className='container mx-auto'>
            <h2>Users: {users.length}</h2>
            <div className='grid grid-cols-3 gap-4'>
                {
                    users.map(user=><div className='border-2 p-4 rounded-2xl' key={user.id}>
                        <h2>{user.name}</h2>
                        <p className='text-sm'>{user.email}</p>
                    </div>)
                }
            </div>
        </div>
    );
};

export default UsersPage;