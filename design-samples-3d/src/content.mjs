// Every fact here comes from design-concepts/CONTENT.md. Samples share this copy; only layout differs.
export const mail='nataraajshanmugam08@gmail.com';
export const li='https://www.linkedin.com/in/nataraajshanmugam-sdet/';
export const gh='https://github.com/Nataraaj-Shanmugam';
export const tools=[
 {id:'testsnapper',name:'TestSnapper',kind:'Chrome extension',one:'Record a UI test once. Get step-by-step documentation with screenshots.',
  problem:'Test cases, UAT evidence and bug reports all need exact steps. Writing them by hand is slow, and screenshots can leak sensitive data.',
  pts:['No servers, no account, no analytics. Everything stays in your browser.','Passwords, card numbers and personal details are masked before saving.','Exports to Word, PDF, CSV, JSON or Markdown.'],
  cta:['Add to Chrome','https://chromewebstore.google.com/detail/testsnapper/bmfadpkojaocmadfomifleaghfnipala'],repo:gh+'/TestSnapper',
  img:'ts-review',alt:'TestSnapper review page listing recorded steps with Pass and Fail marks'},
 {id:'curlcraft',name:'cURLCraft Assured',kind:'Web app',one:'Paste a cURL command, edit the request visually, and get REST Assured and TestNG test code.',
  problem:'API testers already have the request. Turning it into a test class, request objects and a pom.xml is repetitive hand work.',
  pts:['Reads method, headers, parameters, JSON, XML and form bodies, auth and cookies.','Edit before generating, with undo and redo.','Writes a TestNG class, Lombok POJOs and a pom.xml for Java 8, 11, 17 or 21.'],
  cta:['Open the app','https://curlcraftassured.vercel.app'],repo:gh+'/cURL-to-Code-Convertor-FrontEnd',note:'The backend sleeps when idle, so the first request can take a few minutes.',
  img:'cc-editor',alt:'cURLCraft Assured request editor with headers, cookies and body sections'},
 {id:'splicetap',name:'SpliceTap',kind:'Chrome extension',one:'Mock, block, delay, redirect and rewrite any API call, right in your browser.',
  problem:'Work stalls when an endpoint is not built yet, an error will not reproduce, or the network is too fast to catch a loading state.',
  pts:['Six rule types, with no proxy and no backend changes.','Capture a real response and turn it into a mock.','Rules and logs stay on your device.'],
  cta:['Add to Chrome','https://chromewebstore.google.com/detail/splicetap/fmchagcoihkdmocbfjfijlenagahogdg'],repo:gh+'/SpliceTap',
  img:'st-popup',alt:'SpliceTap popup with six rules for mocking, delaying, blocking and redirecting API calls'}];
export const offers=[
 ['A testing tool your team is missing','I have taken two Chrome extensions and a web app from first commit to release. All three are free to try below.'],
 ['AI-assisted test engineering with Claude','Plugins, skills and agents that write test cases, build automation, repair broken tests and review pull requests.'],
 ['A test framework that stays stable','I have architected self-healing and BDD frameworks, and taken coverage from 40% to 95% on a platform with 5M+ users.']];
export const steps=[
 ['Start','I find what hurts and decide what to test first. I have built a QA function from scratch: strategy, hiring and tooling.'],
 ['Shape','I design the framework and build it out section by section, so each part carries weight before the next goes on.'],
 ['Stabilize','I load it with real work until it holds. On one platform, coverage went from 40% to 95% and regression time fell 61%.'],
 ['Hand over','Your team gets the guides, the test plan and the release steps. Then I move on to the next challenge.']];
export const jobs=[
 ['Writes test cases','From what the product should do to cases a tester can run.'],
 ['Builds the automation','Automated tests for web, mobile and API.'],
 ['Heals broken tests','Finds what changed and repairs the test.'],
 ['Reviews pull requests','Checks changes against the custom framework.']];
export const career=[
 ['2024 – now','Lead SDET','Kotak Mahindra Bank, Bengaluru','Building the QA function from scratch: strategy, hiring and tooling. Leads an 8-member team.'],
 ['2021 – 2024','Lead SDET','Share.Market by PhonePe, Bengaluru','Led 3 QA pods on a 5M+ user stock-trading platform. Coverage from 40% to 95%, regression time down 61%.'],
 ['2019 – 2021','Member of Technical Staff II','Verizon Data Services India, Chennai','Led a 4-engineer team that automated 1,124 end-to-end scenarios. Architected a Salesforce BDD framework.'],
 ['2015 – 2019','Software Associate, Programmer Analyst','Cognizant Technology Solutions, Chennai','Automated 2,184 end-to-end tests and maintained 4,700+ Selenium suites. Mentored 10+ engineers.']];
export const skills=[
 ['AI and agents','Claude plugins, skills and agents, Appium MCP, agent-browser'],
 ['Test automation','Java, Selenium, TestNG, Cucumber, REST Assured, Appium'],
 ['Tool building','Chrome extensions, React, TypeScript, Playwright, Vitest, Jest'],
 ['Delivery','Jenkins, GitHub Actions, Docker, AWS, Vercel']];
export const recs=[
 ['Nataraaj has a unique ability to break down complex concepts into clear, actionable thinking.','Praveen Krishnamoorthy','Engineering Manager, HighLevel'],
 ['His contributions are not limited to quality assurance; he plays a key role in project and people management.','Lakshminarayanan Ganesan','Lead SDET, Freshworks'],
 ['He played a pivotal role in our BDD framework, ensuring our regression and functional testing suites were both robust and scalable.','HariVenkata Lakshmi Kumar Mynampati','Manager, Verizon']];
