const fs = require('fs');
let html = fs.readFileSync('c:/Users/CC4/Downloads/my_portfolio/index.html', 'utf8');

// Strip all AOS attributes
html = html.replace(/\sdata-aos="[^"]*"/g, '');
html = html.replace(/\sdata-aos-delay="[^"]*"/g, '');

// Also remove the AOS CSS and JS links from head/body
html = html.replace(/<link rel="stylesheet" href="https:\/\/unpkg\.com\/aos[^>]+>\s*/g, '');
html = html.replace(/<script src="https:\/\/unpkg\.com\/aos[^>]+><\/script>\s*/g, '');

fs.writeFileSync('c:/Users/CC4/Downloads/my_portfolio/index.html', html);
console.log('Removed all AOS references.');
