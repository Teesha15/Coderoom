const roomInput = document.getElementById("room-id");
const joinButton = document.getElementById("join-btn");
const message = document.getElementById("message");

function joinRoom() {
  const roomId = roomInput.value.trim();
  console.log("Room ID typed:", roomId);

  if (roomId === "") {
    message.textContent = "Please enter a room ID.";
  } 
  else if(roomId.length<4) {
    message.textContent ="please write ID of more than 4 characters"}

    else {
    message.textContent = "Joining room: " + roomId;
  }
}

joinButton.addEventListener("click", joinRoom);