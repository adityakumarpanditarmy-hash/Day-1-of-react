// const header=document.createElement('h1');
// header.innerHTML="hii I am Aditya"
// header.style.fontSize="30px";
// header.style.backgroundColor="black";
// header.style.color="white"

// const { createElement } = require("react");

// const header1=document.createElement('h2');
// header1.innerHTML="hii I am Aditya Pandit"
// header1.style.fontSize="30px";
// header1.style.backgroundColor="black";
// header1.style.color="white"



// const r=document.getElementById("root");
// r.append(header);
// const r1=document.getElementById("root");
// r1.append(header1);

const react={
    createElement: function(tag,styles,children){
       const element= document.createElement(tag);
    //    element.innerText=children;
    //   element.style[key]=styles[key];


    if(typeof children==="object"){
    
      for(let values of children){
        element.append(values);
    }
}
    else{
        element.innerText=children;
    }
    for(let keys in styles){
        element.style[keys]=styles[keys];
    }
    return element;
 }      

}


const reactDOM={
    render: function(element,root){
        root.append(element);
    }
}


const header1= react.createElement("h1",{fontSize:"30px", backgroundColor:"blue" ,color:"white"},"Hello World");
const header2= react.createElement("h2",{fontSize:"20px", backgroundColor:"green" ,color:"yellow"},"Hello Aditya");

const li1=react.createElement("li",{},"HTML");
const li2=react.createElement("li",{},"CSS");
const li3=react.createElement("li",{},"JavaScript");



const UL=react.createElement("ul",{fontSize:"20px", backgroundColor:"red" ,color:"white"},[li1,li2,li3]);


// creating an unorderd list

const head1=document.getElementById('root');
// head1.appendChild(header1);
// head1.appendChild(header2);
reactDOM.render(header1,head1);
reactDOM.render(header2,head1);
reactDOM.render(UL,head1);