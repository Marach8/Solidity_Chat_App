"use client";

import { createContext, ReactNode, useState } from "react";
import { chatAppContractAddrs, chatAppContractABI } from "./constants";
import { useRouter } from "next/navigation";
import { connectWithContract } from "@/Utils/apiFeatures";

interface ChatAppContextType {
    title: string;
}

export const ChatAppContext = createContext<ChatAppContextType>(null!);

export const ChatAppProvider = ({ children }: { children: ReactNode }) => {
    const [account, setAccount] = useState('');
    const [username, setUsername] = useState('');
    const [friendsList, setFriendsList] = useState([]);
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const [currentChatPeer, setCurrentChatPeer] = useState('');
    const [currentChatPeerAddrs, setChatPeerAdrs] = useState('');

    const router = useRouter();

    const fetchContract = async() => {
        try{
            const account = await connectWithContract();
            const userWalletAddress = account?.address ?? '';
            const contract = account?.contract;

            setAccount(userWalletAddress);
            const username = contract.
            
        }
        catch(error){
            setErrorMsg("Please, install and connect your wallet");
        }
    }

    return(
        <ChatAppContext.Provider value={{title}}>
            {children}
        </ChatAppContext.Provider>
    );
}
