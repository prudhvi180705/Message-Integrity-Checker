let originalMessage=""

function generatePacket(){

let message=document.getElementById("senderMessage").value

originalMessage = message

let algo=document.querySelector('input[name="algo"]:checked').value

let digest=""

if(algo==="md5"){
digest=CryptoJS.MD5(message).toString()
}
else{
digest=CryptoJS.SHA1(message).toString()
}

let packet=message+"||"+digest

document.getElementById("packetPreview").innerText=packet

window.currentPacket=packet

}

function sendPacket(){

document.getElementById("receiverPacket").value=window.currentPacket

}

function verifyPacket(){

let receivedPacket=document.getElementById("receiverPacket").value

let index=receivedPacket.lastIndexOf("||")

if(index==-1){
alert("Invalid Packet")
return
}

let message=receivedPacket.substring(0,index)

let receivedDigest=receivedPacket.substring(index+2)

let algo=document.querySelector('input[name="algo"]:checked').value

let computedDigest=""

if(algo==="md5"){
computedDigest=CryptoJS.MD5(message).toString()
}
else{
computedDigest=CryptoJS.SHA1(message).toString()
}

/* show results */

document.getElementById("casesContainer").style.display="block"

document.getElementById("receivedMD").innerText=receivedDigest
document.getElementById("computedMD").innerText=computedDigest

let resultTitle=document.getElementById("resultTitle")

if(receivedDigest===computedDigest){

resultTitle.innerHTML="✅ Message Not Modified"
resultTitle.className="green"

}
else if(message!==originalMessage){

resultTitle.innerHTML="🚨 Message Modified During Transmission"
resultTitle.className="red"

}
else{

resultTitle.innerHTML="⚠ Digest Modified"
resultTitle.className="yellow"

}

}