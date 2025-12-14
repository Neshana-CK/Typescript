
  export interface User {
    name: string;
    age: number;
    isMarried: boolean;
    country: string; 
}

 export enum Countries {
    Brazil = "Brazil",
    France = "France",
    India = "India",
    UnitedStates = "United States",
}
export const User = (props: props) => {
    // const {users, updateUser, deleteUser} = useContext(UserContext);
    return (
    <div>
        <p>Name: {props.name}</p>
        <p>Age: {props.age}</p>
        <p>This person {props.isMarried ? "is married" : "is single"}</p>
        <p>Country of origin: {props.country}</p>
    </div>
    ); 
};