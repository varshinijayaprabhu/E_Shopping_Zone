const fs = require('fs');
const pptxgen = require('pptxgenjs');

const svgContent = '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="100"><rect width="200" height="100" fill="#2563EB"/><text x="20" y="55" fill="#fff" font-size="20" font-family="Arial">Test Box</text></svg>';
fs.writeFileSync('test_box.svg', svgContent);

const pres = new pptxgen();
const slide = pres.addSlide();
try {
  slide.addImage({ path: 'test_box.svg', x: 1, y: 1, w: 3, h: 1.5 });
  pres.writeFile({ fileName: 'test_svg.pptx' })
    .then(() => console.log('SUCCESS: SVG embedded in PPTX!'))
    .catch(err => console.error('Write error:', err));
} catch (err) {
  console.error('Add image error:', err);
}
