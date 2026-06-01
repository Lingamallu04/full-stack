import { HttpClientUser } from "../utils/httpClient";
import { GET_USERS, USER_CREATE, USER_DELETE, USER_UPDATE } from "./userUrl";

export const userCreate = (payload: any) => {
    return HttpClientUser.post(USER_CREATE, payload);
};

export const updateUser = (id: number | string, payload: any) => {
    return HttpClientUser.put(USER_UPDATE(id), payload)
}

export const deleteUser = (id: string| number) => {
    return HttpClientUser.delete(USER_DELETE(id))
}

export const getUsers = () => {
    return HttpClientUser.get(GET_USERS)
}

export const searchAndFilterUsers = (search?: string, city?: string) => {
    const params = new URLSearchParams();
    if (search && search.trim()) {
        params.append('search', search);
    }
    if (city && city.trim()) {
        params.append('city', city);
    }
    const queryString = params.toString();
    const url = queryString ? `${GET_USERS}?${queryString}` : GET_USERS;
    return HttpClientUser.get(url);
}

export const getCities = () => {
    return HttpClientUser.get("/users/cities/list");
}