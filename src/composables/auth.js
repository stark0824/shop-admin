import { useCookies } from '@vueuse/integrations/useCookies'  
const tokenKey = "admin-token";

const cookies = useCookies()
export function getToken() {  
    return cookies.get(tokenKey)
}

export function setToken(token) {  
    return cookies.set(tokenKey, token)
}

export function removeToken() {
    return cookies.remove(tokenKey)
}
