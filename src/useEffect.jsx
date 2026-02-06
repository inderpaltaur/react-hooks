import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false)

  let dummy = [];
  useEffect(() => {
    setLoading(true)
    async function fetchData() {
      let res = await fetch("https://dummyjson.com/users");
      res = await res.json();
      setTimeout(() => {
        setData(res.users);
        setLoading(false)
      }, 1000);
      // dummy = res.users;
      // console.log(dummy)
    }
    fetchData();
  },[refresh]);

  // console.log(data);

  function handleRefresh(){
    setRefresh(prev => !prev)
    setData([])
  }

  return (
    <>
      <button onClick={handleRefresh}>Refresh</button>
      {!loading
        ? data &&
          data.length > 0 &&
          data.map((user, index) => {
            console.log("running");
            return (
              <div key={index}>
                <img src={user.image} alt="" srcSet="" />
                <h1>{user.firstName}</h1>
                <hr />
              </div>
            );
          })
        : "Loading..."}
    </>
  );
}

export default App;
