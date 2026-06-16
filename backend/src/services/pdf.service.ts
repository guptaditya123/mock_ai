import puppeteer from "puppeteer";
import fs from "fs";

export const generatePdf = async (data: any) => {
  const browser = await puppeteer.launch({
    headless: true,
  });

  const page = await browser.newPage();

  const questionsHtml = data.questions
    .map(
      (q: any, index: number) => `
      <div class="question">
        <p><strong>${index + 1}. ${q.question}</strong></p>

        <ul>
          ${q.options
            .map(
              (option: string, i: number) =>
                `<li>${String.fromCharCode(
                  65 + i
                )}. ${option}</li>`
            )
            .join("")}
        </ul>
      </div>
    `
    )
    .join("");

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body{
          font-family: Arial;
          padding:40px;
        }

        h1{
          text-align:center;
          margin-bottom:30px;
        }

        .question{
          margin-bottom:20px;
          page-break-inside: avoid;
        }

        ul{
          margin-top:8px;
        }

        li{
          margin-bottom:5px;
        }
      </style>
    </head>

    <body>
      <h1>${data.title}</h1>

      ${questionsHtml}
    </body>
    </html>
  `;

  await page.setContent(html, {
    waitUntil: "load",
  });

  const fileName = `mcq_${Date.now()}.pdf`;

  await page.pdf({
    path: fileName,
    format: "A4",
    printBackground: true,
    margin: {
      top: "20px",
      bottom: "20px",
      left: "20px",
      right: "20px",
    },
  });

  await browser.close();

  return fileName;
};