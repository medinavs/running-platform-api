import { SetUserRoleUseCase } from "../set-user-role";

export function MakeSetUserRole() {
    const useCase = new SetUserRoleUseCase()

    return useCase
}