'use client';

import { useState } from "react";
import CharacterBio from "./CharacterBio";
import { Character } from "./types";

export default function CharacterGenerator() {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [characterNum, setCharacterNum] = useState(1);
    const onGenerateClick = () => {
        generateCharacter();
    };
    const generateCharacter = async () => {
        try{
            const response = await fetch("/api/randomuser?results=" + characterNum);
            const data = await response.json();
            console.log(data); 
            setCharacters(data?.results || []);
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <>
            <input type="number" value={characterNum} onChange={(e) => setCharacterNum(Number(e.target.value))} />
            <button onClick={onGenerateClick}>Generate {characterNum} Characters</button>
            {characters && characters?.map((character: Character) => (
                <CharacterBio key={character?.login?.uuid} name={character.name.first + " " + character.name.last} age={character.dob.age} gender={character.gender} />
            ))}
        </>
    )
}