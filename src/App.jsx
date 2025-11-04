import React, { useEffect, useState } from 'react'
import {Button,
  TextField,
  Box,
  Typography,
  Card,
  
} from '@mui/material';
import axios from "axios"
const App = () => {
  const [blogData,setBlogData]= useState({});
  const [allBlogs,setAllBlogs]= useState([]);
  const [loading,setLoading]=useState(false)
  const handelChange =(e)=>{
    let {name,value}=e.target;
    setBlogData({...blogData,[name]:value})
  }
  const handlePost=async(e)=>{
    e.preventDefault();
    try{
  await  axios.post("http://localhost:5000/blog/postBlog",blogData)
  setLoading(!loading)
alert("blog created")
    }
    catch(err){
      alert(err)
    }
  }

useEffect(() => {
  const fetchBlogs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/blog/getAllBlogs");
      setAllBlogs(res || []);
    } catch (err) {
      console.error("Error fetching blogs:", err);
    }
  };

  fetchBlogs();
}, [loading]);


  return (
    <>
    <Box sx={{display:"flex",flexDirection:"column",gap:1}}>
      <h1>Post A Blog</h1>
      <TextField id="outlined-basic" label="Blog Title" variant="outlined" name='blogName' onChange={handelChange}/>
          <TextField minRows={3} id="outlined-basic" label="Blog Details" variant="outlined" name='blogDesc' onChange={handelChange} />

           <Button variant="contained" onClick={handlePost}>Post Blog</Button>
    </Box>
{blogData.length === 0 ? (
  <h1>No Blogs </h1>
) : (
  allBlogs?.data?.data.map((blog, index) => (
    <Card key={index} sx={{m:2}}>
      <Typography sx={{color:"red",p:1}}>Blog Name {blog.blogName}</Typography>
      <Typography sx={{color:"green",p:1}}>{blog.blogDesc}</Typography>
    </Card>
  ))
)}

</>
  )
}

export default App
