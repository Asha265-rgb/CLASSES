//class is a blueprint of an object
//object is an instance of a class
//class can have properties and methods
//properties are the characteristics of the class
//methods are the actions that the class can perform
//class name, attributes,constructor, methods,imlementation(object creation)
var student = /** @class */ (function () {
    function student(name, complexion, attendance, progress, gender) {
        this.name = name;
        this.complexion = complexion;
        this.attendance = attendance;
        this.progress = progress;
        this.gender = gender;
    }
    student.prototype.display = function () {
        console.log("My students name is ".concat(this.name, " and his complexion is \n            ").concat(this.complexion, ".His attendance is ").concat(this.attendance, " and his progress is ").concat(this.progress, ".He is a ").concat(this.gender));
    };
    return student;
}());
var student1 = new student('John', 'dark', true, 'good', 'male');
student1.display();
var student2 = new student('Alex', 'fair', false, 'excellent', 'male');
student2.display();
