const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const puppeteer = require('puppeteer');
const packageJson = require('../package.json');

const buildDirectory = path.resolve(__dirname, '../build');
const indexPath = path.join(buildDirectory, 'index.html');
const basePath = new URL(packageJson.homepage).pathname.replace(/\/+$/, '');
const contentTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function sendFile(response, filePath) {
  response.writeHead(200, {
    'Content-Type': contentTypes[path.extname(filePath)] || 'application/octet-stream'
  });
  fs.createReadStream(filePath).pipe(response);
}

async function prerender() {
  if (!fs.existsSync(indexPath)) {
    throw new Error('Production build not found. Run `npm run build` first.');
  }

  const server = http.createServer((request, response) => {
    const requestPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const relativePath = requestPath === basePath
      ? '/'
      : requestPath.startsWith(`${basePath}/`)
        ? requestPath.slice(basePath.length)
        : requestPath;
    const resolvedPath = path.resolve(buildDirectory, `.${relativePath}`);
    const safePath = resolvedPath === buildDirectory || resolvedPath.startsWith(`${buildDirectory}${path.sep}`);

    if (!safePath) {
      response.writeHead(403).end();
      return;
    }

    if (fs.existsSync(resolvedPath) && fs.statSync(resolvedPath).isFile()) {
      sendFile(response, resolvedPath);
      return;
    }

    if (path.extname(relativePath)) {
      response.writeHead(404).end();
      return;
    }

    sendFile(response, indexPath);
  });

  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(`${error.message}\n${error.stack}`));

    const address = server.address();
    const response = await page.goto(`http://127.0.0.1:${address.port}${basePath}/`, {
      waitUntil: 'networkidle0'
    });
    await page.waitForSelector('#skills');

    if (!response || !response.ok() || pageErrors.length) {
      const details = pageErrors.join('\n');
      throw new Error(`Prerender failed${details ? `: ${details}` : ''}`);
    }

    const html = await page.content();
    if (!html.includes('Frontend Engineer')) {
      throw new Error('The rendered page is missing expected content.');
    }

    fs.writeFileSync(indexPath, html);
    console.log('Prerendered site content to build/index.html');
  } finally {
    if (browser) {
      await browser.close();
    }
    await new Promise((resolve) => server.close(resolve));
  }
}

prerender().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});