import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router'

function MailboxList() {
  const [mailboxes, setMailboxes] = useState([])

  useEffect(() => {
    async function fetchMailboxes() {
      const res = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/mailboxes`
      )
      setMailboxes(res.data)
    }
    fetchMailboxes()
  }, [])

  return (
    <div>
      <h2>Mailboxes</h2>
      {mailboxes.map((mailbox) => (
        <Link key={mailbox._id} to={`/mailboxes/${mailbox._id}`}>
          <p>{mailbox.owner} - {mailbox.size}</p>
        </Link>
      ))}
    </div>
  )
}

export default MailboxList