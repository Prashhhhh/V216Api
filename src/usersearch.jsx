//form=>one input type who take <input type="text" />
//state  should get username value

import { useState } from "react";
import User from "./user";


export const UserSearch = () => {

  const [username, setUsername]=useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setUsername(event.target[0].value)
  }
  
  return (
    <>
      <form onSubmit={handleSubmit}>
         <div>
             <label htmlFor="name">Enter Name</label>
             <input type="text"
                    placeholder="Enter Name"
                    id="name" 
                    name="name"/>
        </div>
        <div>
            <button type="submit">Ok</button>
        </div>
       
      </form>
       <div>
            <User username={username}/>
      </div>
    </>
  );
}

