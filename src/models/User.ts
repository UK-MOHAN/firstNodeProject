export interface User {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    city: string;
    age: number;
}

export const users: User[] = [
    {
        id: 1,
        firstName: 'Mohan',
        lastName: 'Pudi',
        email: 'mohan@example.com',
        city: 'Coventry',
        age: 27
    },
    {
        id: 2,
        firstName: 'Alice',
        lastName: 'Johnson',
        email: 'alice@example.com',
        city: 'London',
        age: 25
    },
    {
        id: 3,
        firstName: 'Bob',
        lastName: 'Smith',
        email: 'bob@example.com',
        city: 'Manchester',
        age: 30
    }
];