import React, {useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'


function MailboxForm() {

    const [formData, setFormData] = useState({
        owner: '',
        size: ''
    })

    const navigate = useNavigate()

    async function handleSubmit(event) {
      event.preventDefault()
      const CreatedMailbox = await axios.post('https://mailbox-lab.onrender.com/mailboxes', formData)
      navigate('/new-mailbox')  
    
    }

    function handleChange(event){
        setFormData({...formData, [event.target.name] : event.target.value})

    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
            <label htmlFor='owner'>Owner:</label>
            <input onChange={handleChange} value={formData.owner}
            name='owner'
            id='owner'
            type='text'></input>

            <label htmlFor='size'>Size:</label>
            <select onChange={handleChange} value={formData.size}
            name='size'
            id='size'>
                    <option>Small</option>
                    <option>Medium</option>
                    <option>Large</option>
            </select>


            <button>Submit</button>


      </form>
    </div>
  )
}

export default MailboxForm
