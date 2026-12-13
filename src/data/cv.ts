// ข้อมูล CV ทั้งหมดอยู่ไฟล์นี้ เว็บเปิดสาธารณะ: ห้ามใส่เบอร์โทรหรือที่อยู่บ้าน
export const cv = {
  isExample: false,
  name: 'Nutthakit Kotiwet',
  role: 'Full Stack Developer | Mendix Developer',
  location: 'Bangkok, Thailand',
  summary:
    'Full Stack Developer with 10+ years of experience specializing in PHP, Laravel, Angular, SQL Server, PostgreSQL, Node.js, and Mendix. Proven track record in designing and delivering Enterprise Applications, Automation Systems, and Data-driven Solutions that improve business operational efficiency. Strong problem-solving skills with the ability to quickly adapt to and master emerging technologies.',
  links: [
    { label: 'nutthakit.shadow@gmail.com', href: 'mailto:nutthakit.shadow@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/thronejuice' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nutthakit-kotiwet-9462088a/' },
  ],
  skills: [
    { group: 'Backend', items: ['PHP (10+ yrs)', 'Laravel', 'Node.js', 'NestJS', 'Go (Gin)', 'Flask (Python)'] },
    { group: 'Frontend', items: ['Angular', 'AngularJS', 'Bootstrap', 'Tailwind CSS', 'HTML5', 'CSS3'] },
    { group: 'Database & ERP', items: ['SQL Server', 'PostgreSQL', 'MySQL', 'SAP ABAP (MM)'] },
    { group: 'Low-Code & Tools', items: ['Mendix (2 yrs)', 'Docker', 'GitLab / Git', 'Playwright', 'YOLOv8 (Computer Vision)'] },
  ],
  experience: [
    {
      title: 'Software Developer',
      place: 'Suparich',
      period: 'Oct 2026 – Present',
      points: [
        'Developed Marketing CRM System replacing Google Sheets, with edit audit logs, record creation/editing, change history viewing, and task re-assignment to another user when the previous owner leaves the company.',
        'Built Sales Team Check-in System as a PWA that records the location of each customer visit for visit history tracking, and supports job handover to the Installation team together with the site location.',
        'Developing an image-analysis feature using YOLOv8 to detect and mark doors and windows on building plans, automatically counting the total number of doors and windows for quantity take-off (BOQ) estimation. (In development)',
      ],
      tech: 'PHP (CodeIgniter), Bootstrap, jQuery, SQL Server, Next.js, Go (Fiber), PostgreSQL, YOLOv8',
    },
    {
      title: 'Software Developer',
      place: 'Chartered',
      period: 'Jul 2026 – Oct 2026',
      points: [
        'Developed Insurance Sales & Renewal Data Management System serving 60+ users across Commercial Lines (CL), Trade Credit (TC), Reinsurance (RE), and Motor (MT) departments. Automated data recording and email notifications, eliminated paperwork dependency, and enabled real-time transaction tracking and monitoring.',
        'Built Business Development System for Marketing department to manage customer contacts, sales forecasting, and quarterly performance summaries with win/close rate analytics and opportunity pipeline tracking.',
        'Developed Centralized Approval Workflow Service using Laravel 8 supporting core actions (Approve, Rework, Cancel, Delegate) to serve as a unified engine for cross-system integration.',
      ],
      tech: 'PHP (Laravel), Bootstrap, MySQL, WSL, Claude Code, Gemini',
    },
    {
      title: 'Software Developer',
      place: 'MBK',
      period: 'Mar 2024 – Jun 2026',
      points: [
        'Designed ChargeBack Billing System serving 100+ users, supporting 4 pricing models (Fixed Rate, Transaction Base, Allocate Base, Project Base) with multi-stage approval workflow management (Approve, Rework, Cancel, Delegate, Assign). Reduced manual Excel documentation time and automated billing invoice generation for finance department.',
        'Built Loan Installment Tracking System integrated with LINE Official Account for real-time repayment monitoring.',
        'Developed XML file generation system fully compliant with Thai Revenue Department regulations.',
        'Maintained end-to-end property rental tracking and management system serving the real estate sector.',
      ],
      tech: 'PHP, AngularJS, Apache, SQL Server, PostgreSQL, Mendix, Node.js, Go (Gin), NestJS, Playwright, Jira',
    },
    {
      title: 'Software Developer',
      place: 'Icando Plus',
      period: 'Sep 2022 – Feb 2024',
      points: [
        'Developed Sales Management System for logging customer visits and managing appointment schedules.',
        'Built automated nightly stock update system using Batch Processing.',
        'Created Maintenance Request System for fitness facility equipment management.',
        'Developed Asset Management System for tracking equipment and managing inventory.',
      ],
      tech: 'PHP (Laravel), Angular, Tailwind CSS, Docker, MySQL, SQL Server, Flask (Python), GitLab',
    },
    {
      title: 'Software Developer',
      place: 'Kulthorn Kirby Public Company Limited',
      period: 'Aug 2015 – Sep 2022',
      points: [
        'Built TV signal distribution Monitoring System via Android Box.',
        'Developed HR Complaint & Grievance Handling System for employee relations management.',
        'Designed DMA system to extract spare parts data from SAP for compressor production planning and defect reporting.',
        'Built Employee Evaluation System used bi-annually for salary review and promotion decisions.',
        'Developed SAP-integrated Print Tag Sticker system for the compressor manufacturing line.',
      ],
      tech: 'PHP, SQL Server, Bootstrap, C#, SAP ABAP (MM)',
    },
    {
      title: 'Software Developer',
      place: 'IS Software',
      period: 'Jun 2014 – Feb 2015',
      points: [
        'Developed Breakdown Maintenance System and Maintenance Scheduling software for industrial machinery.',
        'Delivered solutions for Toyota, CP (Vietnam), and factories in Rayong Province.',
      ],
      tech: 'PHP, MySQL, HTML, CSS, XAMPP',
    },
  ],
  education: [
    {
      title: 'Bachelor of Science - Information Technology',
      place: 'Mahanakorn University of Technology',
      period: 'Jun 2010 – Dec 2012',
    },
  ],
  certifications: [
    { title: 'Playwright Web Automated Test', provider: 'SkillLane', issued: 'October 2025', id: 'W7MT3HF' },
    { title: 'RESTful API Go & Gin Web Framework', provider: 'SkillLane', issued: 'October 2025', id: 'G3GJAEL' },
  ],
};
