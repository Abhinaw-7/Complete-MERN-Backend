import React from "react";
import axios from "axios";
import {useNavigate} from 'react-router-dom';



const CreatePost = () => {
const navigate = useNavigate()
  
  const handleSubmit=async(e)=>{
    e.preventDefault()
    const formData= new FormData(e.target)
    axios.post("http://localhost:3001/create-post",formData)
    .then((response)=>{
      navigate("/feed");
      console.log(response.data);
      alert("post created successfully!")
    })
  }
  return (
    <>
      <style>
        {`
          .create-post {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #f4f4f4;
          }

          .post-container {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            width: 350px;
            text-align: center;
          }

          .post-container h1 {
            margin-bottom: 20px;
          }

          .post-form {
            display: flex;
            flex-direction: column;
            gap: 15px;
          }

          .post-form input[type="file"] {
            padding: 5px;
          }

          .post-form input[type="text"] {
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 5px;
            outline: none;
          }

          .post-form input[type="text"]:focus {
            border-color: #007bff;
          }

          .post-form button {
            padding: 10px;
            background-color: #0c6906;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
          }

          .post-form button:hover {
            background-color: #18950f;
          }
        `}
      </style>

      <section className="create-post">
        <div className="post-container">
          <h1>Create Post</h1>

          <form className="post-form" onSubmit={handleSubmit}>
            <input type="file" name="image" accept="image/*" />
            <input
              type="text"
              placeholder="Enter caption"
              name="caption"
              required
            />
            <button  type="submit">Submit</button>
          </form>
        </div>
      </section>
    </>
  );
};

export default CreatePost;
