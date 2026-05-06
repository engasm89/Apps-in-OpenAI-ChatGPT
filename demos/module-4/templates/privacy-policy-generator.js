class PrivacyPolicyGenerator {
  constructor() {
    this.templates = this.loadTemplates();
    this.customizations = new Map();
  }

  // Load privacy policy templates
  loadTemplates() {
    return {
      gdpr: {
        sections: [
          'introduction',
          'data_controller',
          'data_protection_officer',
          'types_of_data_collected',
          'purpose_of_processing',
          'legal_basis',
          'data_retention',
          'user_rights',
          'international_transfers',
          'cookies_and_tracking',
          'security_measures',
          'policy_updates'
        ]
      },
      ccpa: {
        sections: [
          'business_purpose',
          'personal_info_collected',
          'sharing_disclosure',
          'user_rights',
          'opt_out_mechanisms',
          'security_practices'
        ]
      },
      coppa: {
        sections: [
          'parental_consent',
          'data_collection_limits',
          'safety_measures',
          'contact_information'
        ]
      }
    };
  }

  // Generate comprehensive privacy policy
  generatePrivacyPolicy(appInfo, complianceFramework = 'GDPR') {
    const template = this.templates[complianceFramework.toLowerCase()];
    if (!template) {
      throw new Error(`Unsupported compliance framework: ${complianceFramework}`);
    }

    const policy = {
      appName: appInfo.name,
      version: appInfo.version,
      effectiveDate: new Date().toISOString().split('T')[0],
      framework: complianceFramework,
      sections: {}
    };

    // Generate each section
    template.sections.forEach(section => {
      policy.sections[section] = this.generateSection(section, appInfo, complianceFramework);
    });

    return policy;
  }

  // Generate specific policy section
  generateSection(section, appInfo, framework) {
    switch (section) {
      case 'introduction':
        return this.generateIntroduction(appInfo, framework);
      
      case 'data_controller':
        return this.generateDataController(appInfo);
      
      case 'data_protection_officer':
        return this.generateDataProtectionOfficer(appInfo);
      
      case 'types_of_data_collected':
        return this.generateDataTypes(appInfo);
      
      case 'purpose_of_processing':
        return this.generatePurpose(appInfo);
      
      case 'legal_basis':
        return this.generateLegalBasis(appInfo, framework);
      
      case 'data_retention':
        return this.generateDataRetention(appInfo);
      
      case 'user_rights':
        return this.generateUserRights(appInfo, framework);
      
      case 'security_measures':
        return this.generateSecurityMeasures(appInfo);
      
      case 'policy_updates':
        return this.generatePolicyUpdates(appInfo);
      
      case 'cookies_and_tracking':
        return this.generateCookiesTracking(appInfo);
      
      case 'international_transfers':
        return this.generateInternationalTransfers(appInfo, framework);
      
      case 'business_purpose':
        return this.generateBusinessPurpose(appInfo);
      
      case 'personal_info_collected':
        return this.generatePersonalInfoCollected(appInfo);
      
      case 'sharing_disclosure':
        return this.generateSharingDisclosure(appInfo);
      
      case 'user_rights':
        return this.generateCCPAUserRights(appInfo);
      
      case 'opt_out_mechanisms':
        return this.generateOptOutMechanisms(appInfo);
      
      case 'security_practices':
        return this.generateSecurityPractices(appInfo);
      
      case 'parental_consent':
        return this.generateParentalConsent(appInfo);
      
      case 'data_collection_limits':
        return this.generateDataCollectionLimits(appInfo);
      
      case 'safety_measures':
        return this.generateSafetyMeasures(appInfo);
      
      case 'contact_information':
        return this.generateContactInfo(appInfo);
      
      default:
        return this.generateDefaultSection(section, appInfo);
    }
  }

  // Generate introduction section
  generateIntroduction(appInfo, framework) {
    const introTexts = {
      gdpr: `This Privacy Policy describes how ${appInfo.name} ("the App") collects, uses, and protects personal data of users in the European Union and European Economic Area, in compliance with the General Data Protection Regulation (GDPR) and other applicable privacy laws.`,
      ccpa: `This Privacy Policy describes how ${appInfo.name} ("the App") collects, uses, and shares personal information of California residents, in compliance with the California Consumer Privacy Act (CCPA).`,
      coppa: `This Privacy Policy explains how ${appInfo.name} collects and uses information from children under 13 years of age, in compliance with the Children's Online Privacy Protection Act (COPPA).`
    };

    return introTexts[framework.toLowerCase()] || introTexts.gdpr;
  }

  // Generate data controller section
  generateDataController(appInfo) {
    return {
      title: 'Data Controller',
      content: `${appInfo.companyName} is the data controller responsible for personal data processed by ${appInfo.name}.`,
      details: {
        name: appInfo.companyName,
        address: appInfo.companyAddress,
        email: appInfo.privacyEmail,
        phone: appInfo.companyPhone,
        website: appInfo.companyWebsite
      }
    };
  }

  // Generate data types section
  generateDataTypes(appInfo) {
    const dataCategories = {
      identity: ['name', 'email', 'phone', 'address'],
      preferences: ['interests', 'language', 'timezone'],
      usage: ['login_frequency', 'features_used', 'interaction_patterns'],
      technical: ['ip_address', 'device_info', 'browser_info'],
      location: ['city', 'country', 'coordinates']
    };

    const collectedData = {};
    Object.entries(dataCategories).forEach(([category, fields]) => {
      const appFields = appInfo.dataCollection?.[category] || [];
      if (appFields.length > 0) {
        collectedData[category] = {
          fields: appFields,
          purpose: this.getFieldPurpose(category, appFields),
          retention: this.getFieldRetention(category, appInfo),
          sharing: this.getFieldSharing(category, appInfo)
        };
      }
    });

    return {
      title: 'Types of Personal Data Collected',
      content: collectedData
    };
  }

  // Generate purpose section
  generatePurpose(appInfo) {
    return {
      title: 'Purpose of Data Processing',
      content: `${appInfo.name} collects and processes personal data for the following purposes: calculating day/week/month/year remaining time, rendering widget output in ChatGPT, and preserving minimal runtime preferences. All data processing is based on explicit user consent and legitimate interest.`,
      specificPurposes: [
        'Time-left calculation and rendering',
        'Runtime preference management',
        'Service reliability analytics',
        'Error investigation and remediation',
        'User transparency and consent controls'
      ]
    };
  }

  // Generate legal basis section
  generateLegalBasis(appInfo, framework) {
    const legalBases = {
      gdpr: [
        'Consent (Article 6(1)(a))',
        'Contractual necessity (Article 6(1)(b))',
        'Legal obligation (Article 6(1)(c))',
        'Legitimate interests (Article 6(1)(f))'
      ],
      ccpa: [
        'Consumer consent',
        'Business transaction',
        'Marketing purposes',
        'Legal compliance'
      ]
    };

    return {
      title: 'Legal Basis for Processing',
      content: legalBases[framework.toLowerCase()] || legalBases.gdpr,
      applicableBasis: appInfo.legalBasis || ['Consent']
    };
  }

  // Generate data retention section
  generateDataRetention(appInfo) {
    return {
      title: 'Data Retention Period',
      content: `${appInfo.name} retains personal data only as long as necessary to provide the services described in this policy. Personal data is automatically deleted when no longer needed for the original purpose of collection.`,
      retentionSchedule: {
        'User preferences': '30 days after last use',
        'Usage analytics': '90 days aggregated',
        'Session data': '24 hours after session end',
        'Error logs': '1 year for security purposes',
        'Support communications': '2 years for legal compliance'
      }
    };
  }

  // Generate user rights section
  generateUserRights(appInfo) {
    return {
      title: 'User Rights',
      content: `Users of ${appInfo.name} have the following rights regarding their personal data:`,
      rights: [
        {
          right: 'Access',
          description: 'Request access to personal data held about you'
        },
        {
          right: 'Rectification',
          description: 'Request correction of inaccurate personal data'
        },
        {
          right: 'Erasure',
          description: 'Request deletion of personal data (Right to be Forgotten)'
        },
        {
          right: 'Portability',
          description: 'Request transfer of personal data to another service provider'
        },
        {
          right: 'Objection',
          description: 'Object to processing of personal data'
        },
        {
          right: 'Restrict',
          description: 'Limit processing of personal data'
        },
        {
          right: 'Withdraw consent',
          description: 'Withdraw consent at any time'
        }
      ]
    };
  }

  // Generate security measures section
  generateSecurityMeasures(appInfo) {
    return {
      title: 'Security Measures',
      content: `${appInfo.name} implements appropriate technical and organizational measures to protect personal data:`,
      measures: [
        'Encryption of data in transit and at rest using industry-standard protocols',
        'Access controls and authentication mechanisms',
        'Regular security assessments and vulnerability scanning',
        'Secure software development lifecycle',
        'Data minimization and pseudonymization where appropriate',
        'Incident response and notification procedures'
      ]
    };
  }

  // Generate cookies and tracking section
  generateCookiesTracking(appInfo) {
    return {
      title: 'Cookies and Tracking Technologies',
      content: `${appInfo.name} uses the following technologies:`,
      technologies: [
        {
          type: 'Essential Cookies',
          purpose: 'Authentication and session management',
          duration: 'Session-based',
          consent: 'Required for functionality'
        },
        {
          type: 'Analytics Cookies',
          purpose: 'Service improvement and usage analysis',
          duration: '90 days',
          consent: 'User consent required'
        }
      ]
    };
  }

  // Generate international transfers section
  generateInternationalTransfers(appInfo, framework) {
    const transferTexts = {
      gdpr: `Personal data may be transferred to countries outside the EU/EEA only in accordance with GDPR requirements, ensuring adequate protection is maintained.`,
      ccpa: `Personal information may be transferred internationally, with appropriate safeguards and consumer rights maintained.`
    };

    return {
      title: 'International Data Transfers',
      content: transferTexts[framework.toLowerCase()] || transferTexts.gdpr
    };
  }

  // CCPA specific sections
  generateBusinessPurpose(appInfo) {
    return {
      title: 'Business Purpose',
      content: `${appInfo.companyName} collects personal information to provide Time Left calculations and related support services.`
    };
  }

  generatePersonalInfoCollected(appInfo) {
    return {
      title: 'Personal Information Collected',
      categories: [
        {
          category: 'Identifiers',
          examples: ['Name', 'Email address', 'User ID']
        },
        {
          category: 'Demographics',
          examples: ['Age range', 'Location', 'Language preference']
        },
        {
          category: 'Preferences',
          examples: ['News interests', 'Weather preferences', 'Notification settings']
        }
      ]
    };
  }

  generateSharingDisclosure(appInfo) {
    return {
      title: 'Information Sharing and Disclosure',
      content: `${appInfo.name} does not sell personal information to third parties. We may share information only as described in this policy or with user consent.`,
      sharingCategories: [
        'Infrastructure providers for app hosting',
        'Error monitoring and reliability services',
        'Analytics services (anonymized)'
      ]
    };
  }

  generateCCPAUserRights(appInfo) {
    return {
      title: 'California Consumer Privacy Rights',
      rights: [
        {
          right: 'Right to Know',
          description: 'Learn what personal information is collected and how it is used'
        },
        {
          right: 'Right to Delete',
          description: 'Request deletion of personal information'
        },
        {
          right: 'Right to Opt-Out',
          description: 'Opt out of sale of personal information'
        }
      ]
    };
  }

  generateOptOutMechanisms(appInfo) {
    return {
      title: 'Opt-Out Mechanisms',
      mechanisms: [
        {
          method: 'Account Settings',
          description: 'Manage privacy preferences in user dashboard'
        },
        {
          method: 'Email Request',
          description: `Send privacy request to ${appInfo.privacyEmail}`
        },
        {
          method: 'Do Not Track',
          description: 'Browser DNT preference respected'
        }
      ]
    };
  }

  generateSecurityPractices(appInfo) {
    return {
      title: 'Security Practices',
      practices: [
        'SSL/TLS encryption for all data transmissions',
        'Regular security audits and penetration testing',
        'Employee security training and background checks',
        'Incident response plan and breach notification'
      ]
    };
  }

  generateParentalConsent(appInfo) {
    return {
      title: 'Parental Consent Requirements',
      content: `${appInfo.name} does not knowingly collect personal information from children under 13 without verifiable parental consent. Parents can review, modify, or delete their child's information at any time.`,
      verificationMethods: [
        'Email verification',
        'Phone verification',
        'Government ID verification'
      ]
    };
  }

  generateDataCollectionLimits(appInfo) {
    return {
      title: 'Data Collection Limits',
      limits: [
        {
          category: 'Location Data',
          limit: 'Timezone only when required, no precise coordinates',
          purpose: 'Time-left calculation context'
        },
        {
          category: 'Usage Data',
          limit: 'Aggregated interaction counters only',
          purpose: 'Reliability and UX improvements'
        }
      ]
    };
  }

  generateSafetyMeasures(appInfo) {
    return {
      title: 'Safety Measures',
      measures: [
        'Age verification for age-restricted content',
        'Content filtering and moderation',
        'Safe search integration',
        'Parental control features',
        'Reporting mechanisms for inappropriate content'
      ]
    };
  }

  generateContactInfo(appInfo) {
    return {
      title: 'Contact Information',
      content: `For questions about this Privacy Policy or data protection practices, please contact:`,
      contact: {
        email: appInfo.privacyEmail,
        phone: appInfo.supportPhone,
        address: appInfo.companyAddress,
        form: appInfo.privacyFormUrl
      }
    };
  }

  generateDefaultSection(section, appInfo) {
    return {
      title: section.charAt(0).toUpperCase() + section.slice(1).replace(/_/g, ' '),
      content: `This section describes ${section} for ${appInfo.name}. Please refer to the full privacy policy for detailed information.`
    };
  }

  // Generate complete privacy policy document
  generateCompletePolicy(appInfo, options = {}) {
    const policy = this.generatePrivacyPolicy(appInfo, options.framework || 'GDPR');
    
    const document = {
      title: `Privacy Policy - ${appInfo.name}`,
      version: appInfo.version,
      lastUpdated: new Date().toISOString().split('T')[0],
      framework: policy.framework,
      appName: policy.appName,
      sections: policy.sections,
      tableOfContents: this.generateTableOfContents(policy.sections),
      downloadOptions: this.generateDownloadOptions(policy)
    };

    return document;
  }

  // Generate table of contents
  generateTableOfContents(sections) {
    return Object.keys(sections).map(section => ({
      section: section.charAt(0).toUpperCase() + section.slice(1).replace(/_/g, ' '),
      subsections: this.getSubsections(sections[section])
    }));
  }

  getSubsections(section) {
    if (typeof section === 'object' && section.content) {
      if (Array.isArray(section.content)) {
        return section.content.map(item => item.title || item);
      } else if (section.details) {
        return Object.keys(section.details);
      }
    }
    return [];
  }

  // Generate download options
  generateDownloadOptions(policy) {
    return {
      formats: ['HTML', 'PDF', 'Markdown'],
      languages: ['English', 'Spanish', 'French', 'German'],
      accessibility: 'WCAG 2.1 AA compliant'
    };
  }

  // Export policy to different formats
  exportPolicy(policy, format = 'HTML') {
    switch (format.toLowerCase()) {
      case 'html':
        return this.exportToHTML(policy);
      case 'pdf':
        return this.exportToPDF(policy);
      case 'markdown':
        return this.exportToMarkdown(policy);
      default:
        return this.exportToHTML(policy);
    }
  }

  exportToHTML(policy) {
    let html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Privacy Policy - ${policy.appName}</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 20px; }
        h1, h2, h3 { color: #333; }
        h1 { border-bottom: 2px solid #ddd; padding-bottom: 10px; }
        .toc { background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0; }
        .toc ul { list-style: none; padding: 0; }
        .toc li { margin: 5px 0; }
        .section { margin: 30px 0; }
        .rights-list { background: #f9f9f9; padding: 15px; border-radius: 5px; }
    </style>
</head>
<body>
    <h1>Privacy Policy - ${policy.appName}</h1>
    <p><strong>Effective Date:</strong> ${policy.effectiveDate}</p>
    <p><strong>Framework:</strong> ${policy.framework}</p>
    
    <div class="toc">
        <h2>Table of Contents</h2>
        <ul>`;

    policy.tableOfContents.forEach(item => {
      html += `            <li><a href="#${item.section.toLowerCase().replace(/\s+/g, '-')}">${item.section}</a></li>`;
    });

    html += `        </ul>
    </div>`;

    // Generate sections
    Object.entries(policy.sections).forEach(([key, section]) => {
      html += `
    <div class="section" id="${key.toLowerCase().replace(/\s+/g, '-')}">
        <h2>${section.title}</h2>`;
      
      if (section.content) {
        if (typeof section.content === 'string') {
          html += `<p>${section.content}</p>`;
        } else if (Array.isArray(section.content)) {
          html += '<ul>';
          section.content.forEach(item => {
            if (typeof item === 'string') {
              html += `<li>${item}</li>`;
            } else if (typeof item === 'object') {
              html += `<li><strong>${item.title || item}</strong>: ${item.description || item}</li>`;
            }
          });
          html += '</ul>';
        } else if (typeof section.content === 'object') {
          if (section.content.details) {
            html += '<div class="details">';
            Object.entries(section.content.details).forEach(([subKey, subValue]) => {
              html += `<h3>${subKey}</h3><p>${subValue}</p>`;
            });
            html += '</div>';
          }
          if (section.content.rights) {
            html += '<div class="rights-list">';
            section.content.rights.forEach(right => {
              html += `<p><strong>${right.right}:</strong> ${right.description}</p>`;
            });
            html += '</div>';
          }
        }
      }
      
      html += `    </div>`;
    });

    html += `
</body>
</html>`;

    return html;
  }

  exportToMarkdown(policy) {
    let markdown = `# Privacy Policy - ${policy.appName}\n\n`;
    markdown += `**Effective Date:** ${policy.effectiveDate}\n`;
    markdown += `**Framework:** ${policy.framework}\n\n`;
    
    markdown += `## Table of Contents\n\n`;
    policy.tableOfContents.forEach(item => {
      markdown += `- [${item.section}](#${item.section.toLowerCase().replace(/\s+/g, '-')})\n`;
    });

    markdown += '\n## Sections\n\n';
    Object.entries(policy.sections).forEach(([key, section]) => {
      markdown += `### ${section.title}\n\n`;
      
      if (section.content) {
        if (typeof section.content === 'string') {
          markdown += `${section.content}\n\n`;
        } else if (Array.isArray(section.content)) {
          section.content.forEach(item => {
            markdown += `- ${typeof item === 'string' ? item : `${item.title || item}: ${item.description || item}`}\n`;
          });
          markdown += '\n';
        } else if (typeof section.content === 'object') {
          Object.entries(section.content).forEach(([subKey, subValue]) => {
            markdown += `#### ${subKey}\n\n${subValue}\n\n`;
          });
        }
      }
    });

    return markdown;
  }

  exportToPDF(policy) {
    // In real implementation, this would use a PDF library like Puppeteer or jsPDF
    return {
      format: 'PDF',
      content: 'PDF generation would be implemented with a proper PDF library',
      note: 'For demo purposes, returning HTML content'
    };
  }
}

module.exports = PrivacyPolicyGenerator;
