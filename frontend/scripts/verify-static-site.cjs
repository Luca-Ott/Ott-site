const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

// Validate the exported site, not the React source: catch missing article pages,
// incorrect canonicals and navigation that Google cannot follow before deploying.
const root = path.resolve(__dirname, '..');
const origin = 'https://www.ott4future.com';
const siteName = 'On Time Technology Ltd';
const sitemap = fs.readFileSync(path.join(root, 'dist/sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(new Set(urls).size, urls.length, 'Duplicate sitemap URLs');
const pages = new Map();
const links = new Map();
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');

const jobPages = [
  ['senior-ai-engineer', 'Senior AI Engineer', '2026-05-18', 'filled'],
  ['react-developer', 'React Developer', '2026-05-18', 'filled'],
  ['blockchain-engineer', 'Blockchain Engineer', '2026-05-18', 'filled'],
  ['freelance-sales-manager-europe', 'Freelance Sales Manager', '2026-10-22'],
];
const closedUrls = jobPages.filter(([, , , status]) => status === 'filled')
  .map(([slug]) => `${origin}/careers/${slug}`);
for (const url of closedUrls) assert.ok(!urls.includes(url), `Filled job still in sitemap: ${url}`);

// Keep checking the archived job pages even though they are no longer submitted to search engines.
for (const url of [...urls, ...closedUrls]) {
  const parsed = new URL(url);
  assert.equal(parsed.origin, origin, `Non-canonical sitemap host: ${url}`);
  const relative = parsed.pathname.slice(1);
  const file = [path.join(root, 'dist', `${relative}.html`), path.join(root, 'dist', relative, 'index.html')].find((candidate) => fs.existsSync(candidate));
  assert.ok(file, `Missing exported page (would return 404): ${url}`);
  const html = fs.readFileSync(file, 'utf8');
  assert.ok(!/<script\b[^>]*\bsrc=["'][^"']*(?:_vercel\/(?:insights|speed-insights)|vercel-scripts\.com)/i.test(html), `Optional measurement must not load before consent: ${url}`);
  const canonicals = [...html.matchAll(/<link\b[^>]*>/g)].map((m) => attrs(m[0])).filter((a) => a.rel === 'canonical');
  assert.deepEqual(canonicals.map((a) => a.href), [url], `Invalid canonical: ${url}`);
  assert.equal([...html.matchAll(/<title\b[^>]*>/g)].length, 1, `Invalid title count: ${url}`);
  const meta = [...html.matchAll(/<meta\b[^>]*>/g)].map((m) => attrs(m[0]));
  assert.equal(meta.filter((a) => a.name === 'description' && a.content).length, 1, `Missing/duplicate description: ${url}`);
  assert.deepEqual(meta.filter((a) => a.property === 'og:site_name').map((a) => a.content), [siteName], `Conflicting site name: ${url}`);
  assert.deepEqual(meta.filter((a) => a.name === 'application-name').map((a) => a.content), [siteName], `Conflicting application name: ${url}`);
  const robots = meta.filter((a) => a.name === 'robots');
  assert.equal(robots.length, 1, `Invalid robots count: ${url}`);
  assert.ok(!robots[0].content.includes('noindex'), `Sitemap includes a noindex page: ${url}`);
  pages.set(url, html);
  links.set(url, [...html.matchAll(/<a\b[^>]*>/g)].map((m) => attrs(m[0]).href).filter(Boolean).map((href) => new URL(href, url).href));
}

// Check the HTML Google receives, including the site-name signal that is
// separate from the blue title link. Valid markup expresses a preference;
// Google's selected search-result label cannot be guaranteed by this check.
const homeUrl = `${origin}/`;
// Check the links in the exported HTML, including the return path from each example.
const engineeringTopics = {
  'resources': [
    'eu-ai-act-compliance-for-irish-startups-in-2026-a-practical-engineering-playbook',
    'highrisk-ai-under-the-eu-ai-act-a-practical-conformity-blueprint-for-ireland',
    'a-7step-eu-ai-act-gap-analysis-methodology-for-existing-ai-products',
  ],
  'research-development': [
    'how-generative-ai-agents-are-rearchitecting-enterprise-software-in-2026',
    'from-lab-to-live-systems-industrialising-research-in-software-engineering',
    'zero-knowledge-identity-layers-rethinking-kyc-for-institutional-finance',
    'designing-software-that-ages-well-architectures-for-mission-critical-longevity',
    'cyber-resilience-vs-autonomous-attackers-redesigning-defence-for-ai-threats',
    'why-dublin-is-emerging-as-europes-most-strategic-hub-for-applied-ai',
    'ai-agents-as-cloud-conductors-orchestrating-multi-cloud-cost-intelligence',
  ],
  'nomorefakenews': [
    'beyond-fake-news-architecting-trust-infrastructure-for-the-posttruth-internet',
    'inside-an-ai-fake-news-detector-pipelines-graphs-and-human-oversight',
  ],
};
for (const [topic, slugs] of Object.entries(engineeringTopics)) {
  const hub = `${origin}/${topic}`;
  assert.equal((pages.get(hub)?.match(/<h1\b/g) || []).length, 1, `Expected one H1 on ${hub}`);
  for (const slug of slugs) {
    const post = `${origin}/blog/${slug}`;
    assert.equal((pages.get(post)?.match(/<h1\b/g) || []).length, 1, `Expected one H1 on ${post}`);
    assert.ok(pages.get(post).includes('IN PRACTICE'), `Missing example on ${post}`);
    assert.ok(links.get(hub).includes(post), `Missing guide link from ${hub} to ${post}`);
    assert.ok(links.get(post).includes(hub), `Missing topic link from ${post} to ${hub}`);
  }
}
console.log('Verified engineering guide headings, examples and reciprocal links.');

const home = pages.get(homeUrl);
assert.ok(home, 'Canonical homepage missing from sitemap');
const cookiePolicyUrl = `${origin}/cookie-policy`;
assert.ok(pages.has(cookiePolicyUrl), 'Cookie Policy missing from sitemap/export');
assert.ok(links.get(homeUrl).includes(cookiePolicyUrl), 'Cookie Policy must be reachable without JavaScript');
assert.ok(pages.get(cookiePolicyUrl).includes('ott.cookie-consent.v1'), 'Policy must document the actual preference storage');
const privacyPolicyUrl = `${origin}/privacy-policy`;
assert.ok(pages.has(privacyPolicyUrl), 'Privacy Policy missing from sitemap/export');
assert.ok(links.get(privacyPolicyUrl).includes('mailto:Info@ott4future.com'), 'Missing privacy contact');
const resetGuardPolicyUrl = `${origin}/resetguard-privacy-policy`;
assert.ok(pages.has(resetGuardPolicyUrl), 'ResetGuard app privacy policy missing from sitemap/export');
assert.ok(links.get(resetGuardPolicyUrl).includes('mailto:Info@ott4future.com'), 'Missing ResetGuard privacy contact');
for (const referringPage of [`${origin}/resetguard`, privacyPolicyUrl]) {
  assert.ok(links.get(referringPage).includes(resetGuardPolicyUrl), `Missing ResetGuard policy link on ${referringPage}`);
  assert.ok(links.get(resetGuardPolicyUrl).includes(referringPage), `Missing link back to ${referringPage}`);
}
for (const [url, html] of pages) {
  const menu = html.match(/<nav\b[^>]*aria-label="Privacy and cookies"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(menu?.includes('href="/privacy-policy"') && menu.includes('href="/cookie-policy"') && menu.includes('Cookie settings'), `Missing privacy navigation: ${url}`);
}
const homeSchemas = [...home.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
const websites = homeSchemas.filter((schema) => schema['@type'] === 'WebSite');
const organizations = homeSchemas.filter((schema) => schema['@type'] === 'Organization');
assert.equal(websites.length, 1, 'Homepage must contain exactly one WebSite identity');
assert.equal(organizations.length, 1, 'Homepage must contain exactly one Organization identity');
assert.equal(websites[0].name, siteName, 'Incorrect preferred Google site name');
assert.equal(websites[0].url, homeUrl, 'WebSite must identify the canonical homepage');
assert.equal(websites[0]['@id'], `${homeUrl}#website`, 'Incorrect WebSite identity URL');
assert.equal(organizations[0]['@id'], `${homeUrl}#organization`, 'Incorrect Organization identity URL');
assert.equal(organizations[0].name, siteName, 'Organization and site names must agree');
assert.equal(organizations[0].legalName, siteName, 'Incorrect organization legal name');
assert.equal(websites[0].publisher?.['@id'], organizations[0]['@id'], 'WebSite must reference the publisher identity');
assert.ok(home.match(/<title\b[^>]*>([^<]*)<\/title>/)?.[1].startsWith(siteName), 'Homepage title must identify the company');
const bodyText = home.match(/<body\b[^>]*>([\s\S]*?)<\/body>/)?.[1].replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
assert.ok(bodyText?.includes(siteName), 'Preferred site name missing from visible homepage text');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'dist/manifest.json'), 'utf8'));
assert.equal(manifest.name, siteName, 'Manifest and site names must agree');

const visited = new Set();
const queue = [`${origin}/`];
while (queue.length) {
  const url = queue.shift();
  if (visited.has(url)) continue;
  visited.add(url);
  for (const link of links.get(url) || []) if (pages.has(link) && !visited.has(link)) queue.push(link);
}
for (const url of urls) assert.ok(visited.has(url), `Page cannot be reached through HTML links: ${url}`);

const articles = JSON.parse(fs.readFileSync(path.join(root, 'public/blog/articles.json'), 'utf8'));
for (const summary of articles) {
  const url = `${origin}/blog/${summary.slug}`;
  assert.ok(pages.has(url), `Article missing from sitemap: ${url}`);
  const html = pages.get(url);
  const article = JSON.parse(fs.readFileSync(path.join(root, `public/blog/${summary.slug}.json`), 'utf8'));
  assert.ok(html.includes(escape(article.title)), `Missing rendered article title: ${url}`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `Missing/duplicate article H1: ${url}`);
  assert.ok(!html.includes('Loading article') && !html.includes('Article not found.'), `Article exported as loading/error: ${url}`);
  const visibleText = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  assert.ok(visibleText.split(/\s+/).length >= article.content.split(/\s+/).length * 0.8, `Article body missing from initial HTML: ${url}`);
  const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  assert.ok(schemas.some((s) => s['@type'] === 'Article' && s.headline === article.title), `Article metadata missing: ${url}`);
  assert.ok(links.get(`${origin}/blog`).includes(url), `Article not linked from blog: ${url}`);
}

for (const pathname of ['privacy-policy', 'resetguard-privacy-policy', 'cookie-policy', 'careers', 'special-projects', 'software-design', 'ai-act-compliance', 'blog']) {
  assert.equal([...pages.get(`${origin}/${pathname}`).matchAll(/<h1\b/g)].length, 1, `Missing/duplicate page H1: ${pathname}`);
}

// Google Jobs requires one posting on a dedicated, crawlable page. Check the
// exported HTML so a valid-looking React component cannot ship an empty route.
const readSchemas = (html) => [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
const careersUrl = `${origin}/careers`;
assert.ok(!readSchemas(pages.get(careersUrl)).some((schema) => schema['@type'] === 'JobPosting'), 'The careers listing must not contain individual JobPosting markup');
for (const [slug, title, datePosted, status] of jobPages) {
  const url = `${careersUrl}/${slug}`;
  const html = pages.get(url);
  assert.ok(html, `Job missing from sitemap/export: ${url}`);
  assert.ok(links.get(careersUrl).includes(url), `Job must be linked from careers: ${url}`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `Missing/duplicate job H1: ${url}`);
  const schemas = readSchemas(html);
  const postings = schemas.filter((schema) => schema['@type'] === 'JobPosting');
  if (status === 'filled') {
    assert.equal(postings.length, 0, `Filled jobs must not advertise openings: ${url}`);
    assert.ok(html.includes('Applications are closed.') && html.includes(title), `Missing closed notice: ${url}`);
    assert.ok(!html.includes('careers?role=' + slug), `Filled job still accepts applications: ${url}`);
    for (const page of [home, pages.get(careersUrl)]) {
      assert.ok(page.includes(title + ' — Hired. Applications closed.'), `Missing hired card: ${url}`);
    }
    continue;
  }
  assert.equal(postings.length, 1, `Each job page needs exactly one JobPosting: ${url}`);
  const job = postings[0];
  assert.equal(job.title, title, `Incorrect job title: ${url}`);
  assert.equal(job.url, url, `Job URL must be its canonical page: ${url}`);
  assert.equal(job.hiringOrganization?.name, siteName, `Incorrect hiring organization: ${url}`);
  assert.equal(job.datePosted, datePosted, `Preserve the original publication date, not the build date: ${url}`);
  assert.ok(!job.validThrough, `Do not invent an expiry date for an open-ended role: ${url}`);
  assert.equal(job.employmentType, 'CONTRACTOR', `Incorrect contract type: ${url}`);
  assert.equal(job.jobLocationType, 'TELECOMMUTE', `Missing remote-work metadata: ${url}`);
  assert.equal(job.jobLocation?.address?.addressCountry, 'IE', `Missing optional Dublin work location: ${url}`);
  const applicantCountries = job.applicantLocationRequirements;
  assert.ok(Array.isArray(applicantCountries) && applicantCountries.length > 0, `Remote job is missing eligible applicant countries: ${url}`);
  assert.ok(applicantCountries.every((country) => country['@type'] === 'Country' && typeof country.name === 'string' && country.name.length > 0), `Applicant locations must be named countries: ${url}`);
  const countryNames = applicantCountries.map((country) => country.name);
  assert.equal(new Set(countryNames).size, countryNames.length, `Duplicate applicant countries: ${url}`);
  for (const country of ['Ireland', 'United Kingdom', 'Italy', 'United States', 'India', 'Australia', 'Brazil', 'South Africa']) {
    assert.ok(countryNames.includes(country), `Worldwide eligibility must include ${country}: ${url}`);
  }
  assert.ok(!JSON.stringify(job.applicantLocationRequirements || []).includes('Worldwide'), `Worldwide is not a country: ${url}`);
  assert.ok(schemas.some((schema) => schema['@type'] === 'BreadcrumbList' && schema.itemListElement?.at(-1)?.item === url), `Missing job breadcrumbs: ${url}`);
  const visible = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '');
  assert.ok(visible.includes('worldwide'), `Worldwide applicant eligibility must also be visible: ${url}`);
  assert.ok(visible.includes(title), `Missing visible role: ${url}`);
  assert.ok(job.description.includes('<p>') && job.description.includes('<li>'), `Job description needs readable HTML paragraphs and requirements: ${url}`);
  const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
  const prose = [...job.description.matchAll(/<p>([\s\S]*?)<\/p>/g)].slice(0, 4).map((match) => decode(match[1]));
  const requirements = [...job.description.matchAll(/<li>([\s\S]*?)<\/li>/g)].map((match) => decode(match[1]));
  assert.ok(requirements.length > 0, `Missing job requirements: ${url}`);
  for (const text of [...prose, ...requirements]) assert.ok(visible.includes(escape(text)), `Structured job content missing from visible page: ${url}: ${text}`);
  assert.ok(links.get(url).some((href) => {
    const apply = new URL(href);
    return apply.origin === origin && apply.pathname === '/careers' && apply.searchParams.get('role') === slug && !apply.hash;
  }), `Missing role-specific application link: ${url}`);
  assert.ok(links.get(url).some((href) => href.startsWith('mailto:info@ott4future.com?')), `Missing direct email application: ${url}`);
}
const salesUrl = `${careersUrl}/freelance-sales-manager-europe`;
assert.ok(links.get(homeUrl).includes(salesUrl), 'Homepage must link directly to the featured sales role');
assert.ok(home.includes('Freelance Sales Manager') && home.includes('European'), 'Homepage must promote the European sales opening');
assert.ok(links.get(salesUrl).includes(origin + '/smarttrust'), 'Missing product link on sales role');
const salesSchema = readSchemas(pages.get(salesUrl)).find((schema) => schema['@type'] === 'JobPosting');
assert.ok(salesSchema.description.includes('SmartTrust Protocol') && salesSchema.description.includes('Europe'), 'Sales posting must identify product and territory');
assert.ok(!salesSchema.description.includes('Competitive day-rates'), 'Do not apply engineering compensation promises to the sales role');
// Verify crawlable links and the rendered examples in the exported HTML.
for (const [source, target] of [
  [
    "eu-ai-act-compliance-for-irish-startups-in-2026-a-practical-engineering-playbook",
    "why-dublin-is-emerging-as-europes-most-strategic-hub-for-applied-ai"
  ],
  [
    "zero-knowledge-identity-layers-rethinking-kyc-for-institutional-finance",
    "ai-agents-as-cloud-conductors-orchestrating-multi-cloud-cost-intelligence"
  ],
  [
    "a-7step-eu-ai-act-gap-analysis-methodology-for-existing-ai-products",
    "how-generative-ai-agents-are-rearchitecting-enterprise-software-in-2026"
  ],
  [
    "designing-software-that-ages-well-architectures-for-mission-critical-longevity",
    "from-lab-to-live-systems-industrialising-research-in-software-engineering"
  ]
]) {
  const url = origin + '/blog/' + target;
  assert.ok(links.get(origin + '/blog/' + source).includes(url), 'Missing reading link to ' + url);
  assert.ok(readSchemas(pages.get(url)).some(s => s['@type'] === 'Article' && s.dateModified >= '2026-12-19'), 'Missing article update for ' + url);
  assert.ok(links.get(url).some(href => /https:\/\/(www\.nist\.gov|focus\.finops\.org|aws\.amazon\.com|sre\.google)\//.test(href)), 'Missing technical reference on ' + url);
}
// Check the public HTML as well as the FAQ answers presented to search engines.
const actUrl = origin + '/ai-act-compliance';
const actHtml = pages.get(actUrl);
const actSchemas = readSchemas(actHtml);
const actFaq = actSchemas.find(s => s['@type'] === 'FAQPage');
const actGuide = actSchemas.find(s => s['@type'] === 'TechArticle');
assert.ok(links.get(actUrl).includes('https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng'));
assert.ok(actFaq?.mainEntity?.length && actGuide?.citation === 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng');
for (const date of ['2 December 2027', '2 August 2028']) {
  assert.ok(actGuide.description.includes(date));
  assert.ok(actFaq.mainEntity.some(q => q.acceptedAnswer.text.includes(date)));
  for (const url of [actUrl, ...articles.filter(a => a.slug.includes('ai-act')).map(a => origin + '/blog/' + a.slug)]) {
    const body = pages.get(url).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/g, '');
    assert.ok(body.includes(date), 'Missing high-risk date in ' + url);
    assert.doesNotMatch(body, /2026 Is a Hard Deadline|Full applicability.{0,10}all provisions in force/i);
  }
}
console.log(`Static site verified: ${urls.length} sitemap entries, ${articles.length} complete articles, ${jobPages.length} dedicated job pages, all reachable through HTML links; site identity: ${siteName}.`);
