import React from 'react';

interface CharacterBioProps {
    name: string;
    age: number;
    gender: string;    
}

export default function CharacterBio({name, age, gender}: CharacterBioProps): React.ReactElement {
    return (
        <div>
            <h1>Character Bio</h1>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
            <p>Gender: {gender}</p>
        </div>
    )
}