import { useState } from "react"
import { SaveUser } from "../../Lib/User";
import './UserInfo.css'

const UserInfo = ({onSave}: any) => {

    const [name, setName] = useState('')

    const handleSubmit = (e:any) => {
        e.preventDefault();

        if(!name.trim()) return;

        const user = SaveUser(name)
        onSave(user)
    }
    return(
       
            
            <form className="UserInfo" onSubmit={handleSubmit}>
                <p>Your name, Please! 😁</p>
                <input type="text" placeholder="Jone Doe" value={name} onChange={(e) => setName(e.target.value)} maxLength={24} required />
                 
                <button type="submit">Let's go in</button>
            </form>
       
    )
}

export default UserInfo