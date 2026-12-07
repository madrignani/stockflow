import { API_URL } from '../config/api-route.ts';
import { UnauthenticatedError } from '../infra/unautheticated-error.ts';
import { ServiceError } from '../infra/service-error.ts';
import { normalizeMessages } from '../helpers/normalize-messages.ts';


export class SessionService {

    async isAuthenticated(): Promise<void> {
        const response = await fetch( `${API_URL}/me`, {
            method: 'GET',
            credentials: 'include',
            headers: { 
                'Accept': 'application/json'
            }
        } );
        if (response.status === 401) {
            throw new UnauthenticatedError();
        }
        if (!response.ok) {
            const responseData = await response.json();
            throw new ServiceError( normalizeMessages(responseData.message) );
        }
    }

    async getUserData(): Promise<any> {
        const response = await fetch ( `${API_URL}/me`, {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Accept': 'application/json'
            }
        } );
        if (!response.ok) {
            const responseData = await response.json();
            throw new ServiceError( normalizeMessages(responseData.message) );
        }
        return await response.json();
    }
    
}