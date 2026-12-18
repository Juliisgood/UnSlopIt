import { supabase } from "./Supabase";

export async  function  LoadVotesDB(submissionId: string, voterId: string) {
    const {count, error}  = await supabase
    .from('votes')
    .select("*", {count:"exact", head:true})
    .eq('submission_id', submissionId)

    if(error)  return {error}


    const {data, error:voteError}  = await supabase
    .from("votes")
    .select("id")
    .eq('submission_id', submissionId)
    .eq('voter_id', voterId)
    .maybeSingle()


    return{
        count: count || 0,
        voted: !!data,
        error: voteError
    }
}




export async function addVote(submissionId: string, voterId: string) {
    return await supabase
    .from("votes")
    .insert({
        submission_id: submissionId,
        voter_id: voterId
    })
}


export async function RemoveVote(submissionId: string, voterId: string){
    return await supabase
    .from("votes")
    .delete()
    .eq('submission_id', submissionId)
    .eq('voter_id', voterId)
}