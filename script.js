let fruits = 
JSON.parse(localStorage.getItem("fruits"))
 || [
    {name:"Apple", fresh:true},
    {name:"Banana", fresh:false},
    {name:"Mango", fresh:true}
   ];

   let deletedFruit = null;
   
   function displayFruit(){

    let fruitList = document.getElementById("fruitList");
    
    fruitList.innerHTML = "";
    
    for(let i=0; i<fruits.length; i++){
    
    let li = document.createElement("li");

    let date = fruits[i].date || new Date().toLocaleDateString();
    
    li.textContent = fruits[i].name + " - " + (fruits[i].fresh ? "Fresh" : "Old") + "| Added: " + date; 
    

    fruitList.appendChild(li);

    let changeBtn = document.createElement("button");
    changeBtn.textContent = "Change status";
    
    changeBtn.onclick = function(){
    fruits[i].fresh = !fruits[i].fresh;
    displayFruit();
    };
    
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    
    deleteBtn.onclick = function(){
    removeFruit(i);
    };
    
    li.appendChild(changeBtn);
    li.appendChild(deleteBtn);
    
    fruitList.appendChild(li);
    
    }
    
document.getElementById("fruitCount").textContent = fruits.length

    }
   function addFruit(){
   
   let input = document.getElementById("fruitInput").value;
   
   if(input===""){
   alert("Andika fruit kwanza");
   return;
   }

   let date = fruits[i].date || new Date().toLocaleDateString();

   fruits.push({name:input, fresh:true});

   localStorage.setItem("fruits", JSON.stringify(fruits));
   
   document.getElementById("fruitInput").value="";
   
   displayFruit();
   
   }
   
   displayFruit();

   function removeFruit(index){

    deletedFruit = fruits[index]; 
    
    fruits.splice(index,1);
    
    displayFruit();
    
    }
    function undoDelete(){

        if(deletedFruit === null){
        alert("Hakuna fruit ya kurudisha");
        return;
        }
        
        fruits.push(deletedFruit);
        
        deletedFruit = null;
        
        displayFruit();
        
        }

        function searchFruit() {
            let input = document.getElementById('searchBox').value.toUpperCase();
            let ul = document.getElementById('fruitList');
            let li = ul.getElementsByTagName('li');
        
            for (let i = 0; i < li.length; i++) {
                let fruit = li[i].textContent || li[i].innerText;
                if (fruit.toUpperCase().indexOf(input) > -1) {
                    li[i].style.display = "";
                } else {
                    li[i].style.display = "none";
                }
            }
        }
       