


export function GetUser() {
    const user = localStorage.getItem('unslopit_user')
    return user ? JSON.parse(user) : null;
}

export function SaveUser(name) {
    const user = {
        id:crypto.randomUUID(),
        name:name.trim()
    }

    localStorage.setItem('unslopit_user', JSON.stringify(user));

    return user
}

