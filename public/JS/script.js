const socket=io();
const messageInput= document.getElementById("message");
const chatMessages=document.getElementById("chatMessages");

function sendMessage(){
    const message=messageInput.value.trim();
    if(message===""){
        alert("please enter your message");
        return;
    }
    socket.emit("chatMessage", message);
    messageInput.value="";
};

socket.on("chatMessage",(message)=>{
    const p = document.createElement("p");
    p.className = "message";
    p.textContent = message;
    chatMessages.appendChild(p);
    chatMessages.scrollTop=chatMessages.scrollHeight;
});

messageInput.addEventListener("keypress",(event)=>{
    if(event.key==="Enter"){
        sendMessage();
    }
});