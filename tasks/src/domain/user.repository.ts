export const IUserRepository = Symbol('IUserRepository');
export interface IUserRepository {
    doesUserExist(id: number): Promise<boolean>;
}