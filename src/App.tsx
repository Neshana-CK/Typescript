import './App.css';
import { User, Countries } from "./Person";
import { UserProvider } from './UserContextProvider';
   function App() {
    return(
      <UserProvider>
     <User 
  name="pedro"
  age={22}
  isMarried={false}
  country={Countries.Brazil}
/>
       <User name={"colin"} age={24} isMarried={true} country={Countries.India}/>
      </UserProvider>
    );
    }

   export default App;