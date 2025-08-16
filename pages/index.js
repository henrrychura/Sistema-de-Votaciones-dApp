import Head from 'next/head';
import React from 'react';
import Web3 from 'web3';
import { Contract_ABI, ContractAddress } from '../web3/funcs';
export default function Home() {
  const [contract, setContract] = React.useState(null);
  const [addressAccount, setAddressAccount] = React.useState(null);
  const [contractAddress, setContractAddress] = React.useState(null);
  const [candidates, setCandidates] = React.useState([]);
  const [selectedIndex, setSelectedIndex] = React.useState(null);
  const [ru, setRU] = React.useState('');
  const [newCandidateName, setNewCandidateName] = React.useState('');
  const [studentRU, setStudentRU] = React.useState('');

  const handleWeb3 = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const web3 = new Web3(window.ethereum);
        window.web3 = web3;

        const accounts = await web3.eth.getAccounts();
        const Contract_Web3_Conection = new web3.eth.Contract(Web3Conection.output.abi, Contract_Address);

        const total = await Contract_Web3_Conection.methods.totalCandidates().call();
        const candidates = [];
        for (let i = 0; i < total; i++) {
          const [name, votes] = await Contract_Web3_Conection.methods.getCandidate(i).call();
          candidates.push({ name, votes });
        }

        setContract(Contract_Web3_Conection);
        setAddressAccount(accounts[0]);
        setContractAddress(Contract_Address);
        setCandidates(candidates);
      } catch (error) {
        console.error("Error al conectar con MetaMask:", error);
        alert("No se pudo conectar con MetaMask. Asegúrate de tenerla instalada y desbloqueada.");
      }
    } else {
      alert("MetaMask no está disponible. Instálala para continuar.");
    }
  };

  const handleRegisterCandidate = async () => {
    if (!contract) return alert("Primero conecta con la billetera.");
    if (!newCandidateName) return alert("Ingresa el nombre del candidato");

    try {
      await contract.methods.registerCandidate(newCandidateName).send({ from: addressAccount });
      alert("Candidato registrado");
      setNewCandidateName('');
      handleWeb3();
    } catch (error) {
      console.error("Error al registrar candidato:", error);
      alert("Hubo un error al registrar el candidato.");
    }
  };

  const handleRegisterStudent = async () => {
    if (!contract) return alert("Primero conecta con la billetera.");
    if (!studentRU) return alert("Ingresa el RU del estudiante");

    try {
      await contract.methods.registerStudent(studentRU).send({ from: addressAccount });
      alert("Estudiante registrado");
      setStudentRU('');
    } catch (error) {
      console.error("Error al registrar estudiante:", error);
      alert("Hubo un error al registrar el estudiante.");
    }
  };

  const handleVote = async () => {
    if (!contract) return alert("Primero conecta con la billetera.");
    if (!ru || selectedIndex === null) return alert("Completa RU y selecciona candidato");

    try {
      await contract.methods.vote(selectedIndex, ru).send({ from: addressAccount });
      alert("¡Voto registrado!");
      setRU('');
      setSelectedIndex(null);
      handleWeb3();
    } catch (error) {
      console.error("Error al votar:", error);
      alert("Hubo un error al registrar el voto.");
    }
  };

  const containerStyle = {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f4f4',
    padding: '20px',
    minHeight: '100vh'
  };

  const sectionStyle = {
    backgroundColor: '#fff',
    padding: '15px',
    marginBottom: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  };

  const titleStyle = {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '10px'
  };

  const inputStyle = {
    padding: '8px',
    marginBottom: '10px',
    width: '100%',
    borderRadius: '4px',
    border: '1px solid #ccc'
  };

  const buttonStyle = {
    padding: '10px 20px',
    backgroundColor: '#0070f3',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  };

  return (
    <>
      <Head>
        <title>Votación UMSA</title>
        <meta name="descripcion" content="Sistema de votación descentralizado" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div style={containerStyle}>
        <h1 style={{ ...titleStyle, textAlign: 'center' }}>🗳️ Sistema de Votación UMSA</h1>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <button onClick={handleWeb3} style={buttonStyle}>Conectar con billetera</button>
          {addressAccount && <p>✅ Conectado: {addressAccount}</p>}
        </div>

        <div style={sectionStyle}>
          <h2 style={titleStyle}>📌 Registrar Candidato</h2>
          <input
            type='text'
            value={newCandidateName}
            onChange={(e) => setNewCandidateName(e.currentTarget.value)}
            placeholder="Nombre del candidato"
            style={inputStyle}
          />
          <button onClick={handleRegisterCandidate} style={buttonStyle} disabled={!contract}>
            Registrar candidato
          </button>
        </div>

        <div style={sectionStyle}>
          <h2 style={titleStyle}>👨‍🎓 Registrar Estudiante</h2>
          <input
            type='text'
            value={studentRU}
            onChange={(e) => setStudentRU(e.currentTarget.value)}
            placeholder="RU del estudiante"
            style={inputStyle}
          />
          <button onClick={handleRegisterStudent} style={buttonStyle} disabled={!contract}>
            Registrar estudiante
          </button>
        </div>

        <div style={sectionStyle}>
          <h2 style={titleStyle}>🗳️ Votar</h2>
          <input
            type='text'
            value={ru}
            onChange={(e) => setRU(e.currentTarget.value)}
            placeholder="Ingresa tu RU"
            style={inputStyle}
          />
          {candidates.map((c, i) => (
            <label key={i} style={{ display: 'block', marginBottom: '6px' }}>
              <input type="radio" name="candidate" value={i} onChange={() => setSelectedIndex(i)} />
              {' '}{c.name} - Votos: {c.votes}
            </label>
          ))}
          <button onClick={handleVote} style={{ ...buttonStyle, marginTop: '10px' }} disabled={!contract}>
            Votar
          </button>
        </div>
      </div>
    </>
  );
}
