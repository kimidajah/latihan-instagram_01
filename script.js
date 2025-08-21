// Mapping untuk angka dasar
const numberWords = {
    'nol': 0, 'satu': 1, 'dua': 2, 'tiga': 3, 'empat': 4,
    'lima': 5, 'enam': 6, 'tujuh': 7, 'delapan': 8, 'sembilan': 9,
    'sepuluh': 10, 'sebelas': 11, 'dua belas': 12, 'tiga belas': 13,
    'empat belas': 14, 'lima belas': 15, 'enam belas': 16, 'tujuh belas': 17,
    'delapan belas': 18, 'sembilan belas': 19
};

// Mapping untuk puluhan
const tensWords = {
    'dua puluh': 20, 'tiga puluh': 30, 'empat puluh': 40, 'lima puluh': 50,
    'enam puluh': 60, 'tujuh puluh': 70, 'delapan puluh': 80, 'sembilan puluh': 90
};

// Mapping untuk multiplier
const multipliers = {
    'ratus': 100,
    'ribu': 1000,
    'juta': 1000000,
    'miliar': 1000000000,
    'triliun': 1000000000000,
    'quadriun': 1000000000000000,
    'quintilun': 1000000000000000000,
    'septilun': 1000000000000000000000,
    'oktilun': 1000000000000000000000000,
    'nonilun': 1000000000000000000000000000,
    'desilun': 1000000000000000000000000000000,
};

function convertTextToNumber(text) {
    // Bersihkan input dan ubah ke lowercase
    text = text.toLowerCase().trim();
    
    // Handle kasus khusus
    if (text === 'seratus') return 100;
    if (text === 'seribu') return 1000;
    
    let result = 0;
    let current = 0;
    
    // Split text menjadi kata-kata
    const words = text.split(/\s+/);
    
    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        
        // Cek apakah kata adalah angka dasar
        if (numberWords.hasOwnProperty(word)) {
            current += numberWords[word];
        }
        // Cek untuk puluhan
        else if (word === 'puluh' && i > 0) {
            const prevWord = words[i-1];
            if (numberWords.hasOwnProperty(prevWord) && numberWords[prevWord] > 1 && numberWords[prevWord] <= 9) {
                current = current - numberWords[prevWord] + (numberWords[prevWord] * 10);
            }
        }
        // Cek untuk "belas"
        else if (word === 'belas' && i > 0) {
            const prevWord = words[i-1];
            if (numberWords.hasOwnProperty(prevWord)) {
                current = current - numberWords[prevWord] + (numberWords[prevWord] + 10);
            }
        }
        // Cek untuk multiplier
        else if (multipliers.hasOwnProperty(word)) {
            if (current === 0) current = 1; // untuk kasus "ratus", "ribu", dll tanpa angka di depan
            
            if (word === 'ratus') {
                current *= multipliers[word];
            } else {
                result += current * multipliers[word];
                current = 0;
            }
        }
        // Handle "se" prefix
        else if (word.startsWith('se') && word.length > 2) {
            const baseWord = word.substring(2);
            if (multipliers.hasOwnProperty(baseWord)) {
                result += multipliers[baseWord];
                current = 0;
            }
        }
    }
    
    result += current;
    return result;
}

function formatNumber(num) {
    // Format angka dengan pemisah ribuan menggunakan titik
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function convertAndDisplay() {
    const input = document.getElementById('textInput').value;
    const output = document.getElementById('numberOutput');
    
    if (!input.trim()) {
        output.value = '';
        return;
    }
    
    try {
        const number = convertTextToNumber(input);
        const formatted = formatNumber(number);
        output.value = formatted;
    } catch (error) {
        output.value = 'Format tidak valid';
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    const convertBtn = document.getElementById('convertBtn');
    const textInput = document.getElementById('textInput');
    
    convertBtn.addEventListener('click', convertAndDisplay);
    
    // Convert saat menekan Enter
    textInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            convertAndDisplay();
        }
    });
    
    // Convert secara real-time saat mengetik
    textInput.addEventListener('input', convertAndDisplay);
});
