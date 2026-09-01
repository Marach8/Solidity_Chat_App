import { createPublicClient, createWalletClient, custom, getContract } from "viem";
import {fireChain} from "viem/chains";
import { chatAppContractAddrs, chatAppContractABI } from "@/Context/constants";