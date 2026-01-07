import { Data } from '../createuser.dto';
export declare class UserStore {
    private Users;
    addUser(body1: Data): {
        Users: Data[];
    };
    getUsers(): Data[];
    getUser(id: number): Data[];
    updateUser(id: number, data: Data): {
        id: Data[];
    };
    deleteUser(id: number): {
        data: Data[];
    };
}
