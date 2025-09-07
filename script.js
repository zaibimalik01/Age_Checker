function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.getElementById(tabName + 'Tab').classList.add('active');
    event.target.classList.add('active');
    document.getElementById('result').style.display = 'none';
}

function calculateAge() {
    const birthDate = document.getElementById('birthDate').value;
    if (!birthDate) {
        showResult('warning', '⚠️ Please select your birth date first!');
        return;
    }
    const birth = new Date(birthDate);
    const today = new Date();
    displayAgeResults(birth, today);
}

function calculateAgeManual() {
    const day = parseInt(document.getElementById('birthDay').value);
    const month = parseInt(document.getElementById('birthMonth').value);
    const year = parseInt(document.getElementById('birthYear').value);

    if (!day || !month || !year) {
        showResult('warning', '⚠️ Please enter day, month, and year!');
        return;
    }

    if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > 2025) {
        showResult('warning', '⚠️ Please enter valid date values!');
        return;
    }

    const birth = new Date(year, month - 1, day);
    const today = new Date();
    displayAgeResults(birth, today);
}

function calculateAgeYear() {
    const year = parseInt(document.getElementById('yearOnly').value);
    if (!year) {
        showResult('warning', '⚠️ Please enter your birth year!');
        return;
    }
    if (year < 1900 || year > 2025) {
        showResult('warning', '⚠️ Please enter a valid year (1900-2025)!');
        return;
    }
    const currentYear = new Date().getFullYear();
    const age = currentYear - year;
    showResult('info', `🎂 You are approximately ${age} years old!\n\n📊 Based on birth year: ${year}\n📅 Current year: ${currentYear}`);
}

function displayAgeResults(birth, today) {
    if (birth > today) {
        showResult('warning', '⚠️ Birth date cannot be in the future!');
        return;
    }
    let years = today.getFullYear() - birth.getFullYear();
    let months = today.getMonth() - birth.getMonth();
    let days = today.getDate() - birth.getDate();

    if (days < 0) {
        months--;
        days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    const totalDays = Math.floor((today - birth) / (1000 * 60 * 60 * 24));
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;

    let nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    const daysToNextBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));

    const zodiacSign = getZodiacSign(birth.getMonth() + 1, birth.getDate());
    const generation = getGeneration(birth.getFullYear());

    let resultText = `🎉 You are ${years} years, ${months} months, and ${days} days old!`;
    resultText += `
        <div class="age-details">
            <div class="age-detail-item">📊 <strong>Exact Age:</strong> ${years} years, ${months} months, ${days} days</div>
            <div class="age-detail-item">📅 <strong>Birth Date:</strong> ${birth.toDateString()}</div>
            <div class="age-detail-item">⏰ <strong>Days Lived:</strong> ${totalDays.toLocaleString()} days</div>
            <div class="age-detail-item">🕐 <strong>Hours Lived:</strong> ${totalHours.toLocaleString()} hours</div>
            <div class="age-detail-item">⏱️ <strong>Minutes Lived:</strong> ${totalMinutes.toLocaleString()} minutes</div>
            <div class="age-detail-item">🎂 <strong>Next Birthday:</strong> ${daysToNextBirthday} days</div>
        </div>
        <div class="zodiac-info">⭐ <strong>Zodiac Sign:</strong> ${zodiacSign}</div>
        <div class="generation-info">👥 <strong>Generation:</strong> ${generation}</div>
    `;
    showResult('success', resultText);
}

function getZodiacSign(month, day) {
    const zodiacSigns = [
        {sign: "♑ Capricorn", start: [12, 22], end: [1, 19]},
        {sign: "♒ Aquarius", start: [1, 20], end: [2, 18]},
        {sign: "♓ Pisces", start: [2, 19], end: [3, 20]},
        {sign: "♈ Aries", start: [3, 21], end: [4, 19]},
        {sign: "♉ Taurus", start: [4, 20], end: [5, 20]},
        {sign: "♊ Gemini", start: [5, 21], end: [6, 20]},
        {sign: "♋ Cancer", start: [6, 21], end: [7, 22]},
        {sign: "♌ Leo", start: [7, 23], end: [8, 22]},
        {sign: "♍ Virgo", start: [8, 23], end: [9, 22]},
        {sign: "♎ Libra", start: [9, 23], end: [10, 22]},
        {sign: "♏ Scorpio", start: [10, 23], end: [11, 21]},
        {sign: "♐ Sagittarius", start: [11, 22], end: [12, 21]}
    ];
    for (let zodiac of zodiacSigns) {
        if ((month === zodiac.start[0] && day >= zodiac.start[1]) ||
            (month === zodiac.end[0] && day <= zodiac.end[1])) {
            return zodiac.sign;
        }
    }
    return "♑ Capricorn";
}

function getGeneration(year) {
    if (year >= 1928 && year <= 1945) return "Silent Generation";
    if (year >= 1946 && year <= 1964) return "Baby Boomer";
    if (year >= 1965 && year <= 1980) return "Generation X";
    if (year >= 1981 && year <= 1996) return "Millennial";
    if (year >= 1997 && year <= 2012) return "Generation Z";
    if (year >= 2013) return "Generation Alpha";
    return "Greatest Generation";
}

function showResult(type, message) {
    const result = document.getElementById('result');
    result.className = `result ${type}`;
    result.innerHTML = message;
    result.style.display = 'block';
}

function clearAll() {
    document.getElementById('birthDate').value = '';
    document.getElementById('birthDay').value = '';
    document.getElementById('birthMonth').value = '';
    document.getElementById('birthYear').value = '';
    document.getElementById('yearOnly').value = '';
    document.getElementById('result').style.display = 'none';
}

document.getElementById('birthDate').max = new Date().toISOString().split('T')[0];