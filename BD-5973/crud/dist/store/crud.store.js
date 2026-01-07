"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserStore = void 0;
const common_1 = require("@nestjs/common");
let UserStore = class UserStore {
    Users = [];
    addUser(body1) {
        console.log(body1);
        this.Users.push(body1);
        return {
            "Users": this.Users
        };
    }
    getUsers() {
        return this.Users;
    }
    getUser(id) {
        const data = this.Users.filter((data) => +data.id == +id);
        return data;
    }
    updateUser(id, data) {
        console.log(this.Users, "users");
        console.log(data);
        const newDataIndex = this.Users.findIndex((data) => +data.id == +id);
        this.Users[newDataIndex] = data;
        return {
            "id": this.Users
        };
    }
    deleteUser(id) {
        this.Users = this.Users.filter((data) => +data.id !== +id);
        return {
            "data": this.Users
        };
    }
};
exports.UserStore = UserStore;
exports.UserStore = UserStore = __decorate([
    (0, common_1.Injectable)()
], UserStore);
//# sourceMappingURL=crud.store.js.map