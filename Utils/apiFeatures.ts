import { createPublicClient, createWalletClient, custom, getContract } from "viem";
import { chatAppContractAddrs, chatAppContractABI } from "@/Context/constants";
//import {localChain} from "viem/chains";

const localChain = {
  id: 31337,
  name: "Localhost",
  nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
  rpcUrls: { default: { http: ["http://127.0.0.1:8545"] } },
} as const;

//Private methods.
const getEthereum = (): any => {
  if (!window.ethereum) {
    throw new Error("Please install MetaMask");
  }

  return window.ethereum;
};

const getClients = (address: `0x${string}`): {
  walletClient: ReturnType<typeof createWalletClient>;
  publicClient: ReturnType<typeof createPublicClient>;
} => {
  const ethereum = getEthereum();

  const walletClient = createWalletClient({
    chain: localChain,
    account: address,
    transport: custom(ethereum),
  });

  const publicClient = createPublicClient({
    chain: localChain,
    transport: custom(ethereum),
  });

  return {
    walletClient,
    publicClient,
  };
};

const fetchContract = (
  publicClient: ReturnType<typeof createPublicClient>,
  walletClient: ReturnType<typeof createWalletClient>,
): ReturnType<typeof getContract> => {
  return getContract({
    address: chatAppContractAddrs as `0x${string}`,
    abi: chatAppContractABI,
    client: {
      public: publicClient,
      wallet: walletClient,
    },
  });
};

const connectWallet = async (): Promise<{
  address: `0x${string}`;
  walletClient: ReturnType<typeof createWalletClient>;
  publicClient: ReturnType<typeof createPublicClient>;
} | undefined> => {
  try {
    const ethereum = getEthereum();

    const accounts = (await ethereum.request({
      method: "eth_requestAccounts",
    })) as string[];

    const address = accounts[0] as `0x${string}`;

    const clients = getClients(address);

    return {
      address,
      ...clients,
    };
  } catch (error) {
    console.log(error);
  }
};


//Public methods.
export const checkIfWalletIsConnected = async (): 
  Promise<`0x${string}` | undefined> => {
  try {
    const ethereum = getEthereum();

    const accounts = (await ethereum.request({
      method: "eth_accounts",
    })) as string[];

    return accounts[0] as `0x${string}`;
  } catch (error) {
    console.log(error);
  }
};


export const connectWithContract = async (): Promise<{
  address: `0x${string}`;
  contract: ReturnType<typeof getContract>;
} | undefined> => {
  try {
    const wallet = await connectWallet();

    if (!wallet) return;

    const contract = fetchContract(
      wallet.publicClient,
      wallet.walletClient,
    );

    return {
      address: wallet.address,
      contract,
    };
  } catch (error) {
    console.log(error);
  }
};


export const getDateTime = (dateTimeString: string): string => {
  const newDateTime = new Date(Number(dateTimeString) * 1000);

  const realTime =
    newDateTime.getHours()
    + "/" + newDateTime.getMinutes()
    + "/" + newDateTime.getSeconds()
    + " Date:" + newDateTime.getDate()
    + "/" + (newDateTime.getMonth() + 1)
    + "/" + newDateTime.getFullYear();

  return realTime;
};
