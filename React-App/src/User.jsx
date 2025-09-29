import User from "react";
import { useState } from "react";

const User =()=>{
    return (
        <div>
             <form >
              <center><label htmlFor="">username</label><input type="text" /><br />
                <label htmlFor="">password</label><input type="text" /><br />
                <button>login</button><br /></center>  

            </form>
        </div>
    )
}

export default User