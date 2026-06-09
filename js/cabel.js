export class Cabel {

    constructor(clientIdEndpoint, serverIdEndpoint ) {
        this.clientIdEndpoint = clientIdEndpoint;
        this.serverIdEndpoint = serverIdEndpoint;
        this.isBusy = false;
        this.id = this.setId();
        this.drawCabel();
    }
    
    setId() {
        let cabelId = parseInt(localStorage.getItem("cabelSeq") || "0") + 1;
        localStorage.setItem("cabelSeq", cabelId);
        return cabelId;
    }
    drawCabel() {
    const template = document.getElementById('cable');
    const cableClone = template.content.cloneNode(true);
    const container = document.getElementById('cabelsContainer');
    if (container) {
        container.appendChild(cableClone);
        this.domElement = container.lastElementChild; 
        this.domElement.dataset.cabelId = this.id;  
    }
}
}