function showSection(sectionId) {
    // Ascunde toate secțiunile
    const sections = document.querySelectorAll('.section');
    sections.forEach(s => s.classList.remove('active'));

    // Arată secțiunea dorită
    document.getElementById(sectionId).classList.add('active');

    // Schimbă butonul activ în meniu
    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(b => b.classList.remove('active'));
    
    // Folosim event.currentTarget pentru a marca butonul apăsat
    event.currentTarget.classList.add('active');
}