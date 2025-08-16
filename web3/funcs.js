import Web3 from 'web3';
import Web3Conection from './ABI/web3Conection.json';

const SEPOLIA_RPC = 'https://rpc.sepolia.org';
const Contract_Address = "0x070928c7b0d6630b63e5e8c75221f346b5a0ab94";

export const loadWeb3 = async () => {
  if (typeof window.ethereum !== 'undefined') {
    try {
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      window.web3 = new Web3(window.ethereum);
      return true;
    } catch (error) {
      console.error("Error al habilitar MetaMask:", error);
      return false;
    }
  } else {
    console.log("MetaMask no detectado");
    return false;
  }
};

export const loadData = async () => {
  const web3Ready = await loadWeb3();
  if (!web3Ready) throw new Error("MetaMask no está disponible o no se pudo conectar.");

  const accounts = await window.web3.eth.getAccounts();
  const addressAccount = accounts[0];

  const Contract_Web3_Conection = new window.web3.eth.Contract(Web3Conection.abi, Contract_Address);

  const total = await Contract_Web3_Conection.methods.totalCandidates().call();
  const candidates = [];
  for (let i = 0; i < total; i++) {
    const [name, votes] = await Contract_Web3_Conection.methods.getCandidate(i).call();
    candidates.push({ name, votes });
  }

  return { Contract_Web3_Conection, addressAccount, candidates, Contract_Address };
};

export const Contract_ABI = Web3Conection.abi;
export const ContractAddress = Contract_Address;
