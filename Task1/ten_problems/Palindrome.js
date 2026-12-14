let text = "madam";

let reversed = text.split("").reverse().join("");

if (text === reversed) {
    console.log("Palindrome");
} else {
    console.log("Not a Palindrome");
}