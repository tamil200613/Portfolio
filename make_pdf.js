import fs from 'fs';

const pdfContent = `%PDF-1.4
1 0 obj <</Type /Catalog /Pages 2 0 R>> endobj
2 0 obj <</Type /Pages /Kids [3 0 R] /Count 1>> endobj
3 0 obj <</Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources <</Font <</F1 5 0 R>>>> >> endobj
4 0 obj <</Length 350>> stream
BT
/F1 22 Tf
50 720 Td
(Tamilselvan A - Engineering Resume) Tj
0 -30 Td
/F1 12 Tf
(Computer Science & Engineering Student | Python Developer | AI/ML) Tj
0 -20 Td
(SRM Institute of Science and Technology, Ramapuram | CGPA: 8.01) Tj
0 -20 Td
(GitHub: https://github.com/tamil200613) Tj
0 -20 Td
(LinkedIn: https://www.linkedin.com/in/tamilselvan-a-636935331) Tj
0 -40 Td
(Note: Replace this file with your final updated Resume PDF in public/resume/Tamilselvan_A_Resume.pdf) Tj
ET
endstream
endobj
5 0 obj <</Type /Font /Subtype /Type1 /BaseFont /Helvetica>> endobj
xref
0 6
0000000000 65535 f 
0000000010 00000 n 
0000000060 00000 n 
0000000117 00000 n 
0000000247 00000 n 
0000000648 00000 n 
trailer <</Size 6 /Root 1 0 R>>
startxref
720
%%EOF`;

if (!fs.existsSync('public/resume')) {
  fs.mkdirSync('public/resume', { recursive: true });
}

fs.writeFileSync('public/resume/Tamilselvan_A_Resume.pdf', pdfContent);
console.log('Resume PDF generated successfully at public/resume/Tamilselvan_A_Resume.pdf');
