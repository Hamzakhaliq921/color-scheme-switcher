// Select elements
const body = document.querySelector('body');
const canvas = document.querySelector('.canvas');
const buttons = document.querySelectorAll('.button');

// Default background
const defaultBg = 'linear-gradient(135deg, #212121, #424242)';
const defaultColor = '#ffffff';

// Function to change theme
function changeTheme(color) {
    let bg, textColor;
    switch (color) {
        case 'grey':
            bg = 'linear-gradient(135deg, #424242, #616161)';
            textColor = '#ffffff';
            break;
        case 'white':
            bg = 'linear-gradient(135deg, #f5f5f5, #ffffff)';
            textColor = '#333333';
            break;
        case 'blue':
            bg = 'linear-gradient(135deg, #0d47a1, #1976d2)';
            textColor = '#ffffff';
            break;
        case 'yellow':
            bg = 'linear-gradient(135deg, #f57f17, #ffeb3b)';
            textColor = '#333333';
            break;
        default:
            bg = defaultBg;
            textColor = defaultColor;
    }
    body.style.background = bg;
    body.style.color = textColor;
}

// Event listener using event delegation for efficiency
canvas.addEventListener('click', function(e) {
    if (e.target.classList.contains('button')) {
        const color = e.target.dataset.color;
        if (color) {
            changeTheme(color);
        } else if (e.target.id === 'reset') {
            changeTheme('default');
        }
        // Add a click animation
        e.target.style.animation = 'pulse 0.3s ease';
        setTimeout(() => {
            e.target.style.animation = '';
        }, 300);
    }
});


