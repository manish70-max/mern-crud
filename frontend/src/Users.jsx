import { useState } from "react";
import React from "react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
const Users = () => {
  const [users, setUsers] = useState([]);

  useEffect(()=>{
       axios.get('https://mern-crud-backend.onrender.com').then(
        result=>setUsers(result.data)
        .catch(err=>console.log(err))
        

       )

  },[])

  const handleDelete=(id)=>{
    axios.delete('https://mern-crud-backend.onrender.com/'+id)
    .then(
        res =>{console.log(res)
          window.location.reload()
         })
        .catch(err=>console.log(err))
        
  }

  return (
    <div className="d-flex vh-100 bg-primary justify-content-center align-items-center">
      <div className="w-50 bg-white roundend p-3">
         <Link to="/create"  className="btn tbn-success" >Add+</Link>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => {
              return (
              <tr>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                 <tr>
                    
                     <Link to={`/update/${user._id}`}className="btn btn-success " >Update</Link>
                    <button className="btn btn-danger"  onClick={(e)=>handleDelete(user._id)} >delete</button></tr>
            
              </tr>
 ) }  )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
