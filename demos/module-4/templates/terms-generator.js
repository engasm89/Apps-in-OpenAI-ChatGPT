class TermsOfServiceGenerator {
  constructor() {
    this.templates = this.loadTemplates();
    this.customizations = new Map();
  }

  // Load terms templates
  loadTemplates() {
    return {
      standard: {
        sections: [
          'acceptance_of_terms',
          'services_provided',
          'user_obligations',
          'intellectual_property',
          'disclaimer_of_warranties',
          'limitation_of_liability',
          'indemnification',
          'termination',
          'governing_law',
          'dispute_resolution',
          'general_provisions'
        ]
      },
      saas: {
        sections: [
          'subscription_and_billing',
          'service_levels',
          'usage_rules',
          'data_and_privacy',
          'uptime_and_availability',
          'customer_support',
          'refund_policy',
          'changes_to_terms'
        ]
      },
      app_store: {
        sections: [
          'app_submission_guidelines',
          'content_policies',
          'technical_requirements',
          'review_process',
          'approval_criteria',
          'post_launch_obligations',
          'removal_and_suspension'
        ]
      }
    };
  }

  // Generate comprehensive terms of service
  generateTermsOfService(appInfo, templateType = 'standard') {
    const template = this.templates[templateType];
    if (!template) {
      throw new Error(`Unsupported template type: ${templateType}`);
    }

    const terms = {
      appName: appInfo.name,
      version: appInfo.version,
      effectiveDate: new Date().toISOString().split('T')[0],
      templateType,
      sections: {}
    };

    // Generate each section
    template.sections.forEach(section => {
      terms.sections[section] = this.generateSection(section, appInfo, templateType);
    });

    return terms;
  }

  // Generate specific terms section
  generateSection(section, appInfo, templateType) {
    switch (section) {
      case 'acceptance_of_terms':
        return this.generateAcceptanceTerms(appInfo);
      
      case 'services_provided':
        return this.generateServicesProvided(appInfo);
      
      case 'user_obligations':
        return this.generateUserObligations(appInfo);
      
      case 'intellectual_property':
        return this.generateIntellectualProperty(appInfo);
      
      case 'disclaimer_of_warranties':
        return this.generateDisclaimerWarranties(appInfo);
      
      case 'limitation_of_liability':
        return this.generateLimitationLiability(appInfo);
      
      case 'indemnification':
        return this.generateIndemnification(appInfo);
      
      case 'termination':
        return this.generateTermination(appInfo);
      
      case 'governing_law':
        return this.generateGoverningLaw(appInfo);
      
      case 'dispute_resolution':
        return this.generateDisputeResolution(appInfo);
      
      case 'general_provisions':
        return this.generateGeneralProvisions(appInfo);
      
      // SaaS specific sections
      case 'subscription_and_billing':
        return this.generateSubscriptionBilling(appInfo);
      
      case 'service_levels':
        return this.generateServiceLevels(appInfo);
      
      case 'usage_rules':
        return this.generateUsageRules(appInfo);
      
      case 'data_and_privacy':
        return this.generateDataPrivacy(appInfo);
      
      case 'uptime_and_availability':
        return this.generateUptimeAvailability(appInfo);
      
      case 'customer_support':
        return this.generateCustomerSupport(appInfo);
      
      case 'refund_policy':
        return this.generateRefundPolicy(appInfo);
      
      case 'changes_to_terms':
        return this.generateChangesToTerms(appInfo);
      
      // App Store specific sections
      case 'app_submission_guidelines':
        return this.generateAppSubmissionGuidelines(appInfo);
      
      case 'content_policies':
        return this.generateContentPolicies(appInfo);
      
      case 'technical_requirements':
        return this.generateTechnicalRequirements(appInfo);
      
      case 'review_process':
        return this.generateReviewProcess(appInfo);
      
      case 'approval_criteria':
        return this.generateApprovalCriteria(appInfo);
      
      case 'post_launch_obligations':
        return this.generatePostLaunchObligations(appInfo);
      
      case 'removal_and_suspension':
        return this.generateRemovalSuspension(appInfo);
      
      default:
        return this.generateDefaultSection(section, appInfo);
    }
  }

  // Standard terms sections
  generateAcceptanceTerms(appInfo) {
    return {
      title: 'Acceptance of Terms',
      content: `By using ${appInfo.name}, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, you may not access or use the service.`,
      acceptanceMethods: [
        'Clicking "I Agree" button during registration',
        'Continuing to use the service after notice of changes',
        'Providing payment information for subscription services'
      ]
    };
  }

  generateServicesProvided(appInfo) {
    return {
      title: 'Services Provided',
      content: `${appInfo.name} provides time-remaining insights and related utility features including:`,
      services: [
        {
          name: 'Time Remaining',
          description: 'Remaining time across day, week, month, and year',
          features: ['Day progress', 'Week progress', 'Month progress', 'Year progress']
        },
        {
          name: 'Widget Rendering',
          description: 'In-chat widget rendering with runtime bridge integration',
          features: ['Tool output hydration', 'Theme handling', 'Structured output display']
        }
      ]
    };
  }

  generateUserObligations(appInfo) {
    return {
      title: 'User Obligations',
      content: 'Users agree to:',
      obligations: [
        {
          category: 'Account Security',
          items: [
            'Maintain password confidentiality',
            'Report unauthorized access immediately',
            'Use account only for lawful purposes',
            'Keep contact information current'
          ]
        },
        {
          category: 'Content Usage',
          items: [
            'Use services for lawful purposes only',
            'Respect intellectual property rights',
            'Do not interfere with service operation',
            'Comply with applicable laws and regulations'
          ]
        },
        {
          category: 'Data Accuracy',
          items: [
            'Provide accurate information for personalization',
            'Update profile information when it changes',
            'Report errors or issues with provided data'
          ]
        }
      ]
    };
  }

  generateIntellectualProperty(appInfo) {
    return {
      title: 'Intellectual Property Rights',
      content: `All content, features, and functionality of ${appInfo.name} are owned by ${appInfo.companyName} and are protected by intellectual property laws.`,
      rights: [
        {
          type: 'App Content',
          description: 'All app content, including text, graphics, and user interface elements'
        },
        {
          type: 'User Generated Content',
          description: 'Content submitted by users remains their property, with license to ${appInfo.companyName} to use, modify, and display'
        },
        {
          type: 'Third-Party Content',
          description: 'Third-party services and content are subject to their respective terms and privacy policies'
        }
      ],
      restrictions: [
        'No reverse engineering or decompilation',
        'No reproduction or redistribution',
        'No creation of derivative works',
        'Respect copyright and trademark notices'
      ]
    };
  }

  generateDisclaimerWarranties(appInfo) {
    return {
      title: 'Disclaimer of Warranties',
      content: `${appInfo.name} is provided "as is" without warranties of any kind, whether express or implied.`,
      disclaimers: [
        'No warranty of merchantability or fitness for a particular purpose',
        'No guarantee of uninterrupted or error-free operation',
        'No guarantee of data accuracy or completeness',
        'Third-party services provided without warranty'
      ],
      userResponsibilities: [
        'Backup important data',
        'Use at own risk',
        'Verify information accuracy',
        'Report issues promptly'
      ]
    };
  }

  generateLimitationLiability(appInfo) {
    return {
      title: 'Limitation of Liability',
      content: `To the maximum extent permitted by law, ${appInfo.companyName} shall not be liable for any indirect, incidental, special, or consequential damages.`,
      limitations: [
        {
          type: 'Service Availability',
          description: 'Not liable for service interruptions or downtime'
        },
        {
          type: 'Data Accuracy',
          description: 'Not liable for inaccuracies in third-party data sources'
        },
        {
          type: 'User Actions',
          description: 'Not liable for user actions or decisions based on app content'
        },
        {
          type: 'Financial Losses',
          description: 'Not liable for any financial losses resulting from app usage'
        }
      ],
      maxLiability: `In no event shall ${appInfo.companyName}'s total liability exceed the amount paid by you for the service during the twelve months preceding the claim.`
    };
  }

  generateIndemnification(appInfo) {
    return {
      title: 'Indemnification',
      content: `You agree to indemnify and hold harmless ${appInfo.companyName} from any claims arising from your use of ${appInfo.name} or violation of these terms.`,
      userIndemnifies: [
        'Any breach of user obligations',
        'Violation of intellectual property rights',
        'Improper use of the service',
        'Submission of false or misleading information'
      ],
      exceptions: [
        'Willful misconduct by ${appInfo.companyName}',
        'Force majeure events',
        'Changes to third-party services'
      ]
    };
  }

  generateTermination(appInfo) {
    return {
      title: 'Termination',
      content: `Either party may terminate these terms at any time with or without notice.`,
      terminationRights: [
        {
          party: 'User',
          rights: [
            'Stop using the service',
            'Request data deletion',
            'Receive pro-rated refund for unused services'
          ]
        },
        {
          party: 'Company',
          rights: [
            'Suspend or terminate access',
            'Delete user account after reasonable period',
            'Provide final data export'
          ]
        }
      ],
      postTermination: [
        'Survival of confidentiality obligations',
        'Payment of all accrued charges',
        'Return of user data upon request'
      ],
      effectOfTermination: 'Termination will not affect any pre-existing rights or obligations.'
    };
  }

  generateGoverningLaw(appInfo) {
    return {
      title: 'Governing Law',
      content: `These terms shall be governed by and construed in accordance with the laws of the jurisdiction where ${appInfo.companyName} is located, without regard to conflict of law provisions.`,
      jurisdiction: appInfo.companyJurisdiction || 'California, USA',
      disputeResolution: 'Any disputes shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.'
    };
  }

  generateDisputeResolution(appInfo) {
    return {
      title: 'Dispute Resolution',
      content: `Any disputes arising from these terms shall be resolved through the following process:`,
      process: [
        'Informal discussion between parties',
        'Mediation through neutral third-party service',
        'Binding arbitration as final resolution',
        'Class action waiver by users'
      ],
      arbitration: {
        location: appInfo.companyJurisdiction || 'California, USA',
        rules: 'American Arbitration Association rules',
        costs: 'Each party bears their own costs'
      }
    };
  }

  generateGeneralProvisions(appInfo) {
    return {
      title: 'General Provisions',
      content: 'Additional terms that govern the use of ${appInfo.name}:',
      provisions: [
        {
          type: 'Entire Agreement',
          description: 'These terms constitute the entire agreement between you and ${appInfo.companyName}'
        },
        {
          type: 'Severability',
          description: 'If any provision is found invalid, the remaining provisions remain in effect'
        },
        {
          type: 'Waiver',
          description: 'Failure to enforce any provision shall not be deemed a waiver of other provisions'
        },
        {
          type: 'Notices',
          description: 'All notices shall be in writing and sent to the email address associated with your account'
        },
        {
          type: 'Assignment',
          description: 'You may not assign or transfer your rights without prior written consent'
        }
      ]
    };
  }

  // SaaS specific sections
  generateSubscriptionBilling(appInfo) {
    return {
      title: 'Subscription and Billing',
      content: `Subscription and billing terms for ${appInfo.name}:`,
      billing: {
        plans: [
          {
            name: 'Basic',
            price: '$0/month',
            features: ['Time-left progress widget', 'Basic rendering support']
          },
          {
            name: 'Premium',
            price: '$9.99/month',
            features: ['Advanced customization', 'Extended analytics', 'Priority support']
          }
        ],
        payment: {
          methods: ['Credit card', 'PayPal', 'Bank transfer'],
          currency: 'USD',
          cycle: 'Monthly',
          autoRenewal: true
        },
        refunds: {
          policy: '30-day money-back guarantee',
          process: 'Request through account settings or support',
          conditions: ['Unused service', 'Service dissatisfaction']
        }
      }
    };
  }

  generateServiceLevels(appInfo) {
    return {
      title: 'Service Levels',
      content: `${appInfo.name} offers the following service levels:`,
      levels: [
        {
          name: 'Free',
          description: 'Basic time-left utility experience',
          limitations: ['Limited features', 'Advertisements', 'Basic support']
        },
        {
          name: 'Premium',
          description: 'Full-featured time-left experience without ads',
          limitations: ['None', 'Priority support', 'Advanced features']
        }
      ]
    };
  }

  generateUsageRules(appInfo) {
    return {
      title: 'Usage Rules',
      content: `Acceptable use policy for ${appInfo.name}:`,
      rules: [
        {
          category: 'Prohibited Uses',
          items: [
            'Commercial exploitation without permission',
            'Reverse engineering or decompilation',
            'Distribution of copyrighted material',
            'Interference with service operation'
          ]
        },
        {
          category: 'Fair Use',
          items: [
            'Personal, non-commercial use only',
            'Respect intellectual property rights',
            'Compliance with rate limits and usage quotas'
          ]
        },
        {
          category: 'API Usage',
          items: [
            'Rate limits: 100 requests per hour',
            'Concurrent sessions: Maximum 3 per account',
            'Data retention: User data deleted 30 days after account closure'
          ]
        }
      ]
    };
  }

  generateDataPrivacy(appInfo) {
    return {
      title: 'Data Privacy and Security',
      content: `How ${appInfo.name} handles your data:`,
      practices: [
        {
          category: 'Data Collection',
          description: 'Only collect data necessary for service provision',
          types: ['Personal information', 'Usage data', 'Device information'],
          consent: 'Explicit user consent required'
        },
        {
          category: 'Data Protection',
          description: 'Implement appropriate security measures',
          measures: ['Encryption', 'Access controls', 'Regular security audits']
        },
        {
          category: 'Data Sharing',
          description: 'Do not sell or share personal data with third parties',
          exceptions: ['Legal requirements', 'User consent', 'Anonymized data']
        }
      ]
    };
  }

  generateUptimeAvailability(appInfo) {
    return {
      title: 'Uptime and Availability',
      content: `Service availability commitments for ${appInfo.name}:`,
      commitments: [
        {
          metric: 'Uptime Target',
          value: '99.9%',
          description: 'Service availability target excluding scheduled maintenance'
        },
        {
          metric: 'Maintenance Windows',
          value: 'Sunday 2:00-4:00 UTC',
          description: 'Scheduled maintenance period with advance notice'
        },
        {
          metric: 'Response Time',
          value: '<2 seconds',
          description: 'Target response time for API calls'
        },
        {
          metric: 'Incident Response',
          value: '4 hours',
          description: 'Maximum time to acknowledge and respond to service incidents'
        }
      ]
    };
  }

  generateCustomerSupport(appInfo) {
    return {
      title: 'Customer Support',
      content: `Support channels and response times for ${appInfo.name}:`,
      channels: [
        {
          type: 'Email Support',
          address: appInfo.supportEmail,
          responseTime: '24 hours'
        },
        {
          type: 'Documentation',
          location: appInfo.documentationUrl,
          responseTime: 'Self-service'
        },
        {
          type: 'Community Forum',
          location: appInfo.communityUrl,
          responseTime: 'Best effort'
        }
      ],
      sla: {
        responseTime: 'Initial response within 24 hours, resolution within 72 hours',
        availability: 'Support available Monday-Friday, 9 AM-5 PM EST'
      }
    };
  }

  generateRefundPolicy(appInfo) {
    return {
      title: 'Refund Policy',
      content: `Refund terms for ${appInfo.name}:`,
      policy: {
        eligibility: 'Refunds available within 30 days of purchase',
        process: 'Submit refund request through account settings',
        timeline: 'Refunds processed within 5-7 business days',
        conditions: [
          'Service not meeting described specifications',
          'Technical issues on user side',
          'Violation of terms of service'
        ],
        exceptions: [
          'Setup fees or one-time charges',
          'Custom development work',
          'Data storage costs after cancellation'
        ]
      }
    };
  }

  generateChangesToTerms(appInfo) {
    return {
      title: 'Changes to Terms',
      content: `How ${appInfo.name} may modify these terms:`,
      changes: {
        notification: [
          'Email notification 30 days before changes',
          'In-app notification for immediate changes',
          'Website announcement for major changes'
        ],
        acceptance: {
          implied: 'Continued use constitutes acceptance of changes',
          explicit: 'Clicking "I Agree" after review of changes',
          rejection: 'Stop using service if you do not agree to new terms'
        },
        effectiveDate: 'Changes take effect on specified date'
      }
    };
  }

  // App Store specific sections
  generateAppSubmissionGuidelines(appInfo) {
    return {
      title: 'App Submission Guidelines',
      content: `Guidelines for submitting apps to ChatGPT App Store:`,
      guidelines: {
        quality: [
          'Functional app with clear value proposition',
          'Comprehensive testing and bug-free operation',
          'Professional UI/UX design',
          'Compliance with all platform requirements'
        ],
        technical: [
          'Response time under 2000ms',
          '99.9% uptime reliability',
          'Proper error handling and logging',
          'Security best practices implementation'
        ],
        content: [
          'No prohibited or restricted content',
          'Accurate app description and metadata',
          'Required privacy policy and terms of service',
          'Appropriate visual assets (screenshots, icons)',
          'Compliance with ChatGPT usage policies'
        ],
        review: [
          'Initial review: 5-7 business days',
          'Resubmission: 2-3 business days for fixes',
          'Expedited review available for critical fixes'
        ]
      }
    };
  }

  generateContentPolicies(appInfo) {
    return {
      title: 'Content Policies',
      content: `Content standards for ${appInfo.name}:`,
      policies: [
        {
          category: 'Prohibited Content',
          items: [
            'Hate speech, violence, adult content',
            'Illegal activities or content',
            'Copyright infringement',
            'Misleading or fraudulent content'
          ]
        },
        {
          category: 'User-Generated Content',
          policy: 'Users retain rights to their content',
          moderation: 'Automated and manual content review',
          liability: 'Platform not responsible for user content'
        },
        {
          category: 'Intellectual Property',
          policy: 'Respect third-party intellectual property',
          attribution: 'Proper attribution for all content sources'
        }
      ]
    };
  }

  generateTechnicalRequirements(appInfo) {
    return {
      title: 'Technical Requirements',
      content: `Technical specifications for ${appInfo.name}:`,
      requirements: {
        platform: [
          'ChatGPT Apps SDK compatibility',
          'MCP server implementation',
          'Web component standards compliance'
        ],
        performance: [
          'Response time: <2000ms for 95th percentile',
          'Uptime: 99.9% availability',
          'Concurrent users: Support for 1000+ concurrent users'
        ],
        security: [
          'HTTPS encryption (TLS 1.2+)',
          'OAuth 2.0 authentication',
          'Content Security Policy (CSP)',
          'Regular security audits'
        ],
        compatibility: [
          'Modern browsers (Chrome, Firefox, Safari, Edge)',
          'Mobile devices (iOS 12+, Android 8+)',
          'ChatGPT platform requirements'
        ]
      }
    };
  }

  generateReviewProcess(appInfo) {
    return {
      title: 'App Review Process',
      content: `Review process for ${appInfo.name}:`,
      stages: [
        {
          name: 'Automated Validation',
          description: 'Technical and compliance checks',
          duration: '1-2 business days',
          criteria: ['Functionality', 'Security', 'Performance', 'Compliance']
        },
        {
          name: 'Human Review',
          description: 'Comprehensive review by ChatGPT team',
          duration: '3-5 business days',
          criteria: ['User experience', 'Content quality', 'App store compliance']
        },
        {
          name: 'Security Assessment',
          description: 'Security audit and vulnerability assessment',
          duration: '2-3 business days',
          criteria: ['Data protection', 'Encryption', 'Authentication']
        }
      ],
      feedback: {
        communication: 'Detailed feedback provided for any issues',
        resubmission: 'Clear timeline for addressing feedback',
        approval: 'Final approval and publication to app store'
      }
    };
  }

  generateApprovalCriteria(appInfo) {
    return {
      title: 'App Approval Criteria',
      content: `Criteria for ${appInfo.name} approval:`,
      criteria: {
        quality: [
          'Functional and stable app',
          'Professional user interface',
          'Comprehensive testing coverage',
          'Clear value proposition'
        ],
        compliance: [
          'GDPR and CCPA compliance',
          'Privacy policy and terms of service',
          'Data minimization and consent mechanisms',
          'Security best practices'
        ],
        userExperience: [
          'Intuitive navigation and interaction',
          'Responsive design for all devices',
          'Accessibility compliance (WCAG 2.1 AA)',
          'Clear documentation and support'
        ]
      }
    };
  }

  generatePostLaunchObligations(appInfo) {
    return {
      title: 'Post-Launch Obligations',
      content: `Obligations after ${appInfo.name} approval:`,
      obligations: {
        maintenance: [
          'Regular updates and bug fixes',
          'Security patches and vulnerability fixes',
          'Performance optimization',
          'User feedback incorporation'
        ],
        monitoring: [
          'Performance metrics tracking',
          'Error rate monitoring',
          'User satisfaction measurement',
          'Compliance monitoring'
        ],
        support: [
          'Customer support channels maintenance',
          'Documentation updates',
          'Community management'
        ],
        compliance: [
          'Ongoing compliance audits',
          'Policy updates as needed',
          'Regulatory requirement monitoring'
        ]
      }
    };
  }

  generateRemovalSuspension(appInfo) {
    return {
      title: 'App Removal and Suspension',
      content: `Circumstances for ${appInfo.name} removal or suspension:`,
      grounds: [
        {
          type: 'Policy Violation',
          description: 'Repeated violations of ChatGPT platform policies',
          process: 'Warning, temporary suspension, then removal'
        },
        {
          type: 'Security Issues',
          description: 'Critical security vulnerabilities or data breaches',
          process: 'Immediate suspension pending investigation'
        },
        {
          type: 'User Harm',
          description: 'App causes harm to users or violates safety standards',
          process: 'Immediate removal and user notification'
        },
        {
          type: 'Non-compliance',
          description: 'Failure to address compliance issues within specified timeframe',
          process: 'Suspension until compliance achieved'
        }
      ],
      process: {
        notification: 'Written notice with specific grounds and timeline',
        appeal: 'Right to appeal decision within 30 days',
        dataExport: 'User data export within 30 days of removal',
        transition: 'Assistance with user transition to alternative services'
      }
    };
  }

  // Generate default section for unknown sections
  generateDefaultSection(section, appInfo) {
    return {
      title: section.charAt(0).toUpperCase() + section.slice(1).replace(/_/g, ' '),
      content: `This section describes ${section} for ${appInfo.name}. Please refer to the complete terms of service for detailed information.`
    };
  }

  // Generate complete terms document
  generateCompleteTerms(appInfo, options = {}) {
    const terms = this.generateTermsOfService(appInfo, options.templateType || 'standard');
    
    const document = {
      title: `Terms of Service - ${appInfo.name}`,
      version: appInfo.version,
      lastUpdated: new Date().toISOString().split('T')[0],
      templateType: terms.templateType,
      appName: appInfo.name,
      sections: terms.sections,
      tableOfContents: this.generateTableOfContents(terms.sections),
      downloadOptions: this.generateDownloadOptions(terms)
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

  // Get subsections
  getSubsections(section) {
    if (typeof section === 'object' && section.content) {
      if (Array.isArray(section.content)) {
        return section.content.map(item => item.title || item);
      } else if (section.content.details) {
        return Object.keys(section.content.details);
      }
    }
    return [];
  }

  // Export terms to different formats
  exportTerms(terms, format = 'HTML') {
    switch (format.toLowerCase()) {
      case 'html':
        return this.exportToHTML(terms);
      case 'markdown':
        return this.exportToMarkdown(terms);
      default:
        return this.exportToHTML(terms);
    }
  }

  exportToHTML(terms) {
    let html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Terms of Service - ${terms.appName}</title>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 20px; }
        h1, h2, h3 { color: #333; }
        h1 { border-bottom: 2px solid #ddd; padding-bottom: 10px; }
        .toc { background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 20px 0; }
        .toc ul { list-style: none; padding: 0; }
        .toc li { margin: 5px 0; }
        .section { margin: 30px 0; }
        .rights-list { background: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0; }
        .rights-list li { margin: 5px 0; }
    </style>
</head>
<body>
    <h1>Terms of Service - ${terms.appName}</h1>
    <p><strong>Effective Date:</strong> ${terms.effectiveDate}</p>
    <p><strong>Template Type:</strong> ${terms.templateType}</p>
    
    <div class="toc">
        <h2>Table of Contents</h2>
        <ul>`;

    terms.tableOfContents.forEach(item => {
      html += `            <li><a href="#${item.section.toLowerCase().replace(/\s+/g, '-')}">${item.section}</a></li>`;
    });

    html += `        </ul>
    </div>`;

    // Generate sections
    Object.entries(terms.sections).forEach(([key, section]) => {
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
            Object.entries(section.content).forEach(([subKey, subValue]) => {
              html += `<h3>${subKey}</h3><p>${subValue}</p>`;
            });
            html += '</div>';
          }
          if (section.content.rights) {
            html += '<div class="rights-list">';
            section.content.rights.forEach(right => {
              html += `<li><strong>${right.right}:</strong> ${right.description}</li>`;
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

  exportToMarkdown(terms) {
    let markdown = `# Terms of Service - ${terms.appName}\n\n`;
    markdown += `**Effective Date:** ${terms.effectiveDate}\n`;
    markdown += `**Template Type:** ${terms.templateType}\n\n`;
    
    markdown += `## Table of Contents\n\n`;
    terms.tableOfContents.forEach(item => {
      markdown += `- [${item.section}](#${item.section.toLowerCase().replace(/\s+/g, '-')})\n`;
    });

    markdown += '\n## Sections\n\n';
    Object.entries(terms.sections).forEach(([key, section]) => {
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
          if (section.content.details) {
            Object.entries(section.content).forEach(([subKey, subValue]) => {
              markdown += `#### ${subKey}\n\n${subValue}\n\n`;
            });
          }
          if (section.content.rights) {
            section.content.rights.forEach(right => {
              markdown += `**${right.right}:** ${right.description}\n`;
            });
          }
        }
      }
    });

    return markdown;
  }
}

module.exports = TermsOfServiceGenerator;
