import './App.css'
import { Singleton} from "./Singleton.ts";

function App() {
    const s1 = Singleton.getInstance();
    s1.someAttribute = "Object A";
    const s2 = Singleton.getInstance();
    console.log("The Singleton's attribute is " + s2.someAttribute);
    const isSingletonMsg = (s1 === s2) ? "Singleton exists, s1 and s2 are the same" :
        "Singleton failed, s1 and s2 are different";
  return (
    <>
        <b>{isSingletonMsg}</b>
    </>
  )
}

export default App
