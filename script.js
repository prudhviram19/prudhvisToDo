let mainContainerel=document.getElementById("mainContainer");
let prudhviInputel=document.getElementById("prudhviInput");
let addBtnel=document.getElementById("addBtn");
let saveBtn=document.getElementById("saveBtn")


let prudhvitodo=[
    
];
let parseddata=JSON.parse(localStorage.getItem('prudhvistodo'));
if(parseddata!=[]){
    prudhvitodo=parseddata
}

for (let j of prudhvitodo){
        createAndAppend(j);
    }

function delfun(todoitem){
    prudhvitodo=prudhvitodo.filter(function(i){
        if(i.item!==todoitem){
            return i
        }
    })
    console.log(prudhvitodo)
}
function createAndAppend(todo){
    let checkboxid="checkbox"+todo.item;
    let labelid="label"+todo.item;
    

    let itemContainerel=document.createElement("div");
    itemContainerel.classList.add("d-flex","flex-row","justify-content-start")

    let checkboxel=document.createElement("input");
    checkboxel.type="checkbox";
    checkboxel.id=checkboxid;
    itemContainerel.appendChild(checkboxel);

    

    let labelcontainerel=document.createElement("div");
    labelcontainerel.classList.add("itemcontainer","d-flex","flex-row","justify-content-between","shadow")
    itemContainerel.appendChild(labelcontainerel);

    let labelel=document.createElement("label");
    labelel.setAttribute("for",checkboxid);
    labelel.textContent=todo.content;
    labelel.classList.add("labeleltext")
    labelel.id=labelid;
    labelcontainerel.appendChild(labelel);

    checkboxel.addEventListener("click",function(){
        labelel.classList.toggle("linethrough")
        todo["ischecked"]=true;
        if (!checkboxel.checked){
            todo["ischecked"]=false;
        }    
    })


    if(todo.ischecked){
        labelel.classList.add("linethrough");
        checkboxel.checked=true;
    }
    else{
        checkboxel.checked=false
    }
   
    
    let delcontainer=document.createElement("div");
    labelcontainerel.appendChild(delcontainer);

    let delel=document.createElement("i");
    delel.classList.add("fa-solid","fa-trash");
    delcontainer.appendChild(delel);

    delel.onclick=function(){
        mainContainerel.removeChild(itemContainerel);
        delfun(todo.item);
        
    }
    mainContainerel.appendChild(itemContainerel);
}




function onclickaddbtn(newtodo){
    createAndAppend(newtodo)
}


addBtnel.addEventListener('click',function(){
    let todonum=prudhvitodo.length+1;
    let textEntered=prudhviInputel.value;
    let newtodo={
        item:todonum,
        content:textEntered
    }
    prudhvitodo.push(newtodo)
    console.log(prudhvitodo)
    onclickaddbtn(newtodo);
    prudhviInputel.value="";
    
})

saveBtn.addEventListener('click',function(){
        let stringifieddata = JSON.stringify(prudhvitodo);
        localStorage.setItem('prudhvistodo', stringifieddata);
    })



