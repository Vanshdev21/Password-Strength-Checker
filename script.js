const passwordInput = document.getElementById('password');
const strengthFill = document.querySelector('.strength-fill');
const strengthValue = document.querySelector('.strength-value');
const ruleItems = document.querySelectorAll('.rules li');

function updateRule(item, isValid) {
    item.style.color = isValid ? '#a7f3d0' : '#cbd5e1';
    item.style.opacity = isValid ? '1' : '0.6';
}

function updateStrength(score) {
    if (score === 0) {
        strengthFill.style.width = '8%';
        strengthFill.style.background = 'linear-gradient(90deg, #ec4899, #3b82f6)';
        strengthValue.textContent = 'Start typing';
        strengthValue.style.color = '#cbd5e1';
        return;
    }

    if (score <= 2) {
        strengthFill.style.width = '30%';
        strengthFill.style.background = 'linear-gradient(90deg, #ef4444, #f97316)';
        strengthValue.textContent = 'Weak';
        strengthValue.style.color = '#fca5a5';
        return;
    }

    if (score <= 4) {
        strengthFill.style.width = '65%';
        strengthFill.style.background = 'linear-gradient(90deg, #f59e0b, #facc15)';
        strengthValue.textContent = 'Medium';
        strengthValue.style.color = '#fde68a';
        return;
    }

    strengthFill.style.width = '100%';
    strengthFill.style.background = 'linear-gradient(90deg, #22c55e, #14b8a6)';
    strengthValue.textContent = 'Strong';
    strengthValue.style.color = '#86efac';
}

passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    const score = [hasLength, hasUppercase, hasLowercase, hasNumber, hasSpecial].filter(Boolean).length;

    if (ruleItems.length === 5) {
        updateRule(ruleItems[0], hasLength);
        updateRule(ruleItems[1], hasUppercase);
        updateRule(ruleItems[2], hasLowercase);
        updateRule(ruleItems[3], hasNumber);
        updateRule(ruleItems[4], hasSpecial);
    }

    updateStrength(score);
});
