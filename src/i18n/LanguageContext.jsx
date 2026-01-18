import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, detectLanguage, t } from './translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState(localStorage.getItem('language') || 'tr');

    useEffect(() => {
        // If no language is set, try to detect it
        if (!localStorage.getItem('language')) {
            detectLanguage().then(lang => {
                setLanguage(lang);
            });
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    const translate = (key) => t(language, key);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t: translate }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
