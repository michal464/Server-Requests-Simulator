import { Client } from './client.js';
export class Package {
    constructor(addressed, addressee, subject, message) {
        this.id = this.setId();
        this.addressed = addressed;
        this.addressee = addressee; 
        this.subject = subject;
        this.text = message;     
    }

    setId() {
        let newValue = parseInt(localStorage.getItem("pkgSeq")||"0") + 1;
        localStorage.setItem("pkgSeq", newValue);
        return newValue;
    }
    
    getMessageType() {
        if (typeof this.text === 'string') {
            if (this.text.match(/\.(jpg|jpeg|png|gif)$/i)) {
                console.log('image');
                return 'image';
            } else {
                console.log('text');
                return 'text';
            }
        } else if (typeof this.text === 'object') {
            console.log('object');
            return 'object';
        } else {
            console.log('unknown');
            return 'unknown';
        }
    }
}

export class Recipient {
    constructor(email) {
        this.email = email;
        this.checked = false;
        this.valid = false;
    }
}