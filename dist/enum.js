"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var direction;
(function (direction) {
    direction[direction["up"] = 0] = "up";
    direction[direction["down"] = 1] = "down";
    direction[direction["left"] = 2] = "left";
    direction[direction["right"] = 3] = "right"; //3
})(direction || (direction = {}));
console.log(direction.up);
console.log(direction.right);
var Status;
(function (Status) {
    Status[Status["notFound"] = 404] = "notFound";
    Status[Status["success"] = 200] = "success";
    Status[Status["created"] = 201] = "created";
})(Status || (Status = {}));
const statusCode = Status.created;
console.log(statusCode);
