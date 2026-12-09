import { API_URL } from '../config/api-route.ts';
import { UnauthenticatedError } from '../infra/unautheticated-error.ts';
import { TooManyRequestsError } from '../infra/too-many-requests-error.ts';
import { ServiceError } from '../infra/service-error.ts';
import { normalizeMessages } from '../helpers/normalize-messages.ts';
import { initializeCsrfProtection, getCsrfToken } from '../infra/csrf.ts';


export class AuthenticationService {

    async authenticate(email: string, password: string): Promise<void> {
        await initializeCsrfProtection();
        const csrfToken = getCsrfToken();
        const response = await fetch( `${API_URL}/login`, {
            method: 'POST',
            credentials: 'include',
            headers: { 
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-XSRF-TOKEN': csrfToken
            },
            body: JSON.stringify( { email, password } )
        } );
        const responseData = await response.json();
        if(response.status === 429) {
            throw new TooManyRequestsError(responseData.message, responseData.retry_after);
        }
        if(!response.ok) {
            throw new ServiceError( normalizeMessages(responseData.message) );
        }
    }

    async logout(): Promise<void> {
        await initializeCsrfProtection();
        const csrfToken = getCsrfToken();
        const response = await fetch( `${API_URL}/logout`, {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Accept': 'application/json',
                'X-XSRF-TOKEN': csrfToken
            }
        } );
        if(response.status === 401) {
            throw new UnauthenticatedError();
        }
        if(!response.ok) {
            const responseData = await response.json();
            throw new ServiceError( normalizeMessages(responseData.message) );
        }
    }

}