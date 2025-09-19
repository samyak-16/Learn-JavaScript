var foo = "🍕";

function showName() {
    foo = "🐼"; // Assign a new value to `foo` in the global scope.
    return foo;
    function foo() {} // A function declaration (hoisted inside the `showName` scope).
}

console.log(showName());
console.log(foo);
