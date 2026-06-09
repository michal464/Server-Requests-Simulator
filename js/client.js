import { Package, Recipient } from './package.js';
import { Cabel } from './cabel.js';
import { Server } from './server.js';
export class Client {
    constructor(email) {
        this.name = email;
        this.inbox = [];
        this.outbox = [];
        this.cabel = new Cabel(this.name, this.name);
        this.server = new Server("");
        this.server.cabels.push(this.cabel);
    }
        showCurrentTemplate() {
        const inboxBtn = document.querySelector('#inbox');
        const outboxBtn = document.querySelector('#outbox');
        const clientContent = document.querySelector('.client-content');
    }

    addToOutboxHTML(pkg) {
        if (!this.outboxDiv) return; // לא נפתח עדיין
        const msgDiv = document.createElement('div');
        msgDiv.innerText = '📤 ' + pkg.subject;
        this.outboxDiv.appendChild(msgDiv);
    }
    addToInboxHTML(pkg) {
        if (!this.inboxDiv) return; // לא נפתח עדיין
        const msgDiv = document.createElement('div');
        msgDiv.innerText = '📥 ' + pkg.subject;
        this.inboxDiv.appendChild(msgDiv);
    }

    showClient() {
        const clients = document.getElementById('clientsContainer');
        const template = document.getElementById('clientTemplate');
        const clone = template.content.cloneNode(true);
        clone.querySelector('#lblClient').innerText = this.name;
        const clientDiv = clone.querySelector('.client-column');
        const inboxBtn = clone.querySelector('#inbox');
        const outboxBtn = clone.querySelector('#outbox');
        const pkgBtn = clone.querySelector('.createPkg');
        const clientContent = clone.querySelector('.client-content');

        inboxBtn.addEventListener('click', () => {
            const displayArea = document.getElementById("displayArea");
            displayArea.innerHTML = " ";
            const template = document.querySelector('#inboxTemplate');
            const clone = document.importNode(template.content, true);
            clientContent.innerHTML = '';
            clientContent.appendChild(clone);
            this.inboxDiv = clientContent.querySelector('.inMessage');
            this.inbox.forEach(pkg => {
                const msgDiv = document.createElement('div');
                msgDiv.innerText = '📥 ' + pkg.subject;
                this.inboxDiv.appendChild(msgDiv);
            });
        });

        outboxBtn.addEventListener('click', () => {
            const template = document.querySelector('#outboxTemplate');
            const clone = document.importNode(template.content, true);
            clientContent.innerHTML = '';
            clientContent.appendChild(clone);
            this.outboxDiv = clientContent.querySelector('.outMessage');
            this.outbox.forEach(pkg => {
                this.addToOutboxHTML(pkg);
            });
        });

        pkgBtn.addEventListener('click', this.newPkg.bind(this));
        clients.appendChild(clone);
    }

    newPkg(e) {
        const displayArea = document.getElementById("displayArea");
        displayArea.innerHTML = "";
        const clientDiv = e.target.closest('.client-column');
        const contentDiv = clientDiv.querySelector('.client-content');
        contentDiv.innerHTML = "";
        const template = document.getElementById("messageTemplate");
        const clone = template.content.cloneNode(true);
        contentDiv.appendChild(clone);
        const from = contentDiv.querySelector("label#from");
        from.textContent = this.name;
        const form = contentDiv.querySelector('.pkgForm');
        form.onsubmit = this.packAndSend.bind(this);
    }

    recipientBreakdown() {
        const addressees = [];
        const recipientsInput = document.getElementById('msg');
        const rawEmails = recipientsInput.value;
        const emailList = rawEmails.split(',').map(email => email.trim()).filter(email => email !== "");
        emailList.forEach(email => {
            let recipient = new Recipient(email);
            addressees.push(recipient);
        });
        return addressees;
    }

    packAndSend(e) {
        e.preventDefault();
        const addressees = this.recipientBreakdown(); // ← עכשיו יש ערך
        let subject = document.getElementById("subject").value;
        let content = document.getElementById("content").value;
        let pkg = new Package(this.name, addressees, subject, content);
        pkg.status = enmStatus.readyToSend;
        this.send(this.cabel, pkg);
        
    }

    manage() {
        this.outbox.forEach(pkg => {
            if (pkg.status == enmStatus.readyToSend) {
                this.send(this.cabel, pkg);
            }
        });
    }
    
    send(cabel, pkg) {
        this.outbox.push(pkg);
        if (cabel.isBusy == false) {
            pkg.status = enmStatus.sentToServer;
            cabel.isBusy = true;
            setTimeout(() => {
                this.server.animateMessage(cabel);
            },700);
        }
        this.server.setQueueItem(pkg);
    }
}