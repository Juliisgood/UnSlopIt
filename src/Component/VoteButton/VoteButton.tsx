import { useEffect, useState } from "react"
import { GetVoterId } from "../../Lib/User"
import { supabase } from "../../Lib/Supabase"
import './VoteButton.css'
import { addVote, LoadVotesDB, RemoveVote } from "../../Lib/Votes"



const VoteButton = ({ submissionId }: any) => {
    const [votes, setVotes] = useState(0)
    const [voted, setVoted] = useState(false)
    const [loading, setLoading] = useState(true)
    const [err, setErr] = useState("")

    const voterId = GetVoterId();

    useEffect(() => {
        const GetVotes = async () => {

            const results = await LoadVotesDB(submissionId, voterId)

            if (results.error) {
                setErr(results.error.message)
            } else {
                setVotes(results.count)
                setVoted(results.voted)
            }
            setLoading(false)
        }

        GetVotes()

    }, [submissionId, voterId])


    const GiveVotes = async () => {
        setLoading(true);
        setErr("");

        const results = voted ? await RemoveVote(submissionId, voterId) : await addVote(submissionId, voterId)

        if(results.error){
            setErr(results.error.message)
        }else{
            setVotes(voted ? votes - 1: votes + 1)
            setVoted(!voted)
        }

       
              

        setLoading(false)
    }

    return (
        <div className="Vote">
            <button className={voted ? 'Vote-Button Voted' : "Vote-Button"} onClick={GiveVotes} disabled={loading} type="button">
                {loading ? "..." : voted ? "♥" : "♡"}
                <span >{votes}</span>
            </button>

            {err && <p>{err}</p>}
        </div>
    )
}

export default VoteButton



