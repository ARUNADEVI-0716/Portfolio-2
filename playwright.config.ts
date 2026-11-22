import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir:"tests/e2e",workers:1,timeout:90_000,
  use:{
    baseURL:"http://127.0.0.1:3200",browserName:"chromium",headless:true
  },
  webServer:{
    command:"npm run build && npm run start -- --hostname 127.0.0.1 --port 3200",
    url:"http://127.0.0.1:3200",reuseExistingServer:false,timeout:120_000,
    env:{PORTFOLIO_E2E_BUILD:"1",OPENAI_API_KEY:"",BYTE_OPENAI_MODEL:"",NEXT_PUBLIC_SITE_URL:"",NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY:"test-web3forms-key"}
  }
});
