import { createContext, useContext, useState } from "react";
interface ContextinterFace {
    reloader: any,
    setRealoder: any
}

const Context = createContext<ContextinterFace | undefined>(undefined);
export const ContextProvider = ({ children }: { children: React.ReactNode }) => {
    const [reloader, setRealoder] = useState<any>(true)

    return (
        <Context.Provider
            value={{
                reloader,
                setRealoder
            }}
        >
            {children}
        </Context.Provider>
    );
};

export const userContext = () => {
    const context = useContext(Context);
    if (context === undefined) {
        throw new Error('userContext must be used within a ContextProvider');
    }
    return context;
};

