document.querySelector('#getUser').addEventListener('click',()=>{
    loadUser('user')
});
document.querySelector('#getUsers').addEventListener('click',()=>{
    loadUser('users')
})

function loadUser(user){
   const xhrUser= new XMLHttpRequest;
   console.log("Tupo ndani xhr")

   xhrUser.open('GET',`./json/${user}.json`,true);

   xhrUser.onload=function(){
    if(this.status===200){
        console.log(this.responseText);
        let output="";
        output=JSON.parse(this.responseText);
        let html=`<ul>`;
        console.log(Array.isArray(output));
        if(Array.isArray(output)){
            for(let i=0;i<output.length;i++){
            html += `
            <li>Id: ${output[i].id}</li>
            <li>Name: ${output[i].name}</li>
            <li>Email: ${output[i].email}</li>
        `
            }
        html += `</ul>`;
        document.querySelector('.outputUsers').innerHTML += html;
        }
        else{
            html += `
            <li>Id: ${output.id}</li>
            <li>Name: ${output.name}</li>
            <li>Email: ${output.email}</li>
        </ul>`;
         document.querySelector('.outputUser').innerHTML += html;

        }         
        
        
                
    }
   }
 xhrUser.send();  
}