import { Request, Response } from 'express';
import { users, User } from '../models/User';

// GET all users
export const getAllUsers = (req: Request, res: Response): void => {
    console.log('📋 Getting all users...');
    res.status(200).json({
        success: true,
        count: users.length,
        data: users
    });
};

// GET user by ID
export const getUserById = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);

    if (!user) {
        res.status(404).json({
            success: false,
            message: `User ${id} not found`
        });
        return;
    }

    res.status(200).json({
        success: true,
        data: user
    });
};

// POST create user
export const createUser = (req: Request, res: Response): void => {
    const newUser: User = {
        id: users.length + 1,
        ...req.body
    };

    users.push(newUser);
    console.log(`✅ User created: ${newUser.firstName}`);

    res.status(201).json({
        success: true,
        data: newUser
    });
};

// DELETE user
export const deleteUser = (req: Request, res: Response): void => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
        res.status(404).json({
            success: false,
            message: `User ${id} not found`
        });
        return;
    }

    users.splice(index, 1);
    res.status(200).json({
        success: true,
        message: `User ${id} deleted`
    });
};