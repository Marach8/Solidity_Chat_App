import { createContext, ReactNode } from "react";

import { chatAppContractAddrs, chatAppContractABI } from "./constants";

interface ChatAppContextType {
    title: string;
}

export const ChatAppContext = createContext<ChatAppContextType>(null!);

export const ChatAppProvider = ({ children }: { children: ReactNode }) => {
    const title = "Hello, this is emmanuel and this is my blockchain chatapp";

    return(
        <ChatAppContext.Provider value={{title}}>
            {children}
        </ChatAppContext.Provider>
    );
}
