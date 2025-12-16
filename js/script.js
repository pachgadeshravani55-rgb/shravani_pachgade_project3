let string = "";
let buttons = document.querySelectorAll('.button');
let input = document.querySelector('input');

Array.from(buttons).forEach((button) => {
  button.addEventListener('click', (e) => {
    let value = e.target.innerHTML;

    if (value === '=') {
      try {
        input.value = eval(string);
        string = input.value;
      } catch {
        input.value = "Error";
        string = "";
      }
    } 
    else if (value === 'AC') {
      string = "";
      input.value = "";
    } 
    else if (value === 'X') {
      // 🔹 BACKSPACE LOGIC
      string = string.slice(0, -1);
      input.value = string;
    }
    else {
      string += value;
      input.value = string;
    }
  });
});
