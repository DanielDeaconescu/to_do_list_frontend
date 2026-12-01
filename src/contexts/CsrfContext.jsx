import {createContext, useContext, useEffect, useState} from 'react';

import { getCsrfToken } from '../helpers/getCsrfToken';

const CsrfContext = createContext(null);

export function CsrfProvider({ children }) {
    const [csrfToken, setCsrfToken] = useState(null);

    useEffect(() => {
        getCsrfToken().then(setCsrfToken).catch(console.error);
    }, []);

    if (!csrfToken) return null;

    return <CsrfContext.Provider value={csrfToken}>

        {children}

    </CsrfContext.Provider>
}

export function useCsrf() {
    return useContext(CsrfContext);
}