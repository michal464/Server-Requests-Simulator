import { Package, Recipient } from './package.js';
import { QueueItem } from './queueItem.js';
export class Server {
    constructor(name) {
        if (Server._instance) {
            return Server._instance;
        }
        this.name = name;
        this.cabels = [];
        this.clients = [];
        this.queue = [];
        Server._instance = this;
    }

    animateMessage(cabel) {
        const ball = document.createElement('div');
        ball.className = 'ball';
        if (cabel.domElement) {
            const cableLine = cabel.domElement.querySelector('.cable-line');
            cableLine.appendChild(ball);
            setTimeout(() => {
                cableLine.removeChild(ball);
                cabel.isBusy = false;
            }, 7000);
        }
    }

    setQueueItem(pkg) {
        pkg.addressee.forEach(recipient => {
            this.checkRecipient(recipient);
            if (!recipient.valid)
                this.createWrongQueueItem(pkg, recipient);
            else {
                var qItem = new QueueItem(pkg, recipient);
                this.queue.push(qItem);
            }
        })
    }

    checkRecipient(recipient) {
        if (this.getClientByEmail(recipient.email))
            recipient.valid = true;
        recipient.checked = true;
    }

    getClientByEmail(mail) {
        if (this.clients) {
            let client = this.clients.find(x => x.name == mail);
            return client;
        }
        return null;
    }

    manage() {
        this.queue.forEach(qItem => {
            if (!qItem.sent) {
                let cabel = this.cabels.find(x => x.clientIdEndpoint == qItem.recipient.email);
                this.send(cabel, qItem);
            }
        });
    }

    createWrongQueueItem(pkg, recipient) {
        let subject = 'Delivery Error';
        let errorMsg = `The message to ${recipient.email} could not be delivered – recipient does not exist.`;
        let recipient1 = new Recipient(pkg.addressed);
        recipient1.valid = true; 
        let errorPkg = new Package('Server', [recipient1], subject, errorMsg);
        let qItem = new QueueItem(errorPkg, recipient1);
        this.queue.push(qItem);
    }

    animateMessageUp(cabel) {
        const ball = document.createElement('div');
        ball.className = 'ball-up';
        if (cabel.domElement) {
            const cableLine = cabel.domElement.querySelector('.cable-line');
            cableLine.appendChild(ball);
            setTimeout(() => {
                cableLine.removeChild(ball);
                cabel.isBusy = false;
            }, 7000); 
        }
    }
    
    send(cabel, queueItem) {
        if (cabel.isBusy == false) {
            cabel.isBusy = true;
            setTimeout(() => {
                this.animateMessageUp(cabel); 
            }, 7000);  
            let client = this.clients.find(x => x.name === cabel.clientIdEndpoint)
            client.inbox.push(queueItem.pkg);
            queueItem.sent = true;
            mesageSound.play();
        }
    }

}