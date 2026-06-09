import { Client } from './client.js';
import { Server } from './server.js';
import { Package, Recipient } from './package.js';
let errorElement = document.getElementById('error');
var server = new Server("server");
let clientForm = document.getElementById('clientForm');
let emailInput = document.getElementById('email');

clientForm.addEventListener('submit', function (event) {
    event.preventDefault();
    let email = emailInput.value;
    if (server.clients.some(user => user.name === email)) {
        errorElement.innerHTML = "The email you entered already exists. Please choose a different email.";
        errorElement.style.display = 'block';
        return;
    } else {
        errorElement.innerHTML = '';
        errorElement.style.display = 'none';
        let client = new Client(email);
        server.clients.push(client);
        client.showClient();
    }
    emailInput.value = '';
    emailInput.style.backgroundColor = 'white';
});

document.addEventListener('DOMContentLoaded', () => {
    errorElement.style.visibility = false;
    setInterval(() => {
        server.manage();
        server.clients.forEach(x => x.manage());
        if (document.getElementById("inboxTbl")) {
            let currentEmail = localStorage.getItem('currentEmail');
            let user = getUserByEmail(currentEmail);
            this.setInbox(user);
        }
    }, 7000);
});
document.getElementById("simulateBtn").addEventListener("click", simulateMultipleMessages);

function simulateMultipleMessages() {
    if (server.clients.length < 2) {
        alert("Need at least two clients");
        return;
    }
    for (let i = 0; i < server.clients.length; i++) {
        const sender = server.clients[i];
        const recipientIndex = (i + 1) % server.clients.length;
        const recipient = server.clients[recipientIndex];

        let recObj = new Recipient(recipient.name);
        recObj.valid = true;
        let subject = `simulation`;
        let content = `hi!`;

        let pkg = new Package(sender.name, [recObj], subject, content);
        pkg.status = enmStatus.readyToSend;

        sender.send(sender.cabel, pkg);
    }
}
