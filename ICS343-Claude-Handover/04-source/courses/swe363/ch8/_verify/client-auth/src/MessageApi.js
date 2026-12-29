const apiEndpoint = "http://localhost:8000/api/messages";
const authEndpoint = "http://localhost:8000/api/auth";
async function login(username, password) {
   const response = await fetch(authEndpoint, {
      method: "POST",
      headers: {
         "Content-Type": "application/json",
      },
      body: JSON.stringify({ username: username, password: password }),
   });
   if (response.ok) {
      const tokenResponse = await response.json();
      localStorage.setItem("token", tokenResponse.token);
      return true;
   }
   return false;
}
function logout() {
   localStorage.removeItem("token");
}
async function getMessages() {
   const response = await fetch(apiEndpoint);
   if (response.ok) {
      return response.json();        
   }
   else {
      console.log(response);
      return null;
   }
}
async function getMessage(messageId) {
   const response = await fetch(`${apiEndpoint}/${messageId}`);
   if (response.ok) {
      return response.json();       
   }
   else {
      console.log(response);
      return null;
   }
}
async function addMessage(message) {
   const response = await fetch(apiEndpoint, {
      method: "POST",
      headers: {
         "Content-Type": "application/json",
         "X-Auth": localStorage.getItem("token"),
      },
      body: JSON.stringify(message),
   })
   if (response.ok) {
      return response.body;       
   }
   else {
      console.log(response);
      return null;
   }
}
async function editMessage(messageId, messagePart) {
   const response = await fetch(`${apiEndpoint}/${messageId}`, {
      method: "PUT",
      headers: {
         "Content-Type": "application/json",
         "X-Auth": localStorage.getItem("token"),
      },
      body: JSON.stringify(messagePart),
   })
   if (response.ok) {
      return response.body;
   }
   else {
      console.log(response);
      return null;
   }
}
async function deleteMessage(messageId) {
   const response = await fetch(`${apiEndpoint}/${messageId}`, {
      method: "DELETE",
      headers: { "X-Auth": localStorage.getItem("token") }
   });
   if (response.ok) {
      return response.body;
   }
   else {
      console.log(response);
      return null;
   }
}
export {
   login,
   logout,      
   getMessages,
   getMessage,
   addMessage,
   editMessage,
   deleteMessage
};
