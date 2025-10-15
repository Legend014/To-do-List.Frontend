const Input=document.getElementById('input')
const list_container=document.getElementById('listcontainer')
const comp=document.getElementById('completed')

function addbutton() {
    if (Input.value==="") {
        alert('You must add a task!')
    } else {
        let li=document.createElement("li");
        li.innerHTML=Input.value;
        list_container.appendChild(li)
        let cross=document.createElement("cross")
        cross.innerHTML="\u00d7"
        li.appendChild(cross)
    }
    Input.value=''
    SaveWork()
}
list_container.addEventListener('click',function(e){
    if (e.target.tagName==="LI") {
        e.target.classList.toggle("checked")
       if (e.target.classList.contains("checked")) {
        comp.appendChild(e.target)
       } 
        SaveWork()
    }
},false)

function SaveWork() {
    localStorage.setItem("data",list_container.innerHTML)
}
function Showwork() {
    list_container.innerHTML=localStorage.getItem("data")
}
Showwork()
