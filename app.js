const jobsData = [
  { id: 1, title: 'Frontend Developer', company: 'TCS CodeHub', location: 'Bengaluru', salary: '₹8 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'IT Services', skills: ['React', 'JavaScript', 'CSS'], featured: true },
  { id: 2, title: 'Data Analyst', company: 'Analytica Labs', location: 'Hyderabad', salary: '₹7 LPA', type: 'Full-time', experience: '0-1 yrs', industry: 'Analytics', skills: ['SQL', 'Excel', 'Power BI'], featured: true },
  { id: 3, title: 'Sales Executive', company: 'GrowFast', location: 'Pune', salary: '₹5.5 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'Sales', skills: ['CRM', 'Negotiation', 'Lead Gen'], featured: false },
  { id: 4, title: 'Software Engineer Intern', company: 'Jio Platforms', location: 'Remote', salary: '₹25k/month', type: 'Internship', experience: '0-1 yrs', industry: 'Telecom', skills: ['Java', 'Spring', 'Git'], featured: true },
  { id: 5, title: 'UI/UX Designer', company: 'PixelCraft', location: 'Mumbai', salary: '₹9 LPA', type: 'Full-time', experience: '1-3 yrs', industry: 'Design', skills: ['Figma', 'UX', 'Wireframing'], featured: false },
  { id: 6, title: 'Operations Associate', company: 'SkillNest', location: 'Delhi', salary: '₹4.8 LPA', type: 'Part-time', experience: '0-2 yrs', industry: 'Operations', skills: ['Scheduling', 'Support', 'Excel'], featured: false },
  { id: 7, title: 'QA Tester', company: 'Cobalt Systems', location: 'Noida', salary: '₹6.2 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'IT Services', skills: ['Testing', 'Selenium', 'JIRA'], featured: false },
  { id: 8, title: 'Product Analyst', company: 'NexaStack', location: 'Remote', salary: '₹11 LPA', type: 'Remote', experience: '1-3 yrs', industry: 'Product', skills: ['Analytics', 'Research', 'SQL'], featured: true },
  { id: 9, title: 'Senior Backend Engineer', company: 'TCS CodeHub', location: 'Bengaluru', salary: '₹22 LPA', type: 'Full-time', experience: '3-6 yrs', industry: 'IT Services', skills: ['Java', 'Microservices', 'AWS'], featured: false },
  { id: 10, title: 'Senior Data Analyst', company: 'Analytica Labs', location: 'Hyderabad', salary: '₹15 LPA', type: 'Full-time', experience: '2-5 yrs', industry: 'Analytics', skills: ['SQL', 'Python', 'Tableau'], featured: false },
  { id: 11, title: 'Sales Manager', company: 'GrowFast', location: 'Pune', salary: '₹14 LPA', type: 'Full-time', experience: '3-6 yrs', industry: 'Sales', skills: ['Team Lead', 'CRM', 'Forecasting'], featured: false },
  { id: 12, title: 'Digital Marketing Executive', company: 'SkillNest', location: 'Delhi', salary: '₹4.5 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'Marketing', skills: ['SEO', 'Social Media', 'Analytics'], featured: false },
  { id: 13, title: 'Systems Engineer', company: 'Infosys', location: 'Bengaluru', salary: '₹3.6 LPA', type: 'Full-time', experience: '0-1 yrs', industry: 'IT Services', skills: ['Java', 'SQL', 'Problem Solving'], featured: false },
  { id: 14, title: 'Associate Software Engineer', company: 'Wipro', location: 'Hyderabad', salary: '₹3.5 LPA', type: 'Full-time', experience: '0-1 yrs', industry: 'IT Services', skills: ['Python', 'SQL', 'Testing'], featured: false },
  { id: 15, title: 'Graduate Engineer Trainee', company: 'HCLTech', location: 'Noida', salary: '₹4 LPA', type: 'Full-time', experience: '0-1 yrs', industry: 'IT Services', skills: ['C++', 'Networking', 'Linux'], featured: false },
  { id: 16, title: 'Programmer Analyst Trainee', company: 'Cognizant', location: 'Chennai', salary: '₹4 LPA', type: 'Full-time', experience: '0-1 yrs', industry: 'IT Services', skills: ['Java', 'SQL', 'Agile'], featured: false },
  { id: 17, title: 'Software Developer', company: 'Zoho', location: 'Chennai', salary: '₹6 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'Product', skills: ['Java', 'JavaScript', 'Data Structures'], featured: false },
  { id: 18, title: 'Software Development Engineer', company: 'Amazon India', location: 'Bengaluru', salary: '₹18 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'Product', skills: ['Data Structures', 'Java', 'AWS'], featured: false },
  { id: 19, title: 'Data Analyst Intern', company: 'Flipkart', location: 'Bengaluru', salary: '₹30k/month', type: 'Internship', experience: '0-1 yrs', industry: 'E-commerce', skills: ['SQL', 'Excel', 'Python'], featured: false },
  { id: 20, title: 'Customer Support Associate', company: 'Swiggy', location: 'Remote', salary: '₹3.8 LPA', type: 'Remote', experience: '0-1 yrs', industry: 'Operations', skills: ['Communication', 'CRM', 'Support'], featured: false },
  { id: 21, title: 'Business Development Associate', company: 'Zomato', location: 'Gurugram', salary: '₹5 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'Sales', skills: ['Negotiation', 'Lead Gen', 'Excel'], featured: false },
  { id: 22, title: 'Backend Developer', company: 'Razorpay', location: 'Bengaluru', salary: '₹16 LPA', type: 'Full-time', experience: '1-3 yrs', industry: 'Fintech', skills: ['Node.js', 'SQL', 'APIs'], featured: false },
  { id: 23, title: 'Android Developer', company: 'PhonePe', location: 'Bengaluru', salary: '₹14 LPA', type: 'Full-time', experience: '1-3 yrs', industry: 'Fintech', skills: ['Kotlin', 'Android', 'Git'], featured: false },
  { id: 24, title: 'Relationship Executive', company: 'HDFC Bank', location: 'Mumbai', salary: '₹4.2 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'Banking', skills: ['Sales', 'Communication', 'Banking'], featured: false },
  { id: 25, title: 'Customer Service Executive', company: 'ICICI Bank', location: 'Delhi', salary: '₹3.8 LPA', type: 'Full-time', experience: '0-1 yrs', industry: 'Banking', skills: ['Communication', 'Support', 'MS Office'], featured: false },
  { id: 26, title: 'Cloud Support Associate', company: 'Microsoft India', location: 'Hyderabad', salary: '₹10 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'Product', skills: ['Azure', 'Networking', 'Linux'], featured: false },
  { id: 27, title: 'Technology Analyst', company: 'Deloitte India', location: 'Hyderabad', salary: '₹7 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'Analytics', skills: ['SQL', 'Excel', 'Power BI'], featured: false },
  { id: 28, title: 'Digital Marketing Specialist', company: 'Paytm', location: 'Noida', salary: '₹6.5 LPA', type: 'Full-time', experience: '1-3 yrs', industry: 'Marketing', skills: ['SEO', 'Social Media', 'Analytics'], featured: false },
  { id: 29, title: 'UI Designer', company: 'Adobe India', location: 'Noida', salary: '₹12 LPA', type: 'Full-time', experience: '1-3 yrs', industry: 'Design', skills: ['Figma', 'UX', 'Prototyping'], featured: false },
  { id: 30, title: 'Graduate Engineer (Manufacturing)', company: 'Tata Motors', location: 'Pune', salary: '₹5 LPA', type: 'Full-time', experience: '0-1 yrs', industry: 'Automobile', skills: ['AutoCAD', 'Quality', 'Excel'], featured: false },
  { id: 31, title: 'QA Engineer', company: 'Capgemini India', location: 'Mumbai', salary: '₹5 LPA', type: 'Full-time', experience: '0-2 yrs', industry: 'IT Services', skills: ['Testing', 'Selenium', 'JIRA'], featured: false },
  { id: 32, title: 'Data Scientist', company: 'Tech Mahindra', location: 'Pune', salary: '₹12 LPA', type: 'Full-time', experience: '2-5 yrs', industry: 'Analytics', skills: ['Python', 'Machine Learning', 'SQL'], featured: false },
  { id: 33, title: 'Full Stack Developer', company: 'Freshworks', location: 'Chennai', salary: '₹12 LPA', type: 'Full-time', experience: '1-3 yrs', industry: 'Product', skills: ['React', 'Node.js', 'JavaScript'], featured: false }
];

/* Fresher = 0 years minimum (or an internship). Everything else counts as experienced. */
function jobLevel(job) {
  const minYears = parseInt(job.experience, 10) || 0;
  return job.type === 'Internship' || minYears === 0 ? 'fresher' : 'experienced';
}
function normalizeCity(value) {
  const city = String(value || '').trim().toLowerCase();
  return city === 'bangalore' ? 'bengaluru' : city;
}

const defaultCompanies = [
  { name: 'TCS CodeHub', industry: 'IT Services', location: 'Bengaluru', jobs: 42, description: 'Global IT and consulting services company with digital transformation projects' },
  { name: 'Analytica Labs', industry: 'Analytics', location: 'Hyderabad', jobs: 16, description: 'Data-driven decision platform delivering business intelligence products' },
  { name: 'Jio Platforms', industry: 'Telecom', location: 'Remote', jobs: 28, description: 'Digital services and telecom infrastructure empire across India' },
  { name: 'PixelCraft', industry: 'Design', location: 'Mumbai', jobs: 11, description: 'Award-winning design studio creating digital-first user experiences' },
  { name: 'SkillNest', industry: 'EdTech', location: 'Delhi', jobs: 9, description: 'Upskilling platform helping learners and enterprises build future-ready teams' },
  { name: 'Cobalt Systems', industry: 'IT Services', location: 'Noida', jobs: 19, description: 'Automation and enterprise software solutions company for large-scale businesses' },
  { name: 'Infosys', industry: 'IT Services', location: 'Bengaluru', jobs: 38, description: 'Global IT services and consulting company that hires large batches of freshers every year', applyUrl: 'https://www.infosys.com/careers/' },
  { name: 'Wipro', industry: 'IT Services', location: 'Bengaluru', jobs: 34, description: 'IT, consulting and business process services company with campus and off-campus hiring', applyUrl: 'https://careers.wipro.com/' },
  { name: 'HCLTech', industry: 'IT Services', location: 'Noida', jobs: 30, description: 'Engineering and technology services company working with clients across the world', applyUrl: 'https://www.hcltech.com/careers' },
  { name: 'Tech Mahindra', industry: 'IT Services', location: 'Pune', jobs: 27, description: 'Digital transformation, telecom and enterprise IT services provider', applyUrl: 'https://careers.techmahindra.com/' },
  { name: 'Cognizant', industry: 'IT Services', location: 'Chennai', jobs: 33, description: 'Technology services company with large teams in software, data and cloud', applyUrl: 'https://careers.cognizant.com/' },
  { name: 'Capgemini India', industry: 'IT Services', location: 'Mumbai', jobs: 29, description: 'Consulting, technology and engineering services with a big India delivery base', applyUrl: 'https://www.capgemini.com/in-en/careers/' },
  { name: 'LTIMindtree', industry: 'IT Services', location: 'Mumbai', jobs: 22, description: 'Technology consulting and digital solutions company serving global enterprises', applyUrl: 'https://www.ltimindtree.com/careers/' },
  { name: 'Accenture India', industry: 'IT Services', location: 'Bengaluru', jobs: 36, description: 'Professional services company covering strategy, technology and operations', applyUrl: 'https://www.accenture.com/in-en/careers' },
  { name: 'Mphasis', industry: 'IT Services', location: 'Bengaluru', jobs: 15, description: 'Applied technology and cloud services company for banking and insurance clients', applyUrl: 'https://careers.mphasis.com/' },
  { name: 'Zoho', industry: 'Product', location: 'Chennai', jobs: 18, description: 'Software product company known for its business apps and in-house engineering culture', applyUrl: 'https://www.zoho.com/careers/' },
  { name: 'Microsoft India', industry: 'Product', location: 'Hyderabad', jobs: 20, description: 'Software, cloud and AI company with a major development centre in India', applyUrl: 'https://careers.microsoft.com/' },
  { name: 'Google India', industry: 'Product', location: 'Bengaluru', jobs: 14, description: 'Technology company building search, cloud, Android and AI products', applyUrl: 'https://careers.google.com/' },
  { name: 'Amazon India', industry: 'E-commerce', location: 'Bengaluru', jobs: 40, description: 'E-commerce, cloud and logistics company hiring across tech, operations and support', applyUrl: 'https://www.amazon.jobs/en/' },
  { name: 'Adobe India', industry: 'Product', location: 'Noida', jobs: 12, description: 'Creative and document software company with design and engineering teams in India', applyUrl: 'https://careers.adobe.com/' },
  { name: 'Oracle India', industry: 'Product', location: 'Hyderabad', jobs: 17, description: 'Database, cloud and enterprise applications company', applyUrl: 'https://careers.oracle.com/' },
  { name: 'Freshworks', industry: 'Product', location: 'Chennai', jobs: 10, description: 'SaaS company building customer support and IT service software', applyUrl: 'https://www.freshworks.com/company/careers/' },
  { name: 'Flipkart', industry: 'E-commerce', location: 'Bengaluru', jobs: 31, description: 'One of the largest Indian e-commerce marketplaces, hiring in tech, supply chain and category', applyUrl: 'https://www.flipkartcareers.com/' },
  { name: 'Swiggy', industry: 'E-commerce', location: 'Bengaluru', jobs: 21, description: 'Food and quick-commerce delivery platform with strong operations and tech teams', applyUrl: 'https://careers.swiggy.com/' },
  { name: 'Zomato', industry: 'E-commerce', location: 'Gurugram', jobs: 19, description: 'Food delivery and restaurant discovery platform', applyUrl: 'https://www.zomato.com/careers' },
  { name: 'Paytm', industry: 'Fintech', location: 'Noida', jobs: 16, description: 'Digital payments and financial services company', applyUrl: 'https://paytm.com/careers' },
  { name: 'PhonePe', industry: 'Fintech', location: 'Bengaluru', jobs: 18, description: 'UPI payments and financial services app used across India', applyUrl: 'https://www.phonepe.com/careers/' },
  { name: 'Razorpay', industry: 'Fintech', location: 'Bengaluru', jobs: 13, description: 'Payments and banking software for online businesses', applyUrl: 'https://razorpay.com/jobs/' },
  { name: 'Meesho', industry: 'E-commerce', location: 'Bengaluru', jobs: 14, description: 'Social commerce platform that helps small sellers reach customers', applyUrl: 'https://careers.meesho.com/' },
  { name: 'HDFC Bank', industry: 'Banking', location: 'Mumbai', jobs: 45, description: 'Large private-sector bank with frequent hiring in sales, service and operations', applyUrl: 'https://www.hdfcbank.com/personal/about-us/careers' },
  { name: 'ICICI Bank', industry: 'Banking', location: 'Mumbai', jobs: 42, description: 'Private-sector bank with roles in retail banking, operations and technology', applyUrl: 'https://www.icicicareers.com/' },
  { name: 'Axis Bank', industry: 'Banking', location: 'Mumbai', jobs: 35, description: 'Private-sector bank hiring for branch banking, credit and digital teams', applyUrl: 'https://www.axisbank.com/careers' },
  { name: 'Tata Motors', industry: 'Automobile', location: 'Pune', jobs: 24, description: 'Automobile manufacturer with engineering, quality and supply chain roles', applyUrl: 'https://www.tatamotors.com/careers/' },
  { name: 'Reliance Retail', industry: 'Retail', location: 'Mumbai', jobs: 50, description: 'India\'s largest retailer, hiring for store operations, supply chain and merchandising', applyUrl: 'https://www.ril.com/careers' },
  { name: 'Deloitte India', industry: 'Consulting', location: 'Hyderabad', jobs: 26, description: 'Audit, consulting, tax and advisory firm with analyst and technology roles', applyUrl: 'https://apply.deloitte.com/careers' },
  { name: 'Airtel', industry: 'Telecom', location: 'Gurugram', jobs: 23, description: 'Telecom operator with network, sales and digital product teams', applyUrl: 'https://www.airtel.in/careers/' },
  { name: 'Larsen & Toubro', industry: 'Engineering', location: 'Mumbai', jobs: 48, description: 'Engineering, construction and technology conglomerate with graduate engineer trainee programmes', applyUrl: 'https://www.larsentoubro.com/corporate/careers/' },
  { name: 'Mahindra & Mahindra', industry: 'Automobile', location: 'Mumbai', jobs: 30, description: 'Automobile and farm equipment maker with engineering, manufacturing and sales roles', applyUrl: 'https://www.mahindra.com/careers' },
  { name: 'Maruti Suzuki', industry: 'Automobile', location: 'Gurugram', jobs: 26, description: 'India\'s largest car manufacturer, hiring across production, quality and sales', applyUrl: 'https://www.marutisuzuki.com/corporate/careers' },
  { name: 'Hindustan Unilever', industry: 'FMCG', location: 'Mumbai', jobs: 20, description: 'Consumer goods company with management trainee, supply chain and marketing roles', applyUrl: 'https://www.hul.co.in/careers/' },
  { name: 'ITC Limited', industry: 'FMCG', location: 'Kolkata', jobs: 18, description: 'Diversified FMCG, hotels and agri business group with management and technical roles', applyUrl: 'https://www.itcportal.com/careers/' },
  { name: 'Kotak Mahindra Bank', industry: 'Banking', location: 'Mumbai', jobs: 33, description: 'Private-sector bank hiring for retail banking, credit, operations and technology', applyUrl: 'https://www.kotak.com/en/about-us/careers.html' },
  { name: 'State Bank of India', industry: 'Banking', location: 'Mumbai', jobs: 60, description: 'India\'s largest public-sector bank with clerk, officer and specialist recruitment', applyUrl: 'https://sbi.co.in/web/careers' },
  { name: 'Bajaj Finserv', industry: 'Fintech', location: 'Pune', jobs: 22, description: 'Financial services group covering lending, insurance and wealth with sales and tech roles', applyUrl: 'https://www.bajajfinserv.in/careers' },
  { name: 'Ola Electric', industry: 'Automobile', location: 'Bengaluru', jobs: 15, description: 'Electric vehicle maker hiring in engineering, manufacturing and software', applyUrl: 'https://www.olaelectric.com/careers' },
  { name: 'Myntra', industry: 'E-commerce', location: 'Bengaluru', jobs: 17, description: 'Fashion e-commerce platform with tech, category and supply chain teams', applyUrl: 'https://careers.myntra.com/' },
  { name: 'Nykaa', industry: 'E-commerce', location: 'Mumbai', jobs: 13, description: 'Beauty and fashion retailer hiring in tech, marketing and operations', applyUrl: 'https://www.nykaa.com/careers' },
  { name: 'Zerodha', industry: 'Fintech', location: 'Bengaluru', jobs: 6, description: 'Stock broking platform known for its lean engineering and product teams', applyUrl: 'https://zerodha.com/careers' },
  { name: 'CRED', industry: 'Fintech', location: 'Bengaluru', jobs: 11, description: 'Credit card payments and rewards app with product, design and engineering roles', applyUrl: 'https://careers.cred.club/' },
  { name: 'Unacademy', industry: 'EdTech', location: 'Bengaluru', jobs: 12, description: 'Online learning platform hiring educators, product and operations talent', applyUrl: 'https://unacademy.com/careers' },
  { name: 'IBM India', industry: 'IT Services', location: 'Bengaluru', jobs: 25, description: 'Technology and consulting company with software, cloud and AI teams in India', applyUrl: 'https://www.ibm.com/in-en/employment/' },
  { name: 'Dell Technologies India', industry: 'IT Services', location: 'Bengaluru', jobs: 19, description: 'Hardware, software and services company with engineering and support centres in India', applyUrl: 'https://jobs.dell.com/' },
  { name: 'Intel India', industry: 'Product', location: 'Bengaluru', jobs: 14, description: 'Semiconductor and computing company with chip design and software teams', applyUrl: 'https://jobs.intel.com/' },
  { name: 'Cisco India', industry: 'Product', location: 'Bengaluru', jobs: 16, description: 'Networking and security company hiring software, support and sales engineers', applyUrl: 'https://jobs.cisco.com/' },
  { name: 'SAP Labs India', industry: 'Product', location: 'Bengaluru', jobs: 15, description: 'Enterprise software company with a large development centre in India', applyUrl: 'https://jobs.sap.com/' },
  { name: 'Salesforce India', industry: 'Product', location: 'Hyderabad', jobs: 13, description: 'Cloud CRM company hiring across engineering, support and sales', applyUrl: 'https://careers.salesforce.com/' }
];

const companyStorageKey = 'apnaCompanies';
const usersStorageKey = 'apnaUsers';
const companySeedVersionKey = 'apnaCompaniesSeedVersion';
const companySeedVersion = '3';

function getSitePath(path) {
  const inPortalFolder = /\/(admin|user)\//i.test(window.location.pathname);
  return new URL(`${inPortalFolder ? '../' : ''}${path}`, window.location.href).href;
}

function getValidApplyUrl(value) {
  if (!value) return '';
  try {
    const url = new URL(value);
    return (url.protocol === 'http:' || url.protocol === 'https:') && url.hostname ? url.href : '';
  } catch (error) {
    return '';
  }
}

function seedStorageData() {
  if (!localStorage.getItem(companyStorageKey)) {
    localStorage.setItem(companyStorageKey, JSON.stringify(defaultCompanies));
  } else if (localStorage.getItem(companySeedVersionKey) !== companySeedVersion) {
    /* Existing visitors already have the old 6 companies saved. Add the new ones without touching admin edits. */
    try {
      const saved = JSON.parse(localStorage.getItem(companyStorageKey) || '[]');
      const list = Array.isArray(saved) ? saved : [];
      const names = new Set(list.map(item => String(item.name || '').trim().toLowerCase()));
      defaultCompanies.forEach(item => { if (!names.has(item.name.toLowerCase())) list.push({ ...item }); });
      list.forEach(saved => { if (!saved.applyUrl) { const def = defaultCompanies.find(item => item.name.toLowerCase() === String(saved.name || '').trim().toLowerCase()); if (def && def.applyUrl) saved.applyUrl = def.applyUrl; } });
      localStorage.setItem(companyStorageKey, JSON.stringify(list));
    } catch (error) {
      localStorage.setItem(companyStorageKey, JSON.stringify(defaultCompanies));
    }
  }
  localStorage.setItem(companySeedVersionKey, companySeedVersion);

  if (!localStorage.getItem(usersStorageKey)) {
    const demoUsers = [
      { name: 'Admin User', email: 'admin@apnajobdekho.com', phone: '9229832623', password: 'admin123', role: 'admin' },
      { name: 'Demo User', email: 'user@apnajobdekho.com', phone: '9229832623', password: 'user123', role: 'user' }
    ];
    localStorage.setItem(usersStorageKey, JSON.stringify(demoUsers));
  } else {
    /* Browsers that saved the demo accounts earlier get their mobile numbers added once, so mobile login works. */
    try {
      const saved = JSON.parse(localStorage.getItem(usersStorageKey) || '[]');
      const demoPhones = { 'admin@apnajobdekho.com': '9229832623', 'user@apnajobdekho.com': '9229832623' };
      let changed = false;
      (Array.isArray(saved) ? saved : []).forEach(user => {
        const phone = demoPhones[String(user.email || '').toLowerCase()];
        if (phone && !user.phone) { user.phone = phone; changed = true; }
      });
      if (changed) localStorage.setItem(usersStorageKey, JSON.stringify(saved));
    } catch (error) { /* leave stored users untouched */ }
  }
}

function getCompanies() {
  try {
    const stored = JSON.parse(localStorage.getItem(companyStorageKey) || '[]');
    const companies = Array.isArray(stored) ? stored : [...defaultCompanies];
    return companies.map((company, index) => ({
      id: company.id || `company-${index + 1}-${String(company.name || 'record').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      name: String(company.name || ''),
      industry: String(company.industry || ''),
      location: String(company.location || ''),
      jobs: Number(company.jobs) || 0,
      description: String(company.description || ''),
      applyUrl: getValidApplyUrl(company.applyUrl || ''),
      createdAt: company.createdAt || null,
      updatedAt: company.updatedAt || company.createdAt || null
    }));
  } catch (error) {
    console.error('Unable to read saved companies', error);
    return [...defaultCompanies];
  }
}

function saveCompanies(companies) {
  const normalizedCompanies = companies.map((company, index) => ({
    id: company.id || `company-${index + 1}-${String(company.name || 'record').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    name: String(company.name || '').trim(),
    industry: String(company.industry || '').trim(),
    location: String(company.location || '').trim(),
    jobs: Number(company.jobs) || 0,
    description: String(company.description || '').trim(),
    applyUrl: getValidApplyUrl(String(company.applyUrl || '').trim()),
    createdAt: company.createdAt || new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }));
  localStorage.setItem(companyStorageKey, JSON.stringify(normalizedCompanies));
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(usersStorageKey) || '[]');
  } catch (error) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(usersStorageKey, JSON.stringify(users));
}

function getLoggedUser() {
  try {
    return JSON.parse(localStorage.getItem(storageKeys.userSession) || 'null');
  } catch (error) {
    return null;
  }
}

const plansData = [
  { name: 'Free', price: 0, companies: 25, interview: false, description: 'Ideal for basic job discovery and profile exploration' },
  { name: 'Basic', price: 49, companies: 100, interview: false, description: 'Unlock a broader company access experience for entry-level jobs', featured: false },
  { name: 'Premium', price: 111, companies: 200, interview: true, description: 'Complete support for job, resume, and interview preparation journey', featured: true }
];

/* Plan helpers. Interview Prep is a Premium-only feature (admins can open it to manage the portal). */
function getCurrentPlan() {
  const saved = localStorage.getItem('selectedPlan');
  return plansData.some(plan => plan.name === saved) ? saved : 'Free';
}
function planIncludesInterview(planName) {
  const plan = plansData.find(item => item.name === planName);
  return !!(plan && plan.interview);
}
function canUseInterviewPrep() {
  const session = getLoggedUser();
  return !!session && (session.role === 'admin' || planIncludesInterview(getCurrentPlan()));
}

const questionBank = [
  { category: 'HR', question: 'Tell me about yourself and your career goals', difficulty: 'Easy' },
  { category: 'HR', question: 'How do you handle a situation where you miss a deadline?', difficulty: 'Medium' },
  { category: 'HR', question: 'Why should we hire you for this role?', difficulty: 'Medium' },
  { category: 'HR', question: 'What are your strengths and weaknesses?', difficulty: 'Easy' },
  { category: 'HR', question: 'Where do you see yourself in five years?', difficulty: 'Easy' },
  { category: 'HR', question: 'Why do you want to work with our company?', difficulty: 'Easy' },
  { category: 'Technical', question: 'What is the difference between array.map() and forEach() in JavaScript?', difficulty: 'Medium' },
  { category: 'Technical', question: 'Explain the difference between SQL JOIN types and when to use each', difficulty: 'Hard' },
  { category: 'Technical', question: 'What is the difference between a process and a thread?', difficulty: 'Medium' },
  { category: 'Technical', question: 'Explain REST APIs and the common HTTP methods', difficulty: 'Easy' },
  { category: 'Technical', question: 'What is normalization in a database, and why is it used?', difficulty: 'Medium' },
  { category: 'Technical', question: 'What happens when you type a URL in the browser and press Enter?', difficulty: 'Hard' },
  { category: 'Programming', question: 'Write a program to reverse a string without using built-in reverse()', difficulty: 'Medium' },
  { category: 'Programming', question: 'Write a program to check whether a number is prime', difficulty: 'Easy' },
  { category: 'Programming', question: 'Write a program to find the second largest number in an array', difficulty: 'Medium' },
  { category: 'Programming', question: 'Write a program to check if a string is a palindrome', difficulty: 'Easy' },
  { category: 'Programming', question: 'Write a program to print the Fibonacci series up to n terms', difficulty: 'Easy' },
  { category: 'Fresher', question: 'Describe a time you worked in a team and solved a challenge together', difficulty: 'Easy' },
  { category: 'Fresher', question: 'Tell me about your final-year project and what you learned from it', difficulty: 'Easy' },
  { category: 'Fresher', question: 'What skill have you learned recently on your own, and how?', difficulty: 'Easy' },
  { category: 'Fresher', question: 'Why are you choosing this field as a fresher?', difficulty: 'Easy' },
  { category: 'Fresher', question: 'How do you plan to learn on the job if you do not know something?', difficulty: 'Medium' },
  { category: 'Subject', topic: 'DBMS', question: 'What is a primary key, and how is it different from a foreign key?', difficulty: 'Easy' },
  { category: 'Subject', topic: 'DBMS', question: 'Explain ACID properties of a transaction', difficulty: 'Medium' },
  { category: 'Subject', topic: 'DBMS', question: 'What is the difference between DELETE, TRUNCATE and DROP?', difficulty: 'Medium' },
  { category: 'Subject', topic: 'Operating System', question: 'What is deadlock, and what are the four conditions needed for it?', difficulty: 'Medium' },
  { category: 'Subject', topic: 'Operating System', question: 'Explain the difference between paging and segmentation', difficulty: 'Hard' },
  { category: 'Subject', topic: 'Operating System', question: 'What is the difference between FCFS, SJF and Round Robin scheduling?', difficulty: 'Medium' },
  { category: 'Subject', topic: 'Computer Networks', question: 'What is the difference between TCP and UDP?', difficulty: 'Easy' },
  { category: 'Subject', topic: 'Computer Networks', question: 'Explain the layers of the OSI model in brief', difficulty: 'Medium' },
  { category: 'Subject', topic: 'Computer Networks', question: 'What is the difference between an IP address and a MAC address?', difficulty: 'Easy' },
  { category: 'Subject', topic: 'Data Structures', question: 'What is the difference between a stack and a queue?', difficulty: 'Easy' },
  { category: 'Subject', topic: 'Data Structures', question: 'Compare array and linked list. When would you use each?', difficulty: 'Medium' },
  { category: 'Subject', topic: 'Data Structures', question: 'Explain how binary search works and its time complexity', difficulty: 'Medium' },
  { category: 'Subject', topic: 'OOP', question: 'Explain the four pillars of object-oriented programming', difficulty: 'Easy' },
  { category: 'Subject', topic: 'OOP', question: 'What is the difference between method overloading and overriding?', difficulty: 'Medium' },
  { category: 'Subject', topic: 'OOP', question: 'What is the difference between an abstract class and an interface?', difficulty: 'Medium' },
  { category: 'Subject', topic: 'Web Development', question: 'What is the difference between HTML, CSS and JavaScript?', difficulty: 'Easy' },
  { category: 'Subject', topic: 'Web Development', question: 'Explain the CSS box model', difficulty: 'Easy' },
  { category: 'Subject', topic: 'Web Development', question: 'What is the difference between localStorage and sessionStorage?', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Computer Science / IT', question: 'Why did you choose Computer Science / IT as your branch?', difficulty: 'Easy' },
  { category: 'Branch', topic: 'Computer Science / IT', question: 'Explain the software development life cycle (SDLC)', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Computer Science / IT', question: 'What is the difference between a compiler and an interpreter?', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Computer Science / IT', question: 'Which programming language are you strongest in, and why?', difficulty: 'Easy' },
  { category: 'Branch', topic: 'Electrical', question: 'State Ohm\'s law and explain where it is used', difficulty: 'Easy' },
  { category: 'Branch', topic: 'Electrical', question: 'What is the difference between AC and DC?', difficulty: 'Easy' },
  { category: 'Branch', topic: 'Electrical', question: 'Explain the working principle of a transformer', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Electrical', question: 'What is the purpose of earthing in an electrical system?', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Mechanical', question: 'Explain the four-stroke cycle of an IC engine', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Mechanical', question: 'What is the difference between stress and strain?', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Mechanical', question: 'What is the difference between welding, brazing and soldering?', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Mechanical', question: 'Explain the first law of thermodynamics', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Civil', question: 'What are the main ingredients of concrete, and what does the water-cement ratio mean?', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Civil', question: 'What is the difference between a beam and a column?', difficulty: 'Easy' },
  { category: 'Branch', topic: 'Civil', question: 'Explain what a site survey is and why it is needed', difficulty: 'Easy' },
  { category: 'Branch', topic: 'Civil', question: 'What is the difference between RCC and PCC?', difficulty: 'Medium' },
  { category: 'Branch', topic: 'Electronics', question: 'What is the difference between a diode and a transistor?', difficulty: 'Easy' },
  { category: 'Branch', topic: 'Electronics', question: 'Explain how an operational amplifier (op-amp) works', difficulty: 'Hard' },
  { category: 'Branch', topic: 'Electronics', question: 'What is the difference between analog and digital signals?', difficulty: 'Easy' },
  { category: 'Branch', topic: 'Electronics', question: 'What is the difference between a microprocessor and a microcontroller?', difficulty: 'Medium' }
];

const storageKeys = {
  savedJobs: 'apnaSavedJobs',
  userSession: 'apnaUserSession',
  resume: 'apnaResumeDraft'
};

const savedJobs = JSON.parse(localStorage.getItem(storageKeys.savedJobs) || '[]');

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

const companyLogoConfig = {
  'tcs codehub': { icon: 'fa-solid fa-code', variant: 'technology', image: 'https://cdn.simpleicons.org/tcs' },
  'analytica labs': { icon: 'fa-solid fa-chart-line', variant: 'analytics' },
  'growfast': { icon: 'fa-solid fa-arrow-trend-up', variant: 'growth' },
  'jio platforms': { icon: 'fa-solid fa-tower-broadcast', variant: 'telecom', image: 'https://cdn.simpleicons.org/jio' },
  'pixelcraft': { icon: 'fa-solid fa-shapes', variant: 'design' },
  'skillnest': { icon: 'fa-solid fa-graduation-cap', variant: 'learning' },
  'cobalt systems': { icon: 'fa-solid fa-microchip', variant: 'technology' },
  'nexastack': { icon: 'fa-solid fa-layer-group', variant: 'technology' }
};

function renderCompanyLogo(name, industry = '') {
  const companyKey = String(name || '').trim().toLowerCase();
  const industryIcons = [
    ['bank', 'fa-solid fa-building-columns'], ['fintech', 'fa-solid fa-wallet'], ['e-commerce', 'fa-solid fa-cart-shopping'],
    ['retail', 'fa-solid fa-store'], ['automobile', 'fa-solid fa-car-side'], ['telecom', 'fa-solid fa-tower-broadcast'],
    ['consult', 'fa-solid fa-briefcase'], ['product', 'fa-solid fa-cube'], ['it services', 'fa-solid fa-laptop-code'],
    ['design', 'fa-solid fa-shapes']
  ];
  const industryKey = String(industry || '').toLowerCase();
  const matchedIcon = industryIcons.find(([word]) => industryKey.includes(word));
  const config = companyLogoConfig[companyKey] || {
    icon: matchedIcon ? matchedIcon[1] : 'fa-solid fa-building',
    variant: 'default'
  };
  const image = config.image
    ? `<img class="company-logo-image" src="${config.image}" alt="" loading="lazy" decoding="async">`
    : '';

  return `<span class="company-logo company-logo--${config.variant}" role="img" aria-label="${escapeHtml(name)} logo">${image}<i class="${config.icon}" aria-hidden="true"></i></span>`;
}

function bindCompanyLogoFallbacks(container) {
  container.querySelectorAll('.company-logo-image').forEach(image => {
    image.addEventListener('error', () => image.remove(), { once: true });
  });
}

function renderFeaturedJobs() {
  const container = document.getElementById('featured-jobs');
  if (!container) return;
  const cards = jobsData.filter(job => job.featured).slice(0, 4);
  container.innerHTML = cards.map(job => `
    <div class="col-md-6 col-xl-3">
      <article class="job-card">
        <div class="job-top">
          ${renderCompanyLogo(job.company, job.industry)}
          <button class="bookmark-btn ${savedJobs.includes(job.id) ? 'active' : ''}" data-job-id="${job.id}" aria-label="Save job"><i class="fa-solid fa-bookmark"></i></button>
        </div>
        <div class="company-name">${escapeHtml(job.company)}</div>
        <h3 class="job-title">${job.title}</h3>
        <div class="meta-line">
          <span><i class="fa-solid fa-location-dot"></i> ${job.location}</span>
          <span><i class="fa-solid fa-briefcase"></i> ${job.type}</span>
        </div>
        <div class="job-skills">
          ${job.skills.map(skill => `<span>${skill}</span>`).join('')}
        </div>
        <div class="salary-pill">${job.salary}</div>
        <div class="job-actions">
          <span class="tag">${job.experience}</span>
          <a href="job-details.html?id=${job.id}" class="btn btn-primary btn-sm">View</a>
        </div>
      </article>
    </div>
  `).join('');
  bindCompanyLogoFallbacks(container);
}

function renderFreshJobs() {
  const container = document.getElementById('fresh-jobs');
  if (!container) return;
  const cards = jobsData.filter(job => job.type === 'Internship' || job.type === 'Part-time' || job.experience === '0-1 yrs').slice(0, 4);
  container.innerHTML = cards.map(job => `
    <div class="col-md-6 col-xl-3">
      <article class="job-card">
        <div class="job-top">
          ${renderCompanyLogo(job.company, job.industry)}
          <button class="bookmark-btn ${savedJobs.includes(job.id) ? 'active' : ''}" data-job-id="${job.id}" aria-label="Save job"><i class="fa-solid fa-bookmark"></i></button>
        </div>
        <div class="company-name">${escapeHtml(job.company)}</div>
        <h3 class="job-title">${job.title}</h3>
        <div class="meta-line">
          <span><i class="fa-solid fa-location-dot"></i> ${job.location}</span>
          <span><i class="fa-solid fa-briefcase"></i> ${job.type}</span>
        </div>
        <div class="job-skills">
          ${job.skills.slice(0, 2).map(skill => `<span>${skill}</span>`).join('')}
        </div>
        <div class="salary-pill">${job.salary}</div>
        <div class="job-actions">
          <span class="tag">Fresher</span>
          <a href="job-details.html?id=${job.id}" class="btn btn-primary btn-sm">Apply</a>
        </div>
      </article>
    </div>
  `).join('');
  bindCompanyLogoFallbacks(container);
}

function renderCompanies() {
  const container = document.getElementById('featured-companies');
  if (!container) return;
  const companies = getCompanies();
  container.innerHTML = companies.slice(0, 4).map(company => `
    <div class="col-md-6 col-xl-3">
      <article class="company-card">
        <div class="company-meta">
          ${renderCompanyLogo(company.name, company.industry)}
          <span class="tag">${escapeHtml(company.jobs)} jobs</span>
        </div>
        <h4>${escapeHtml(company.name)}</h4>
        <div class="meta-line">
          <span><i class="fa-solid fa-industry"></i> ${escapeHtml(company.industry)}</span>
          <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(company.location)}</span>
        </div>
        <p>${escapeHtml(company.description)}</p>
        <div class="d-flex gap-2 flex-wrap">
          <a href="company-details.html?name=${encodeURIComponent(company.name)}" class="btn btn-outline-primary btn-sm">View profile</a>
          ${company.applyUrl ? `<a href="${escapeHtml(company.applyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Apply directly</a>` : ''}
        </div>
      </article>
    </div>
  `).join('');
  bindCompanyLogoFallbacks(container);
}

function renderSubscriptionHome() {
  const container = document.getElementById('subscription-home');
  if (!container) return;
  container.innerHTML = plansData.map(plan => `
    <div class="col-lg-4">
      <article class="subscription-card ${plan.featured ? 'featured' : ''}">
        ${plan.featured ? '<span class="featured-badge">Most popular</span>' : ''}
        <div class="subscription-header">
          <div>
            <h3>${plan.name}</h3>
            <p>${plan.description}</p>
          </div>
        </div>
        <div class="plan-price">₹${plan.price}<small>/mo</small></div>
        <ul>
          <li>${plan.companies} companies access</li>
          <li>${plan.interview ? '<i class="fa-solid fa-check"></i> Interview Prep included' : '<i class="fa-solid fa-lock"></i> Interview Prep is Premium only'}</li>
          <li>${plan.name === 'Free' ? 'Essential discovery access' : 'Career support resources'}</li>
        </ul>
        <a href="subscription.html" class="btn ${plan.featured ? 'btn-primary' : 'btn-outline-primary'} w-100">Choose plan</a>
      </article>
    </div>
  `).join('');
}

const JOBS_PAGE_SIZE = 6;
let jobsVisible = JOBS_PAGE_SIZE;

function getFilteredJobs(filter = {}) {
  let filtered = [...jobsData];
  const terms = (filter.query || '').toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length) {
    filtered = filtered.filter(job => {
      const haystack = `${job.title} ${job.company} ${job.industry} ${job.skills.join(' ')}`.toLowerCase();
      return terms.every(term => haystack.includes(term));
    });
  }
  if (filter.type && filter.type !== 'all') filtered = filtered.filter(job => job.type.toLowerCase() === filter.type.toLowerCase());
  if (filter.location && filter.location !== 'all') {
    const city = normalizeCity(filter.location);
    filtered = filtered.filter(job => job.location.toLowerCase().includes(city));
  }
  if (filter.category && filter.category !== 'all') filtered = filtered.filter(job => jobLevel(job) === filter.category);
  if (filter.experience && filter.experience !== 'all') filtered = filtered.filter(job => job.experience === filter.experience);
  if (filter.industry && filter.industry !== 'all') filtered = filtered.filter(job => job.industry === filter.industry);
  if (filter.salary && filter.salary !== 'all') {
    const minimumLpa = Number(filter.salary);
    filtered = filtered.filter(job => {
      const annualLpa = Number(job.salary.match(/[\d.]+(?=\s*LPA)/i)?.[0])
        || Number(job.salary.match(/[\d.]+(?=k\/month)/i)?.[0]) * 12 / 100;
      return annualLpa >= minimumLpa;
    });
  }
  if (filter.sort === 'latest') {
    filtered.sort((a, b) => b.id - a.id);
  } else if (filter.sort === 'relevance' && terms.length) {
    const score = job => terms.reduce((total, term) => {
      const title = job.title.toLowerCase();
      const company = job.company.toLowerCase();
      const industry = job.industry.toLowerCase();
      const skills = job.skills.join(' ').toLowerCase();
      return total + (title.includes(term) ? 4 : 0) + (company.includes(term) ? 3 : 0)
        + (industry.includes(term) ? 2 : 0) + (skills.includes(term) ? 1 : 0);
    }, 0);
    filtered.sort((a, b) => score(b) - score(a) || a.id - b.id);
  }
  return filtered;
}

function renderJobCards(filter = {}) {
  const container = document.getElementById('job-results');
  if (!container) return;

  const filtered = getFilteredJobs(filter);
  const total = filtered.length;
  const countEl = document.getElementById('jobs-count');
  if (countEl) countEl.textContent = `${total} ${total === 1 ? 'job' : 'jobs'} found`;

  const moreWrap = document.getElementById('jobs-more');
  if (!total) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-folder-open" aria-hidden="true"></i>
        <h3>No jobs match your search</h3>
        <p>Try a different keyword or remove some filters.</p>
        <button type="button" class="btn btn-outline-primary" data-reset-filters>Clear all filters</button>
      </div>`;
    if (moreWrap) moreWrap.hidden = true;
    return;
  }

  const visible = filtered.slice(0, jobsVisible);
  container.innerHTML = visible.map(job => `
    <article class="job-row">
      ${renderCompanyLogo(job.company, job.industry)}
      <div class="job-row-main">
        <div class="company-name">${escapeHtml(job.company)}</div>
        <h3 class="job-title">${escapeHtml(job.title)}</h3>
        <div class="meta-line">
          <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(job.location)}</span>
          <span><i class="fa-solid fa-briefcase"></i> ${escapeHtml(job.type)}</span>
          <span><i class="fa-solid fa-clock"></i> ${escapeHtml(job.experience)}</span>
        </div>
        <div class="job-skills">${job.skills.map(skill => `<span>${escapeHtml(skill)}</span>`).join('')}</div>
      </div>
      <div class="job-row-side">
        <div class="salary-pill">${escapeHtml(job.salary)}</div>
        <span class="tag">${jobLevel(job) === 'fresher' ? 'Fresher' : 'Experienced'}</span>
        <div class="row-actions">
          <button class="bookmark-btn ${savedJobs.includes(job.id) ? 'active' : ''}" data-job-id="${job.id}" aria-label="Save job"><i class="fa-solid fa-bookmark"></i></button>
          <a href="job-details.html?id=${job.id}" class="btn btn-primary btn-sm">View details</a>
        </div>
      </div>
    </article>
  `).join('');
  bindCompanyLogoFallbacks(container);

  if (moreWrap) {
    moreWrap.hidden = total <= visible.length;
    const moreBtn = moreWrap.querySelector('button');
    if (moreBtn) moreBtn.textContent = `Show more jobs (${total - visible.length} left)`;
  }
}

function bindBookmarkButtons() {
  document.addEventListener('click', event => {
    const btn = event.target.closest('.bookmark-btn');
    if (!btn) return;
    const id = Number(btn.dataset.jobId);
    const index = savedJobs.indexOf(id);
    if (index >= 0) {
      savedJobs.splice(index, 1);
      btn.classList.remove('active');
    } else {
      savedJobs.push(id);
      btn.classList.add('active');
    }
    localStorage.setItem(storageKeys.savedJobs, JSON.stringify(savedJobs));
    updateDashboardSavedJobs();
  });
}

function setupJobFilters() {
  const form = document.getElementById('job-filter-form');
  if (!form) return;

  const names = ['query', 'category', 'type', 'location', 'experience', 'industry', 'salary'];
  const labels = { query: 'Search', category: 'Level', type: 'Type', location: 'Location', experience: 'Experience', industry: 'Industry', salary: 'Salary' };
  const fields = {};
  names.forEach(name => { fields[name] = form.querySelector(`[name="${name}"]`); });
  fields.sort = document.getElementById('jobs-sort');
  const chipBox = document.getElementById('active-filters');

  const readValues = () => ({
    query: fields.query?.value.trim() || '',
    category: fields.category?.value || 'all',
    type: fields.type?.value || 'all',
    location: fields.location?.value.trim() || 'all',
    experience: fields.experience?.value || 'all',
    industry: fields.industry?.value || 'all',
    salary: fields.salary?.value || 'all',
    sort: fields.sort?.value || 'relevance'
  });

  const renderChips = values => {
    if (!chipBox) return;
    const active = names.filter(name => values[name] && values[name] !== 'all');
    chipBox.hidden = !active.length;
    chipBox.innerHTML = active.map(name => {
      const field = fields[name];
      const text = field && field.tagName === 'SELECT' ? field.options[field.selectedIndex].text : values[name];
      return `<button type="button" class="filter-chip" data-clear="${name}">${labels[name]}: ${escapeHtml(text)} <i class="fa-solid fa-xmark" aria-hidden="true"></i><span class="visually-hidden-label">Remove filter</span></button>`;
    }).join('');
  };

  const apply = (resetPage = true) => {
    if (resetPage) jobsVisible = JOBS_PAGE_SIZE;
    const values = readValues();
    renderJobCards(values);
    renderChips(values);
  };

  const params = new URLSearchParams(window.location.search);
  const aliases = { q: 'query', query: 'query', category: 'category', type: 'type', location: 'location', experience: 'experience', industry: 'industry', salary: 'salary' };
  Object.entries(aliases).forEach(([param, name]) => {
    const value = params.get(param);
    const field = fields[name];
    if (!value || !field) return;
    if (field.tagName === 'SELECT') {
      const match = [...field.options].find(option => option.value.toLowerCase() === value.toLowerCase());
      if (match) field.value = match.value;
    } else {
      field.value = value;
    }
  });

  names.forEach(name => {
    if (!fields[name]) return;
    fields[name].addEventListener('input', () => apply());
    fields[name].addEventListener('change', () => apply());
  });
  fields.sort?.addEventListener('change', () => apply());

  const reset = () => {
    form.reset();
    if (fields.sort) fields.sort.value = 'relevance';
    apply();
  };
  document.getElementById('reset-filters')?.addEventListener('click', reset);
  document.addEventListener('click', event => {
    if (event.target.closest('[data-reset-filters]')) { reset(); return; }
    const chip = event.target.closest('[data-clear]');
    if (chip) {
      const field = fields[chip.dataset.clear];
      if (field) field.value = field.tagName === 'SELECT' ? 'all' : '';
      apply();
    }
  });
  document.querySelector('#jobs-more button')?.addEventListener('click', () => {
    jobsVisible += JOBS_PAGE_SIZE;
    apply(false);
  });

  apply();
}

function renderSubscriptionPage() {
  const container = document.getElementById('subscription-page');
  if (!container) return;
  container.innerHTML = plansData.map(plan => `
    <div class="col-lg-4">
      <article class="subscription-card ${plan.featured ? 'featured' : ''}">
        ${plan.featured ? '<span class="featured-badge">Recommended</span>' : ''}
        <div class="subscription-header">
          <div>
            <h3>${plan.name}</h3>
            <p>${plan.description}</p>
          </div>
        </div>
        <div class="plan-price">₹${plan.price}<small>${plan.price === 0 ? ' forever' : ' /month'}</small></div>
        <ul>
          <li>Access to ${plan.companies} companies</li>
          <li>${plan.interview ? '<i class="fa-solid fa-check"></i> Interview Prep included' : '<i class="fa-solid fa-lock"></i> Interview Prep is Premium only'}</li>
          <li>Resume and job discovery tools</li>
        </ul>
        <button class="btn ${plan.featured ? 'btn-primary' : 'btn-outline-primary'} w-100 select-plan" data-plan="${plan.name}">Select plan</button>
      </article>
    </div>
  `).join('');

  document.querySelectorAll('.select-plan').forEach(button => {
    button.addEventListener('click', () => {
      const planName = button.dataset.plan;
      localStorage.setItem('selectedPlan', planName);
      const message = document.getElementById('plan-message');
      if (message) message.textContent = planIncludesInterview(planName)
        ? `Plan selected: ${planName}. Interview Prep is now unlocked. (Demo mode: no payment is taken.)`
        : `Plan selected: ${planName}. Interview Prep stays locked. Choose Premium to unlock it`;
    });
  });
}

function getSafeNextPath() {
  const next = new URLSearchParams(window.location.search).get('next') || '';
  return /^[a-z0-9_\-\/]+\.html(?:[?#][^\s]*)?$/i.test(next) && !next.split(/[?#]/)[0].split('/').includes('..') ? next : '';
}

function setFieldError(input, message) {
  if (!input) return;
  const error = document.getElementById(`${input.id}-error`);
  input.classList.toggle('is-invalid', Boolean(message));
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (error) {
    error.textContent = message || '';
    error.classList.toggle('show', Boolean(message));
  }
}

function setFormAlert(form, message, type = 'error') {
  const box = form.querySelector('.auth-alert');
  if (!box) return;
  box.textContent = message || '';
  box.className = `auth-alert ${type}${message ? ' show' : ''}`;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/* Keeps only the 10 digit Indian mobile number: drops spaces, dashes, +91, 91 and a leading 0. */
function normalizeMobile(value) {
  let digits = String(value || '').replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

function isValidMobile(value) {
  return /^[6-9]\d{9}$/.test(normalizeMobile(value));
}

/* Mobile fields keep digits only. A pasted "+91 92298 32623" loses its +91 prefix; typed digits are capped at 10. */
function bindMobileInput(input) {
  if (!input) return;
  input.addEventListener('input', event => {
    const original = input.value;
    let digits = original.replace(/\D/g, '');
    /* Paste, browser autofill, or a value starting with "+" (like +91 92298 32623): drop the country code */
    const typedKey = event && (event.inputType === 'insertText' || event.inputType === 'deleteContentBackward');
    if ((event && event.inputType === 'insertFromPaste') || /^\s*\+/.test(original) || (event && !typedKey && digits.length > 10)) digits = normalizeMobile(digits);
    input.value = digits.slice(0, 10);
  });
}

function setupAuthForms() {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  if (!loginForm && !registerForm) return;

  const nextPath = getSafeNextPath();
  let existingSession = null;
  try { existingSession = JSON.parse(localStorage.getItem(storageKeys.userSession) || 'null'); } catch (error) {}
  if (existingSession && existingSession.role) {
    const destination = existingSession.role === 'admin' ? 'admin/index.html' : 'user/dashboard.html';
    window.location.replace(getSitePath(destination));
    return;
  }
  const goAfterAuth = role => {
    const allowedNext = nextPath && (role === 'admin' || !/^admin\//i.test(nextPath)) ? nextPath : '';
    window.location.href = getSitePath(allowedNext || (role === 'admin' ? 'admin/index.html' : 'user/dashboard.html'));
  };

  // Show / hide password
  document.querySelectorAll('[data-toggle-password]').forEach(button => {
    button.addEventListener('click', () => {
      const input = button.closest('.password-wrap')?.querySelector('input');
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(show));
      button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      button.innerHTML = `<i class="fa-solid ${show ? 'fa-eye-slash' : 'fa-eye'}" aria-hidden="true"></i>`;
    });
  });

  // Clear an error as soon as the person edits the field again
  document.querySelectorAll('.auth-card input').forEach(input => {
    input.addEventListener('input', () => setFieldError(input, ''));
  });

  if (loginForm) {
    const params = new URLSearchParams(window.location.search);

    // Login with mobile number or email
    let loginMethod = params.get('method') === 'email' ? 'email' : 'mobile';
    const methodButtons = loginForm.querySelectorAll('[data-login-method]');
    const methodFields = loginForm.querySelectorAll('[data-method-field]');
    const setLoginMethod = (method, focus) => {
      loginMethod = method;
      methodButtons.forEach(button => {
        const active = button.dataset.loginMethod === method;
        button.classList.toggle('active', active);
        button.setAttribute('aria-selected', String(active));
      });
      methodFields.forEach(field => { field.hidden = field.dataset.methodField !== method; });
      setFormAlert(loginForm, '');
      setFieldError(loginForm.mobile, '');
      setFieldError(loginForm.email, '');
      if (focus) (method === 'mobile' ? loginForm.mobile : loginForm.email).focus();
    };
    methodButtons.forEach(button => button.addEventListener('click', () => setLoginMethod(button.dataset.loginMethod, true)));
    setLoginMethod(loginMethod, false);

    // Mobile field accepts digits only
    bindMobileInput(loginForm.mobile);

    document.querySelectorAll('[data-demo-fill]').forEach(button => {
      button.addEventListener('click', () => {
        const isAdmin = false;
        loginForm.email.value = isAdmin ? 'admin@apnajobdekho.com' : 'user@apnajobdekho.com';
        loginForm.mobile.value = isAdmin ? '9229832623' : '9229832623';
        loginForm.password.value = isAdmin ? 'admin123' : 'user123';
        setFieldError(loginForm.mobile, '');
        setFieldError(loginForm.email, '');
        setFieldError(loginForm.password, '');
        setFormAlert(loginForm, '');
      });
    });

    loginForm.addEventListener('submit', event => {
      event.preventDefault();
      setFormAlert(loginForm, '');
      const email = loginForm.email.value.trim();
      const mobile = normalizeMobile(loginForm.mobile.value);
      const password = loginForm.password.value;

      let valid = true;
      setFieldError(loginForm.mobile, '');
      setFieldError(loginForm.email, '');
      setFieldError(loginForm.password, '');
      if (loginMethod === 'mobile') {
        if (!mobile) { setFieldError(loginForm.mobile, 'Enter your mobile number'); valid = false; }
        else if (!isValidMobile(mobile)) { setFieldError(loginForm.mobile, 'Enter a valid 10 digit mobile number'); valid = false; }
      } else {
        if (!email) { setFieldError(loginForm.email, 'Enter your email address'); valid = false; }
        else if (!isValidEmail(email)) { setFieldError(loginForm.email, 'Enter a valid email address, like name@example.com'); valid = false; }
      }
      if (!password) { setFieldError(loginForm.password, 'Enter your password'); valid = false; }
      if (!valid) { (loginForm.querySelector('.is-invalid'))?.focus(); return; }

      const matchedUser = getUsers().find(user => {
        const sameId = loginMethod === 'mobile'
          ? normalizeMobile(user.phone) === mobile
          : String(user.email || '').toLowerCase() === email.toLowerCase();
        return sameId && user.password === password;
      });
      if (!matchedUser) {
        setFormAlert(loginForm, `${loginMethod === 'mobile' ? 'Mobile number' : 'Email'} or password is incorrect. Check both and try again`);
        return;
      }

      localStorage.setItem(storageKeys.userSession, JSON.stringify({ name: matchedUser.name || 'User', email: matchedUser.email, phone: matchedUser.phone || '', role: matchedUser.role }));
      goAfterAuth(matchedUser.role);
    });

    // Forgot password (demo: updates the password stored in this browser)
    const resetPanel = document.getElementById('reset-panel');
    document.getElementById('forgot-link')?.addEventListener('click', event => {
      event.preventDefault();
      if (!resetPanel) return;
      resetPanel.hidden = !resetPanel.hidden;
      if (!resetPanel.hidden) resetPanel.querySelector('input')?.focus();
    });
    document.getElementById('reset-form')?.addEventListener('submit', event => {
      event.preventDefault();
      const form = event.currentTarget;
      const identifier = form.resetEmail.value.trim();
      const password = form.resetPassword.value;
      setFieldError(form.resetEmail, '');
      setFieldError(form.resetPassword, '');
      const byEmail = identifier.includes('@');
      if (byEmail ? !isValidEmail(identifier) : !isValidMobile(identifier)) { setFieldError(form.resetEmail, 'Enter the mobile number or email you registered with'); return; }
      if (password.length < 6) { setFieldError(form.resetPassword, 'Use at least 6 characters'); return; }
      const users = getUsers();
      const user = users.find(item => byEmail
        ? String(item.email || '').toLowerCase() === identifier.toLowerCase()
        : normalizeMobile(item.phone) === normalizeMobile(identifier));
      if (!user) { setFieldError(form.resetEmail, 'No account found with this mobile number or email'); return; }
      user.password = password;
      saveUsers(users);
      form.reset();
      resetPanel.hidden = true;
      setFormAlert(loginForm, 'Password updated. Log in with your new password', 'success');
    });
  }

  if (registerForm) {
    bindMobileInput(registerForm.mobile);
    registerForm.addEventListener('submit', event => {
      event.preventDefault();
      setFormAlert(registerForm, '');
      const firstName = registerForm.firstName.value.trim();
      const middleName = registerForm.middleName.value.trim();
      const lastName = registerForm.lastName.value.trim();
      const email = registerForm.email.value.trim();
      const mobile = normalizeMobile(registerForm.mobile.value);
      const password = registerForm.password.value;
      const confirm = registerForm.confirmPassword.value;

      ['firstName', 'lastName', 'mobile', 'email', 'password', 'confirmPassword'].forEach(name => setFieldError(registerForm[name], ''));
      let valid = true;
      if (!firstName) { setFieldError(registerForm.firstName, 'Enter your first name'); valid = false; }
      if (!lastName) { setFieldError(registerForm.lastName, 'Enter your last name'); valid = false; }
      if (!mobile) { setFieldError(registerForm.mobile, 'Enter your mobile number'); valid = false; }
      else if (!isValidMobile(mobile)) { setFieldError(registerForm.mobile, 'Enter a valid 10 digit mobile number'); valid = false; }
      if (!email) { setFieldError(registerForm.email, 'Enter your email address'); valid = false; }
      else if (!isValidEmail(email)) { setFieldError(registerForm.email, 'Enter a valid email address, like name@example.com'); valid = false; }
      if (password.length < 6) { setFieldError(registerForm.password, 'Use at least 6 characters'); valid = false; }
      if (confirm !== password) { setFieldError(registerForm.confirmPassword, 'Passwords do not match'); valid = false; }
      if (!valid) { registerForm.querySelector('.is-invalid')?.focus(); return; }

      const users = getUsers();
      if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) {
        setFieldError(registerForm.email, 'An account with this email already exists. Log in instead');
        registerForm.email.focus();
        return;
      }
      if (users.some(user => user.phone && normalizeMobile(user.phone) === mobile)) {
        setFieldError(registerForm.mobile, 'An account with this mobile number already exists. Log in instead');
        registerForm.mobile.focus();
        return;
      }

      const name = [firstName, middleName, lastName].filter(Boolean).join(' ');
      users.push({ name, email, phone: mobile, password, role: 'user' });
      saveUsers(users);
      localStorage.setItem(storageKeys.userSession, JSON.stringify({ name, email, phone: mobile, role: 'user' }));
      goAfterAuth('user');
    });
  }
}

function updateDashboardSavedJobs() {
  const saved = document.getElementById('saved-jobs-list');
  if (!saved) return;

  const selected = jobsData.filter(job => savedJobs.includes(job.id));
  if (!selected.length) {
    saved.innerHTML = '<div class="alert alert-light border">No saved jobs yet. Add some from the jobs page.</div>';
    return;
  }

  saved.innerHTML = selected.map(job => `
    <div class="card p-3 mb-3 border-0 shadow-sm">
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <strong>${job.title}</strong><br>
          <small>${job.company} • ${job.location}</small>
        </div>
        <span class="status-pill active">Saved</span>
      </div>
    </div>
  `).join('');
}

function renderDashboard() {
  const user = getLoggedUser() || {};
  const nameEl = document.getElementById('dashboard-name');
  const emailEl = document.getElementById('dashboard-email');
  if (nameEl) nameEl.textContent = user.name || 'Welcome back';
  if (emailEl) emailEl.textContent = user.email || 'student@apnajobdekho.com';
  updateDashboardSavedJobs();

  const companyList = document.getElementById('dashboard-company-list');
  if (companyList) {
    const companies = getCompanies();
    companyList.innerHTML = companies.slice(0, 4).map(company => `
      <div class="dash-row">
        <div class="dash-row-main">
          <strong>${escapeHtml(company.name)}</strong>
          <small>${escapeHtml(company.industry)} • ${escapeHtml(company.location)}</small>
        </div>
        <span class="status-pill active">${escapeHtml(company.jobs)} jobs</span>
        <div class="row-actions">
          <a href="${getSitePath(`company-details.html?name=${encodeURIComponent(company.name)}`)}" class="btn btn-outline-primary btn-sm">Details</a>
          ${company.applyUrl ? `<a href="${escapeHtml(company.applyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Apply</a>` : ''}
        </div>
      </div>
    `).join('');
  }

  const savedCount = document.getElementById('dashboard-saved-count');
  if (savedCount) savedCount.textContent = savedJobs.length;

  const selectedPlan = getCurrentPlan();
  const planEl = document.getElementById('current-plan');
  if (planEl) planEl.textContent = selectedPlan;
}

function setupInterviewPractice() {
  const categoryEl = document.getElementById('question-category');
  const subjectEl = document.getElementById('question-subject');
  const branchEl = document.getElementById('question-branch');
  const questionEl = document.getElementById('question-text');
  const feedbackEl = document.getElementById('feedback-box');
  const nextBtn = document.getElementById('next-question');
  const submitBtn = document.getElementById('submit-answer');
  const metaEl = document.getElementById('question-meta');
  const tagEl = document.getElementById('question-tag');

  if (!categoryEl || !subjectEl || !branchEl || !questionEl || !feedbackEl || !nextBtn || !submitBtn) return;

  /* Premium gate: the whole practice tool (Category, Subject and Branch) opens only when the plan includes it.
     It is checked when the page opens, on every question change, and again when the plan changes in another tab. */
  const lockedPanel = document.getElementById('interview-locked');
  const appPanel = document.getElementById('interview-app');
  const planLabel = document.getElementById('interview-current-plan');
  function applyGate() {
    const allowed = canUseInterviewPrep();
    if (lockedPanel) lockedPanel.hidden = allowed;
    if (appPanel) appPanel.hidden = !allowed;
    if (planLabel) planLabel.textContent = getCurrentPlan();
    return allowed;
  }
  const watchedKeys = ['selectedPlan', storageKeys.userSession];
  if (!applyGate()) {
    window.addEventListener('storage', event => {
      if (watchedKeys.includes(event.key) && canUseInterviewPrep()) window.location.reload();
    });
    return;
  }
  window.addEventListener('storage', event => {
    if (watchedKeys.includes(event.key)) applyGate();
  });

  /* Three separate selectors. Only one is active at a time: the one the person changed last. The other two go back to "Select". */
  function topicsFor(category) {
    return [...new Set(questionBank.filter(q => q.category === category).map(q => q.topic))];
  }
  function fillSelect(el, category, placeholder, allLabel) {
    el.innerHTML = '<option value="">' + placeholder + '</option><option value="*">' + allLabel + '</option>' +
      topicsFor(category).map(topic => '<option value="' + escapeHtml(topic) + '">' + escapeHtml(topic) + '</option>').join('');
  }
  fillSelect(subjectEl, 'Subject', 'Select subject', 'All subjects');
  fillSelect(branchEl, 'Branch', 'Select branch', 'All branches');

  let active = 'category';
  let currentQuestion = null;

  function currentPool() {
    if (active === 'subject' && subjectEl.value) {
      return questionBank.filter(q => q.category === 'Subject' && (subjectEl.value === '*' || q.topic === subjectEl.value));
    }
    if (active === 'branch' && branchEl.value) {
      return questionBank.filter(q => q.category === 'Branch' && (branchEl.value === '*' || q.topic === branchEl.value));
    }
    return questionBank.filter(q => q.category === (categoryEl.value || 'HR'));
  }

  function pickQuestion() {
    if (!applyGate()) return;
    let pool = currentPool();
    if (pool.length > 1 && currentQuestion) pool = pool.filter(q => q !== currentQuestion);
    currentQuestion = pool[Math.floor(Math.random() * pool.length)] || questionBank[0];
    questionEl.textContent = currentQuestion.question;
    if (metaEl && tagEl) {
      metaEl.hidden = !currentQuestion.topic;
      tagEl.textContent = currentQuestion.topic ? currentQuestion.category + ': ' + currentQuestion.topic : '';
    }
    feedbackEl.textContent = 'Draft your answer and click submit to get beginner-friendly tips';
    document.getElementById('answer-input').value = '';
  }

  function activate(which) {
    active = which;
    if (which !== 'category') categoryEl.dataset.idle = '1'; else delete categoryEl.dataset.idle;
    if (which !== 'subject') subjectEl.value = '';
    if (which !== 'branch') branchEl.value = '';
    currentQuestion = null;
    pickQuestion();
  }

  categoryEl.addEventListener('change', () => activate('category'));
  subjectEl.addEventListener('change', () => activate(subjectEl.value ? 'subject' : 'category'));
  branchEl.addEventListener('change', () => activate(branchEl.value ? 'branch' : 'category'));
  nextBtn.addEventListener('click', pickQuestion);
  submitBtn.addEventListener('click', () => {
    if (!applyGate()) return;
    const answer = document.getElementById('answer-input').value.trim();
    if (!answer) {
      feedbackEl.textContent = 'Please write an answer before getting feedback';
      return;
    }
    feedbackEl.innerHTML = `<strong>Rule-based feedback:</strong> Start with a clear opening statement, use the STAR format, and include one example of impact or learning. This system provides guidance only; it does not replace a real AI evaluator`;
  });

  pickQuestion();
}

let companyEditId = null;

function renderAdminDashboard() {
  const panel = document.getElementById('admin-table');
  if (!panel) return;

  const companies = getCompanies();
  if (!companies.length) {
    panel.innerHTML = '<tr><td colspan="8" class="text-center text-muted py-4">No company records yet. Add a company using the form above.</td></tr>';
    renderAdminDirectLinks();
    return;
  }

  panel.innerHTML = companies.map((company, index) => `
    <tr>
      <td><strong>${escapeHtml(company.name)}</strong></td>
      <td>${escapeHtml(company.industry)}</td>
      <td>${escapeHtml(company.location)}</td>
      <td><span class="status-pill active">${escapeHtml(company.jobs)} open roles</span></td>
      <td>${company.applyUrl ? `<a href="${escapeHtml(company.applyUrl)}" target="_blank" rel="noopener noreferrer">Open apply link</a>` : '<span class="text-muted">Not added</span>'}</td>
      <td class="company-description-cell">${escapeHtml(company.description)}</td>
      <td class="admin-updated-cell">${company.updatedAt ? escapeHtml(new Date(company.updatedAt).toLocaleDateString()) : '<span class="text-muted">Legacy record</span>'}</td>
      <td>
        <button class="btn btn-sm btn-outline-primary me-2" data-action="edit" data-id="${escapeHtml(company.id)}">Edit</button>
        <button class="btn btn-sm btn-outline-danger" data-action="delete" data-id="${escapeHtml(company.id)}">Delete</button>
      </td>
    </tr>
  `).join('');

  panel.querySelectorAll('[data-action="edit"]').forEach(button => {
    button.addEventListener('click', () => {
      beginCompanyEdit(button.dataset.id);
    });
  });

  panel.querySelectorAll('[data-action="delete"]').forEach(button => {
    button.addEventListener('click', () => {
      const companyId = button.dataset.id;
      const updatedCompanies = getCompanies().filter(company => company.id !== companyId);
      try {
        saveCompanies(updatedCompanies);
      } catch (error) {
        console.error('Unable to delete company record', error);
        alert('Company could not be deleted. Please check browser storage and try again');
        return;
      }

      if (companyEditId === companyId) {
        companyEditId = null;
        const form = document.getElementById('company-form');
        const submitButton = form?.querySelector('button[type="submit"]');
        const cancelButton = document.getElementById('cancel-edit-company');
        const heading = document.getElementById('company-form-heading');
        form?.reset();
        if (submitButton) submitButton.textContent = 'Save company';
        if (cancelButton) cancelButton.hidden = true;
        if (heading) heading.textContent = 'Add a company';
      }

      renderAdminDashboard();
      renderAdminMetrics();
      renderCompanyDirectory();
      renderCompanies();
      renderDashboard();
    });
  });
  renderAdminDirectLinks();
}

function beginCompanyEdit(companyId) {
  const company = getCompanies().find(record => record.id === companyId);
  const form = document.getElementById('company-form');
  const submitButton = form?.querySelector('button[type="submit"]');
  const cancelButton = document.getElementById('cancel-edit-company');
  const heading = document.getElementById('company-form-heading');

  if (!form || !company) return;

  companyEditId = company.id;
  if (heading) heading.textContent = 'Edit company';
  form.companyName.value = company.name;
  form.industry.value = company.industry;
  form.location.value = company.location;
  form.jobs.value = company.jobs || 0;
  form.description.value = company.description;
  form.applyUrl.value = company.applyUrl || '';
  if (submitButton) submitButton.textContent = 'Update company';
  if (cancelButton) cancelButton.hidden = false;
  form.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderAdminDirectLinks() {
  const panel = document.getElementById('admin-direct-links-table');
  if (!panel) return;

  const companies = getCompanies();
  if (!companies.length) {
    panel.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">No company records available.</td></tr>';
    return;
  }

  panel.innerHTML = companies.map(company => `
    <tr>
      <td><strong>${escapeHtml(company.name)}</strong></td>
      <td>${company.applyUrl ? '<span class="status-pill active">Added</span>' : '<span class="status-pill pending">Missing</span>'}</td>
      <td>${company.applyUrl ? `<a href="${escapeHtml(company.applyUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(company.applyUrl)}</a>` : '<span class="text-muted">No direct link added</span>'}</td>
      <td><button type="button" class="btn btn-outline-primary btn-sm" data-action="edit-apply-link" data-id="${escapeHtml(company.id)}">${company.applyUrl ? 'Edit link' : 'Add link'}</button></td>
    </tr>
  `).join('');

  panel.querySelectorAll('[data-action="edit-apply-link"]').forEach(button => {
    button.addEventListener('click', () => beginCompanyEdit(button.dataset.id));
  });
}

function setupAdminCompanyForm() {
  const form = document.getElementById('company-form');
  if (!form) return;

  const submitButton = form.querySelector('button[type="submit"]');
  const cancelButton = document.getElementById('cancel-edit-company');
  const heading = document.getElementById('company-form-heading');

  const resetFormState = () => {
    companyEditId = null;
    form.reset();
    if (submitButton) submitButton.textContent = 'Save company';
    if (cancelButton) cancelButton.hidden = true;
    if (heading) heading.textContent = 'Add a company';
  };

  if (cancelButton) {
    cancelButton.addEventListener('click', resetFormState);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const company = {
      name: form.companyName.value.trim(),
      industry: form.industry.value.trim(),
      location: form.location.value.trim(),
      jobs: Number(form.jobs.value || 0),
      description: form.description.value.trim(),
      applyUrl: form.applyUrl.value.trim()
    };

    if (!company.name || !company.industry || !company.location || !company.description || !Number.isInteger(company.jobs) || company.jobs < 0) {
      alert('Enter a company name, industry, location, a whole-number role count of zero or more, and a description');
      return;
    }

    if (company.applyUrl && !getValidApplyUrl(company.applyUrl)) {
      alert('Enter a valid direct application link starting with http:// or https://, or leave it blank');
      form.applyUrl.focus();
      return;
    }

    const existing = getCompanies();
    const updatedCompanies = [...existing];
    const editingIndex = companyEditId === null
      ? -1
      : updatedCompanies.findIndex(record => record.id === companyEditId);
    const editingCompany = editingIndex < 0 ? null : updatedCompanies[editingIndex];
    if (companyEditId !== null && !editingCompany) {
      alert('This company record is no longer available. Refresh the page and try again');
      resetFormState();
      return;
    }
    const duplicate = updatedCompanies.some(record =>
      record.id !== companyEditId && record.name.toLowerCase() === company.name.toLowerCase()
    );

    if (duplicate) {
      alert('A company with this name already exists. Edit that company record instead');
      return;
    }

    if (editingIndex >= 0) {
      updatedCompanies[editingIndex] = {
        ...updatedCompanies[editingIndex],
        ...company,
        updatedAt: new Date().toISOString()
      };
    } else {
      updatedCompanies.unshift({
        ...company,
        id: `company-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    try {
      saveCompanies(updatedCompanies);
    } catch (error) {
      console.error('Unable to save company record', error);
      alert('Company could not be saved. Please check browser storage and try again');
      return;
    }

    resetFormState();
    renderAdminDashboard();
    renderAdminMetrics();
    renderCompanyDirectory();
    renderCompanies();
    renderDashboard();
    alert(editingCompany ? 'Company updated successfully' : 'Company added successfully');
  });
}

function renderAdminMetrics() {
  const users = getUsers().filter(user => user.role === 'user');
  const companies = getCompanies();
  const userCount = document.getElementById('admin-user-count');
  const companyCount = document.getElementById('admin-company-count');
  const openRoleCount = document.getElementById('admin-open-role-count');
  const planCount = document.getElementById('admin-plan-count');

  if (userCount) userCount.textContent = users.length;
  if (companyCount) companyCount.textContent = companies.length;
  if (openRoleCount) openRoleCount.textContent = companies.reduce((total, company) => total + (Number(company.jobs) || 0), 0);
  if (planCount) planCount.textContent = localStorage.getItem('selectedPlan') || 'Free';
}

function setupAdminNavigation() {
  const nav = document.querySelector('.admin-sidebar nav');
  if (!nav) return;

  const updateActiveLink = () => {
    const hash = window.location.hash;
    const activeHref = hash === '#company-form-card' ? '#company-form-card'
      : hash === '#company-records' ? '#company-records' : 'index.html';
    nav.querySelectorAll('a[data-admin-section]').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === activeHref);
    });
  };

  window.addEventListener('hashchange', updateActiveLink);
  updateActiveLink();
}

function setupPortalLogout() {
  document.querySelectorAll('[data-portal-logout]').forEach(link => {
    link.addEventListener('click', () => {
      localStorage.removeItem(storageKeys.userSession);
    });
  });
}

function setupBackHomeButton() {
  const inPortalFolder = /\/(admin|user)\//i.test(window.location.pathname);
  const currentPage = window.location.pathname.split('/').pop().toLowerCase();
  if (!inPortalFolder || currentPage === 'login.html' || currentPage === 'register.html') return;
  if (document.body.classList.contains('pt-page')) return;

  const homeButton = document.createElement('a');
  homeButton.className = 'back-home-button';
  homeButton.href = getSitePath('index.html');
  homeButton.textContent = '← Back to Home';
  homeButton.setAttribute('aria-label', 'Go back to homepage');
  document.body.append(homeButton);
}

function renderCompanyDirectory() {
  const container = document.getElementById('company-list');
  if (!container) return;
  const companies = getCompanies();
  if (!companies.length) {
    container.innerHTML = '<div class="alert alert-light border">No companies have been added yet.</div>';
    return;
  }
  container.innerHTML = companies.map(company => `
    <article class="company-row">
      ${renderCompanyLogo(company.name, company.industry)}
      <div class="company-row-main">
        <h4>${escapeHtml(company.name)}</h4>
        <div class="meta-line">
          <span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(company.location)}</span>
          <span><i class="fa-solid fa-people-group"></i> ${escapeHtml(company.jobs)} open roles</span>
        </div>
        <p>${escapeHtml(company.description)}</p>
      </div>
      <div class="company-row-side">
        <span class="tag">${escapeHtml(company.industry)}</span>
        <div class="row-actions">
          <a href="company-details.html?name=${encodeURIComponent(company.name)}" class="btn btn-primary btn-sm">Details</a>
          <a href="jobs.html" class="btn btn-outline-primary btn-sm">Open jobs</a>
          ${company.applyUrl ? `<a href="${escapeHtml(company.applyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary btn-sm">Apply directly</a>` : ''}
        </div>
      </div>
    </article>
  `).join('');
  bindCompanyLogoFallbacks(container);
}

function renderJobsCompanyRows() {
  const rows = document.getElementById('jobs-company-rows');
  if (!rows) return;

  const companies = getCompanies();
  if (!companies.length) {
    rows.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No companies have been added yet.</td></tr>';
    return;
  }

  rows.innerHTML = companies.map(company => `
    <tr>
      <td><div class="company-table-identity">${renderCompanyLogo(company.name, company.industry)}<strong>${escapeHtml(company.name)}</strong></div></td>
      <td>${escapeHtml(company.industry)}</td>
      <td>${escapeHtml(company.location)}</td>
      <td><span class="status-pill active">${escapeHtml(company.jobs)} open roles</span></td>
      <td>
        <div class="d-flex gap-2">
          <a href="company-details.html?name=${encodeURIComponent(company.name)}" class="btn btn-outline-primary btn-sm">View</a>
          ${company.applyUrl ? `<a href="${escapeHtml(company.applyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Apply</a>` : '<span class="text-muted small align-self-center">No link</span>'}
        </div>
      </td>
    </tr>
  `).join('');
  bindCompanyLogoFallbacks(rows);
}

function setupUserPortalLayout() {
  /* Pages built with the new portal layout (user/portal.js) draw their own sidebar. */
  if (document.body.classList.contains('pt-page')) return;
  /* Public pages (jobs, companies, resume...) keep the main navbar. Only account pages get the sidebar. */
  const portalPages = new Set(['interview.html', 'profile.html', 'account.html']);
  const inUserArea = /\/user\//i.test(window.location.pathname);
  const page = window.location.pathname.split('/').pop().toLowerCase();
  if (!portalPages.has(page) && !(inUserArea && page === 'subscription.html')) return;

  const main = document.querySelector('main');
  if (!main) return;

  const links = [
    { rootPath: 'user/dashboard.html', nestedPath: 'dashboard.html', label: 'Overview', icon: 'fa-house' },
    { rootPath: 'user/profile.html', nestedPath: 'profile.html', label: 'Profile', icon: 'fa-user' },
    { rootPath: 'companies.html', nestedPath: '../companies.html', label: 'Companies', icon: 'fa-building' },
    { rootPath: 'jobs.html', nestedPath: '../jobs.html', label: 'Jobs', icon: 'fa-magnifying-glass' },
    { rootPath: 'resume.html', nestedPath: '../resume.html', label: 'Resume', icon: 'fa-file-lines' },
    { rootPath: 'interview.html', nestedPath: '../interview.html', label: 'Interview Prep', icon: 'fa-chalkboard-user' },
    { rootPath: 'user/subscription.html', nestedPath: 'subscription.html', label: 'Subscription', icon: 'fa-credit-card' },
    { rootPath: 'user/account.html', nestedPath: 'account.html', label: 'Settings', icon: 'fa-gear' }
  ];
  const inUserFolder = /\/user\//i.test(window.location.pathname);
  const activePage = page === 'company-details.html' ? 'companies.html'
    : page === 'job-details.html' ? 'jobs.html' : page;
  const sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';
  sidebar.innerHTML = `
    <h4>User Dashboard</h4>
    <nav>
      ${links.map(link => {
        const href = inUserFolder ? link.nestedPath : link.rootPath;
        const currentPath = link.rootPath.split('/').pop();
        return `
        <a href="${href}" class="${currentPath === activePage ? 'active' : ''}">
          <i class="fa-solid ${link.icon}"></i> ${link.label}
        </a>
      `;
      }).join('')}
      <a href="${inUserFolder ? '../index.html' : 'index.html'}" data-portal-logout><i class="fa-solid fa-right-from-bracket"></i> Logout</a>
    </nav>
  `;

  const content = document.createElement('div');
  content.className = 'user-portal-content';
  while (main.firstChild) content.append(main.firstChild);

  const shell = document.createElement('div');
  shell.className = 'container dashboard-shell';
  shell.append(sidebar, content);
  main.className = 'section user-portal-main';
  main.append(shell);
  document.body.classList.add('user-portal-page');

  document.querySelectorAll('.site-header, .site-footer, .announcement-bar').forEach(element => element.remove());
}

function renderCompanyDetails() {
  const detail = document.getElementById('company-detail');
  if (!detail) return;

  const requestedName = new URLSearchParams(window.location.search).get('name');
  const companies = getCompanies();
  const company = companies.find(item => item.name === requestedName) || companies[0];
  if (!company) {
    detail.innerHTML = '<h1>Company not found</h1><p>This company is no longer listed.</p><a href="companies.html" class="btn btn-primary">Back to companies</a>';
    return;
  }

  detail.innerHTML = `
    <div class="company-meta mb-3">
      ${renderCompanyLogo(company.name, company.industry)}
      <span class="tag">${escapeHtml(company.jobs)} open roles</span>
    </div>
    <h1>${escapeHtml(company.name)}</h1>
    <p>Industry: ${escapeHtml(company.industry)} • Location: ${escapeHtml(company.location)}</p>
    <p>${escapeHtml(company.description)}</p>
    <div class="d-flex gap-2 flex-wrap">
      <a href="${getSitePath('companies.html')}" class="btn btn-outline-primary">Back to companies</a>
      ${company.applyUrl ? `<a href="${escapeHtml(company.applyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Apply directly</a>` : '<span class="text-muted align-self-center">Direct application link not available yet.</span>'}
    </div>
  `;
  bindCompanyLogoFallbacks(detail);
}

function renderJobDetails() {
  const detail = document.getElementById('job-detail');
  if (!detail) return;

  const id = Number(new URLSearchParams(window.location.search).get('id')) || jobsData[0].id;
  const job = jobsData.find(item => item.id === id);
  if (!job) {
    detail.innerHTML = `<div class="quick-card"><h1>Job not found</h1><p>This job is no longer listed.</p><a href="jobs.html" class="btn btn-primary">Back to jobs</a></div>`;
    return;
  }

  const fresher = jobLevel(job) === 'fresher';
  const company = getCompanies().find(item => item.name === job.company);
  const session = getLoggedUser();
  const applyHref = !session
    ? getSitePath(`user/login.html?next=${encodeURIComponent(`job-details.html?id=${job.id}`)}`)
    : (company && company.applyUrl) || `company-details.html?name=${encodeURIComponent(job.company)}`;
  const applyAttrs = session && company && company.applyUrl ? ' target="_blank" rel="noopener noreferrer"' : '';
  const list = items => `<ul class="detail-list">${items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
  document.title = `${job.title} at ${job.company} | Apna Job Dekho`;

  const related = jobsData.filter(item => item.id !== job.id && (item.industry === job.industry || jobLevel(item) === jobLevel(job))).slice(0, 3);

  detail.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="jobs.html">Explore Jobs</a> <span>/</span> ${escapeHtml(job.title)}</nav>
    <div class="row g-4">
      <div class="col-lg-8">
        <article class="quick-card">
          <div class="d-flex gap-3 align-items-start">
            ${renderCompanyLogo(job.company, job.industry)}
            <div>
              <h1 class="detail-title">${escapeHtml(job.title)}</h1>
              <a href="company-details.html?name=${encodeURIComponent(job.company)}" class="detail-company">${escapeHtml(job.company)}</a>
            </div>
          </div>
          <div class="detail-facts">
            <div><span>Location</span><strong>${escapeHtml(job.location)}</strong></div>
            <div><span>Salary</span><strong>${escapeHtml(job.salary)}</strong></div>
            <div><span>Experience</span><strong>${escapeHtml(job.experience)}</strong></div>
            <div><span>Job type</span><strong>${escapeHtml(job.type)}</strong></div>
          </div>
          <h2 class="detail-heading">About the role</h2>
          <p>${escapeHtml(job.company)} is hiring a ${escapeHtml(job.title)} for its ${escapeHtml(job.industry)} team in ${escapeHtml(job.location)}. ${fresher ? 'Freshers and recent graduates are welcome to apply' : 'This role suits professionals with proven experience in the area'}</p>
          <h2 class="detail-heading">Responsibilities</h2>
          ${list(['Deliver day-to-day work for the team and meet agreed deadlines', `Use ${job.skills.slice(0, 2).join(' and ')} to solve real business problems`, 'Work with teammates and share progress regularly', fresher ? 'Learn from mentors and grow into larger projects' : 'Mentor junior colleagues and guide technical decisions'])}
          <h2 class="detail-heading">Required skills</h2>
          <div class="job-skills">${job.skills.map(skill => `<span>${escapeHtml(skill)}</span>`).join('')}</div>
          <h2 class="detail-heading">Qualifications</h2>
          ${list([fresher ? 'Degree or diploma in a relevant field' : `${job.experience} of relevant work experience`, 'Clear communication and a willingness to learn', 'Comfortable working in a team'])}
          <h2 class="detail-heading">Benefits</h2>
          ${list(['Competitive pay', 'Learning and growth opportunities', 'Supportive team culture'])}
        </article>
      </div>
      <div class="col-lg-4">
        <aside class="quick-card detail-apply">
          <div class="salary-pill mb-3">${escapeHtml(job.salary)}</div>
          <a href="${escapeHtml(applyHref)}" class="btn btn-primary w-100 mb-2"${applyAttrs}>Apply now</a>
          <button type="button" class="btn btn-outline-primary w-100 bookmark-btn detail-save ${savedJobs.includes(job.id) ? 'active' : ''}" data-job-id="${job.id}"><i class="fa-solid fa-bookmark"></i> Save job</button>
          ${session ? '' : '<p class="field-hint mb-0 mt-3">Log in to apply. Your saved jobs stay in this browser.</p>'}
        </aside>
      </div>
    </div>
    ${related.length ? `
    <h2 class="detail-heading mt-5">Related jobs</h2>
    <div class="job-grid">${related.map(item => `
      <article class="job-row">
        ${renderCompanyLogo(item.company, item.industry)}
        <div class="job-row-main">
          <div class="company-name">${escapeHtml(item.company)}</div>
          <h3 class="job-title">${escapeHtml(item.title)}</h3>
          <div class="meta-line"><span><i class="fa-solid fa-location-dot"></i> ${escapeHtml(item.location)}</span><span><i class="fa-solid fa-clock"></i> ${escapeHtml(item.experience)}</span></div>
        </div>
        <div class="job-row-side"><div class="salary-pill">${escapeHtml(item.salary)}</div><a href="job-details.html?id=${item.id}" class="btn btn-outline-primary btn-sm">View details</a></div>
      </article>`).join('')}</div>` : ''}
  `;
  bindCompanyLogoFallbacks(detail);
}

function markLockedInterviewLinks() {
  if (canUseInterviewPrep()) return;
  document.querySelectorAll('.sidebar a[href$="interview.html"], .main-nav a[href$="interview.html"]').forEach(link => {
    if (link.querySelector('.premium-tag')) return;
    const tag = document.createElement('span');
    tag.className = 'premium-tag';
    tag.textContent = 'Premium';
    link.append(' ', tag);
  });
}

function initialize() {
  seedStorageData();
  renderFeaturedJobs();
  renderFreshJobs();
  renderCompanies();
  renderSubscriptionHome();
  renderJobCards();
  renderSubscriptionPage();
  setupJobFilters();
  setupAuthForms();
  setupAdminCompanyForm();
  renderDashboard();
  setupInterviewPractice();
  renderAdminDashboard();
  renderCompanyDirectory();
  renderJobsCompanyRows();
  renderCompanyDetails();
  renderJobDetails();
  setupUserPortalLayout();
  renderAdminMetrics();
  setupAdminNavigation();
  setupPortalLogout();
  setupBackHomeButton();
  bindBookmarkButtons();
  markLockedInterviewLinks();

  const planMessage = document.getElementById('plan-message');
  if (planMessage) {
    const plan = getCurrentPlan();
    planMessage.textContent = `Current selection: ${plan}`;
  }
}

document.addEventListener('DOMContentLoaded', initialize);

/* Keeps the saved session in step with the account list. When an admin makes someone an admin (or removes it),
   the change applies on that person's next page load. A session whose account was deleted is cleared. */
function syncSessionRole() {
  try {
    const sess = JSON.parse(localStorage.getItem(storageKeys.userSession) || 'null');
    if (!sess || !sess.email) return;
    const users = getUsers();
    if (!Array.isArray(users) || !users.length) return;
    const email = String(sess.email).toLowerCase();
    const rec = users.find(user => String(user.email || '').toLowerCase() === email);
    if (!rec) { localStorage.removeItem(storageKeys.userSession); return; }
    const role = rec.role === 'admin' ? 'admin' : 'user';
    if (sess.role !== role || sess.name !== rec.name || (sess.phone || '') !== (rec.phone || '')) {
      localStorage.setItem(storageKeys.userSession, JSON.stringify({ name: rec.name || sess.name, email: rec.email, phone: rec.phone || '', role }));
    }
  } catch (error) { /* leave the session untouched */ }
}
syncSessionRole();

/* Header state: highlight the current page and swap Login/Register for Dashboard/Logout when signed in */
(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;
  var page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var current = { 'job-details.html': 'jobs.html', 'company-details.html': 'companies.html' }[page] || page;
  header.querySelectorAll('.main-nav a').forEach(function (link) {
    var active = (link.getAttribute('href') || '').toLowerCase() === current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });

  var session = null;
  try { session = JSON.parse(localStorage.getItem('apnaUserSession') || 'null'); } catch (e) {}
  var actions = header.querySelector('.header-actions');
  if (!session || !actions) return;
  var inPortalFolder = /\/(admin|user)\//i.test(window.location.pathname);
  var inAdminFolder = /\/admin\//i.test(window.location.pathname);
  var dashboard = inPortalFolder
    ? (inAdminFolder ? 'index.html' : 'dashboard.html')
    : (session.role === 'admin' ? 'admin/index.html' : 'user/dashboard.html');
  var homePath = inPortalFolder ? '../index.html' : 'index.html';
  var brandLink = header.querySelector('.brand');
  if (brandLink) brandLink.href = dashboard;
  actions.querySelectorAll('a.btn').forEach(function (a) { a.remove(); });
  var toggle = actions.querySelector('.mobile-menu-toggle');
  var dash = document.createElement('a');
  dash.href = dashboard; dash.className = 'btn btn-primary btn-sm'; dash.textContent = 'Dashboard';
  var out = document.createElement('a');
  out.href = homePath; out.className = 'btn btn-outline-primary btn-sm'; out.textContent = 'Logout';
  out.setAttribute('data-portal-logout', '');
  actions.insertBefore(out, toggle);
  actions.insertBefore(dash, out);
})();

/* Mobile navigation: copies the desktop menu into a simple dropdown */
(function () {
  var btn = document.querySelector('.mobile-menu-toggle');
  var nav = document.querySelector('.main-nav');
  var header = document.querySelector('.site-header');
  if (!btn || !nav || !header) return;
  var panel = document.createElement('nav');
  panel.className = 'mobile-nav';
  panel.id = 'mobile-nav';
  panel.setAttribute('aria-label', 'Mobile navigation');
  panel.innerHTML = nav.innerHTML;
  header.appendChild(panel);
  btn.setAttribute('aria-controls', 'mobile-nav');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', function () {
    var open = panel.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
})();
