import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../../src/data/portfolio";
import { web3FormsEndpoint } from "../../src/lib/web3forms";

test.beforeEach(async({page})=>{
  await page.route(web3FormsEndpoint,route=>route.abort());
});

test.describe("reduced motion and project content",()=>{
  test.use({reducedMotion:"reduce"});
  test("studio controls, navigation, skills, experience, project cases, and résumé",async({page,request})=>{
    const errors:string[]=[];
    page.on("pageerror",error=>errors.push(error.message));
    await page.goto("/");
    await expect(page.getByRole("heading",{name:"Arunadevi M."})).toBeVisible();
    await page.getByRole("button",{name:"Chat with Byte"}).click();
    await expect(page.getByRole("heading",{name:"Hi, I’m Byte."})).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button",{name:"Chat with Byte"})).toBeFocused();
    await page.getByRole("button",{name:"Desk lamp",exact:true}).click();
    await expect(page.getByRole("button",{name:"Desk lamp",exact:true})).toHaveAttribute("aria-pressed","true");
    await page.getByRole("button",{name:"Chat with Byte"}).click();
    await page.getByRole("link",{name:"Open the AI toolbox"}).click();
    await page.getByRole("button",{name:"Ollama",exact:true}).click();
    await expect(page.locator(".skill-matches")).toContainText("Sovereign AI Workbench");
    await page.locator("summary").filter({hasText:"3Skill"}).click();
    await expect(page.getByText("Applied machine learning to business and data-driven problems.")).toBeVisible();
    await page.getByRole("button",{name:"Cybersecurity",exact:true}).click();
    await expect(page.locator(".project-row")).toHaveCount(1);
    await page.getByRole("link",{name:"Read case study"}).click();
    await expect(page.getByRole("heading",{name:"AI-Powered Adversarial Prompt Firewall"})).toBeVisible();
    await expect(page.getByRole("link",{name:"GitHub repository"})).toHaveAttribute("href",/ZeAi_Hackathon_Complete/);
    await page.getByRole("link",{name:/next project/i}).click();
    await expect(page.getByRole("heading",{name:"Nexus — Credit-Vision"})).toBeVisible();
    const pdf=await request.get("/resume/arunadevi-m.pdf");
    expect(pdf.ok()).toBeTruthy();
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
    expect(errors).toEqual([]);
  });

  test("all requested widths, mobile keyboard menu, and automated accessibility",async({page})=>{
    for(const width of [320,375,390,768,1024,1440,1920]){
      await page.setViewportSize({width,height:900});
      await page.goto("/");
      expect(await page.evaluate(()=>document.documentElement.scrollWidth),`width ${width}`).toBeLessThanOrEqual(width);
      await expect(page.getByRole("heading",{name:"Arunadevi M."})).toBeVisible();
    }
    await page.setViewportSize({width:390,height:850});
    await page.getByRole("button",{name:"Open navigation"}).click();
    await expect(page.getByRole("navigation",{name:"Main"})).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button",{name:"Open navigation"})).toBeFocused();
    const results=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
    expect(results.violations).toEqual([]);
  });

  test("contact validates and displays provider acceptance and failure",async({page})=>{
    await page.goto("/#contact");
    await page.getByRole("button",{name:"Send message"}).click();
    await expect(page.getByLabel("Full name")).toHaveAttribute("aria-invalid","true");
    await page.getByLabel("Full name").fill("Sample Visitor");
    await page.getByLabel("Email address").fill("visitor@example.org");
    await page.getByLabel("Subject",{exact:true}).fill("A project idea");
    await page.getByLabel("Message",{exact:true}).fill("A long enough sample message.");
    let honeypotCalls=0;
    await page.route(web3FormsEndpoint,route=>{honeypotCalls++;return route.abort();});
    await page.locator("#botcheck").evaluate((input:HTMLInputElement)=>input.click());
    await page.getByRole("button",{name:"Send message"}).click();
    await expect(page.getByRole("button",{name:"Send message"})).toBeEnabled();
    expect(honeypotCalls).toBe(0);
    await page.locator("#botcheck").evaluate((input:HTMLInputElement)=>input.click());
    const alert=page.locator("form").getByRole("alert");
    for (const [status,message] of [[403,"blocked submissions"],[429,"Too many submissions"],[200,"could not accept"]] as const){
      await page.route(web3FormsEndpoint,route=>route.fulfill({status,json:{success:false}}),{times:1});
      await page.getByRole("button",{name:"Send message"}).click();
      await expect(alert).toContainText(message);
      await expect(page.locator(".studio-celebration")).toHaveCount(0);
    }
    await page.getByRole("button",{name:"Send message"}).click();
    await expect(alert).toContainText("The connection failed");
    await expect(page.locator(".studio-celebration")).toHaveCount(0);
    await expect(page.getByLabel("Full name")).toHaveValue("Sample Visitor");
    let calls=0;
    await page.route(web3FormsEndpoint,async route=>{
      calls++;
      expect(route.request().method()).toBe("POST");
      expect(route.request().postDataJSON()).toMatchObject({access_key:"test-web3forms-key",email:"visitor@example.org"});
      await new Promise(resolve=>setTimeout(resolve,350));
      await route.fulfill({status:200,json:{success:true}});
    });
    await page.getByRole("button",{name:"Send message"}).click();
    await expect(page.getByRole("button",{name:"Sending…"})).toBeDisabled();
    await page.locator("form.postcard").evaluate((form:HTMLFormElement)=>form.requestSubmit());
    await expect(page.locator(".form-status")).toContainText("accepted for sending");
    await expect(page.locator(".studio-celebration")).toBeAttached();
    await expect(page.getByLabel("Full name")).toHaveValue("");
    expect(calls).toBe(1);
  });
});

test("the original illustration has only the greeting and light switch, and Byte supports follow-ups",async({page})=>{
  await page.setViewportSize({width:1440,height:950});
  await page.goto("/");
  const studio=page.locator(".studio-stage");
  await expect(studio.locator("img")).toHaveAttribute("src",/studio\.[a-f\d]+\.webp/);
  await expect(studio.locator("canvas")).toHaveCount(0);
  await expect(studio.getByRole("button")).toHaveCount(2);
  const lamp=studio.getByRole("button",{name:"Desk lamp"});
  const shade=studio.locator(".studio-lamp-shade");
  await expect(lamp).toHaveAttribute("aria-pressed","false");
  await expect(shade).toHaveCSS("opacity","1");
  await lamp.click();
  await expect(lamp).toHaveAttribute("aria-pressed","true");
  await expect(shade).toHaveCSS("opacity","0");
  await studio.screenshot({path:"docs/screenshots/studio-lamp-on.png"});
  await lamp.click();
  await expect(shade).toHaveCSS("opacity","1");
  await page.getByRole("button",{name:"Say hello",exact:true}).click();
  await expect(page.getByText("Hi! I’m Arunadevi. Welcome to my studio.")).toBeVisible();
  await expect(page.locator("#credentials")).toHaveCount(0);
  await page.getByRole("button",{name:"Chat with Byte"}).click();
  await expect(page.getByRole("heading",{name:"Hi, I’m Byte."})).toBeVisible();
  const input=page.getByRole("textbox",{name:"Ask Byte a question"});
  await input.fill("Tell me about Sovereign AI Workbench");
  await page.getByRole("button",{name:"Send question"}).click();
  await expect(page.getByRole("log")).toContainText("confidential industrial workflows");
  const suggestions=page.getByRole("group",{name:"Suggested questions"});
  await suggestions.getByRole("button",{name:"What technology does it use?"}).click();
  await expect(page.getByRole("log")).toContainText("ChromaDB");
  await expect(input).toBeFocused();
  await suggestions.getByRole("button",{name:"Tell me about her research."}).click();
  await expect(page.getByRole("log")).toContainText("Waste Overflow Prediction");
  await expect(suggestions.getByRole("button",{name:"How can I contact her?"})).toBeVisible();
  await page.locator(".byte-panel").screenshot({path:"docs/screenshots/byte-chat.png",animations:"disabled"});
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button",{name:"Chat with Byte"})).toBeFocused();
});

test.describe("touch controls",()=>{
  test.use({hasTouch:true});
  test("mobile uses the illustration and preserves the direct email link without a contact proxy",async({page,request})=>{
    await page.setViewportSize({width:390,height:850});
    await page.goto("/");
    await expect(page.locator(".studio-image")).toBeVisible();
    await page.getByRole("button",{name:"Desk lamp",exact:true}).tap();
    await expect(page.locator(".studio-stage")).toHaveAttribute("data-lamp","on");
    await page.getByRole("button",{name:"Say hello",exact:true}).tap();
    await expect(page.locator(".studio-greeting")).toBeVisible();
    await page.getByRole("button",{name:"Chat with Byte"}).click();
    await page.getByRole("group",{name:"Suggested questions"}).getByRole("button",{name:"Where does she study?"}).click();
    await expect(page.getByRole("log")).toContainText("Sri Venkateswara College");
    await page.getByRole("button",{name:"Close Byte",exact:true}).click();
    await expect(page.getByRole("button",{name:"Chat with Byte"})).toBeFocused();
    expect((await request.post("/api/contact")).status()).toBe(404);
    await expect(page.locator("#contact a[href^='mailto:']")).toBeAttached();
  });
});

test("capture desktop, mobile, studio and cases",async({page})=>{
  await page.addInitScript(()=>{
    const metrics={lcp:0,cls:0};
    Object.assign(window,{studioMetrics:metrics});
    new PerformanceObserver(list=>{metrics.lcp=list.getEntries().at(-1)?.startTime??metrics.lcp;}).observe({type:"largest-contentful-paint",buffered:true});
    new PerformanceObserver(list=>{
      for(const entry of list.getEntries() as (PerformanceEntry & {hadRecentInput:boolean;value:number})[]) {
        if(!entry.hadRecentInput) metrics.cls+=entry.value;
      }
    }).observe({type:"layout-shift",buffered:true});
  });
  await page.setViewportSize({width:1440,height:1000});
  await page.goto("/");
  await page.screenshot({path:"docs/screenshots/desktop-home.png",animations:"disabled"});
  console.log("Desktop lab sample",await page.evaluate(()=>Reflect.get(window,"studioMetrics")));
  await page.locator(".studio").screenshot({path:"docs/screenshots/studio.png"});
  for(const id of ["about","projects","contact"]) {
    const section=page.locator("#"+id);
    if (id==="projects") {
      const screenshots=section.locator(".project-screenshot img");
      await expect(screenshots).toHaveCount(projects.filter(project=>project.screenshots?.length).length);
      for (const screenshot of await screenshots.all()) {
        await screenshot.scrollIntoViewIfNeeded();
        await screenshot.evaluate((image:HTMLImageElement)=>image.decode());
      }
    }
    await section.screenshot({path:"docs/screenshots/"+id+".png",animations:"disabled",style:".header {visibility:hidden}"});
  }
  for (const project of projects) {
    await page.goto(`/projects/${project.slug}`);
    await expect(page.getByRole("heading",{name:project.title,exact:true})).toBeVisible();
    const cover=project.screenshots?.[0];
    if (cover) {
      const screenshot=page.getByRole("img",{name:cover.alt});
      await expect(screenshot).toBeVisible();
      expect(await screenshot.evaluate(async(image:HTMLImageElement)=>{await image.decode();return image.naturalWidth;})).toBe(cover.width);
      await expect(page.getByRole("link",{name:/Open full-size screenshot/})).toHaveAttribute("href",cover.src);
    } else {
      await expect(page.getByText("Conceptual architecture")).toBeVisible();
    }
    await page.screenshot({path:`docs/screenshots/case-${project.slug}.png`,fullPage:true,animations:"disabled"});
  }
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.setViewportSize({width:390,height:850});
  await page.goto("/");
  await page.screenshot({path:"docs/screenshots/mobile-home.png",animations:"disabled"});
  console.log("Mobile reduced-motion lab sample",await page.evaluate(()=>Reflect.get(window,"studioMetrics")));
  await page.locator(".studio").screenshot({path:"docs/screenshots/mobile-studio.png"});
});
