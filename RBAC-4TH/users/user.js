const users = [
    {
        id:1,
        username:"dhoni",
        password:"kohli@123",
        role:"admin"
    },
    {
        id:2,
        username:"userOne",
        password:"userOne@123",
        role:"user"
    }
]
function findUser(username,password){
    return users.find(user=>user.username===username && user.password===password)
}
module.exports = {users,findUser};











