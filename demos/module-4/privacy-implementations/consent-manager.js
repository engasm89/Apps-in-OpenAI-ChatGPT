class ConsentManager {
  constructor() {
    this.consents = new Map();
    this.policies = new Map();
    this.auditTrail = [];
    this.userPreferences = new Map();
  }

  // Initialize consent framework
  initializeConsentFramework(consentConfig) {
    this.policies.set('data_collection', {
      purpose: 'Provide Time Left progress calculations in ChatGPT widget context',
      legalBasis: 'User consent and legitimate interest',
      categories: ['time_context', 'usage'],
      retentionPeriod: '30_days',
      sharing: 'none',
      automatedDecisionMaking: false
    });

    this.policies.set('analytics', {
      purpose: 'Improve app performance and user experience',
      legalBasis: 'Legitimate interest',
      categories: ['technical', 'behavioral'],
      retentionPeriod: '90_days',
      sharing: 'aggregated_anonymous',
      automatedDecisionMaking: true
    });

    this.policies.set('marketing', {
      purpose: 'Communicate new features and updates',
      legalBasis: 'Explicit consent',
      categories: ['contact', 'preferences'],
      retentionPeriod: '365_days',
      sharing: 'none',
      automatedDecisionMaking: false
    });
  }

  // Request user consent
  async requestConsent(userId, consentType, context = {}) {
    const consentId = this.generateConsentId();
    const policy = this.policies.get(consentType);
    
    if (!policy) {
      throw new Error(`Unknown consent type: ${consentType}`);
    }

    const consentRequest = {
      id: consentId,
      userId,
      type: consentType,
      purpose: policy.purpose,
      legalBasis: policy.legalBasis,
      categories: policy.categories,
      retentionPeriod: policy.retentionPeriod,
      sharing: policy.sharing,
      context,
      timestamp: new Date().toISOString(),
      status: 'pending',
      expiresAt: this.calculateExpiryDate(30) // 30 days
    };

    this.consents.set(consentId, consentRequest);

    // Log consent request
    this.auditTrail.push({
      action: 'consent_requested',
      consentId,
      userId,
      type: consentType,
      timestamp: consentRequest.timestamp,
      context
    });

    return consentRequest;
  }

  // Record user consent response
  recordConsentResponse(consentId, response, metadata = {}) {
    const consent = this.consents.get(consentId);
    
    if (!consent) {
      throw new Error(`Consent request not found: ${consentId}`);
    }

    consent.response = response;
    consent.responseTimestamp = new Date().toISOString();
    consent.metadata = metadata;

    if (response.granted) {
      consent.status = 'active';
      consent.grantedAt = consent.responseTimestamp;
      consent.expiresAt = this.calculateExpiryDate(
        this.getRetentionDays(consent.type)
      );

      // Store active consent
      this.consents.set(consentId, consent);

      // Update user preferences
      this.updateUserPreferences(consent.userId, consent.type, true);
    } else {
      consent.status = 'denied';
      consent.deniedAt = consent.responseTimestamp;
      
      // Update user preferences
      this.updateUserPreferences(consent.userId, consent.type, false);
    }

    // Log response
    this.auditTrail.push({
      action: 'consent_responded',
      consentId,
      response,
      timestamp: consent.responseTimestamp,
      metadata
    });

    return consent;
  }

  // Check if consent is valid
  isConsentValid(consentId) {
    const consent = this.consents.get(consentId);
    
    if (!consent) {
      return { valid: false, reason: 'consent_not_found' };
    }

    if (consent.status !== 'active') {
      return { valid: false, reason: 'consent_not_active' };
    }

    if (new Date() > new Date(consent.expiresAt)) {
      return { valid: false, reason: 'consent_expired' };
    }

    return { valid: true, consent };
  }

  // Get user's current consent status
  getUserConsentStatus(userId) {
    const userConsents = Array.from(this.consents.values())
      .filter(consent => consent.userId === userId && consent.status === 'active');

    return {
      userId,
      activeConsents: userConsents.map(consent => ({
        id: consent.id,
        type: consent.type,
        purpose: consent.purpose,
        grantedAt: consent.grantedAt,
        expiresAt: consent.expiresAt,
        categories: consent.categories,
        canWithdraw: true
      })),
      summary: {
        totalActive: userConsents.length,
        categories: this.getConsentCategories(userConsents),
        nextExpiry: this.getNextExpiryDate(userConsents)
      }
    };
  }

  // Withdraw consent
  withdrawConsent(consentId, reason = '') {
    const consent = this.consents.get(consentId);
    
    if (!consent) {
      throw new Error(`Consent not found: ${consentId}`);
    }

    if (consent.status !== 'active') {
      throw new Error(`Cannot withdraw inactive consent: ${consentId}`);
    }

    // Update consent status
    consent.status = 'withdrawn';
    consent.withdrawnAt = new Date().toISOString();
    consent.withdrawalReason = reason;

    // Remove from active consents
    this.consents.delete(consentId);

    // Update user preferences
    this.updateUserPreferences(consent.userId, consent.type, false);

    // Log withdrawal
    this.auditTrail.push({
      action: 'consent_withdrawn',
      consentId,
      reason,
      timestamp: consent.withdrawnAt
    });

    return {
      success: true,
      consentId,
      withdrawnAt: consent.withdrawnAt,
      message: 'Consent successfully withdrawn'
    };
  }

  // Update consent preferences
  updateConsentPreferences(userId, preferences) {
    this.userPreferences.set(userId, {
      ...this.userPreferences.get(userId),
      ...preferences,
      updatedAt: new Date().toISOString()
    });

    this.auditTrail.push({
      action: 'preferences_updated',
      userId,
      preferences,
      timestamp: new Date().toISOString()
    });
  }

  // Get consent audit trail
  getConsentAuditTrail(userId, startDate, endDate) {
    return this.auditTrail
      .filter(entry => 
        entry.userId === userId || 
        (entry.consentId && this.consents.get(entry.consentId)?.userId === userId)
      )
      .filter(entry => {
        const entryDate = new Date(entry.timestamp);
        return entryDate >= new Date(startDate) && entryDate <= new Date(endDate);
      })
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  // Generate consent report
  generateConsentReport(userId, reportType = 'summary') {
    const userConsents = Array.from(this.consents.values())
      .filter(consent => consent.userId === userId);

    const report = {
      userId,
      reportType,
      generatedAt: new Date().toISOString(),
      summary: {
        totalConsents: userConsents.length,
        activeConsents: userConsents.filter(c => c.status === 'active').length,
        withdrawnConsents: userConsents.filter(c => c.status === 'withdrawn').length,
        expiredConsents: userConsents.filter(c => 
          c.status === 'active' && new Date() > new Date(c.expiresAt)
        ).length
      },
      categories: this.getConsentBreakdown(userConsents),
      auditTrail: this.getConsentAuditTrail(
        userId, 
        new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        new Date()
      )
    };

    if (reportType === 'detailed') {
      report.detailedConsents = userConsents.map(consent => ({
        id: consent.id,
        type: consent.type,
        purpose: consent.purpose,
        status: consent.status,
        grantedAt: consent.grantedAt,
        expiresAt: consent.expiresAt,
        withdrawnAt: consent.withdrawnAt,
        categories: consent.categories,
        legalBasis: consent.legalBasis
      }));
    }

    return report;
  }

  // Helper methods
  generateConsentId() {
    return `consent_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  calculateExpiryDate(days) {
    const expiry = new Date();
    expiry.setDate(expiry.getDate() + days);
    return expiry.toISOString();
  }

  getRetentionDays(consentType) {
    const policy = this.policies.get(consentType);
    if (!policy || !policy.retentionPeriod) return 30;
    
    const match = policy.retentionPeriod.match(/(\d+)_days/);
    return match ? parseInt(match[1]) : 30;
  }

  getConsentCategories(consents) {
    const categories = new Set();
    
    consents.forEach(consent => {
      if (consent.status === 'active') {
        consent.categories.forEach(category => categories.add(category));
      }
    });

    return Array.from(categories);
  }

  getNextExpiryDate(consents) {
    const activeConsents = consents.filter(c => c.status === 'active');
    if (activeConsents.length === 0) return null;
    
    return activeConsents
      .reduce((earliest, consent) => {
        const expiryDate = new Date(consent.expiresAt);
        return !earliest || expiryDate < earliest ? expiryDate : earliest;
      }, null);
  }

  updateUserPreferences(userId, consentType, granted) {
    const currentPrefs = this.userPreferences.get(userId) || {};
    currentPrefs[consentType] = {
      granted,
      updatedAt: new Date().toISOString()
    };
    
    this.userPreferences.set(userId, currentPrefs);
  }

  getConsentBreakdown(consents) {
    const breakdown = {};
    
    consents.forEach(consent => {
      if (consent.status === 'active') {
        consent.categories.forEach(category => {
          breakdown[category] = (breakdown[category] || 0) + 1;
        });
      }
    });

    return breakdown;
  }

  // Privacy by design methods
  applyPrivacyByDesign(data) {
    return {
      originalData: data,
      minimizedData: this.minimizeData(data),
      anonymizedData: this.anonymizeData(data),
      privacyImpact: this.assessPrivacyImpact(data)
    };
  }

  minimizeData(data) {
    const minimized = { ...data };
    
    // Remove sensitive personal information
    delete minimized.email;
    delete minimized.phone;
    delete minimized.ssn;
    delete minimized.fullAddress;
    
    // Keep only necessary fields
    const necessaryFields = ['userId', 'preferences', 'location', 'interests'];
    Object.keys(minimized).forEach(key => {
      if (!necessaryFields.includes(key)) {
        delete minimized[key];
      }
    });

    return minimized;
  }

  anonymizeData(data) {
    const anonymized = { ...data };
    
    // Replace or hash identifying information
    if (anonymized.userId) {
      anonymized.userId = this.hashUserId(anonymized.userId);
    }
    
    if (anonymized.ipAddress) {
      anonymized.ipAddress = this.anonymizeIP(anonymized.ipAddress);
    }

    return anonymized;
  }

  assessPrivacyImpact(data) {
    const sensitiveFields = ['email', 'phone', 'ssn', 'address', 'name'];
    const collectedFields = Object.keys(data);
    
    const sensitiveCollected = collectedFields.filter(field => 
      sensitiveFields.includes(field)
    ).length;
    
    const totalFields = collectedFields.length;
    const privacyScore = Math.max(0, 100 - (sensitiveCollected * 25));
    
    return {
      score: privacyScore,
      level: this.getPrivacyLevel(privacyScore),
      sensitiveFieldsCollected: sensitiveCollected,
      totalFieldsCollected: totalFields,
      recommendations: this.generatePrivacyRecommendations(sensitiveCollected, totalFields)
    };
  }

  getPrivacyLevel(score) {
    if (score >= 90) return 'excellent';
    if (score >= 75) return 'good';
    if (score >= 60) return 'moderate';
    if (score >= 40) return 'poor';
    return 'critical';
  }

  generatePrivacyRecommendations(sensitiveCollected, totalFields) {
    const recommendations = [];
    
    if (sensitiveCollected > 0) {
      recommendations.push({
        priority: 'high',
        category: 'data_minimization',
        action: 'Remove sensitive data collection',
        details: `Eliminate collection of ${sensitiveCollected} sensitive fields`
      });
    }
    
    if (sensitiveCollected / totalFields > 0.3) {
      recommendations.push({
        priority: 'medium',
        category: 'data_minimization',
        action: 'Reduce data collection scope',
        details: 'Limit data collection to essential functionality only'
      });
    }
    
    return recommendations;
  }

  hashUserId(userId) {
    // Simple hash implementation - in production, use proper cryptographic hash
    let hash = 0;
    for (let i = 0; i < userId.length; i++) {
      const char = userId.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return `user_${hash.toString(36)}`;
  }

  anonymizeIP(ipAddress) {
    // Simple IP anonymization - in production, use proper anonymization
    const parts = ipAddress.split('.');
    if (parts.length >= 3) {
      return `${parts[0]}.${parts[1]}.xxx.xxx`;
    }
    return 'anonymized';
  }
}

module.exports = ConsentManager;
