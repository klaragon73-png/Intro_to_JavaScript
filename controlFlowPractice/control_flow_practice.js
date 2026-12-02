let userRole = "Employee";
let accessLevel;
let isLoggedIn = true;
let userMessage;
let userType = "Employee";
let userCategory = "Standard";
let isAuthenticated = true;
let authenticationStatus = isAuthenticated ? "Authenticated" : "Not Authenticated";

if (userRole === "Employee") {
    accessLevel = "Full Access";
} else if (userRole === "Enrolled Member") {
    accessLevel = "Full Access plus one-on-one support";
} else if (userRole === "Subscriber") {
    accessLevel = "Partial Access to only dietary services only";
} else if (userRole === "Non-Subscriber") {
    accessLevel = "No Access! Must subscribe or enroll to gain access.";
}
console.log("Access Level: ", accessLevel);

if (isLoggedIn) {
    if(userRole === "Employee") {
        userMessage = "Welcome back, Valued Employee!";
    } else if (userRole === "Enrolled Member") {
        userMessage = "Welcome back, Enrolled Member!";
    } else if (userRole === "Subscriber") {
        userMessage = "Welcome back, Subscriber!";
    } else if (userRole === "Non-Subscriber") {
        userMessage = "Please consider subscribing for partial access or enroll for full access.";
    }
}
console.log("User Message: ", userMessage);

switch (userType) {
        case "Employee":
            userCategory = "Standard";
            break;
        case "Enrolled Member":
            userCategory = "Premium";
            break;
        case "Subscriber":
            userCategory = "Basic";
            break;
        case "Non-Subscriber":
            userCategory = "Limited";
            break;
        default:
            userCategory = "Unknown";
}
console.log("User Category: ", userCategory);

console.log("Authentication Status: ", authenticationStatus);
