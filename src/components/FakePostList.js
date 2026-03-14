import React,{useState,useEffect} from "react";
import axios from "axios";

function FakePostList(){

const [posts,setPosts]=useState([]);
const [filter,setFilter]=useState("all");

const fetchPosts=()=>{

axios.get("https://dummyjson.com/posts")
.then(res=>{
setPosts(res.data.posts);
});

};

useEffect(()=>{
fetchPosts();
},[]);

const filteredPosts = filter==="all"
?posts
:posts.filter(post=>post.userId===parseInt(filter));

return(

<div>

<h2>Fake API Posts</h2>

<select onChange={(e)=>setFilter(e.target.value)}>

<option value="all">All</option>
<option value="1">User 1</option>
<option value="2">User 2</option>
<option value="3">User 3</option>

</select>

<button onClick={fetchPosts}>Refresh</button>

<ul>

{filteredPosts.map(post=>(
<li key={post.id}>
<b>{post.title}</b>
<p>{post.body}</p>
</li>
))}

</ul>

</div>

);
}

export default FakePostList;