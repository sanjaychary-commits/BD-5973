import { Data } from './createuser.dto';
import { UserStore } from './store/crud.store';
export declare class AppController {
    private Users1;
    constructor(Users1: UserStore);
    addUser(body1: Data): {
        Users: Data[];
    };
    getUsers(): Data[];
    getUser(id: number): Data[];
    updateUser(id: number, data: Data): {
        id: Data[];
    };
    DeleteMan(id: number): {
        data: Data[];
    };
}
