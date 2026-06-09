export class QueueItem {
    constructor(pkg, recipient, sent = false) {
        this.pkg = pkg;
        this.recipient = recipient;
        this.sent = sent;
    }

}