import React, { useEffect, useState } from 'react'
import axios from 'axios';
const Feed = () => {

  const [posts,setposts] = useState([
    {
      _id: "1",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=500&q=60",
      caption: "Beautiful sunset at the beach!",
    }
  ]);

    useEffect(()=>{
      axios.get("http://localhost:3001/posts")
      .then((Response)=>{
        
        setposts(Response.data.posts)
      })
    })

  const styles = {
    section: {
      maxWidth: "600px",
      margin: "30px auto",
      fontFamily: "Arial"
    },
    card: {
      background: "#fff",
      padding: "15px",
      borderRadius: "10px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      marginBottom: "20px"
    },
    image: {
      width: "100%",
      borderRadius: "10px"
    }
  }

  return (
    <section style={styles.section}>
      <h1>Feed</h1>

      {posts.map((post) => (
        <div style={styles.card} key={post._id}>
          <img style={styles.image} src={post.image} alt={post.caption} />
          <p>{post.caption}</p>
        </div>
      ))}

    </section>
  )
}

export default Feed
