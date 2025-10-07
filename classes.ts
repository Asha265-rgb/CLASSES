//class is a blueprint of an object
//object is an instance of a class
//class can have properties and methods
//properties are the characteristics of the class
//methods are the actions that the class can perform
//class name, attributes,constructor, methods,imlementation(object creation)
class student{
    name:string;
    complexion:string;
    attendance:boolean;
    progress:string;
    gender:string;
     constructor(name:string,complexion:string,attendance:boolean,progress:string,gender:string){
        this.name=name;
        this.complexion=complexion;
        this.attendance=attendance;
        this.progress=progress;
        this.gender=gender
     }
    display(){
        console.log(`My students name is ${this.name} and his complexion is 
            ${this.complexion}.His attendance is ${this.attendance} and his progress is ${this.progress}.He is a ${this.gender}`);
        
    }
        
     }


const student1=new student('John','dark',true,'good','male');
student1.display();
const student2=new student('Alex','fair',false,'excellent','male');
student2.display();
