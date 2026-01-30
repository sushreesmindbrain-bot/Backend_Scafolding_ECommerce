"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.listAllUsers = exports.getUserByEmail = exports.getUserByPhone = exports.getUserById = exports.createUser = void 0;
const prisma_client_1 = __importDefault(require("../../prisma-client"));
const createUser = async (data) => {
    return prisma_client_1.default.user.create({ data });
};
exports.createUser = createUser;
const getUserById = async (id) => {
    return prisma_client_1.default.user.findUnique({
        where: { id },
    });
};
exports.getUserById = getUserById;
const getUserByPhone = async (phone) => {
    return prisma_client_1.default.user.findUnique({
        where: { phone },
    });
};
exports.getUserByPhone = getUserByPhone;
const getUserByEmail = async (email) => {
    return prisma_client_1.default.user.findUnique({
        where: { email },
    });
};
exports.getUserByEmail = getUserByEmail;
const listAllUsers = async () => {
    return prisma_client_1.default.user.findMany({
        orderBy: { createdAt: "desc" },
    });
};
exports.listAllUsers = listAllUsers;
const updateUser = async (id, data) => {
    return prisma_client_1.default.user.update({
        where: { id },
        data,
    });
};
exports.updateUser = updateUser;
const deleteUser = async (id) => {
    return prisma_client_1.default.user.delete({
        where: { id },
    });
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=UserRepository.js.map