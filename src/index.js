// Adding an event listener to a button for 'click' event
var button = document.getElementById('myButton');
button.addEventListener('click', function(event) {
    // Using event object to get the event type
    console.log('Event type:', event.type);  // "click"
    
    // Preventing the default behavior (for example, for a form submission)
    event.preventDefault();
    
    // Logging the target element of the event
    console.log('Event target:', event.target);  // The button that was clicked
});

// Adding an event listener for 'keydown' event
document.addEventListener('keydown', function(event) {
    // Checking the key pressed
    console.log('Key pressed:', event.key);  // The key that was pressed (e.g., "Enter")
    
    // Preventing the default behavior for the 'Enter' key (form submission)
    if (event.key === 'Enter') {
        event.preventDefault();
        console.log("Form submission prevented on Enter key.");
    }
});

// Adding an event listener for 'submit' event on a form
var form = document.getElementById('myForm');
form.addEventListener('submit', function(event) {
    event.preventDefault();  // Preventing form submission
    console.log('Form submission prevented');
});
