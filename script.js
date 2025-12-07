const inputs = document.querySelectorAll(".digit");

if (inputs.length > 0) inputs[0].focus();

inputs.forEach((input, index) => {
    input.addEventListener("input", (e) => {
        // keep only digits and limit to single character
        const digits = e.target.value.replace(/\D/g, '');
        if (digits.length === 0) {
            e.target.value = "";
            return;
        }

        // set only the first digit entered
        e.target.value = digits.charAt(0);

        // move focus to next input if any
        if (index !== inputs.length - 1) {
            inputs[index + 1].focus();
            //inputs[index + 1].select();
        }
    });

    // Backspace behavior:
    // - If current input has a value: clear it and keep focus.
    // - If current input is empty and there's a previous input: move focus to previous input (do NOT clear it).
    input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace") {
            e.preventDefault();

            if (e.target.value !== "") {
                // clear current value only
                e.target.value = "";
                return;
            }

            // current is empty: move focus to previous without clearing it
            if (index > 0) {
                inputs[index - 1].focus();
                // place caret at end
                const prev = inputs[index - 1];
                if (prev.setSelectionRange) {
                    const len = prev.value.length;
                    prev.setSelectionRange(len, len);
                }
            }
        }
    });
});

// logic to get all the input values
const submit = document.querySelector("button");
submit.addEventListener("click", () => {

    let otp = [...inputs].map(input => input.value).join("");
    console.log(otp);

    inputs.forEach((input) => {
        input.value = "";
    });
});

