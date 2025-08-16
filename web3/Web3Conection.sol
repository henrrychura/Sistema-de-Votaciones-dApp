// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Web3Conection {
    address public admin;

    struct Candidate {
        string name;
        uint256 voteCount;
    }

    struct Student {
        string ru;
        bool hasVoted;
        bool isRegistered;
    }

    Candidate[] public candidates;
    mapping(string => Student) public students;

    constructor() {
        admin = msg.sender;
    }

    // Inscribir candidato
    function registerCandidate(string memory name) public {
        require(msg.sender == admin, "Solo el admin puede inscribir candidatos.");
        candidates.push(Candidate(name, 0));
    }

    // Registrar estudiante con RU
    function registerStudent(string memory ru) public {
        require(!students[ru].isRegistered, "Estudiante ya registrado.");
        students[ru] = Student(ru, false, true);
    }

    // Votar por candidato
    function vote(uint256 candidateIndex, string memory ru) public {
        require(students[ru].isRegistered, "Estudiante no registrado.");
        require(!students[ru].hasVoted, unicode"Este RU ya votó.");

        require(candidateIndex < candidates.length,unicode"Índice inválido.");

        candidates[candidateIndex].voteCount += 1;
        students[ru].hasVoted = true;
    }

    // Obtener candidato por índice
    function getCandidate(uint256 index) public view returns (string memory name, uint256 voteCount) {
        require(index < candidates.length, unicode"Índice fuera de rango.");
        Candidate memory candidate = candidates[index];
        return (candidate.name, candidate.voteCount);
    }

    // Obtener total de candidatos
    function getCandidateCount() public view returns (uint256) {
        return candidates.length;
    }
}
