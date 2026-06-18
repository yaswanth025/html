// console.log('hellogurur');
// /*var a=10;
// var b="10";
// if(a == b)
// {
//     console.log("yess");
// }
// else{
//     console.log("no");
// }
// if(a===b)
// {
//     console.log("correct");
// }
// else{
//     console.log("false");
// }
// for(var i=1;i<=10;i++)
// {
//     console.log(i);
// }
// while(a<=20)
// {
//     console.log(a++);
// }
// var data=[10,100,"200","hello"]
// for(var index = 0; index < data.length; index++)
// {
//     console.log(data[index]);
// }
// data.push("motham");
// data.pop();
// data.shift();
// data.unshift("subbarao");
// for(var index = 0; index < data.length; index++)
// {
//     console.log(data[index]);
// }
// data.splice(1,2);
// for(var index = 0; index < data.length; index++)
// {
//     console.log(data[index]);
// }*/
// /*let data = [{
//     id:100,
//     name:"riya"
    
// },
// {
//     id:102,
//     name:"priya"
// }
// ];
// console.log(data[1].name);*/
 
// //->                function, anonymus function,expression

// /*function add(a,b){
//     console.log(a + b);
// }
// const addfun = function (a,b){
//     console.log(a + b);
// }
// const addfun = (a,b) => {
//     return a+b;
// }
// const addfun = (a,b) => a + b ;
// add(5,6);
// console.log(addfun(10,5))*/



// // dom      document object model


// /*let paras=document.getElementsByTagName("p");
// console.log(paras[0]);
// console.log(paras[1]);*/

// /*let para=document.getElementById("para");
// console.log(para);*/
// const change = () =>{
//     let display = document.getElementById('display');
//     display.innerHTML="errpiuka";
//     display.style.color='white';
//     display.style.backgroundColor="red"
// }

const getImage = async () =>{
    let image =document.getElementById("display")
    try{
        const res = await fetch('https://dog.ceo/api/breeds/image/random');
        const data = await res.json()
        image.src = data.message
    }
    catch(err)
    {
        console.log(err.name);
    }
}