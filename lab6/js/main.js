"use strict";

const form = document.getElementById("reg_form");
const result = document.getElementById("result");
const resultContent = document.getElementById("result-content");

const fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    education: document.getElementById("education"),
    about: document.getElementById("about")
};

function setError(groupId, fieldId, message) {
    const group = document.getElementById(groupId);
    const error = document.getElementById(fieldId);
    group.classList.add("has-error");
    error.textContent = message;

    const controls = group.querySelectorAll("input, select, textarea");
    controls.forEach((control) => control.setAttribute("aria-invalid", "true"));
}

function clearErrors() {
    document.querySelectorAll(".has-error").forEach((group) => group.classList.remove("has-error"));
    document.querySelectorAll(".error-text").forEach((error) => {
        error.textContent = "";
    });
    form.querySelectorAll('[aria-invalid="true"]').forEach((control) => {
        control.removeAttribute("aria-invalid");
    });
}

function validateForm() {
    clearErrors();
    let isValid = true;

    const name = fields.name.value.trim();
    if (name.length < 2) {
        setError("name-group", "name-error", "Введите имя длиной не менее двух символов.");
        isValid = false;
    }

    const email = fields.email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email) {
        setError("email-group", "email-error", "Заполните поле email.");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        setError("email-group", "email-error", "Введите корректный адрес, например name@example.com.");
        isValid = false;
    }

    const phone = fields.phone.value.trim();
    const phonePattern = /^\+?[\d\s()\-]+$/;
    const phoneDigits = phone.replace(/\D/g, "");
    if (!phone) {
        setError("phone-group", "phone-error", "Заполните поле телефона.");
        isValid = false;
    } else if (!phonePattern.test(phone) || phoneDigits.length < 10 || phoneDigits.length > 15) {
        setError("phone-group", "phone-error", "Введите номер с 10–15 цифрами в допустимом формате.");
        isValid = false;
    }

    if (!fields.education.value) {
        setError("education-group", "education-error", "Выберите уровень образования.");
        isValid = false;
    }

    const sex = form.querySelector('input[name="sex"]:checked');
    if (!sex) {
        setError("sex-group", "sex-error", "Выберите вариант.");
        isValid = false;
    }

    const hobbies = Array.from(form.querySelectorAll('input[name="hobby"]:checked'));
    if (hobbies.length === 0) {
        setError("hobby-group", "hobby-error", "Выберите хотя бы одно хобби.");
        isValid = false;
    }

    if (!fields.about.value.trim()) {
        setError("about-group", "about-error", "Заполните поле «О себе».");
        isValid = false;
    }

    return isValid;
}

function addResultRow(label, value) {
    const row = document.createElement("p");
    const term = document.createElement("strong");
    term.textContent = `${label}: `;
    row.append(term, document.createTextNode(value));
    resultContent.append(row);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    result.hidden = true;

    if (!validateForm()) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
    }

    resultContent.replaceChildren();
    addResultRow("Имя", fields.name.value.trim());
    addResultRow("Email", fields.email.value.trim());
    addResultRow("Телефон", fields.phone.value.trim());
    addResultRow("Образование", fields.education.value);
    addResultRow("Пол", form.querySelector('input[name="sex"]:checked').value);
    addResultRow("Хобби", Array.from(form.querySelectorAll('input[name="hobby"]:checked'))
        .map((hobby) => hobby.value)
        .join(", "));
    addResultRow("О себе", fields.about.value.trim());

    result.hidden = false;
    form.reset();
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
