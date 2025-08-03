enum direction {
    up, //0
    down, //1
    left, //2
    right //3
}
console.log(direction.up); 
console.log(direction.right); 

enum Status {
    notFound = 404,
    success = 200,
    created = 201
}
const statusCode : Status = Status.created;
console.log(statusCode)