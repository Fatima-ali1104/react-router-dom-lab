import { useParams } from 'react-router'
import { useEffect, useState } from 'react'
import axios from 'axios'

function MailboxDetails() {
  const { mailboxId } = useParams()
  const [mailbox, setMailbox] = useState(null)

  useEffect(() => {
    async function fetchMailbox() {
      const res = await axios.get(
        `${import.meta.env.VITE_BASE_URL}/mailboxes/${mailboxId}`
      )
      setMailbox(res.data)
    }
    fetchMailbox()
  }, [mailboxId])

  if (!mailbox) return <p>Loading...</p>

  return (
    <div>
      <h2>Mailbox Details</h2>
      <p>Owner: {mailbox.owner}</p>
      <p>Size: {mailbox.size}</p>
    </div>
  )
}

export default MailboxDetails