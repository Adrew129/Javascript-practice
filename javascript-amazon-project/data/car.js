class Car{
    #brand;
    #model;
    speed=0;
    isTrunkOpen=false;
    constructor(details){
        this.#brand=details.brand;
        this.#model=details.model;
        this.speed=details.speed;
        this.isTrunkOpen=details.isTrunkOpen;
    }
    displayInfo(){
        return `${this.#brand}  ${this.#model}`;
    }
    go(){
        if(!this.isTrunkOpen){
            this.speed+=5;
        }
        else{
           console.log('Please close the trunk first');
        }

    }
    break(){
        this.speed-=5;
    }
    openTrunk(){
        this.isTrunkOpen=true;
    }
    closedTrunk(){
        this.isTrunkOpen=false;
    
    }


}

let myDream=new Car({
    brand:'Toyota',
    model:'Corola',
    speed:0,
    isTrunkOpen:true
});

console.log(myDream);
console.log(myDream.displayInfo());
console.log(`The cars is now with speed of:${myDream.speed}`);
myDream.go();
console.log(`when hit go : ${myDream.speed}`);
myDream.break();
console.log(`when hit break : ${myDream.speed}`);

