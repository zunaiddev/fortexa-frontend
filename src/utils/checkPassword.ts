const commonPasswords: string[] = ["password", "temp@123", "123", "india@123", "john@123"];

function checkPassword(password: string): number {
    if (commonPasswords.includes(password.toLowerCase())) return 0;
    let score: number = 0;
    const length: number = password.length;

    if (length >= 8) score++;
    if (length >= 12) score++;
    if (length >= 16) score++;
    if (commonPasswords.includes(password.toLowerCase())) score--;

    score += checkValues(password);

    if (score <= 1) {
        return 0;
    } else if (score <= 3) {
        return 1;
    } else if (score <= 5) {
        return 2;
    } else if (score == 6) {
        return 3;
    } else {
        return 4;
    }
}

function checkValues(password: string): number {
    let digit: number = 0;
    let lowercase: number = 0;
    let uppercase: number = 0;
    let specialChar: number = 0;

    for (let i = 0; i < password.length; i++) {
        const code: number = password.charCodeAt(i);

        if (code >= 48 && code <= 57) digit = 1;
        if (code >= 97 && code <= 122) lowercase = 1;
        if (code >= 65 && code <= 90) uppercase = 1;
        if (code >= 33 && code <= 126) specialChar = 1;
    }

    return (digit + lowercase + uppercase + specialChar);
}

export default checkPassword;