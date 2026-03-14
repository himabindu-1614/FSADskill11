import React,{useState,useEffect} from "react";

function UserList(){

const [users,setUsers]=useState([]);
const [loading,setLoading]=useState(true);
const [error,setError]=useState(null);

useEffect(()=>{

fetch("https://jsonplaceholder.typicode.com/users")
.then(res=>res.json())
.then(data=>{
setUsers(data);
setLoading(false);
})
.catch(()=>{
setError("API Error");
setLoading(false);
});

},[]);

if(loading) return <p>Loading...</p>;
if(error) return <p>{error}</p>;

return(

<div>

<h2>Users API</h2>

<ul>
{users.map(user=>(
<li key={user.id}>
{user.name} | {user.email} | {user.phone}
</li>
))}
</ul>

</div>

);
}

export default UserList;