// function User(name, age){
//     let user = {
//         name: name,
//         age: age,
//         pass: "123456789",
//         login: "Dan"
//     }
//     return user
// }

// function User_Constructor(name, age){
//     this.name = name
//     this.age = age
// }

// function Reg(){
//     return{
//         login: prompt("Print login"),
//         mail: prompt("Print mail"),
//         pass: prompt("Print pass")
//     }
// }

// function auto_req(log, pass){
//     for(let i = 0; i < 3; ++i){
//         let auto_req_pass = prompt("Print password");
//         let auto_req_log = prompt("Print login");
//         if(auto_req_log == log && auto_req_pass == pass)
//             return true
//         else alert("eblan")
//     }
//     return false
// }

// function res_user(obj_user){
//     for(let key in obj_user){
//         alert(obj_user[key])
//     }
// }

// function main(){
//     // let a = Number(prompt("Ввидите число", "0")) || "строка"
//     // let b = Number(prompt("Ввидите число", "0")) || "строка"
//     // flag = true
//     // let deathScreen = function() {return "WARNING!\nCRITICAL ERROR: Your PC wil be destroyed after 3... 2... 1..."}
//     // if(a == "строка" || b == "строка") flag = false
//     // let func1 = () => {alert("Sum a+b=" + (a + b))};
//     // flag ? console.log(func1()) : console.log(deathScreen())
//     // let num = Number(prompt("Print number", 1)) || "str"
//     // if(num == "str") while(typeof(num) != "number") num = Number(prompt("Please print number!")) || "str"
//     // else alert("Good boy! Your num: " + num)
//     // for(let i = 1; i < 11; ++i)
//     //     for(let j = 1; j < 11; ++j)
//     //         console.log(i + "*" + j + "=" + i * j)
    
//     let reg_u = Reg()

//     let user = {
//         name: "",
//         age: 18,
//         pass: reg_u.pass,
//         login: reg_u.login,
//         mail: reg_u.mail,
//         sizes: {
//             width: 182,
//             height: 200
//         }
//     }
//     let clone = Object.assign({}, user)
//     alert(user.sizes === clone.sizes)
//     if(clone == user) alert("Yes")
//     else alert("No")
//     if(auto_req(user.login, user.pass)){
//         alert("Access")
//         let userTmp = new User_Constructor(prompt("Print name"), Number(prompt("Print age")) || 18)
//         user.name = userTmp.name
//         user.age = userTmp.age
//     }
//     else alert("Try to shoot yourself")
//     console.log(user)
//     res_user(user)
// }

// main()

// function main(){
//     let arr = new Array();
//     arr.push("word")
//     arr.shift("previous word")
//     arr.pop()
//     for(let i = 65; i < 91; ++i)
//         arr.push(i)
//     arr.unshift()
//     for (let item of arr){
//         console.log(item)
//     }
//     arr.splice(2, 4, "raft", "crush", "bandicot")
//     console.log(arr.toString())
// }

function requ(n){
    if(n <= 1) return 1
    return requ(n - 1) + requ(n - 2);
}

function main(){
    let n = Number(prompt("Print num"))
    alert(requ(n))
    let user = [
        {id: 1, name: "Vasya"},
        {id: 2, name: "Petya"},
        {id: 3, name: "Masha0"}
    ]
    let someUsers = user.filter(item => item.id == 2)
    console.log(someUsers[0].name)
    let lens = ["Bilba", "Pendalf", "Masgul"].map(item => item.length)
    alert(lens)
}
main()
