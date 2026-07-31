// Seed data for the GemFi production-readiness checklist.
// Each entry becomes one Todo; `items` become its sub-activities.
// Subsections within a phase (e.g. "Domain & DNS" vs "Nginx" inside
// Phase 1) are flattened into a single sub-activity list, prefixed
// with the subsection name so the grouping isn't lost.

function flatten(sections) {
  const items = [];
  for (const [heading, tasks] of Object.entries(sections)) {
    for (const task of tasks) {
      items.push(heading === '_' ? task : `${heading}: ${task}`);
    }
  }
  return items;
}

export const seedPhases = [
  {
    title: 'Phase 1 – Infrastructure',
    description: 'Domain & DNS, and Nginx configuration.',
    items: flatten({
      'Domain & DNS': [
        'Configure wildcard DNS (*.gemfi.africa)',
        'Obtain wildcard SSL certificate',
        'Force HTTPS',
        'Enable HSTS',
        'Configure automatic SSL renewal',
      ],
      Nginx: [
        'Wildcard server block',
        'Reverse proxy to Gateway',
        'Enable HTTP/2 or HTTP/3',
        'Enable gzip/brotli compression',
        'Hide Nginx version',
        'Configure security headers',
        'Configure rate limiting',
        'Configure request size limits',
        'Configure access logs',
        'Configure error logs',
      ],
    }),
  },
  {
    title: 'Phase 2 – Server Security',
    description: 'Gateway Server, API Server, and Database Server hardening.',
    items: flatten({
      'Gateway Server': [
        'Public IP only on Gateway',
        'Cloudflare proxy enabled',
        'Firewall configured (UFW)',
        'Fail2Ban installed',
        'SSH key authentication only',
        'Disable root SSH login',
        'Change SSH port (optional)',
        'Automatic security updates',
      ],
      'API Server': [
        'No public HTTP access',
        'Allow only Gateway IP',
        'Allow SSH only through VPN',
        'Private network only',
        'Firewall configured',
      ],
      'Database Server': [
        'No public IP',
        'Accept connections only from API server',
        'Database authentication enabled',
        'Encryption at rest',
        'Daily backups',
        'Backup verification',
      ],
    }),
  },
  {
    title: 'Phase 3 – VPN',
    description: 'WireGuard tunnels between Gateway, API, and Database.',
    items: flatten({
      WireGuard: [
        'Install WireGuard',
        'Gateway ↔ API tunnel',
        'API ↔ Database (if separate)',
        'Admin VPN',
        'Disable public SSH',
        'Test failover',
        'Document VPN configuration',
      ],
    }),
  },
  {
    title: 'Phase 4 – Multi-tenancy',
    description: 'Tenant resolution and routing.',
    items: flatten({
      'Tenant Resolution': [
        'Wildcard subdomains',
        'Tenant middleware',
        'Slug generation',
        'Domain validation',
        'Suspended tenant handling',
        'Tenant branding',
        'Tenant-specific configuration',
        'Custom domain support',
      ],
    }),
  },
  {
    title: 'Phase 5 – Authentication',
    description: '',
    items: [
      'JWT access tokens',
      'Refresh tokens',
      'Token rotation',
      'MFA for administrators',
      'Password policy',
      'Session timeout',
      'Login throttling',
      'Device tracking',
      'Audit login history',
    ],
  },
  {
    title: 'Phase 6 – API Security',
    description: '',
    items: [
      'HTTPS everywhere',
      'CORS configured',
      'Rate limiting',
      'Idempotency keys',
      'Correlation IDs',
      'Input validation',
      'Output sanitization',
      'Request size limits',
      'API versioning',
      'Error response standardization',
    ],
  },
  {
    title: 'Phase 7 – Banking Security',
    description: '',
    items: [
      'OTP verification',
      'Transaction PIN',
      'Daily transaction limits',
      'Velocity checks',
      'Duplicate transaction detection',
      'Replay attack prevention',
      'Beneficiary verification',
      'Fraud scoring',
      'Audit trail',
      'Reconciliation jobs',
    ],
  },
  {
    title: 'Phase 8 – Apache Fineract',
    description: '',
    items: [
      'Production database',
      'Daily backups',
      'Health monitoring',
      'Connection pooling',
      'Tenant isolation verified',
      'Performance tuning',
      'Liquibase migrations documented',
      'Disaster recovery plan',
    ],
  },
  {
    title: 'Phase 9 – Logging',
    description: '',
    items: [
      'Structured logs',
      'Correlation IDs',
      'Transaction logs',
      'Authentication logs',
      'Audit logs',
      'Error logs',
      'Centralized logging',
      'Log retention policy',
    ],
  },
  {
    title: 'Phase 10 – Monitoring',
    description: '',
    items: [
      'Server monitoring',
      'Memory usage',
      'CPU monitoring',
      'Disk monitoring',
      'API latency',
      'Database monitoring',
      'Uptime monitoring',
      'Alerting',
      'SSL expiry alerts',
    ],
  },
  {
    title: 'Phase 11 – Backups',
    description: '',
    items: [
      'Database backup',
      'File backup',
      'Configuration backup',
      'Offsite backup',
      'Automated restore testing',
      'Backup encryption',
    ],
  },
  {
    title: 'Phase 12 – Compliance',
    description: '',
    items: [
      'Privacy policy',
      'NDPA compliance',
      'Audit trail',
      'Data retention policy',
      'Encryption policy',
      'Access control policy',
      'Incident response plan',
      'Disaster recovery plan',
      'Business continuity plan',
    ],
  },
  {
    title: 'Phase 13 – NIBSS Readiness',
    description: 'Connectivity, Security, and Operations requirements.',
    items: flatten({
      Connectivity: [
        'Static public IP',
        'IP whitelisting',
        'Site-to-site VPN or approved secure connectivity',
        'Mutual TLS certificates',
        'Time synchronization (NTP)',
        'DNS configured',
      ],
      Security: [
        'Vulnerability assessment completed',
        'Penetration test completed',
        'Critical findings resolved',
        'Secure key management',
        'Certificate management',
        'Secrets stored securely',
      ],
      Operations: [
        'Monitoring dashboard',
        'Incident management process',
        'Change management process',
        'Production deployment process',
        'Rollback procedure',
        'Support contacts documented',
      ],
    }),
  },
  {
    title: 'Phase 14 – Business',
    description: '',
    items: [
      'Terms of Service',
      'Customer onboarding process',
      'KYC workflow',
      'AML workflow',
      'User documentation',
      'Admin documentation',
      'API documentation',
      'Support procedures',
    ],
  },
  {
    title: 'Phase 15 – Production Testing',
    description: '',
    items: [
      'Load testing',
      'Stress testing',
      'Failover testing',
      'Backup restore testing',
      'Security testing',
      'User acceptance testing',
      'Disaster recovery drill',
      'End-to-end transaction testing',
    ],
  },
  {
    title: 'Recommended Implementation Order',
    description: 'High-level sequencing for the GemFi production rollout.',
    items: [
      'Infrastructure (Cloudflare, wildcard DNS, SSL, Nginx)',
      'WireGuard VPN (Gateway ↔ API ↔ Database)',
      'Multi-tenant routing (wildcard subdomains and tenant middleware)',
      'Production hardening (firewalls, SSH, logging, monitoring)',
      'Security controls (MFA, rate limiting, audit logging)',
      'Backup and disaster recovery',
      'Compliance documentation',
      'NIBSS connectivity and certification',
      'Pilot customers',
      'Public launch',
    ],
  },
];
