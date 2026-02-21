import styled from "styled-components";
import type { Pokemon } from "../interfaces/Pokemon.ts";

const AllPokemonDiv = styled.div`
    display: flex;
    flex-flow: row wrap;
    justify-content: space-evenly;
    padding: 20px;
`;

const SinglePokemonDiv = styled.div<{ type: string }>`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 28%;
    padding: 2%;
    margin: 1%;
    border: 3px solid #ffcb05;
    background-color: ${(props) => {
        /*Learned about switch and case from: https://www.w3schools.com/js/js_switch.asp
        it allows me to easily assign a color to each type of pokemon, 
        and also have a default color for any types I haven't assigned a color to

        What switch does is it takes the value of props.type and compares it to each case,
        if it finds a case that matches, it executes the code in that case and then breaks out of the switch statement,
        if it doesn't find a matching case, it executes the code in the default case
        */
        switch (props.type) {
            case "fire":     return "#b22222";
            case "water":    return "#1e90ff";
            case "grass":    return "#228b22";
            case "electric": return "#ffd700";
            case "psychic":  return "#9400d3";
            case "ice":      return "#00ced1";
            case "dragon":   return "#4b0082";
            case "ghost":    return "#2f2f4f";
            default:         return "#555555";
        }
    }};
    color: ${(props) => (props.type === "electric" ? "black" : "white")};
    font: italic small-caps bold calc(2px + 1vw) "Segoe UI", sans-serif;
    text-align: center;
    text-transform: capitalize;
`;

const PokemonImage = styled.img`
    width: 120px;
    height: 120px;
`;

const PokemonName = styled.h2`
    font-size: calc(8px + 1vw);
    margin: 8px 0 4px 0;
    text-transform: capitalize;
`;

const PokemonId = styled.p`
    font-size: calc(6px + 0.8vw);
    margin-bottom: 6px;
`;

const StatRow = styled.p`
    font-size: calc(5px + 0.7vw);
    margin: 3px 0;
`;

const TypeBadge = styled.span`
    display: inline-block;
    padding: 2px 10px;
    margin: 6px 0;
    font-size: calc(5px + 0.7vw);
    text-transform: capitalize;
`;

export default function PokemonCard(props: { data: Pokemon[] }) {
    return (
        <AllPokemonDiv>
            {props.data.map((pokemon: Pokemon) =>
                <SinglePokemonDiv key={pokemon.id} type={pokemon.type}>
                    <PokemonId>#{pokemon.id}</PokemonId>
                    <PokemonImage src={pokemon.sprite} alt={`${pokemon.name}`}/>
                    <PokemonName>{pokemon.name}</PokemonName>
                    <TypeBadge>{pokemon.type}</TypeBadge>
                    <StatRow>HP: {pokemon.hp}</StatRow>
                    <StatRow>Height: {pokemon.height / 10}m</StatRow>
                    <StatRow>Weight: {pokemon.weight / 10}kg</StatRow>
                </SinglePokemonDiv>
            )}
        </AllPokemonDiv>
    );
}