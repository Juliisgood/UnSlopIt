


export function GetUser() {
    const user = localStorage.getItem('unslopit_user')
    return user ? JSON.parse(user) : null;
}

export function SaveUser(name : string) {
    const user = {
        id:crypto.randomUUID(),
        name:name.trim()
    }

    localStorage.setItem('unslopit_user', JSON.stringify(user));

    return user
}

export function GetVoterId() {
    let id = localStorage.getItem('unslopit_voter_id');
    if(!id){
        id = crypto.randomUUID()
        localStorage.setItem('unslopit_voter_id', id)
    }

    return id;
}

