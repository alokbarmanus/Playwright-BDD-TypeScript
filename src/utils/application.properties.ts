const env = process.env.env || 'dev';

const urls: Record<string, string> = {
  dev: 'https://opensource-demo.orangehrmlive.com/web/index.php',
  sit: 'https://opensource-demo.orangehrmlive.com/web/index.php',
  uat: 'https://opensource-demo.orangehrmlive.com/web/index.php'
};

const appProps = {
  baseUrl: urls[env],
  timeout: 30000,
  browser: 'chromium'
};

export default appProps;
